// Storybook 专用模拟参数，不可用于真实支付。
export const PAYPAL_URL = '/mock-checkout.html';

export const STRIPE_MAP = {
  clientSecret: 'mock-example',
  stripeKey: 'pk_mock_example',
};

export const PAYSSION_URL = '/mock-checkout.html';

export const ALIPAY_FORM_HTML_H5 =
  '<form action="/mock-checkout.html" method="get"><input name="demo" value="mock-payment" type="hidden" /></form>';

export const WECHAT_URL_H5 = '/mock-checkout.html';

export const ALIPAY_FORM_HTML =
  '<div style="padding:24px;text-align:center">模拟支付宝支付内容</div>';
export const WECHAT_URL = 'weixin://wxpay/bizpayurl?pr=mock';

export const AIRWALLEX_MAP = {
  currency: 'USD',
  customId: 'mock-example',
  customerId: 'mock-example',
  intent_id: 'mock-example',
  clientSecret: 'mock-example',
};

export const PIX_CODE = '000201-MOCK-PIX-NOT-A-PAYMENT-CODE';

export const AIRWALLEX_FULL_FEATURED_CARD_OPTIONS = {
  type: 'fullFeaturedCard',
  initOptions: {
    env: 'demo',
    locale: 'en',
  },
  options: {
    currency: AIRWALLEX_MAP.currency,
    intent: {
      id: AIRWALLEX_MAP.intent_id,
      client_secret: AIRWALLEX_MAP.clientSecret,
    },
    client_secret: AIRWALLEX_MAP.clientSecret,
  },
} as const;

export const AIRWALLEX_DROP_IN_OPTIONS = {
  type: 'dropIn',
  initOptions: {
    env: 'demo',
    locale: 'en',
  },
  options: {
    currency: AIRWALLEX_MAP.currency,
    // intent: {
    //   id: AIRWALLEX_MAP.intent_id,
    //   client_secret: AIRWALLEX_MAP.clientSecret,
    // },
    intent_id: AIRWALLEX_MAP.intent_id,
    client_secret: AIRWALLEX_MAP.clientSecret,
    applePayRequestOptions: { countryCode: 'US', buttonType: 'buy' },
    // googlePayRequestOptions: { countryCode: 'US', buttonType: 'buy' },
    methods: ['card', 'applepay'],
  },
} as const;

export const AIRWALLEX_APPLE_PAY_BUTTON_OPTIONS = {
  type: 'applePayButton',
  options: {
    intent_id: AIRWALLEX_MAP.intent_id,
    client_secret: AIRWALLEX_MAP.clientSecret,
    currency: AIRWALLEX_MAP.currency,
    applePayRequestOptions: { countryCode: 'US', buttonType: 'buy' },
  },
} as const;
