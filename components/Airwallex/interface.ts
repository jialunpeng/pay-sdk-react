import type { InitResult, SDKOptions } from '@airwallex/components-sdk';
import type {
  CheckoutSource,
  PaymentExecutionOptions,
  PaymentExecutionReturn,
  PaymentExecutionResult,
  PaymentRedirectOptions,
} from '../shared/entitys/payment';
import {
  ElementOptionsTypeMap,
  InitOptions,
} from 'airwallex-payment-elements/types/airwallex';
import { ButtonProps, ButtonRef } from '../Button';
import { HTMLAttributes } from 'react';
import { PayModalProps } from '../pay-modal';
import { PayPopupBaseProps } from '../pay-popup';
import { PayMaskProps } from '../PayMask';

export type AirwallexElementOption<
  T extends keyof ElementOptionsTypeMap = keyof ElementOptionsTypeMap,
> = {
  type: T;
  options: ElementOptionsTypeMap[T];
};

export interface AirwallexProps
  extends AirwallexElementOption,
    HTMLAttributes<HTMLDivElement> {
  /**
   * @zh 显式启用独立容器和实例释放。
   * @en Opt into isolated mounting and cleanup.
   * @since 1.2.0
   */
  instanceOptions?: {
    /**
     * @zh 可选容器 ID；默认直接使用当前 DOM 元素。
     * @en Optional container ID; the current DOM element is used by default.
     * @since 1.2.0
     */
    containerId?: string;
  };
  /**
   * @zh 初始化选项
   * @en Initialization options
   */
  initOptions?: InitOptions;
  /**
   * @zh 准备就绪回调
   * @en Ready callback
   */
  onReady?: (event: any) => void;
  /**
   * @zh 成功回调
   * @en Success callback
   */
  onSuccess?: (event: any) => void;
  /**
   * @zh 错误回调
   * @en Error callback
   */
  onError?: (event: any) => void;
}

export interface AirwallexRedirectProps {
  /**
   * @zh 支付页面链接
   * @en Payment page URL
   */
  airwallexUrl: string;
}

export interface AirwallexPopupProps extends PayPopupBaseProps {
  /**
   * @zh 是否在对应事件后关闭，默认保持旧值 true。
   * @en Close on the event; legacy default true.
   * @since 1.2.0
   */
  closeOnSuccess?: boolean;
  /**
   * @zh 错误后请求关闭，默认 true；受控显示由调用方更新。
   * @en Request closing on error, default true; controlled visibility is updated by the caller.
   * @since 1.2.0
   */
  closeOnError?: boolean;
  /**
   * @zh Airwallex 属性
   * @en Airwallex props
   */
  airwallexProps?: AirwallexProps;
}

