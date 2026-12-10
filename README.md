# 钉钉 n8n 节点 (DingTalk n8n Node)

[![npm version](https://img.shields.io/npm/v/@cryozerolabs/n8n-nodes-dingtalk)](https://www.npmjs.com/package/@cryozerolabs/n8n-nodes-dingtalk)
[![npm downloads (18 months)](https://img.shields.io/npm/d18m/%40cryozerolabs%2Fn8n-nodes-dingtalk)](https://www.npmjs.com/package/@cryozerolabs/n8n-nodes-dingtalk)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Twitter Follow](https://img.shields.io/twitter/follow/cryozerolabs?style=flat)](https://twitter.com/cryozerolabs)

这是一个钉钉（DingTalk）的 n8n 社区节点，让你可以在 n8n 工作流中集成钉钉开放平台的各种 API。

钉钉是阿里巴巴集团打造的企业级智能移动办公平台，为全球企业组织提供一站式的数字化办公解决方案。本节点基于钉钉开放平台 API 开发，支持 Stream模式监听事件订阅、AI 表格、钉钉机器人、OA审批、待办任务、文档、用户管理、身份验证等核心功能。

> ⚡ 使用教程、最佳实践等详尽说明请访问项目 Wiki：<https://github.com/cryozerolabs/n8n-nodes-dingtalk/wiki>

## 📖 目录

- [支持的功能](#-支持的功能)
- [安装指南](#-安装指南)
- [身份验证配置](#-身份验证配置)
- [使用方法](#-使用方法)
- [示例工作流](#-示例工作流)
- [兼容性](#-兼容性)
- [相关资源](#-相关资源)
- [版本历史](#-版本历史)
- [贡献指南](#-贡献指南)

## ✨ 支持的功能

### 🌐 自定义 API 请求 (API)

- **发送请求** - 调用尚未封装的钉钉 JSON API，支持新版、旧版 API 以及 Query、Headers 和 JSON Body，并自动刷新失效的 access_token

### 📊 AI 表格 (Notable)

![Notable](docs/images/notable-ai-table-guide.png)

- **解析 URL** - 从钉钉 AI 表格 URL 提取 baseId、sheetId、viewId
- **数据表管理**：
  - 新建数据表
  - 获取数据表信息
  - 获取所有数据表
  - 更新数据表
  - 删除数据表
- **字段管理**：
  - 创建字段
  - 获取所有字段
  - 更新字段
  - 删除字段
- **记录操作**：
  - 新增记录
  - 获取单条记录
  - 获取记录列表
  - 更新记录
  - 删除记录

### 📄 文档 (Doc)

- 获取资源上传信息
- 获取文档上传信息并上传

### 📄 表格 (Workbook)

![Workbook](docs/images/workbook-guide.png)

- **工作表**:
  - 获取所有工作表
  - 获取工作表
  - 创建工作表
  - 删除工作表
- **行/列**:
  - 指定行上方插入若干行
  - 指定列左侧插入若干列
  - 删除行
  - 删除列
  - 设置行隐藏或显示
  - 设置列隐藏或显示
- **单元格区域**:
  - 获取单元格区域
  - 更新单元格区域
  - 清除单元格区域内数据
  - 清除单元格区域内所有内容

### 👥 用户管理 (User)

- **获取用户详情** - 根据 userId 获取用户信息(unionId)
- **根据手机号查询用户** - 根据手机号获取用户的userId
- **搜索用户userId** - 获取指定用户的详细信息
- **获取用户的所有父部门** - 根据 userId 获取所属部门的上级路径
- **查询离职记录列表** - 按时间范围分页查询企业离职记录
- **获取部门用户基础信息** - 分页获取当前部门成员的 userId 和姓名
- **获取部门用户详情列表** - 分页获取当前部门成员的详细信息
- **获取部门用户 ID 列表** - 根据部门 ID 获取成员的 userId

### 🏢 部门管理 (Department)

![部门管理](docs/images/department-guide.jpg)

- 创建部门
- 更新部门
- 删除部门
- 搜索部门 ID
- 获取部门详情
- 获取直属子部门列表
- 获取直属子部门 ID 列表
- 获取部门的所有父部门

### 💼 OA审批（workflow）

![Stream Push](docs/images/workflow-processes-guide.png)

- 获取单个审批实例详情
- 添加审批评论
- 下载审批附件
- 获取审批实例ID列表
- 获取审批钉盘空间信息
- 获取指定用户可见的审批表单列表
- [钉钉专业版💎]更新流程表单审批实例

### ✅ 待办任务 (Todo)

- 创建待办任务
- 查询企业待办列表
- 获取待办任务详情
- 按业务系统唯一 ID 获取待办详情
- 更新待办任务
- 更新执行人完成状态
- 删除待办任务

### 🤖 机器人（robot）

- [钉钉专业版💎]发送DING消息
- [钉钉专业版💎]撤回已经发送的DING消息
- 自定义机器人发送群消息
- 批量发送单聊消息
- 机器人发送群聊消息（支持文本、链接、Markdown、图片、ActionCard、语音、文件、视频及自定义消息）
- 上传媒体文件（获取media_id，用于发送图片/语音/文件/视频消息）

### ⚡️ 事件订阅

![Stream Push](docs/images/stream-push-guide.png)

- **Stream模式推送** - 触发器，监听事件订阅回调，Stream 模式不需要公网服务器、IP、域名等资源。
- **事件响应** - 默认立即响应，也可使用“事件订阅 → 响应事件”节点回复 `SUCCESS` 或 `LATER`（[示例](examples/基础_Stream事件响应.json)）。
- **获取推送失败事件** - 获取当前应用的失败事件，单次最多 200 条，原样返回事件列表及是否还有更多记录；读取后请及时保存。

## 🚀 安装指南

### 通过 n8n 社区节点安装（推荐）

1. 打开你的 n8n 实例
2. 进入 **设置** → **社区节点**
3. 选择 **安装社区节点**
4. 输入包名：`@cryozerolabs/n8n-nodes-dingtalk`
5. 点击 **安装**

更多安装详情请参考 [n8n 社区节点安装指南](https://docs.n8n.io/integrations/community-nodes/installation/)。

## 🔐 身份验证配置

本节点使用钉钉开放平台的企业内部应用认证方式。你需要准备以下信息：

### 1. 创建钉钉企业内部应用

1. 登录 [钉钉开放平台开发者后台](https://open-dev.dingtalk.com/)
2. 创建企业内部应用
3. 在基础信息 - 凭证与基础信息 - 应用凭证 中，获取应用的 `Client ID` 和 `Client Secret`

### 2. 配置 n8n 凭据

在 n8n 中创建 **钉钉 API** 凭据：

- **Client ID**: 你的钉钉应用 ClientId
- **Client Secret**: 你的钉钉应用 ClientSecret
- **操作人 unionId（可选）**: 如果已经拿到常用操作人的 unionId，可在此填写，节点会默认复用，可以通过 用户管理 查询用户详情 节点获取后回写到凭证中；也可留空，后续在节点中按需覆盖；

### 3. 权限配置

确保你的钉钉应用具有相应的权限，在 应用详情 - 开发配置 - 权限管理 中进行配置。
具体权限请详细阅读官方相关API文档或者运行时的报错信息。

详细的身份验证流程请参考：[钉钉 API 调用指南](https://open.dingtalk.com/document/development/how-to-call-apis) 和 [获取访问令牌](https://open.dingtalk.com/document/development/api-gettoken)。

## 📝 使用方法

### 基本步骤

1. **配置凭据**：按照上述步骤配置钉钉 API 凭据
2. **添加节点**：在工作流中添加 "DingTalk Node"
3. **选择资源**：选择要使用的功能模块（AI表格、用户管理等）
4. **选择操作**：选择具体的操作类型
5. **配置参数**：填写必要的参数（如表格ID、用户ID等）

> 提示：Notable 记录类操作提供 “发送请求体” 模式选择。默认的“表单”模式适合逐项填写；如需直接粘贴官方示例，可切换到“JSON”模式。

### 获取必要参数

#### AI 表格参数

- **baseId**: 通过 "解析URL" 操作从钉钉表格分享链接中提取
- **sheetId**: 同样可以通过 "解析URL" 操作获取
- **operatorId**: 默认复用凭证中的 `userUnionId`。如需指定其他操作人，可在节点中勾选 **不使用凭证中的操作人** 后手动填写或使用表达式引用

#### 用户参数

- **userId**: 钉钉用户的唯一标识符

### 扩展功能 - 调用其他钉钉 API

对于尚未封装的钉钉 JSON API，优先使用 DingTalk Node 的 **自定义 API 请求 → 发送请求** 操作：

1. 选择请求方法。
2. 在 **API URL** 中粘贴钉钉开放平台文档里的完整接口地址。
3. 根据钉钉接口文档填写 Query Parameters、Headers 和 JSON Body。

该操作只允许请求 `api.dingtalk.com` 和 `oapi.dingtalk.com`，并自动完成以下处理：

- 新版 API 通过 `x-acs-dingtalk-access-token` 请求头发送 access_token。
- 旧版 API 通过 `access_token` 查询参数发送 access_token。
- 钉钉以 HTTP 200 返回 `errcode: 40014` 时，清除失效令牌、重新获取令牌并重试一次。

当前通用操作面向 JSON API。文件上传、下载或 multipart 请求仍应使用已有的专用操作，或按接口要求使用 HTTP Request 节点。

#### 使用 HTTP Request 节点

也可以使用 n8n 的 **HTTP Request** 节点直接调用钉钉 API：

**基本配置示例：**

- **方法**: POST/GET/PUT（根据 API 要求）
- **URL**: `https://api.dingtalk.com/v1.0/[API路径]`
- **Authentication**: `Predefined Credential Type`
- **Credential Type**: `Dingtalk API`、`Dingtalk Robot API`
- **Send Query Parameters**: 根据具体 API 要求配置
- **Send Body**: 根据具体 API 要求配置

预定义凭据会注入 access_token。旧版钉钉 API 可能以 HTTP 200 返回 `errcode: 40014`，此时 HTTP Request 节点会将响应视为成功，无法触发凭据刷新。需要自动恢复失效令牌时，请使用上面的 **自定义 API 请求 → 发送请求** 操作。

## 🎯 示例工作流

我们提供了完整的示例工作流供你参考和使用：

### 下载示例

所有示例工作流都存放在 `examples/` 目录中，你可以：

**直接下载单个文件**：访问 [examples 目录](https://github.com/cryozerolabs/n8n-nodes-dingtalk/tree/main/examples) 下载需要的 JSON 文件

### 示例内容

- **基础-AI表格操作** ([基础_AI表格操作_v0.2.0.json](examples/基础_AI表格操作_v0.2.0.json)) - 完整演示：
  - 用户信息获取（获取 unionId）
  - AI 表格 URL 解析
  - 数据表完整 CRUD 操作
  - 记录完整 CRUD 操作
- **机器人发送群聊消息** ([基础_机器人发送群聊消息_v0.11.0.json](examples/基础_机器人发送群聊消息_v0.11.0.json)) - 演示文本、Markdown、ActionCard，以及文件上传后发送到群聊
- **部门管理** ([基础_部门管理_v0.12.0.json](examples/基础_部门管理_v0.12.0.json)) - 演示部门查询、创建、表单与 JSON 更新、删除及结果汇总
- **更多示例正在开发中** - 用户管理、扩展功能等

### 导入工作流

1. 在 n8n 中点击 **Import from URL** 或 **Import from File**
2. 选择对应的示例 JSON 文件
3. 配置你的钉钉 API 凭据
4. 运行测试

### 已知问题

- 升级提示：机器人 API 方式的独立跳转按钮要求竖排 2–5 个或横排 2 个；FeedCard 请使用自定义机器人 Webhook 操作
- 如遇到问题，请提交 [GitHub Issue](https://github.com/cryozerolabs/n8n-nodes-dingtalk/issues)

## 📚 相关资源

### 官方文档

- [钉钉开放平台](https://open.dingtalk.com/)
- [钉钉 API 调用指南](https://open.dingtalk.com/document/development/how-to-call-apis)
- [钉钉访问令牌获取](https://open.dingtalk.com/document/development/api-gettoken)
- [AI 表格 API 文档](https://open.dingtalk.com/document/orgapp/overview-ai-form)

### n8n 相关

- [n8n 官方文档](https://docs.n8n.io/)
- [n8n 社区节点文档](https://docs.n8n.io/integrations/community-nodes/)
- [n8n 入门指南](https://docs.n8n.io/try-it-out/)

### 社区支持

- [GitHub 仓库](https://github.com/cryozerolabs/n8n-nodes-dingtalk)
- [问题反馈](https://github.com/cryozerolabs/n8n-nodes-dingtalk/issues)
- [功能请求](https://github.com/cryozerolabs/n8n-nodes-dingtalk/discussions)

## 📋 版本历史

### v0.13.0

- 移除了“获取当前应用的 Access Token”（`auth.token.get`）。旧工作流若用它的输出调用钉钉 API，请改用 **自定义 API 请求 → 发送请求**，并选择原来的 **Dingtalk API** 凭据。

### v0.12.0

- 新增：事件订阅支持获取当前应用的推送失败事件。
- 新增：用户管理支持查询离职记录、部门用户基础信息、详情列表及用户 ID 列表。
- 新增：部门管理，支持部门增删改、搜索、详情及层级查询；用户管理支持查询所有父部门。
- 新增：Stream 响应节点，支持回复 `SUCCESS` 或 `LATER`；旧工作流保持立即响应。
- 修复：Stream 建连增加超时与重连退避，停用工作流时清理连接并停止重连。
- 修复：Dingtalk API 凭证中的组织 ID（Corp ID）改为选填。

### v0.11.0

- 新增：机器人群聊消息发送、媒体文件上传，并支持图片、语音、文件、视频及自定义消息。

感谢 [@Reol077](https://github.com/Reol077) 在 [#45](https://github.com/cryozerolabs/n8n-nodes-dingtalk/pull/45) 中的贡献。

### v0.10.0

- 新增：提供“自定义 API 请求”操作，可调用尚未封装的钉钉 JSON API；支持 `GET`、`POST`、`PUT`、`PATCH`、`DELETE`、`HEAD`，以及 Query Parameters、Headers 和 JSON Body，并复用节点的 access token 自动刷新能力（[#6](https://github.com/cryozerolabs/n8n-nodes-dingtalk/issues/6)）
- 加强：Dingtalk API 凭据仅向 `api.dingtalk.com` 和 `oapi.dingtalk.com` 的 HTTPS 地址注入 access token，并清理请求中手工填写的同名认证字段，避免凭据被覆盖或发送到非钉钉域名
- 优化：扩展 `40014`、`InvalidAuthentication` 等失效凭据响应的识别，保留 `sub_code` 和 `sub_msg` 错误详情；成功响应只依据结构化错误码决定是否重试，避免因业务文本提及 token 而重复执行写请求
- 修复：文档附件改为直接上传到钉钉返回的签名地址，不再向 OSS 上传地址附带 Dingtalk API 凭据

### v0.9.2

- 修复：旧版 DingTalk `oapi` 用户接口返回 `40014` 时，自动刷新缓存的 `access_token` 并重试一次，覆盖“查询用户详情”和“根据手机号查询用户”等操作（[#42](https://github.com/cryozerolabs/n8n-nodes-dingtalk/issues/42)、[#12](https://github.com/cryozerolabs/n8n-nodes-dingtalk/issues/12)）
- 修复：补充 AI 表格“新增记录”缺失的 `clientToken` UUID v4 幂等参数；留空时不发送该参数（[#32](https://github.com/cryozerolabs/n8n-nodes-dingtalk/issues/32)）
- 保持：非鉴权类钉钉 API 错误仍将原始错误信息返回给 n8n

### v0.9.1

- 修复：待办创建参数与钉钉接口定义保持一致，仅保留主题为必填项，业务来源 ID、执行人、详情页地址和操作人改为可选
- 修复：更新待办不再发送接口不支持的详情页地址和优先级字段
- 修复：创建、更新、删除待办及更新执行人状态时，未配置操作人不再发送空的 `operatorId`

感谢 [@songlipeng2003](https://github.com/songlipeng2003) 在 [#40](https://github.com/cryozerolabs/n8n-nodes-dingtalk/pull/40) 中的贡献。

### v0.9.0

- 新增：待办任务管理，支持创建、按任务 ID 或业务来源 ID 查询、分页查询、更新、更新执行人完成状态和删除
- 优化：保留并展示更完整的钉钉 API 错误信息

感谢 [@songlipeng2003](https://github.com/songlipeng2003) 对本次更新的贡献。

### v0.8.0

- 新增：下载机器人接收消息的文件内容
  感谢 [@daixin](https://github.com/daixin) 的贡献。

### v0.7.1

- 修复：Stream模式钉钉机器人无法接收 CALLBACK 类型消息的问题 (#27)
  感谢 [@daixin](https://github.com/daixin) 的贡献。

### v0.7.0

- 新增：批量发送人与机器人会话中机器人消息
  感谢 [@daixin](https://github.com/daixin) 的贡献。

### v0.6.1

- 修复：将`streamPushTrigger`中的`reconnectTimer`和`heartbeatTimer`替换为`cron-scheduled pings`和`explicit connection state management`, 主动发送ping包，避免连接断开。

### v0.6.0

- 新增：钉钉表格操作，包括工作表、行列、单元格区域
- 新增：钉钉表格额外新增插入数据行
- 修改：如果需要操作人unionId则会先检查是否有值

### v0.5.1

- 修改: 请求钉钉API返回的结果如果包含`errcode`，则将`errmsg`作为错误信息返回, 而不是当作正常的请求返回

### v0.5.0

- 新增：部分常用的审批操作
- 新增：钉钉机器人发送、撤回DING消息（钉钉专业版）
- 新增：钉钉Stream推送+工作流+AI案例
- 新增：AI表格（文档）文件上传，详情见案例
- 修复：AI表格附件字段类型错误，应该是Array
- 修复：将常用的eslint统一管理
- 修复：Http Request中Predefined Credential Type不能选择Dingtalk API、Dingtalk Robot API的问题

### v0.4.0

- 新增：根据手机号查询用户、搜索用户userId，简化用户获取unionId的步骤
- 新增：⚡️Stream模式事件订阅触发器
- 修改：凭证获取access_token使用企业内部api（钉钉新版本获取的统一access_token的api存在不兼容）

### v0.3.4

- 增强http请求，钉钉应用申请权限后，需要使用新的access_token才会生效，对于`应用尚未开通所需的权限：[XXX.XXX.XXX]`错误，尝试刷新access_token（即使用户没有去修改权限）

### v0.3.3

- 修复了AccessToken过期后无法自动刷新的问题

### v0.3.0

#### ⚠️ 升级提示

v0.3.0 重构了 AI 表格记录操作的参数模型，请在升级后逐一检查旧工作流中的相关节点：

1. 打开所有 **记录新增/获取/更新/删除/列表** 节点，确认 `发送请求体` 设为你期望的模式（推荐使用默认的“表单”模式，或切换成“JSON”并粘贴原始请求体）。
2. 在表单模式下，根据需要重新录入筛选条件、列映射等字段；新的界面支持空/非空判断、AND/OR 组合和多值输入。
3. 如果你过去依赖手写的 `operatorId`，现在默认会读取凭证里的 `userUnionId`。勾选 **不使用凭证中的操作人** 后即可手动填写或使用表达式覆盖。

完成以上步骤后，保存并重新运行工作流以验证行为是否符合预期。

#### 凭证

- 新增 `操作人ID（unionId）` 字段，可在凭证中预填常用操作人的 unionId，避免每个节点重复输入

#### AI 表格

- 统一封装 `baseId`、`sheetId`、`operatorId` 参数，所有记录类操作使用相同的引用方式
  - `baseId`：支持 `By ID`、`From URL` 两种模式，自动解析分享链接
  - `sheetId`：支持 `By ID`、`From URL`、`From List`（可搜索数据表列表）
  - `operatorId`：默认读取凭证中的 `userUnionId`，可勾选“**不使用凭证中的操作人**”后覆盖
- 记录类操作的请求体改为“表单 / JSON”双模式，默认表单模式，便于逐字段编辑
- “列出多行记录”提供增强型筛选器：表单/JSON 双模式、AND/OR 组合、多值输入、空/非空判断
- “新增记录”“更新记录”结合 Resource Mapper，支持自动映射输入数据或手动定义字段
- “删除多行记录”允许使用逗号分隔的 ID 列表，批量输入更轻松

#### 文档

- 新增 “获取资源上传信息” 操作，可直接为钉钉文档生成上传地址

### v0.1.1

- ✅ 字段管理功能增强：新增字段创建、更新、删除、获取所有字段等操作

### v0.1.0

- ✅ 实现钉钉身份验证
- ✅ 自动刷新access_token
- ✅ AI表格数据表、记录的操作
- ✅ 获取用户详情(拿unionId)
- ✅ 额外支持对AI表格URL解析获取baseId、sheetId、viewId
- ✅ Resource + Operation 自动聚合

## 🤝 贡献指南

我们欢迎社区贡献！如果你想为这个项目贡献代码：

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

### 开发环境设置

```bash
# 1. 克隆仓库
git clone https://github.com/cryozerolabs/n8n-nodes-dingtalk.git
cd n8n-nodes-dingtalk

# 2. 安装依赖
npm ci

# 3. 设置开发环境变量（可选，用于调试）
export N8N_LOG_LEVEL=debug
export N8N_LOG_OUTPUT=console,file
export N8N_LOG_FILE_LOCATION="$PWD/logs/n8n.log"
export N8N_LOG_FILE_SIZE_MAX=50
# export N8N_LOG_FILE_COUNT_MAX=60
# 只看当前滚动的新增日志
tail -n 200 -F logs/n8n.log

# 4. 启动 n8n 开发服务器
npm run dev

# 5. 发布（在 main 分支通过 CI 后）
npm run release
# 按提示选择版本：小修复选 patch（例如 0.9.0 → 0.9.1），新功能选 minor
```

**开发提示：**

- **`n8n-node dev`** 会自动启动一个包含当前节点的 n8n 测试环境
- **测试环境**默认运行在 `http://localhost:5678`
- `npm run release` 会自动更新版本与 CHANGELOG、提交、打 tag、推送并创建 GitHub Release
- 版本 tag 推送后，GitHub Actions 会将相同版本发布到 npm
- 详细的开发文档请参考 [n8n 社区节点开发指南](https://docs.n8n.io/integrations/creating-nodes/)

## 🤝 贡献者 (Contributors)

感谢以下开发者对本项目做出的贡献：

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://github.com/daixin">
        <img src="https://github.com/daixin.png?size=80" width="64" height="64" alt="daixin" /><br />
        <sub><b>daixin</b></sub>
      </a>
    </td>
    <td align="center" width="120">
      <a href="https://github.com/songlipeng2003">
        <img src="https://github.com/songlipeng2003.png?size=80" width="64" height="64" alt="songlipeng2003" /><br />
        <sub><b>songlipeng2003</b></sub>
      </a>
    </td>
    <td align="center" width="120">
      <a href="https://github.com/Reol077">
        <img src="https://github.com/Reol077.png?size=80" width="64" height="64" alt="Reol077" /><br />
        <sub><b>Reol077</b></sub>
      </a>
    </td>
    <td align="center" width="120">
      <a href="https://github.com/Mirroraoaoao">
        <img src="https://github.com/Mirroraoaoao.png?size=80" width="64" height="64" alt="Mirroraoaoao" /><br />
        <sub><b>Mirroraoaoao</b></sub>
      </a>
    </td>
  </tr>
</table>

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🏷️ 关键词

钉钉, DingTalk, n8n, workflow, automation, 工作流, 自动化, AI表格, 企业应用, API, 集成, 阿里巴巴

---

如果这个节点对你有帮助，请给我们一个 ⭐ Star！
