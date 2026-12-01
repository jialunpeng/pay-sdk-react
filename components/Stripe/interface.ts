import type {
  CheckoutSource,
  PaymentExecutionOptions,
  PaymentExecutionReturn,
  PaymentExecutionResult,
  PaymentRedirectOptions,
} from '../shared/entitys/payment';
import { ButtonProps, ButtonRef } from '../Button';
import { HTMLAttributes } from 'react';
import { PayModalProps } from '../pay-modal';
import { PayPopupBaseProps } from '../pay-popup';

/**
 * @zh 内嵌执行事件，不代表业务订单状态。
 * @en Embedded execution events, not order state.
 * @since 1.2.0
 */
export interface StripeCheckoutEvents {
  /**
   * @zh Stripe.js 初始化完成，不表示 iframe 已可见。
   * @en Stripe.js initialized, not iframe visibility.
   * @since 1.2.0
   */
  onInitialized?: () => void;
  /**
   * @zh Stripe.js 初始化失败。
   * @en Stripe.js initialization failed.
   * @since 1.2.0
   */
  onInitializationError?: () => void;
  /**
   * @zh Stripe 报告内嵌结账完成，业务仍需确认订单。
   * @en Stripe reports checkout completion; the caller still verifies the order.
   * @since 1.2.0
   */
  onComplete?: () => void;
}
export interface BasesStripeProps {
  /**
   * @zh 内嵌事件配置。
   * @en Embedded events.
   * @since 1.2.0
   */
  checkoutEvents?: StripeCheckoutEvents;
  /**
   * @zh 显式更换会话实例。
   * @en Explicit session instance key.
   * @since 1.2.0
   */
  instanceKey?: string;
  /**
   * @zh Stripe 支付的 clientSecret
   * @en The clientSecret for Stripe payment
   */
  clientSecret: string;

  /**
   * @zh Stripe 公钥
   * @en The public key for Stripe
   */
  stripeKey: string;
}

/**
 * @version 1.1.0
 * @description
 * @zh Stripe 组件属性定义，包含基础属性和原生 div 属性
 * @en Props for Stripe component, including base props and native div attributes
 */
export type StripeProps = BasesStripeProps & HTMLAttributes<HTMLDivElement>;

/**
 * @version 1.1.0
 * @description
 * @zh Stripe 弹窗组件属性定义
 * @en Props for Stripe popup component
 */
export interface StripePopupProps extends PayPopupBaseProps {
  /**
   * @zh 完成后关闭，默认 false。
   * @en Close on completion, default false.
   * @since 1.2.0
   */
  closeOnComplete?: boolean;
  /**
   * @zh Stripe 属性
   * @en Stripe props
   */
  stripeProps?: BasesStripeProps;
}

/**
 * @version 1.1.0
 * @description
 * @zh Stripe 弹窗组件 Ref 实例方法
 * @en Ref methods for Stripe popup component
 */
export interface StripePopupRef {
  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  open: (secretMap?: BasesStripeProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  close: () => void;
}

/**
 * @zh 创建订单函数，返回 Stripe 所需参数
 * @en Function to create order, returns Stripe required params
 */
export type CreateOrderStripeFn = () => Promise<BasesStripeProps>;

export interface StripeButtonProps extends ButtonProps {
  /**
   * @zh 显式启用受管理的 createOrder 流程；未传保持旧行为。
   * @en Opt-in managed createOrder execution; omitted preserves legacy behavior.
   * @since 1.2.0
   */
  executionOptions?: PaymentExecutionOptions;
  /**
   * @zh 显示类型，默认值为 "modal"
   * @en Display type, default is "modal"
   * @default "popup"
   */
  displayType?: 'modal' | 'popup';

  /**
   * @zh Stripe 弹窗属性
   * @en Stripe popup props
   */
  stripePopupProps?: StripePopupProps;

  /**
   * @zh Stripe 弹窗属性
   * @en Stripe modal props
   */
  stripeModalProps?: StripeModalProps;

  /**
   * @zh 创建订单函数
   * @en Function to create order
   */
  createOrder?: CreateOrderStripeFn;
}

export interface StripeButtonRef extends ButtonRef {
  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  openModal: (options?: BasesStripeProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  closeModal: () => void;

  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  openPopup: (options?: BasesStripeProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  closePopup: () => void;
}

export interface StripeModalProps extends PayModalProps {
  /**
   * @zh 完成后关闭，默认 false。
   * @en Close on completion, default false.
   * @since 1.2.0
   */
  closeOnComplete?: boolean;
  /**
   * @zh Stripe 属性
   * @en Stripe props
   */
  stripeProps?: BasesStripeProps;
}

export type StripeModalRef = StripePopupRef;

/**
 * @zh Stripe 托管支付目标，无需公钥。
 * @en Hosted Stripe target, no publishable key required.
 * @since 1.2.0
 */
export interface StripeCheckoutTarget {
  /**
   * @zh 托管支付 HTTP(S) 地址。
   * @en Hosted payment HTTP(S) URL.
   * @since 1.2.0
   */
  url: string;
}
/**
 * @zh 托管执行配置，默认不自动打开。
 * @en Hosted execution options; never opens on mount.
 * @since 1.2.0
 */
export interface UseStripeCheckoutOptions extends PaymentExecutionOptions {
  /**
   * @zh URL 打开模式与窗口事件配置。
   * @en URL opening mode and window events.
   * @since 1.2.0
   */
  redirectOptions?: PaymentRedirectOptions;
}
/**
 * @zh 执行结果不代表订单支付成功。
 * @en Execution result is not order success.
 * @since 1.2.0
 */
export interface UseStripeCheckoutReturn extends PaymentExecutionReturn {
  /**
   * @zh 显式执行目标或创建回调，返回前端阶段结果。
   * @en Execute a target or factory and return its frontend result.
   * @since 1.2.0
   */
  openCheckout: (
    source: CheckoutSource<StripeCheckoutTarget>
  ) => Promise<PaymentExecutionResult>;
  /**
   * @zh 取消待执行任务并关闭当前实例拥有的窗口。
   * @en Cancel pending execution and close the owned window.
   * @since 1.2.0
   */
  closeCheckout: () => void;
}
/**
 * @zh Stripe 托管支付按钮。
 * @en Hosted Stripe checkout button.
 * @since 1.2.0
 */
export interface StripeCheckoutButtonProps
  extends ButtonProps,
    UseStripeCheckoutOptions {
  /**
   * @zh 托管支付 HTTP(S) 地址。
   * @en Hosted payment HTTP(S) URL.
   * @since 1.2.0
   */
  url?: string;
  /**
   * @zh 由点击触发的异步目标创建回调，null 表示取消。
   * @en Click-triggered async target factory; null cancels.
   * @since 1.2.0
   */
  createOrder?: (signal: AbortSignal) => Promise<StripeCheckoutTarget | null>;
}
