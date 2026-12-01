import type { CSSProperties, ReactNode } from 'react';
import type {
  OpenPayUrlMode,
  PaymentErrorCode,
  PaymentExecutionStatus,
} from '../enums';

/**
 * @zh 分区域样式，不传时保留原样。
 * @en Semantic styles; omitted values preserve defaults.
 * @since 1.2.0
 */
export interface PaymentAppearance<Slot extends string> {
  /**
   * @zh 按语义区域追加类名，默认无覆盖。
   * @en Additional classes by semantic slot; no override by default.
   * @since 1.2.0
   */
  classNames?: Partial<Record<Slot, string>>;
  /**
   * @zh 按语义区域覆盖行内样式，优先于旧样式属性。
   * @en Inline slot styles, overriding legacy style props.
   * @since 1.2.0
   */
  styles?: Partial<Record<Slot, CSSProperties>>;
}

/**
 * @zh 二维码展示配置。
 * @en QR presentation options.
 * @since 1.2.0
 */
export interface PaymentQrAppearance
  extends PaymentAppearance<
    'root' | 'container' | 'image' | 'tip' | 'overlay'
  > {
  /**
   * @zh 可选显示尺寸，未传保留原尺寸。
   * @en Optional display size; omitted preserves defaults.
   * @since 1.2.0
   */
  size?: number;
  /**
   * @zh 中心覆盖内容，由调用方控制尺寸。
   * @en Center overlay; caller controls its size.
   * @since 1.2.0
   */
  overlay?: ReactNode;
  /**
   * @zh 生成时内容。
   * @en Content while generating.
   * @since 1.2.0
   */
  loadingContent?: ReactNode;
  /**
   * @zh 生成失败内容。
   * @en Content on generation error.
   * @since 1.2.0
   */
  errorContent?: ReactNode;
  /**
   * @zh 生成成功事件。
   * @en Generated image callback.
   * @since 1.2.0
   */
  onQrReady?: (imageUrl: string) => void;
  /**
   * @zh 生成失败事件。
   * @en Generation error callback.
   * @since 1.2.0
   */
  onQrError?: () => void;
}

/**
 * @zh 支付执行错误；不包含支付凭证。
 * @en Execution error without credentials.
 * @since 1.2.0
 */
export class PaymentExecutionError extends Error {
  constructor(
    public readonly code: PaymentErrorCode,
    message: string
  ) {
    super(message);
    this.name = 'PaymentExecutionError';
  }
}

/**
 * @zh 可选的受管理执行配置。
 * @en Optional managed execution options.
 * @since 1.2.0
 */
export interface PaymentExecutionOptions {
  /**
   * @zh 返回 false 中止，未配置时继续。
   * @en Return false to stop; otherwise continue.
   * @since 1.2.0
   */
  beforePay?: () => boolean | Promise<boolean>;
  /**
   * @zh 只包含当前 SDK 执行的加载状态。
   * @en Loading for this SDK execution only.
   * @since 1.2.0
   */
  onLoadingChange?: (loading: boolean) => void;
  /**
   * @zh 执行失败通知，不表示扣款结果。
   * @en Execution error, not payment outcome.
   * @since 1.2.0
   */
  onPaymentError?: (error: PaymentExecutionError) => void;
  /**
   * @zh 当前前端执行被取消。
   * @en Current frontend execution was cancelled.
   * @since 1.2.0
   */
  onCancel?: () => void;
}
/**
 * @zh 每次执行的显式结果。
 * @en Explicit execution result.
 * @since 1.2.0
 */
export interface PaymentExecutionResult<T = void> {
  /**
   * @zh 前端执行阶段状态，非业务订单状态。
   * @en Frontend execution state, not order state.
   * @since 1.2.0
   */
  status: PaymentExecutionStatus;
  /**
   * @zh 当前执行返回值，未提供时为空。
   * @en Execution return value, absent when not provided.
   * @since 1.2.0
   */
  value?: T;
  /**
   * @zh 安全执行错误；无错误时为空。
   * @en Safe execution error; absent when no error occurred.
   * @since 1.2.0
   */
  error?: PaymentExecutionError;
}
/**
 * @zh 执行 Hook 的公开状态。
 * @en Public execution state.
 * @since 1.2.0
 */
export interface PaymentExecutionReturn {
  /**
   * @zh 当前实例执行是否处理中。
   * @en Whether this instance has a pending execution.
   * @since 1.2.0
   */
  loading: boolean;
  /**
   * @zh 前端执行阶段状态，非业务订单状态。
   * @en Frontend execution state, not order state.
   * @since 1.2.0
   */
  status: PaymentExecutionStatus;
  /**
   * @zh 安全执行错误；无错误时为空。
   * @en Safe execution error; absent when no error occurred.
   * @since 1.2.0
   */
  error: PaymentExecutionError | null;
  /**
   * @zh 停止本次前端执行，不撤销订单。
   * @en Stop frontend execution, not the order.
   * @since 1.2.0
   */
  cancel: () => void;
}
/**
 * @zh URL 跳转配置，仅用于 URL 分支。
 * @en Redirect options for URL targets only.
 * @since 1.2.0
 */
export interface PaymentRedirectOptions {
  /**
   * @zh 默认当前页跳转。
   * @en Defaults to current-page navigation.
   * @since 1.2.0
   */
  openMode?: OpenPayUrlMode;
  /**
   * @zh 显式窗口名称；默认每个实例独立。
   * @en Optional name; instances are isolated by default.
   * @since 1.2.0
   */
  windowName?: string;
  /**
   * @zh window.open 的可选特征。
   * @en Optional window.open features.
   * @since 1.2.0
   */
  windowFeatures?: string;
  /**
   * @zh 卸载时关闭当前实例窗口，默认 true。
   * @en Close owned window on unmount, default true.
   * @since 1.2.0
   */
  closeWindowOnUnmount?: boolean;
  /**
   * @zh 地址已发起打开，不代表已支付。
   * @en URL opened, not payment success.
   * @since 1.2.0
   */
  onOpen?: (url: string) => void;
  /**
   * @zh 用户关闭窗口。
   * @en User closed the window.
   * @since 1.2.0
   */
  onWindowClose?: () => void;
  /**
   * @zh 必须与 messageValidator 同时配置才启用消息监听。
   * @en Required with messageValidator to enable messages.
   * @since 1.2.0
   */
  allowedMessageOrigins?: string[];
  /**
   * @zh 在来源和窗口验证后校验当前执行消息。
   * @en Validate messages after origin and source checks.
   * @since 1.2.0
   */
  messageValidator?: (event: MessageEvent) => boolean;
  /**
   * @zh 已通过验证的消息；仍需业务确认订单。
   * @en Verified message; caller still confirms order.
   * @since 1.2.0
   */
  onMessage?: (event: MessageEvent) => void;
}

/**
 * @zh 已有目标或获取目标的回调；null 表示中止。
 * @en Target or factory; null stops execution.
 * @since 1.2.0
 */
export type CheckoutSource<T> =
  | T
  | ((signal: AbortSignal) => T | null | Promise<T | null>);
