import {
  NodeConnectionTypes,
  type INodeType,
  type INodeTypeDescription,
  type INodeProperties,
  type INodeExecutionData,
  type IExecuteFunctions,
  NodeOperationError,
  ApplicationError,
} from 'n8n-workflow';
import type { ResourceBundle } from '../shared/resource';
import type { OperationDef } from '../shared/operation';
import apiBundle from './resources/api';
import departmentBundle from './resources/department';
import docBundle from './resources/doc';
import notableBundle from './resources/notable';
import robotBundle from './resources/robot';
import streamBundle from './resources/stream';
import todoBundle from './resources/todo';
import userBundle from './resources/user';
import workflowBundle from './resources/workflow';
import workbooksBundle from './resources/workbooks';

// 静态导入所有资源包
const bundles: ResourceBundle[] = [
  apiBundle,
  departmentBundle,
  docBundle,
  notableBundle,
  robotBundle,
  streamBundle,
  todoBundle,
  userBundle,
  workflowBundle,
  workbooksBundle,
];

// 资源去重校验
const seen: Record<string, number> = {};
for (const b of bundles) seen[b.value] = (seen[b.value] ?? 0) + 1;
const dups = Object.entries(seen).filter(([, c]) => c > 1);
if (dups.length) {
  throw new ApplicationError(`Duplicate resource detected: ${dups.map(([v]) => v).join(', ')}`);
}

// 排序
bundles.sort((a, b) => a.value.localeCompare(b.value, 'zh-Hans-CN'));

// Resource 下拉
const resourceProperty: INodeProperties = {
  displayName: 'Resource',
  name: 'resource',
  type: 'options',
  noDataExpression: true,
  options: bundles.map((b) => ({ name: b.name, value: b.value })),
  default: '', // 让用户显式选择
};

// 每个资源自己的 Operation 参数（带 show.resource）+ 参数集合（已补 show.resource）
const resourceOperationProps: INodeProperties[] = bundles.map((b) => b.operationProperty);
const aggregatedParams: INodeProperties[] = bundles.flatMap((b) => b.properties);

type MethodsType = NonNullable<INodeType['methods']>;

const mergedMethods: MethodsType = (() => {
  const out: Partial<MethodsType> = {};
  for (const b of bundles) {
    if (!b.methods) continue;

    for (const [ns, part] of Object.entries(b.methods) as Array<
      [keyof MethodsType, MethodsType[keyof MethodsType]]
    >) {
      if (!part) continue;

      out[ns] ??= {};
      for (const key of Object.keys(part)) {
        if (out[ns][key]) {
          throw new ApplicationError(`Duplicate method name in "${String(ns)}": ${key}`);
        }
      }
      Object.assign(out[ns] as object, part);
    }
  }
  return out as MethodsType;
})();

// 运行期操作查找表
const allOps: OperationDef[] = bundles.flatMap((b) => b.operations);
const opMap = new Map(allOps.map((o) => [o.value, o]));

export class DingtalkNode implements INodeType {
  methods = mergedMethods;

  description: INodeTypeDescription = {
    displayName: 'Dingtalk Node',
    name: 'dingtalkNode',
    icon: { light: 'file:icon.svg', dark: 'file:icon.dark.svg' },
    group: ['transform'],
    version: 1,
    // 副标题: 显示 “资源 · 操作短名”
    subtitle: '={{$parameter["operation"]}}',
    description: 'Interact with the Dingtalk API',
    defaults: { name: 'Dingtalk Node' },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: 'dingtalkApi',
        required: true,
        displayOptions: {
          show: {
            // 显式列出需要应用凭据的操作，供 n8n 静态校验两套凭据互斥。
            operation: [
              'api.request',
              'department.create',
              'department.delete',
              'department.get',
              'department.list',
              'department.listParentIds',
              'department.listSubIds',
              'department.search',
              'department.update',
              'doc.resource.getUploadInfo',
              'doc.resource.upload',
              'notable.field.create',
              'notable.field.delete',
              'notable.field.getAll',
              'notable.field.update',
              'notable.record.delete',
              'notable.record.get',
              'notable.record.getAll',
              'notable.record.insert',
              'notable.record.update',
              'notable.sheet.create',
              'notable.sheet.delete',
              'notable.sheet.get',
              'notable.sheet.getAll',
              'notable.sheet.update',
              'robot.ding.recall',
              'robot.ding.send',
              'robot.group.send',
              'robot.media.upload',
              'robot.messageFile.download',
              'robot.oto.batchSend',
              'stream.getFailedEvents',
              'todo.task.create',
              'todo.task.delete',
              'todo.task.get',
              'todo.task.getBySourceId',
              'todo.task.list',
              'todo.task.update',
              'todo.task.updateExecutorStatus',
              'user.get',
              'user.getByMobile',
              'user.listDepartmentUserDetails',
              'user.listDepartmentUserIds',
              'user.listDepartmentUsers',
              'user.listLeaveRecords',
              'user.listParentDepartmentIds',
              'user.search',
              'workbooks.columns.delete',
              'workbooks.columns.insertBefore',
              'workbooks.columns.visibility',
              'workbooks.range.update',
              'workbooks.ranges.append',
              'workbooks.ranges.clear',
              'workbooks.ranges.clearData',
              'workbooks.ranges.get',
              'workbooks.rows.delete',
              'workbooks.rows.insertBefore',
              'workbooks.rows.visibility',
              'workbooks.shees.get',
              'workbooks.sheets.create',
              'workbooks.sheets.delete',
              'workbooks.sheets.getAll',
              'workflow.processes.instanceIds',
              'workflow.processes.instances',
              'workflow.processes.instances.download',
              'workflow.processes.instances.spacesInfos',
              'workflow.processes.instancesComments',
              'workflow.processes.instancesUpdate',
              'workflow.processes.templates.userVisibilities',
            ],
          },
        },
      },
      {
        name: 'dingtalkRobotApi',
        required: true,
        displayOptions: {
          show: {
            operation: ['robot.send'],
          },
        },
      },
    ],
    properties: [resourceProperty, ...resourceOperationProps, ...aggregatedParams],
  };

  async execute(this: IExecuteFunctions) {
    if (this.getNodeParameter('resource', 0, '') === 'auth') {
      throw new NodeOperationError(this.getNode(), '“获取当前应用的 Access Token”操作已移除', {
        description: '请改用“自定义 API 请求 → 发送请求”，并选择原来的 Dingtalk API 凭据。',
      });
    }

    const items = this.getInputData();
    const results: INodeExecutionData[] = [];

    const opValue = this.getNodeParameter('operation', 0) as string;
    const op = opMap.get(opValue);
    if (!op) {
      throw new NodeOperationError(
        this.getNode(),
        `Operation "${opValue || '<empty>'}" not found`,
        { itemIndex: 0 },
      );
    }

    for (let i = 0; i < items.length; i++) {
      try {
        const out = await op.run.call(this, i);
        results.push(out);
      } catch (error) {
        if (this.continueOnFail()) {
          results.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
        } else {
          if ((error as NodeOperationError).context) {
            (error as NodeOperationError).context!.itemIndex = i;
          }
          throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
        }
      }
    }

    return this.prepareOutputData(results);
  }
}
