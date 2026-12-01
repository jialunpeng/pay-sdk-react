export type {
  PaypalButtonProps,
  PaypalButtonRef,
  CreateOrderPaypalFn,
  PaypalSecretMap,
} from './Paypal/interface';
export { PaypalButton } from './Paypal';

export type {
  BasesStripeProps,
  StripeProps,
  StripePopupProps,
  StripePopupRef,
  StripeButtonProps,
  StripeButtonRef,
  CreateOrderStripeFn,
  StripeModalRef,
} from './Stripe/interface';
import StripeDefault from './Stripe';
import { StripeButton, StripePopup, StripeModal } from './Stripe';
import { StripeCheckoutButton } from './Stripe';
const Stripe = Object.assign({}, StripeDefault, {
  CheckoutButton: StripeCheckoutButton,
  Button: StripeButton,
  Popup: StripePopup,
  Modal: StripeModal,
}) as typeof StripeDefault & {
  CheckoutButton: typeof StripeCheckoutButton;
  Button: typeof StripeButton;
  Popup: typeof StripePopup;
  Modal: typeof StripeModal;
};
export { Stripe };
export { StripeButton, StripePopup, StripeModal };

export type {
  AirwallexProps,
  AirwallexPopupProps,
  AirwallexPopupRef,
  AirwallexButtonProps,
  AirwallexButtonRef,
  CreateOrderAirwallexEmbeddedFn,
  CreateOrderAirwallexRedirectFn,
  AirwallexModalProps,
  AirwallexModalRef,
} from './Airwallex/interface';

import AirwallexDefault from './Airwallex';
import { AirwallexButton, AirwallexPopup, AirwallexModal } from './Airwallex';
import { AirwallexCheckoutButton } from './Airwallex';
const Airwallex = Object.assign({}, AirwallexDefault, {
  CheckoutButton: AirwallexCheckoutButton,
  Button: AirwallexButton,
  Popup: AirwallexPopup,
  Modal: AirwallexModal,
}) as typeof AirwallexDefault & {
  CheckoutButton: typeof AirwallexCheckoutButton;
  Button: typeof AirwallexButton;
  Popup: typeof AirwallexPopup;
  Modal: typeof AirwallexModal;
};
export { Airwallex };
export { AirwallexButton, AirwallexPopup, AirwallexModal };

export type {
  PayssionButtonProps,
  PayssionButtonRef,
  CreateOrderPayssionFn,
  PayssionSecretMap,
} from './Payssion/interface';
export { PayssionButton } from './Payssion';

export type {
  MWeChatButtonProps,
  MWeChatButtonRef,
  CreateOrderMWeChatFn,
  MWeChatFormData,
} from './MWeChat/interface';
export { MWechatButton } from './MWeChat';

export type {
  MAlipayButtonProps,
  MAlipayButtonRef,
  CreateOrderMAlipayFn,
  MAlipayFormData,
} from './MAlipay/interface';

import MAlipayDefault from './MAlipay';
import { MAlipayButton } from './MAlipay';
const MAlipay = Object.assign({}, MAlipayDefault, {
  Button: MAlipayButton,
}) as typeof MAlipayDefault & {
  Button: typeof MAlipayButton;
};
export { MAlipay };
export { MAlipayButton };

export type {
  AlipayProps,
  AlipayModalProps,
  AlipayButtonProps,
  AlipayButtonRef,
  AlipayModalRef,
} from './Alipay/interface';
import AlipayDefault from './Alipay';
import { AlipayButton, AlipayModal } from './Alipay';
const Alipay = Object.assign({}, AlipayDefault, {
  Button: AlipayButton,
  Modal: AlipayModal,
}) as typeof AlipayDefault & {
  Button: typeof AlipayButton;
  Modal: typeof AlipayModal;
};
export { Alipay };
export { AlipayButton, AlipayModal };

export type {
  WechatProps,
  WechatModalProps,
  WechatButtonProps,
  WechatButtonRef,
  WechatModalRef,
} from './Wechat/interface';
import WechatDefault from './Wechat';
import { WechatButton, WechatModal } from './Wechat';

const Wechat = Object.assign({}, WechatDefault, {
  Button: WechatButton,
  Modal: WechatModal,
}) as typeof WechatDefault & {
  Button: typeof WechatButton;
  Modal: typeof WechatModal;
};
export { Wechat };
export { WechatButton, WechatModal };

export type {
  PixProps,
  PixButtonProps,
  PixButtonRef,
  CreateOrderPixFn,
  PixModalProps,
  PixModalRef,
} from './Pix/interface';
import PixDefault from './Pix';
import { PixButton, PixModal } from './Pix';
const Pix = Object.assign({}, PixDefault, {
  Button: PixButton,
  Modal: PixModal,
}) as typeof PixDefault & {
  Button: typeof PixButton;
  Modal: typeof PixModal;
};
export { Pix };
export { PixButton, PixModal };

export type {
  MPixButtonProps,
  MPixButtonRef,
  CreateOrderMPixFn,
  MPixFormData,
} from './MPix/interface';
export { MPixButton } from './MPix';

export type {
  PayButtonProps,
  GenericPayButtonRef,
} from './PayButton/interface';
import PayButton from './PayButton';
export { PayButton };

export * from './shared';

export { StripeCheckoutButton, useStripeCheckout } from './Stripe';
export type {
  UseStripeCheckoutOptions,
  UseStripeCheckoutReturn,
  StripeCheckoutButtonProps,
  StripeCheckoutTarget,
} from './Stripe';

export { AirwallexCheckoutButton, useAirwallexCheckout } from './Airwallex';
export type {
  UseAirwallexCheckoutOptions,
  UseAirwallexCheckoutReturn,
  AirwallexCheckoutButtonProps,
  AirwallexCheckoutTarget,
  AirwallexHostedOptions,
} from './Airwallex';

import {
  PaypalButton as PaypalLegacyButton,
  PaypalSmartButton,
  PaypalProvider,
} from './Paypal';
/**
 * @zh PayPal 独立入口保留原 URL 按钮。
 * @en PayPal namespace keeps the legacy URL button.
 * @since 1.2.0
 */
export const Paypal = {
  Button: PaypalLegacyButton,
  SmartButton: PaypalSmartButton,
  Provider: PaypalProvider,
};
export { PaypalSmartButton, PaypalProvider };
export type { PaypalSmartButtonProps } from './Paypal';

export type { PayModalProps, PayModalSlot } from './pay-modal';

export type { StripeCheckoutEvents } from './Stripe';
