## 1.2.0 - 2026-12-01

### 共享定义目录

- 将支付共享定义归入枚举和实体目录，实体文件包含共享类型与支付执行错误类。

### Payssion 按钮展示

- 移除未发布的 Payssion 展示参数和图标候选预览。调用方通过 children 传入按钮图文，通过 maskProps.title 设置蒙层标题。

### 注释格式

- 全仓库统一 JSDoc 多行格式，双语说明及版本标签分别成行；修正 3 处夹在字段类型后的注释位置，保留说明和版本，未变更公共类型或支付行为。同步双语 README 与仓库约定。

### Storybook coverage

- 在 Storybook 构建中显式替换二维码生成入口，稳定覆盖微信、PIX 的生成中、失败及卸载后的回调行为。

- 统一全部 529 个 Story 的显式场景名称，补全 61 个原自动生成标题；使用“分类｜具体场景”表达参数来源、执行形式与验证行为，保留原 Story ID 和支付执行逻辑。
- 命名检查覆盖基础演示与回归场景，阻止缺少显式名称、含义不明的格式、节点内重名或登记名称不同步；同步双语 README 与命名对照。

- 将新增能力归入对应支付组件目录，补全 PC/H5、Checkout、官方按钮、PayButton 分发及公共继承参数的场景，移除独立的“执行扩展”分组。
- 增加参数矩阵、场景登记和检查脚本，字段或模式变化需要同步示例；复用场景显式声明 play，避免仅渲染被误报为交互通过。
- 补充 Payssion 八种方式的调用方图文示例，窗口、二维码、复制结果和第三方 SDK 均使用示例专属可控模拟。
- Storybook 模拟配置仅用于示例构建。

### Added

- 增加 Stripe / Airwallex 的公开 Checkout Hook 与 CheckoutButton；URL 跳转共用窗口生命周期，Airwallex 同时支持官方 payment / recurring 托管参数。
- 增加 Paypal.SmartButton、Paypal.Provider 与对应 named exports，透传官方创建和批准事件；独立提供脚本加载及失败反馈。
- PC 按钮新增可选 executionOptions，管理异步 createOrder 加载、重复点击、取消、错误和迟到响应。
- 新增二维码尺寸、覆盖内容、区域样式，Pix 支付码、复制文案及确认操作，Alipay 加载事件与区域样式。
- 公共弹窗标题支持 ReactNode，新增区域样式及关闭内容；扩展 Stripe 内嵌事件与会话 key、Airwallex 可选实例清理及弹层关闭策略。
- 共享 Story 参数替换为本地模拟地址、表单和占位凭证，不自动执行真实支付。
- 增加 Vitest 回归、带 play 的 Storybook 模拟场景与测试 Runner；更新双语 README、场景矩阵和新 API 的 @since 1.2.0。

### Fixed

- 新展示路径中 Pix 复制失败后清理临时元素，不错误报告复制成功。
- 聚合样式入口使用实际 Wechat 目录大小写；UMD 单文件构建兼容新增动态官方 SDK 导入，并保持 React 外置；构建期替换 NODE_ENV，UMD 不再要求 Node process 全局。

### Compatibility

- 新入口及可选配置扩展，未启用新配置时保留旧支付执行路径；不更改渠道枚举和业务 API，不自动确认业务支付或 capture。
- 保留微信、支付宝 PC 独立弹窗、命名空间成员及 ref 类型为兼容入口。

# Changelog

Release versions follow [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html).

### Documentation

- Added repository and agent skill guidelines for SDK compatibility, payment execution, Storybook coverage, API documentation, and version records.
- Added maintenance guidance links to both READMEs. This documentation change does not introduce or deprecate any runtime API.

### 文档

- 新增仓库与 Agent Skill 规范，覆盖 SDK 兼容性、支付执行、Storybook 场景、API 文档及版本记录。
- 中英文 README 增加维护规范入口；本次文档变更没有新增或弃用运行时 API。
