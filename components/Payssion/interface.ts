import type { PaymentExecutionOptions } from '../shared/entitys/payment';
import { ButtonProps, ButtonRef } from '../Button';
import { PayMaskProps } from '../PayMask';

/**
 * @version 1.1.0
 * @description
 * @zh Paypal 组件属性定义
 * @en Props for Paypal component
 */
export interface PayssionButtonProps extends ButtonProps {
  /**
   * @zh 显式启用受管理的 createOrder 流程；未传保持旧行为。
   * @en Opt-in managed createOrder execution; omitted preserves legacy behavior.
   * @since 1.2.0
   */
  executionOptions?: PaymentExecutionOptions;
  /**
   * @zh PayssionMask 组件的属性
   * @en Props for PayssionMask component
   */
  maskProps?: Omit<PayMaskProps, 'visible' | 'payUrl'>;

  /**
   * @zh Payssion 支付页面链接
   * @en Payssion payment page URL
   */
  payssionUrl?: string;

  /**
   * @zh 创建订单函数，返回 Paypal 所需参数
   * @en Function to create order, returns Paypal required params
   */
  createOrder?: CreateOrderPayssionFn;
}

export interface PayssionButtonRef extends ButtonRef {
  /**
   * @zh 打开支付页面
   * @en Open payment page
   */
  openPayment: (options?: PayssionSecretMap) => void;

  /**
   * @zh 关闭支付页面
   * @en Close payment page
   */
  closePayment: () => void;
}

export interface PayssionSecretMap {
  /**
   * @zh Payssion 支付页面链接
   * @en Payssion payment page URL
   */
  payssionUrl: string;
}

/**
 * @zh 创建订单函数，返回 Paypal 所需参数
 * @en Function to create order, returns Paypal required params
 */
export type CreateOrderPayssionFn = () => Promise<PayssionSecretMap>;
