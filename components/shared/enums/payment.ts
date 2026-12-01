export enum PaymentMethod {
  /**
   * @zh 微信(pc)
   * @en Wechat(pc)
   */
  WechatPc = 'wechat-pc',
  /**
   * @zh 支付宝(pc)
   * @en Alipay(pc)
   */
  AlipayPc = 'alipay-pc',
  /**
   * @zh paypal(pc)
   * @en Paypal(pc)
   */
  PaypalPc = 'paypal-pc',
  /**
   * @zh stripe(pc)
   * @en Stripe(pc)
   */
  StripePc = 'stripe-pc',
  /**
   * @zh 微信(H5)
   * @en Wechat(H5)
   */
  WechatH5 = 'wechat-h5',
  /**
   * @zh 支付宝(H5)
   * @en Alipay(H5)
   */
  AlipayH5 = 'alipay-h5',
  /**
   * @zh paypal(H5)
   * @en Paypal(H5)
   */
  PaypalH5 = 'paypal-h5',
  /**
   * @zh 微信内部(H5)
   * @en Wechat inside(H5)
   */
  WechatInsideH5 = 'wechat-inside-h5',
  /**
   * @zh stripe(H5)
   * @en Stripe(H5)
   */
  StripeH5 = 'stripe-h5',

  /**
   * @zh payssion支付
   * @en Payssion
   */
  Payssion = 'payssion',
  /**
   * @zh 空中云汇
   * @en Airwallex
   */
  Airwallex = 'airwallex',
  /**
   * @zh PIX(pc)
   * @en PIX(pc)
   */
  PixPc = 'pix-pc',
  /**
   * @zh PIX(H5)
   * @en PIX(H5)
   */
  PixH5 = 'pix-h5',
}

/**
 * @zh 支付页面打开模式枚举
 * @en Payment page opening mode enum
 */
export enum OpenPayUrlMode {
  /**
   * @zh 新页面或弹窗模式 - 使用 window.open() 打开新页面或弹窗，支持智能设备检测
   * @en New page or popup mode - Use window.open() to open new page or popup, supports smart device detection
   */
  Window = 'window',
  /**
   * @zh 新页面模式 - 使用 window.location.href 跳转到新页面
   * @en New page mode - Use window.location.href to navigate to new page
   */
  Href = 'href',
  /**
   * @zh 替换页面模式 - 使用 window.location.replace 替换当前页面
   * @en Replace page mode - Use window.location.replace to replace current page
   */
  Replace = 'replace',
}

/**
 * @zh 前端执行状态，不代表订单状态。
 * @en Frontend execution, not order status.
 * @since 1.2.0
 */
export enum PaymentExecutionStatus {
  /**
   * @zh 尚未执行。
   * @en Not executed.
   * @since 1.2.0
   */
  Idle = 'idle',
  /**
   * @zh 当前前端执行处理中。
   * @en Frontend execution is pending.
   * @since 1.2.0
   */
  Pending = 'pending',
  /**
   * @zh 当前执行阶段完成，不代表支付成功。
   * @en Execution stage completed, not payment success.
   * @since 1.2.0
   */
  Completed = 'completed',
  /**
   * @zh 当前前端执行已取消。
   * @en Frontend execution cancelled.
   * @since 1.2.0
   */
  Cancelled = 'cancelled',
  /**
   * @zh 当前前端执行失败。
   * @en Frontend execution failed.
   * @since 1.2.0
   */
  Failed = 'failed',
}
/**
 * @zh 执行错误分类。
 * @en Execution error codes.
 * @since 1.2.0
 */
export enum PaymentErrorCode {
  /**
   * @zh 目标或凭证无效。
   * @en Invalid target or credentials.
   * @since 1.2.0
   */
  InvalidParameters = 'invalid_parameters',
  /**
   * @zh 执行时缺少浏览器环境。
   * @en Browser environment unavailable for execution.
   * @since 1.2.0
   */
  BrowserUnavailable = 'browser_unavailable',
  /**
   * @zh 支付窗口被浏览器拦截。
   * @en Payment window blocked by the browser.
   * @since 1.2.0
   */
  WindowBlocked = 'window_blocked',
  /**
   * @zh 官方 SDK 初始化失败。
   * @en Official SDK initialization failed.
   * @since 1.2.0
   */
  InitializationFailed = 'initialization_failed',
  /**
   * @zh 其他前端执行失败。
   * @en Other frontend execution failure.
   * @since 1.2.0
   */
  ExecutionFailed = 'execution_failed',
}
