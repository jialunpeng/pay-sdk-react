import type {
  PaymentExecutionOptions,
  PaymentQrAppearance,
} from '../shared/entitys/payment';
import React from 'react';
import { PayModalProps } from '../pay-modal';
import { ButtonProps, ButtonRef } from '../Button';

export interface PixProps {
  /**
   * @zh 二维码展示配置。
   * @en QR presentation options.
   * @since 1.2.0
   */
  qrProps?: PaymentQrAppearance;
  /**
   * @zh 显示完整支付码，默认 false。
   * @en Show code text, default false.
   * @since 1.2.0
   */
  showCode?: boolean;
  /**
   * @zh 复制前后文案，未传使用旧文案。
   * @en Copy labels, omitted keeps legacy text.
   * @since 1.2.0
   */
  copyText?: React.ReactNode;
  /**
   * @zh 复制成功后的内容，默认保留原文案。
   * @en Content after copying; defaults to legacy text.
   * @since 1.2.0
   */
  copiedText?: React.ReactNode;
  /**
   * @zh 提供时显示确认按钮，仅触发调用方查询。
   * @en Optional confirmation action, caller checks order.
   * @since 1.2.0
   */
  confirmText?: React.ReactNode;
  /**
   * @zh 确认操作通知，不表示已支付。
   * @en Confirmation action notification, not payment success.
   * @since 1.2.0
   */
  onConfirm?: () => void;
  /**
   * @zh 复制结果事件。
   * @en Copy outcome callbacks.
   * @since 1.2.0
   */
  onCopy?: () => void;
  /**
   * @zh 复制失败通知，不伪造复制成功。
   * @en Copy failure notification.
   * @since 1.2.0
   */
  onCopyError?: () => void;
  /**
   * @zh 文本及操作区样式。
   * @en Code and action appearance.
   * @since 1.2.0
   */
  actionClassNames?: Partial<Record<'code' | 'copy' | 'confirm', string>>;
  /**
   * @zh 支付码、复制和确认按钮的区域样式。
   * @en Styles for code, copy, and confirmation areas.
   * @since 1.2.0
   */
  actionStyles?: Partial<
    Record<'code' | 'copy' | 'confirm', React.CSSProperties>
  >;
  /**
   * @zh PIX 支付码字符串（后端返回的 code_url）
   * @en PIX payment code string (code_url returned by backend)
   */
  pixCode: string;

  /**
   * @zh 二维码下方提示文字
   * @en Tip text below the QR code
   * @default '请使用银行App扫码支付'
   */
  tipText?: string;

  /**
   * @zh 是否显示 PIX Code 文本 + 复制按钮
   * @en Whether to show PIX Code text + copy button
   * @default true
   */
  showCopyButton?: boolean;

  /**
   * @zh 容器自定义 class
   * @en Custom class for the container
   */
  className?: string;

  /**
   * @zh 容器自定义 style
   * @en Custom style for the container
   */
  style?: React.CSSProperties;
}

export interface PixButtonProps extends ButtonProps {
  /**
   * @zh 显式启用受管理的 createOrder 流程；未传保持旧行为。
   * @en Opt-in managed createOrder execution; omitted preserves legacy behavior.
   * @since 1.2.0
   */
  executionOptions?: PaymentExecutionOptions;
  /**
   * @zh 创建订单函数，返回 Pix 所需参数
   * @en Function to create order, returns Pix required params
   */
  createOrder?: CreateOrderPixFn;

  /**
   * @zh 弹窗属性
   * @en Modal props
   */
  modalProps?: PixModalProps;
}

export interface PixButtonRef extends ButtonRef {
  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  openModal: (options?: PixProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  closeModal: () => void;
}

/**
 * @zh 创建订单函数，返回 Pix 所需参数
 * @en Function to create order, returns Pix required params
 */
export type CreateOrderPixFn = () => Promise<PixProps>;

export interface PixModalRef {
  /**
   * @zh 打开弹窗
   * @en Open the popup
   */
  open: (options?: PixProps) => void;

  /**
   * @zh 关闭弹窗
   * @en Close the popup
   */
  close: () => void;
}

export interface PixModalProps extends PayModalProps {
  /**
   * @zh Pix 属性
   * @en Pix props
   */
  pixProps?: PixProps;
}
