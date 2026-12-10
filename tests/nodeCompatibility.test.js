const assert = require('node:assert/strict');
const test = require('node:test');
const { NodeHelpers, NodeOperationError, Workflow } = require('n8n-workflow');

const { DingtalkNode } = require('../dist/nodes/DingtalkNode/DingtalkNode.node');

test('each supported operation keeps its existing credential requirement', () => {
  const { credentials, properties } = new DingtalkNode().description;
  const noCredentialOperations = new Set(['notable.parseUrl', 'stream.respond']);
  const registeredOperations = new Set();

  for (const property of properties.filter((candidate) => candidate.name === 'operation')) {
    const [resource] = property.displayOptions.show.resource;
    for (const { value: operation } of property.options) {
      registeredOperations.add(operation);
      const visibleCredentials = credentials
        .filter((credential) => NodeHelpers.displayParameter({ resource, operation }, credential, null))
        .map((credential) => credential.name);
      const expectedCredentials = noCredentialOperations.has(operation)
        ? []
        : [operation === 'robot.send' ? 'dingtalkRobotApi' : 'dingtalkApi'];
      assert.deepEqual(visibleCredentials, expectedCredentials, operation);
    }
  }

  for (const credential of credentials) {
    for (const operation of credential.displayOptions.show.operation) {
      assert.ok(registeredOperations.has(operation), `Unregistered operation: ${operation}`);
    }
  }
});

test('legacy token workflows get migration instructions before any credential access', async () => {
  const node = new DingtalkNode();
  const resource = node.description.properties.find((property) => property.name === 'resource');
  assert.ok(resource.options.every((option) => option.value !== 'auth'));

  const legacyNode = {
    id: 'legacy-token-node',
    name: 'DingTalk',
    type: 'CUSTOM.dingtalkNode',
    typeVersion: 1,
    position: [0, 0],
    parameters: { resource: 'auth', operation: 'auth.token.get' },
  };
  const workflow = new Workflow({
    nodes: [legacyNode],
    connections: {},
    nodeTypes: { getByNameAndVersion: () => node },
  });
  const savedNode = workflow.nodes[legacyNode.name];
  assert.deepEqual(savedNode.parameters, { resource: 'auth' });

  const context = {
    getNode: () => savedNode,
    getNodeParameter: (name) => savedNode.parameters[name],
    getCredentials: () => assert.fail('The removed operation must never read credentials'),
  };

  await assert.rejects(node.execute.call(context), (error) => {
    assert.ok(error instanceof NodeOperationError);
    assert.match(error.message, /操作已移除/);
    assert.match(error.description, /自定义 API 请求 → 发送请求/);
    return true;
  });
});