export interface AirwallexPopupRef {
  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  open: (options?: AirwallexProps) => void;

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
export type CreateOrderAirwallexEmbeddedFn = () => Promise<AirwallexProps>;

export type CreateOrderAirwallexRedirectFn =
  () => Promise<AirwallexRedirectProps>;

export interface AirwallexButtonRedirectProps extends ButtonProps {
  /**
   * @zh 显式启用受管理的 createOrder 流程；未传保持旧行为。
   * @en Opt-in managed createOrder execution; omitted preserves legacy behavior.
   * @since 1.2.0
   */
  executionOptions?: PaymentExecutionOptions;
  /**
   * @zh 支付模式，redirect 会打开 Airwallex 支付页面
   * @en Payment mode, redirect will open the Airwallex payment page
   */
  payMode: 'redirect';
  /**
   * @zh 蒙层属性
   * @en Mask props
   */
  maskProps?: PayMaskProps;
  /**
   * @zh Airwallex 支付页面链接
   * @en Airwallex payment page URL
   */
  airwallexUrl?: string;
  /**
   * @zh 创建订单函数，返回 Airwallex 所需参数
   * @en Function to create order, returns Airwallex required params
   */
  createOrder?: CreateOrderAirwallexRedirectFn;
}

export interface AirwallexButtonEmbeddedBaseProps extends ButtonProps {
  /**
   * @zh 显式启用受管理的 createOrder 流程；未传保持旧行为。
   * @en Opt-in managed createOrder execution; omitted preserves legacy behavior.
   * @since 1.2.0
   */
  executionOptions?: PaymentExecutionOptions;
  /**
   * @zh 支付模式，embedded 会打开 Airwallex 支付页面
   * @en Payment mode, embedded will open the Airwallex payment page
   */
  payMode: 'embedded';
  /**
   * @zh 创建订单函数，返回 Airwallex 所需参数
   * @en Function to create order, returns Airwallex required params
   */
  createOrder?: CreateOrderAirwallexEmbeddedFn;
}

export interface AirwallexButtonEmbeddedModalProps
  extends AirwallexButtonEmbeddedBaseProps {
  displayType: 'modal';
  /**
   * @zh 弹窗属性
   * @en Modal props
   */
  modalProps?: AirwallexModalProps;
}

export interface AirwallexButtonEmbeddedPopupProps
  extends AirwallexButtonEmbeddedBaseProps {
  displayType: 'popup';
  /**
   * @zh 弹出层 属性
   * @en Popup props
   */
  popupProps?: AirwallexPopupProps;
}

// 联合类型
export type AirwallexButtonProps =
  | AirwallexButtonRedirectProps
  | AirwallexButtonEmbeddedModalProps
  | AirwallexButtonEmbeddedPopupProps;

export interface AirwallexButtonRef extends ButtonRef {
  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  openModal: (options?: AirwallexProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  closeModal: () => void;

  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  openPopup: (options?: AirwallexProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  closePopup: () => void;

  /**
   * @zh 打开支付页面
   * @en Open payment page
   */
  openPayment: (options?: AirwallexRedirectProps) => void;

  /**
   * @zh 关闭支付页面
   * @en Close payment page
   */
  closePayment: () => void;
}

export interface AirwallexModalProps extends PayModalProps {
  /**
   * @zh 是否在对应事件后关闭，默认保持旧值 true。
   * @en Close on the event; legacy default true.
   * @since 1.2.0
   */
  closeOnSuccess?: boolean;
  /**
   * @zh 错误后请求关闭，默认 true；受控显示由调用方更新。
   * @en Request closing on error, default true; controlled visibility is updated by the caller.
   * @since 1.2.0
   */
  closeOnError?: boolean;
  /**
   * @zh Airwallex 属性
   * @en Airwallex props
   */
  airwallexProps?: AirwallexProps;
}

export type AirwallexModalRef = AirwallexPopupRef;

/**
 * @zh 官方托管参数完整透传，包括订阅配置。
 * @en Official hosted parameters, including recurring options.
 * @since 1.2.0
 */
export type AirwallexHostedOptions = Parameters<
  NonNullable<InitResult['payments']>['redirectToCheckout']
>[0];
/**
 * @zh URL 与官方凭证是互斥目标。
 * @en URL and official credentials are exclusive targets.
 * @since 1.2.0
 */
export type AirwallexCheckoutTarget =
  | {
      /**
       * @zh 托管支付 HTTP(S) 地址。
       * @en Hosted payment HTTP(S) URL.
       * @since 1.2.0
       */
      url: string;
      /**
       * @zh 官方托管凭证，与 URL 互斥。
       * @en Official hosted credentials, mutually exclusive with URL.
       * @since 1.2.0
       */
      checkout?: never;
    }
  | {
      /**
       * @zh 官方托管凭证，与 URL 互斥。
       * @en Official hosted credentials, mutually exclusive with URL.
       * @since 1.2.0
       */
      checkout: AirwallexHostedOptions;
      /**
       * @zh 托管支付 HTTP(S) 地址。
       * @en Hosted payment HTTP(S) URL.
       * @since 1.2.0
       */
      url?: never;
    };
/**
 * @zh Airwallex 托管执行配置。
 * @en Hosted Airwallex execution options.
 * @since 1.2.0
 */
export interface UseAirwallexCheckoutOptions extends PaymentExecutionOptions {
  /**
   * @zh 仅 URL 分支使用打开模式。
   * @en Opening mode applies to URL targets only.
   * @since 1.2.0
   */
  redirectOptions?: PaymentRedirectOptions;
  /**
   * @zh 官方初始化配置，未传环境时遵循官方默认值。
   * @en Official initialization; omitted env uses official default.
   * @since 1.2.0
   */
  initOptions?: Omit<SDKOptions, 'enabledElements'>;
}
/**
 * @zh 托管执行状态与操作。
 * @en Hosted execution state and actions.
 * @since 1.2.0
 */
export interface UseAirwallexCheckoutReturn extends PaymentExecutionReturn {
  /**
   * @zh 显式执行目标或创建回调，返回前端阶段结果。
   * @en Execute a target or factory and return its frontend result.
   * @since 1.2.0
   */
  openCheckout: (
    source: CheckoutSource<AirwallexCheckoutTarget>
  ) => Promise<PaymentExecutionResult>;
  /**
   * @zh 取消待执行任务并关闭当前实例拥有的窗口。
   * @en Cancel pending execution and close the owned window.
   * @since 1.2.0
   */
  closeCheckout: () => void;
}
/**
 * @zh Airwallex 托管按钮。
 * @en Hosted Airwallex checkout button.
 * @since 1.2.0
 */
export interface AirwallexCheckoutButtonProps
  extends ButtonProps,
    UseAirwallexCheckoutOptions {
  /**
   * @zh 直接执行的目标；同时传 createOrder 时回调优先。
   * @en Direct target; createOrder takes precedence when provided.
   * @since 1.2.0
   */
  target?: AirwallexCheckoutTarget;
  /**
   * @zh 由点击触发的异步目标创建回调，null 表示取消。
   * @en Click-triggered async target factory; null cancels.
   * @since 1.2.0
   */
  createOrder?: (
    signal: AbortSignal
  ) => Promise<AirwallexCheckoutTarget | null>;
}
