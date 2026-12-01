<div align="center">

English | [简体中文](./README.zh-CN.md)

</div>

# Features

## Comprehensive

Supports mainstream payment methods such as Alipay, WeChat Pay, PayPal, Stripe, Payssion, Airwallex, and PIX, covering the vast majority of business scenarios.

## Cross-Platform Compatibility

Available for H5, PC, and App scenarios, adaptable to multiple platforms to meet diverse business needs.

## TypeScript Friendly

All components are written in TypeScript, ensuring type safety and an excellent development experience.

## Multiple Integration Forms

Supports payment buttons, modals, QR codes, forms, popups, modals, overlays, and more. Flexible combinations to suit various business scenarios.

# Install

[npm package](https://www.npmjs.com/package/pay-sdk-react)

```shell
# With npm
npm install pay-sdk-react

# With yarn
yarn add pay-sdk-react

# With pnpm
pnpm add pay-sdk-react
```

## Example

### Basic Usage

```typescript
import React from 'react';
import ReactDOM from 'react-dom';
import { PayButton, PaymentMethod } from 'pay-sdk-react';
import 'pay-sdk-react/dist/css/index.min.css';

function App() {
  return (
    <PayButton payMethod={PaymentMethod.PaypalH5} paypalUrl={''} />
  );
}

ReactDOM.render(<App />, document.getElementById('app'));
```

### On-Demand Loading

Using babel-plugin-import

#### 1. Install

```shell
npm i babel-plugin-import -D
```

#### 2. Add Configuration: Component and Style On-demand Import

Add the following to your babel config:

```js
plugins: [
  [
    'babel-plugin-import',
    {
      libraryName: 'pay-sdk-react',
      libraryDirectory: 'es',
      camel2DashComponentName: false,
      style: true, // Enable style on-demand import
    },
  ],
];
```

# Payment Scenarios & Usage

## Alipay

### PC

#### Method 1: Use the provided Pay Button

Import the Pay Button, click to trigger a modal displaying the Alipay QR code. After the user scans the QR code to complete payment, Alipay will notify the business backend of the payment result.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const AlipayComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { formHtml: res.htmlStr };
  };

  return (
    <div className="alipay-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.AlipayPc} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default AlipayComponent;
```

#### Method 2: Use a Alipay button

Import Alipay, Alipay.Button click to trigger a modal displaying the Alipay QR code. After the user scans the QR code to complete payment, Alipay will notify the business backend of the payment result.

```typescript
import { Alipay } from 'pay-sdk-react';

const AlipayComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { formHtml: res.htmlStr };
  };

  return (
    <div className="alipay-component">
      <h3>Alipay.Button - modal</h3>
      <Alipay.Button createOrder={createOrder}>alipay Button</Alipay.Button>
    </div>
  );
};

export default AlipayComponent;
```

#### Method 3: Customize the button and its dialog

Use `Alipay.Button` with `children`, `className`, and `style` to customize the trigger. Configure its scan dialog via `modalProps` or call `openModal` / `closeModal` on the button ref.

Existing custom triggers can continue to use `Alipay.Modal` or import `AlipayModal` directly and control visibility through `visible` or the ref.

#### Method 4: Custom integration

Directly import the QR code component and customize the integration and display timing. After the user scans the QR code to complete payment, Alipay will notify the business backend of the payment result.

```typescript
import { Alipay } from 'pay-sdk-react';

const formHtml = '<form ... />';

const AlipayComponent = () => {
  return (
    <div className="alipay-component">
      <Alipay formHtml={formHtml} />
    </div>
  );
};

export default AlipayComponent;
```

### H5

#### Method 1: PayButton

Import the PayButton, click to trigger a waiting modal (or overlay), auto-submit the iframe form to launch the Alipay app, or open in browser if the app is not installed. After the user completes payment, Alipay will notify the business backend of the payment result. Result handling: supports both modal and overlay.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const MAlipayComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { formHtml: res.htmlStr };
  };

  return (
    <div className="m-alipay-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton
        payMethod={PaymentMethod.AlipayH5}
        createOrder={createOrder}
        displayType={'modal'}
      >
        Pay Button
      </PayButton>
    </div>
  );
};

export default MAlipayComponent;
```

#### Method 2: MAlipay.Button

Import MAlipay.Button, click to trigger a waiting modal (or overlay), auto-submit the iframe form to launch the Alipay app, or open in browser if the app is not installed. After the user completes payment, Alipay will notify the business backend of the payment result.

```typescript
import { MAlipay } from "pay-sdk-react";

const MAlipayComponent = () => {

  const createOrder = async() => {
     const res = await fetch('/create-order', {
      method: 'POST',
    });
   return { formHtml: res.htmlStr };
  }

  return (
    <div className="m-alipay-component">
      <h3>Alipay Button - mask</h3>
      <MAlipay.Button
        displayType={'mask'}
        createOrder={createOrder}
      >
        Alipay Button
      </MAlipay.Button>
    </div>
  );
};

export default MAlipayComponent;
```

#### Method 3: Custom form

Import the MAlipay form component and customize the trigger timing. After the user completes payment, Alipay will notify the business backend of the payment result.

```typescript
import { MAlipay } from "pay-sdk-react";

const formHtml = "";

const MAlipayComponent = () => {

  return (
    <div className="yfm-m-alipay-component">
      <h3>Alipay Form</h3>
      <MAlipay formHtml={formHtml} />
    </div>
  );
};

export default MAlipayComponent;
```

## WeChat

### PC

#### Method 1: PayButton

Import the PayButton, click to trigger a modal displaying the WeChat QR code. After the user scans the QR code to complete payment, WeChat will notify the business backend of the payment result.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const WechatComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { wechatUrl: res.url };
  };

  return (
    <div className="wechat-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.WechatPc} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default WechatComponent;
```

#### Method 2: Wechat.Button

Import Wechat.Button, click to trigger a modal displaying the WeChat QR code. After the user scans the QR code to complete payment, WeChat will notify the business backend of the payment result.

```typescript
import { Wechat } from 'pay-sdk-react';

const WechatComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { wechatUrl: res.url };
  };

  return (
    <div className="wechat-component">
      <h3>Wechat.Button - modal</h3>
      <Wechat.Button createOrder={createOrder}>Wechat Button</Wechat.Button>
    </div>
  );
};

export default WechatComponent;
```

#### Method 3: Customize the button and its dialog

Use `Wechat.Button` with `children`, `className`, and `style` to customize the trigger. Configure its scan dialog via `modalProps` or call `openModal` / `closeModal` on the button ref.

Existing custom triggers can continue to use `Wechat.Modal` or import `WechatModal` directly and control visibility through `visible` or the ref.

#### Method 4: Custom integration

Directly import the QR code component and customize the integration and display timing. After the user scans the QR code to complete payment, WeChat will notify the business backend of the payment result.

```typescript
import { Wechat } from 'pay-sdk-react';

const wechatUrl = 'weixin://wxpay/...';

const WechatComponent = () => {
  return (
    <div className="wechat-component">
      <h3>Directly use Wechat - Custom integration and display timing</h3>
      <Wechat wechatUrl={wechatUrl} />
    </div>
  );
};

export default WechatComponent;
```

### H5

#### Method 1: PayButton

Import the PayButton, click to trigger a waiting modal (or overlay), auto-open the WeChat payment link, and auto-trigger payment in the WeChat browser. After the user completes payment, WeChat will notify the business backend of the payment result. Result handling: supports both modal and overlay.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const MWechatComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { wechatUrl: res.url };
  };

  return (
    <div className="m-wechat-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.WechatH5} createOrder={createOrder}>
        Pay Button
      </PayButton>
      <h3>PayButton - Mask</h3>
      <PayButton
        payMethod={PaymentMethod.WechatH5}
        createOrder={createOrder}
        displayType="mask"
      >
        Pay Button
      </PayButton>
    </div>
  );
};

export default MWechatComponent;
```

#### Method 2: MWechatButton

Import MWechatButton, click to trigger a waiting modal (or overlay), auto-open the WeChat payment link, and auto-trigger payment in the WeChat browser. After the user completes payment, WeChat will notify the business backend of the payment result.

```typescript
import { MWechatButton } from 'pay-sdk-react';

const wechatUrl = 'https://wx.tenpay.com/cgi-bin/mmpayweb-bin/checkmweb?...';

const MWechatComponent = () => {
  return (
    <div className="m-wechat-component">
      <h3>Wechat Button - Modal</h3>
      <MWechatButton displayType={'modal'} modalProps={{ payUrl: wechatUrl }}>
        Wechat Button
      </MWechatButton>
    </div>
  );
};

export default MWechatComponent;
```

## PayPal

Import the PayButton, click to trigger payment, auto-open the PayPal payment link, and show a waiting overlay. After PayPal payment is completed, PayPal will redirect to the business-specified result page, and the redirect address is passed in when the business backend service calls the PayPal official payment order creation API.

### Method 1: PayButton

Import the PayButton, click to trigger payment, auto-open the PayPal payment link, and show a waiting overlay. After the user completes payment, PayPal will redirect to the business-specified result page.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const PaypalComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { wechatUrl: res.url };
  };

  return (
    <div className="paypal-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.PaypalH5} createOrder={createOrder}>
        Pay Button
      </PayButton>

      <h3>PaypalButton - Do not auto open third-party payment page - new tab</h3>
      <PayButton
        payMethod={PaymentMethod.PaypalH5}
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false }}
      >
        Pay Button
      </PayButton>
    </div>
  );
};

export default PaypalComponent;
```

### Method 2: PaypalButton

Import PaypalButton, click to trigger payment, auto-open the PayPal payment link, and show a waiting overlay. After the user completes payment, PayPal will redirect to the business-specified result page.

```typescript
import { PaypalButton } from 'pay-sdk-react';

const paypalUrl = 'https://www.sandbox.paypal.com/checkoutnow?...';

const PaypalComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { wechatUrl: res.url };
  };

  return (
    <div className="paypal-component">
      <h3>PaypalButton - Auto open third-party payment page - current tab</h3>
      <PaypalButton
        createOrder={createOrder}
        maskProps={{ openMode: 'replace' }}
      >
        Paypal Button
      </PaypalButton>

      <h3>PaypalButton - Do not auto open third-party payment page - new tab</h3>
      <PaypalButton
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false }}
      >
        Paypal Button
      </PaypalButton>

      <h3>Paypal Button - Do not auto open third-party payment page - current tab</h3>
      <PaypalButton
        maskProps={{
          payUrl: paypalUrl,
          autoOpenWindow: false,
          openMode: 'href',
        }}
      >
        Paypal Button
      </PaypalButton>
    </div>
  );
};

export default PaypalComponent;
```

## Stripe

Import payment components to use Stripe payment. After Stripe payment is completed, Stripe will redirect to the business-specified result page, and the redirect address is passed in when the business backend service calls the Stripe official payment order creation API.

### Method 1: PayButton

Import the PayButton, click to trigger payment modal or popup, display Stripe payment form. After the user completes payment, Stripe will redirect to the business-specified result page.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const StripeComponent = () => {
  const createOrder = async () => {
    return await fetch('/create-order', {
      method: 'POST',
    });
  };

  return (
    <div className="stripe-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.StripeH5} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default StripeComponent;
```

### Method 2: Stripe.Button

Import Stripe.Button, click to trigger payment modal or popup, display Stripe payment form. After the user completes payment, Stripe will redirect to the business-specified result page.

```typescript
import { Stripe } from 'pay-sdk-react';

const StripeComponent = () => {
  const createOrder = async () => {
    return await fetch('/create-order', {
      method: 'POST',
    });
  };

  return (
    <div className="stripe-component">
      <h3>Stripe.Button</h3>
      <Stripe.Button createOrder={createOrder}>Stripe Button</Stripe.Button>
    </div>
  );
};

export default StripeComponent;
```

### Method 3: Custom trigger popup - Recommended for mobile

Use custom button to call Stripe.Popup component, display Stripe payment form. After the user completes payment, Stripe will redirect to the business-specified result page.

```typescript
import { useRef, useState } from 'react';
import { Stripe, StripePopupRef } from 'pay-sdk-react';

const options = {
  stripeKey: '***',
  clientSecret: '***',
} as const;

const StripeComponent = () => {
  const popupRef = useRef<StripePopupRef>(null);

  const [popupVisible, setPopupVisible] = useState(false);

  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    popupRef.current?.open(res);
  };

  return (
    <div className="stripe-component">
      <h3>Custom button - Trigger popup with visible prop</h3>
      <button onClick={() => setPopupVisible(true)}>Custom Button</button>
      <Stripe.Popup
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
        stripeProps={options}
      />
      <h3>Custom button - Trigger popup with ref open method</h3>
      <button onClick={() => createOrder()}>Custom Button</button>
      <Stripe.Popup ref={popupRef} />
    </div>
  );
};

export default StripeComponent;
```

### Method 4: Custom trigger modal - Recommended for PC

Use custom button to call Stripe.Modal component, display Stripe payment form. After the user completes payment, Stripe will redirect to the business-specified result page.

```typescript
import { useRef, useState } from 'react';
import { Stripe, StripeModalRef } from 'pay-sdk-react';

const options = {
  stripeKey: '***',
  clientSecret: '***',
} as const;

const StripeComponent = () => {
  const modalRef = useRef<StripeModalRef>(null);

  const [modalVisible, setModalVisible] = useState(false);

  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    modalRef.current?.open(res);
  };

  return (
    <div className="stripe-component">
      <h3>Custom button - Trigger modal with visible prop</h3>
      <button onClick={() => setModalVisible(true)}>Custom Button</button>
      <Stripe.Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        stripeProps={options}
      />

      <h3>Custom button - Trigger modal with ref open method</h3>
      <button onClick={createOrder}>Custom Button</button>
      <Stripe.Modal ref={modalRef} />
    </div>
  );
};

export default StripeComponent;
```

### Method 5: Stripe Form

Import the Stripe form component and customize the integration and display timing. After the user completes payment, Stripe will redirect to the business-specified result page.

```typescript
import { Stripe } from 'pay-sdk-react';

const options = {
  stripeKey: '***',
  clientSecret: '***',
} as const;

const StripeComponent = () => {
  return (
    <div className="stripe-component">
      <h3>Stripe Form</h3>
      <Stripe {...options} />
    </div>
  );
};

export default StripeComponent;
```

## Airwallex

Import payment components to use Airwallex payment. After Airwallex payment is completed, the Airwallex payment component will callback the onSuccess method, and the business executes subsequent logic.

### Method 1: PayButton

Import the PayButton, click to trigger a popup for the payment form (recommended for mobile), or a modal for PC. After the user completes payment, the Airwallex payment component will callback the onSuccess method, and the business executes subsequent logic.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const AirwallexComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return {
      type: 'fullFeaturedCard',
      initOptions: {
        env: 'demo',
        locale: 'en',
      },
      options: {
        currency: res.currency,
        intent: {
          id: res.intentId,
          client_secret: res.client_secret,
        },
        client_secret: res.client_secret,
      },
      onSuccess: () => {
        window.location.replace('Payment Success Page');
      },
    };
  };

  return (
    <div className="airwallex-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton
        payMethod={PaymentMethod.Airwallex}
        payMode="embedded"
        displayType="popup"
        createOrder={createOrder}
      >
        Pay Button
      </PayButton>
    </div>
  );
};

export default AirwallexComponent;
```

### Method 2: Custom trigger popup

Use custom button to call Airwallex.Popup component, display Airwallex payment form. After the user completes payment, the Airwallex payment component will callback the onSuccess method, and the business executes subsequent logic.

```typescript
import { useRef, useState } from 'react';
import { Airwallex, AirwallexPopupRef } from 'pay-sdk-react';

const intentId = '***';
const clientSecret = '***';

const options = {
  type: 'fullFeaturedCard',
  initOptions: {
    env: 'demo',
    locale: 'en',
  },
  options: {
    currency: 'USD',
    intent: {
      id: intentId,
      client_secret: clientSecret,
    },
    client_secret: clientSecret,
  },
  onSuccess: () => {
    window.location.replace('Payment Success Page');
  },
} as const;

const AirwallexComponent = () => {
  const [popupVisible, setPopupVisible] = useState(false);

  const popupRef = useRef<AirwallexPopupRef>(null);

  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    popupRef.current?.open({
      type: 'fullFeaturedCard',
      initOptions: {
        env: 'demo',
        locale: 'en',
      },
      options: {
        currency: res.currency,
        intent: {
          id: res.intentId,
          client_secret: res.client_secret,
        },
        client_secret: res.client_secret,
      },
      onSuccess: () => {
        window.location.replace('Payment Success Page');
      },
    });
  };

  return (
    <div className="airwallex-component">
      <h3>Custom button - Trigger popup with visible prop</h3>
      <button onClick={() => setPopupVisible(true)}>Custom Button</button>
      <Airwallex.Popup
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
        airwallexProps={options}
      />

      <h3>Custom button - Trigger popup with ref open method</h3>
      <button onClick={createOrder}>Custom Button</button>
      <Airwallex.Popup ref={popupRef} />
    </div>
  );
};

export default AirwallexComponent;
```

### Method 3: Trigger modal

Use custom button to call Airwallex.Modal component, display Airwallex payment form. After the user completes payment, the Airwallex payment component will callback the onSuccess method, and the business executes subsequent logic.

```typescript
import { useRef, useState } from 'react';
import { Airwallex, AirwallexModalRef } from 'pay-sdk-react';

const intentId = '***';
const clientSecret = '***';

const options = {
  type: 'fullFeaturedCard',
  initOptions: {
    env: 'demo',
    locale: 'en',
  },
  options: {
    currency: 'USD',
    intent: {
      id: intentId,
      client_secret: clientSecret,
    },
    client_secret: clientSecret,
  },
  onSuccess: () => {
    window.location.replace('Payment Success Page');
  },
} as const;

const AirwallexComponent = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const modalRef = useRef<AirwallexModalRef>(null);

  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    modalRef.current?.open({
      type: 'fullFeaturedCard',
      initOptions: {
        env: 'demo',
        locale: 'en',
      },
      options: {
        currency: res.currency,
        intent: {
          id: res.intentId,
          client_secret: res.client_secret,
        },
        client_secret: res.client_secret,
      },
      onSuccess: () => {
        window.location.replace('Payment Success Page');
      },
    });
  };

  return (
    <div className="airwallex-component">
      <h3>Custom button - Trigger modal with visible prop</h3>
      <button onClick={() => setModalVisible(true)}>Custom Button</button>
      <Airwallex.Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        airwallexProps={options}
      />

      <h3>Airwallex.button - Trigger modal with ref open method</h3>
      <button onClick={createOrder}>Custom Button</button>
      <Airwallex.Modal ref={modalRef} />
    </div>
  );
};

export default AirwallexComponent;
```

### Method 4: Custom integration

Import the Airwallex form component and customize the integration and display timing. After the user completes payment, the Airwallex payment component will callback the onSuccess method, and the business executes subsequent logic.

```typescript
import { Airwallex } from 'pay-sdk-react';

const intentId = '***';
const clientSecret = '***';

const options = {
  type: 'fullFeaturedCard',
  initOptions: {
    env: 'demo',
    locale: 'en',
  },
  options: {
    currency: 'USD',
    intent: {
      id: intentId,
      client_secret: clientSecret,
    },
    client_secret: clientSecret,
  },
  onSuccess: () => {
    window.location.replace('Payment Success Page');
  },
} as const;

const AirwallexComponent = () => {
  return (
    <div className="airwallex-component">
      <h3>Airwallex Form</h3>
      <Airwallex {...options} />
    </div>
  );
};

export default AirwallexComponent;
```

### Method 5: Airwallex.Button

Import the Pay Button, click to open a third-party payment link and show a waiting overlay. After the user completes payment, Airwallex will redirect to the business-specified result page.

```typescript
import { Airwallex } from 'pay-sdk-react';

const AirwallexComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { airwallexUrl: res.url };
  };

  return (
    <div className="airwallex-component">
      <h3>Airwallex.Button</h3>
      <Airwallex.Button payMode={'redirect'} createOrder={createOrder}>
        Airwallex Button
      </Airwallex.Button>
    </div>
  );
};

export default AirwallexComponent;
```

## PIX

Import payment components to use PIX payment (Brazilian instant payment system). After the user scans the PIX QR code and completes payment, the business backend will receive the payment notification.

### PC

#### Method 1: PayButton

Import the PayButton, click to trigger a modal displaying the PIX QR code. After the user scans the QR code to complete payment, the business backend will receive the payment notification.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const PixComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { pixCode: res.pixCode };
  };

  return (
    <div className="pix-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.PixPc} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default PixComponent;
```

#### Method 2: Pix.Button

Import Pix.Button, click to trigger a modal displaying the PIX QR code. After the user scans the QR code to complete payment, the business backend will receive the payment notification.

```typescript
import { Pix } from 'pay-sdk-react';

const PixComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { pixCode: res.pixCode };
  };

  return (
    <div className="pix-component">
      <h3>Pix.Button - modal</h3>
      <Pix.Button createOrder={createOrder}>PIX Button</Pix.Button>
    </div>
  );
};

export default PixComponent;
```

#### Method 3: Custom button

Use your own button, and call the modal component to display the QR code. After the user scans the QR code to complete payment, the business backend will receive the payment notification.

```typescript
import { useRef, useState } from 'react';
import { Pix, PixModalRef } from 'pay-sdk-react';

const pixCode = '00020126580014br.gov.bcb.pix...';

const PixComponent = () => {
  const modalRef = useRef<PixModalRef>(null);

  const [modalVisible, setModalVisible] = useState(false);

  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    modalRef.current?.open({ pixCode: res.pixCode });
  };

  return (
    <div className="pix-component">
      <h3>Custom Button - Trigger modal with visible prop</h3>
      <button onClick={() => setModalVisible(true)}>Custom Button</button>
      <Pix.Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        pixProps={{ pixCode }}
      />

      <h3>Custom Button - Trigger modal with ref open method</h3>
      <button onClick={() => createOrder()}>Custom Button</button>
      <Pix.Modal ref={modalRef} />
    </div>
  );
};

export default PixComponent;
```

#### Method 4: Custom integration

Directly import the QR code component and customize the integration and display timing. After the user scans the QR code to complete payment, the business backend will receive the payment notification.

```typescript
import { Pix } from 'pay-sdk-react';

const pixCode = '00020126580014br.gov.bcb.pix...';

const PixComponent = () => {
  return (
    <div className="pix-component">
      <h3>Pix Form - Custom integration</h3>
      <Pix pixCode={pixCode} />
    </div>
  );
};

export default PixComponent;
```

### H5

#### Method 1: PayButton

Import the PayButton, click to trigger a waiting modal (or overlay), auto-open the PIX payment link. After the user completes payment, the business backend will receive the payment notification.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const MPixComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { pixCode: res.pixCode };
  };

  return (
    <div className="m-pix-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.PixH5} createOrder={createOrder}>
        Pay Button
      </PayButton>
      <h3>PayButton - Mask</h3>
      <PayButton
        payMethod={PaymentMethod.PixH5}
        createOrder={createOrder}
        displayType="mask"
      >
        Pay Button
      </PayButton>
    </div>
  );
};

export default MPixComponent;
```

#### Method 2: MPix.Button

Import MPix.Button, click to trigger a waiting modal (or overlay), auto-open the PIX payment link. After the user completes payment, the business backend will receive the payment notification.

```typescript
import { MPixButton } from 'pay-sdk-react';

const pixCode = '00020126580014br.gov.bcb.pix...';

const MPixComponent = () => {
  return (
    <div className="m-pix-component">
      <h3>PIX Button - Modal</h3>
      <MPixButton displayType="modal" pixCode={pixCode}>
        PIX Button
      </MPixButton>
      <h3>PIX Button - Mask</h3>
      <MPixButton displayType="mask" pixCode={pixCode}>
        PIX Button
      </MPixButton>
    </div>
  );
};

export default MPixComponent;
```

## Payssion

Import payment components to use Payssion payment. After Payssion payment is completed, Payssion will redirect to the business-specified result page, and the redirect address is passed in when the business backend service calls the Payssion official payment order creation API.

### Method 1: PayButton

Import the PayButton, click to open a third-party payment link and show a waiting overlay. After the user completes payment, Payssion will redirect to the business-specified result page.

```typescript
import { PayButton, PaymentMethod } from 'pay-sdk-react';

const PayssionComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { payssionUrl: res.url };
  };

  return (
    <div className="payssion-component">
      <h3>PayButton - Basic Usage</h3>
      <PayButton payMethod={PaymentMethod.Payssion} createOrder={createOrder}>
        Pay Button
      </PayButton>

      <h3>Pay Button - Do not auto open third-party payment page</h3>
      <PayButton
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false }}
      >
        Pay Button
      </PayButton>
    </div>
  );
};

export default PayssionComponent;
```

### Method 2: PayssionButton

Import PayssionButton, click to open a third-party payment link and show a waiting overlay. After the user completes payment, Payssion will redirect to the business-specified result page.

```typescript
import { PayssionButton } from 'pay-sdk-react';

const PayssionComponent = () => {
  const createOrder = async () => {
    const res = await fetch('/create-order', {
      method: 'POST',
    });
    return { payssionUrl: res.url };
  };

  return (
    <div className="payssion-component">
      <h3>Payssion Button - Auto open third-party payment page - current tab</h3>
      <PayssionButton
        createOrder={createOrder}
        maskProps={{ openMode: 'replace' }}
      >
        Payssion Button
      </PayssionButton>

      <h3>PaypalButton - Do not auto open third-party payment page - new tab</h3>
      <PayssionButton
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false }}
      >
        Payssion Button
      </PayssionButton>

      <h3>PayssionButton - Do not auto open third-party payment page - current tab</h3>
      <PayssionButton
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false, openMode: 'href' }}
      >
        Payssion Button
      </PayssionButton>
    </div>
  );
};

export default PayssionComponent;
```

# Development and Maintenance

Read [AGENTS.md](./AGENTS.md) before maintaining this SDK. The [pay-sdk-development skill](./.agents/skills/pay-sdk-development/SKILL.md) describes the agent development and review workflow.

Changes should preserve compatibility with the existing public API and update both READMEs, the relevant Storybook scenarios, and version records. Use `@since` for the first supported version of a new public API and `@deprecated` with a replacement when an API is explicitly deprecated. Releases follow [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html).

## Payment execution extensions (1.2.0)

These extensions were introduced in version 1.2.0. New APIs and properties use `@since 1.2.0`.

Existing PC scan dialog exports `WechatModal`, `AlipayModal`, `Wechat.Modal`, and `Alipay.Modal` remain supported, along with `WechatModalRef` and `AlipayModalRef`. To configure the dialog built into a payment button, use `modalProps` on `WechatButton` or `AlipayButton`.

The SDK executes payment URLs, QR presentation, trusted payment HTML, Stripe embedded checkout, Airwallex embedded/hosted checkout, and associated loading, cancellation, errors, and resources. The application owns identity, region, available channels, order creation, subscription decisions, final order verification, and entitlements. Frontend `completed`, URL opening, window closure, and provider completion are distinct from a verified paid order.

### Entry points and compatibility

| API                                                                            | Behavior                                                                                                                                             | First supported        |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `useStripeCheckout`, `Stripe.CheckoutButton`, `StripeCheckoutButton`           | Execute a backend-created Checkout URL without a publishable key. Existing Stripe embedded components remain available                               | 1.2.0                  |
| `useAirwallexCheckout`, `Airwallex.CheckoutButton`, `AirwallexCheckoutButton`  | Execute a URL or official `@airwallex/components-sdk` hosted credentials. Existing embedded and URL APIs remain                                      | 1.2.0                  |
| `Paypal.SmartButton`, `PaypalSmartButton`, `Paypal.Provider`, `PaypalProvider` | Official PayPal React buttons and script provider. Existing `PaypalButton` and namespace `Paypal.Button` execute URLs                                | 1.2.0                  |
| PC button `executionOptions`                                                   | Opt-in managed **createOrder** flow for Wechat, Alipay, Pix, Stripe, Airwallex, PaypalButton, and PayssionButton. Omission preserves the legacy path | 1.2.0                  |
| QR, Pix action, Alipay appearance, Modal slots                                 | Optional presentation configuration, without application-specific channels or CDN mappings                                                           | 1.2.0                  |
| Modal `title: ReactNode`                                                       | Existing string titles continue working                                                                                                              | 1.2.0 (type extension) |

Hooks are named exports from `pay-sdk-react`, implemented under each provider's `hooks/` directory. Buttons share those hooks. A hook renders no DOM and never creates an order or opens checkout on mount. Import through the package root and declared CSS exports; internal `pay-sdk-react/es/...` paths are not public exports.

```tsx
import {
  useStripeCheckout,
  Stripe,
  Airwallex,
  OpenPayUrlMode,
} from 'pay-sdk-react';
import 'pay-sdk-react/css/index.css';

const Checkout = () => {
  const { openCheckout, closeCheckout, loading, error } = useStripeCheckout({
    redirectOptions: { openMode: OpenPayUrlMode.Href },
  });
  return (
    <>
      <button
        disabled={loading}
        onClick={() =>
          openCheckout(async (signal) => {
            const response = await fetch('/your-api/create-stripe-checkout', {
              method: 'POST',
              signal,
            });
            if (!response.ok) throw new Error('Unable to create checkout');
            const data = await response.json();
            return { url: data.checkoutUrl };
          })
        }
      >
        Continue to payment
      </button>
      <button onClick={closeCheckout}>Cancel frontend execution</button>
      {error ? <span>{error.code}</span> : null}
    </>
  );
};

<Stripe.CheckoutButton
  url={checkoutUrl}
  redirectOptions={{ openMode: OpenPayUrlMode.Href }}
/>;
<Airwallex.CheckoutButton
  initOptions={{ env: 'demo' }}
  target={{
    checkout: {
      mode: 'payment',
      intent_id: paymentIntentId,
      client_secret: clientSecret,
      currency: 'USD',
      successUrl: returnUrl,
    },
  }}
/>;
```

The caller supplies valid backend-created parameters matching the provider session mode. For Airwallex recurring checkout, pass `mode:'recurring'`, `customer_id`, `client_secret`, `currency`, and supported `recurringOptions`. The SDK passes the official options through without creating subscription plans. Keep SDK environment and initialization configuration consistent across the page.

### Checkout and shared execution API

All additions below first appear in **1.2.0**. Properties are optional unless marked required.

| API                             | Type                                                               | Required / default    | Meaning                                                                                                                                            |
| ------------------------------- | ------------------------------------------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `openCheckout(source)`          | `CheckoutSource<T> => Promise<PaymentExecutionResult>`             | Source required       | Stripe accepts `{url}`; Airwallex accepts exclusive `{url}` or `{checkout}`. A factory receives AbortSignal and returns a target, Promise, or null |
| `closeCheckout()`               | `() => void`                                                       | —                     | Cancel pending execution and close the owned window                                                                                                |
| `cancel()`                      | `() => void`                                                       | —                     | Cancel frontend work without closing an already-open window or cancelling a business order                                                         |
| `loading / status / error`      | `boolean / PaymentExecutionStatus / PaymentExecutionError or null` | `false / Idle / null` | Instance execution state. Errors omit raw credentials and payment HTML                                                                             |
| Result `status / value / error` | State / optional value / optional error                            | Status required       | Idle, Pending, Completed, Cancelled, Failed describe frontend stages. Checkout does not return business payment success                            |
| `beforePay`                     | `() => boolean or Promise<boolean>`                                | Continue              | false stops execution before createOrder                                                                                                           |
| `onLoadingChange`               | `(loading:boolean)=>void`                                          | None                  | Covers validation, target creation, initialization and redirect invocation, not subsequent payment waiting                                         |
| `onPaymentError`                | `(error:PaymentExecutionError)=>void`                              | None                  | Same failure as the returned Failed result; execution errors are returned rather than thrown                                                       |
| `onCancel`                      | `()=>void`                                                         | None                  | Explicit cancellation, beforePay false or null source; unmount cleans up silently                                                                  |
| `redirectOptions`               | `PaymentRedirectOptions`                                           | See below             | URL opening and window configuration; not used to control official hosted credentials                                                              |
| Airwallex `initOptions`         | `Omit<SDKOptions,'enabledElements'>`                               | Official defaults     | SDK enables payments; explicitly choose the environment when possible                                                                              |
| Stripe button `url`             | `string`                                                           | None                  | Direct HTTP(S) URL, or use createOrder                                                                                                             |
| Airwallex button `target`       | `AirwallexCheckoutTarget`                                          | None                  | Direct URL or hosted credentials, or use createOrder                                                                                               |
| Both buttons `createOrder`      | `(signal)=>Promise<T or null>`                                     | None                  | Runs on click, takes precedence over url/target. Base Button disabled/loading/children props also work                                             |

A duplicate call while pending returns Pending without creating another order. Cancellation/unmount aborts the signal and ignores late results. Whether the business request stops depends on the caller using that signal. Cancellation updates state immediately; a business Promise ignoring abort must still settle itself. The SDK cannot undo an order or a provider charge. Consumer callbacks should not throw.

Error codes are InvalidParameters, BrowserUnavailable, WindowBlocked, InitializationFailed, and ExecutionFailed. Retry by invoking again. URLs allow HTTP(S), including relative URLs; use the existing H5 components for native app protocols.

| Redirect field                | Type                            | Default                                  | Meaning (all 1.2.0)                                                                                                                                      |
| ----------------------------- | ------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `openMode`                    | `OpenPayUrlMode`                | Href                                     | URL supports Href / Replace / Window. Official Airwallex credential checkout only supports current-page navigation; other modes return a parameter error |
| `windowName / windowFeatures` | `string`                        | Isolated instance name / browser default | Window mode; manually sharing a name may cause browser window reuse                                                                                      |
| `closeWindowOnUnmount`        | `boolean`                       | true                                     | Close only the owned window; false leaves it open                                                                                                        |
| `onOpen`                      | `(url:string)=>void`            | None                                     | URL opening was invoked, not payment success. Not emitted for credential checkout                                                                        |
| `onWindowClose`               | `()=>void`                      | None                                     | User window closure detected by polling; explicit close/unmount does not emit it                                                                         |
| `allowedMessageOrigins`       | `string[]`                      | None                                     | Required together with messageValidator to receive messages                                                                                              |
| `messageValidator`            | `(event:MessageEvent)=>boolean` | None                                     | After source/origin checks, validate the current order/nonce, rather than a static success string                                                        |
| `onMessage`                   | `(event:MessageEvent)=>void`    | None                                     | Trusted message from the owned window passing validation; still verify the order on the backend                                                          |

Browsers may block new windows, particularly after slow asynchronous order creation. Handle WindowBlocked and offer current-page retry. Ordinary rerenders do not reopen windows; opening again first closes the owned window. Current-page navigation cannot observe the subsequent provider interface.

### QR, HTML, Modal and method presentation

Every addition in this table is optional and first supported in **1.2.0**. Omitted configuration retains legacy defaults.

| Property                              | Type                 | Default          | Meaning                                                                                                                                      |
| ------------------------------------- | -------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Wechat / Pix `qrProps`                | PaymentQrAppearance  | None             | size:number, overlay:ReactNode, loadingContent/errorContent:ReactNode, onQrReady:(imageUrl)=>void, onQrError:()=>void, all optional          |
| QR `classNames / styles`              | Slot maps            | None             | root/container/image/tip/overlay. size is square; the caller sizes overlays to preserve scannability                                         |
| Pix `showCode`                        | boolean              | false            | Show the full code. Existing showCopyButton controls only the copy button                                                                    |
| Pix `copyText / copiedText`           | ReactNode            | Legacy labels    | Before/after copy content; may contain translated text                                                                                       |
| Pix `onCopy / onCopyError`            | ()=>void             | None             | Copy outcome; failed fallback does not report success and temporary DOM is removed                                                           |
| Pix `confirmText / onConfirm`         | ReactNode / ()=>void | None             | Providing confirmText shows an action; callback expresses user intent only                                                                   |
| Pix `actionClassNames / actionStyles` | Slot maps            | None             | code/copy/confirm                                                                                                                            |
| Alipay `classNames / styles`          | Slot maps            | None             | root/iframe/tip; override legacy wrapperStyle/iframeStyle. Cannot style provider iframe internals                                            |
| Alipay `loadingContent`               | ReactNode            | Legacy spinner   | When configured, new HTML restarts loading until iframe load                                                                                 |
| Alipay `onFrameLoad / onFrameError`   | ()=>void             | None             | Browser-observable load/error, not payment outcome; cross-origin observability is limited                                                    |
| Modal `title`                         | ReactNode            | Legacy default   | String or rich title; string consumers need no migration                                                                                     |
| Modal `classNames / styles`           | Slot maps            | None             | root/mask/content/close/icon/title/description/body/footer; styles merge after style/contentStyle                                            |
| Modal `closeIcon / closeLabel`        | ReactNode / string   | × / 关闭         | Close content and accessible name; showClose still applies                                                                                   |
| Payssion `children`                   | ReactNode            | Payssion content | Pass the complete button content. Explicit null, an empty string, and 0 are rendered as supplied. Set the mask title with `maskProps.title`. |

```tsx
import { Wechat, Pix, PayssionButton } from 'pay-sdk-react';
<Wechat.Button
  modalProps={{
    title: <strong>Scan with WeChat Pay</strong>,
    styles: { content: { width: 420 }, title: { color: '#1677ff' } },
    wechatProps: {
      wechatUrl: code,
      qrProps: { size: 220, overlay: <BrandIcon /> },
    },
  }}
/>;
<Pix
  pixCode={pixCode}
  showCode
  copyText="Copy code"
  copiedText="Copied"
  confirmText="Check order"
  onConfirm={checkBusinessOrder}
  qrProps={{ size: 220 }}
/>;
<PayssionButton payssionUrl={paymentUrl} maskProps={{ title: 'OXXO' }}>
  <img src={logoUrl} alt="" width={80} height={24} />
  Pay with OXXO
</PayssionButton>;
```

`executionOptions` enhances only async createOrder on legacy PC buttons: synchronous duplicate-call lock, loading, ignored late results, error notification, and retry. It does not replace legacy PayMask window handling; use Checkout hooks for the new URL window lifecycle. Existing closeModal/closePopup/closePayment refs also cancel pending creation. Direct parameters/ref paths without createOrder remain legacy, so beforePay does not intercept them. Managed onClick runs first and preventDefault stops creation; omission retains the old callback order.

### Embedded events and official PayPal buttons

All new fields below first appear in **1.2.0**.

| Property                                                                                | Type                            | Required / default | Meaning                                                                                                         |
| --------------------------------------------------------------------------------------- | ------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------- |
| Stripe checkoutEvents `onInitialized / onInitializationError`                           | ()=>void                        | None               | Stripe.js initialized/failed, not iframe visibility                                                             |
| Stripe checkoutEvents `onComplete`                                                      | ()=>void                        | None               | Official EmbeddedCheckout completion, not backend verification                                                  |
| Stripe `instanceKey`                                                                    | string                          | None               | Explicitly replace the Provider session; change alongside clientSecret                                          |
| Stripe Modal/Popup `closeOnComplete`                                                    | boolean                         | false              | Request close on completion; controlled visible remains caller-owned                                            |
| Airwallex `instanceOptions`                                                             | {containerId?:string}           | None               | Pass {} to opt into isolated DOM mounting, listeners and unmount cleanup; omission retains legacy behavior      |
| Airwallex Modal/Popup `closeOnSuccess / closeOnError`                                   | boolean                         | true / true        | Control automatic closure of uncontrolled overlays; controlled consumers update visible from onSuccess/onError  |
| PayPal `scriptOptions`                                                                  | Official ScriptProvider options | None               | Local Provider if supplied; otherwise an outer Paypal.Provider is required. Prefer one shared Provider per page |
| PayPal `loadingContent / errorContent`                                                  | ReactNode                       | Official behavior  | Script-loading/failure presentation                                                                             |
| PayPal `onScriptError`                                                                  | ()=>void                        | None               | Script failure, distinct from PayPalButtons onError                                                             |
| Official createOrder/createSubscription/onApprove/onCancel/onError/style/disabled, etc. | Official PayPalButtonsProps     | Official defaults  | Passed through; caller handles creation, capture, approval and subscription confirmation. No automatic capture  |

```tsx
import { Paypal } from 'pay-sdk-react';
<Paypal.Provider options={{ clientId: paypalClientId, currency: 'USD' }}>
  <Paypal.SmartButton
    createOrder={createPaypalOrder}
    onApprove={approveAndConfirmOrder}
    onCancel={onUserCancel}
    onError={showExecutionError}
  />
</Paypal.Provider>;
```

Subscription buttons require official vault/intent configuration and createSubscription; do not mix order and subscription session modes.

### Storybook and verification

Payment examples are organized under `Components/{provider}/{entry}`, including the existing PC/H5 paths and the new Checkout and SmartButton entries. See the [parameter and scenario matrix](./docs/payment-storybook-matrix.md) and [machine-checkable inventory](./docs/payment-storybook-coverage.json). Storybook uses local provider, window, QR and clipboard fixtures; published SDK builds use the real implementations.

- `pnpm test`: Vitest/jsdom regression including duplicate calls, cancellation/unmount, trusted messages, blocked windows, StrictMode, independent instances and presentation compatibility.
- `pnpm run test-storybook --url http://localhost:6006`: run sdk-test browser stories against an already-started Storybook. Does not start the server.
- `pnpm run build-storybook`: build examples; does not prove play execution or real payments.
- [Scenario verification matrix](./docs/checkout-verification.md) records native browser and provider sandbox boundaries.

The browser runner uses Playwright-managed Chromium by default. Set `PAY_SDK_CHROMIUM_PATH=/absolute/path/to/chromium` to reuse an installed executable without editing repository configuration.

After building, run `pnpm run test:package` to verify the CommonJS entry, SSR rendering, new namespaces, browser UMD without Node globals, declaration files and CSS. It does not create orders.

`scriptOptions` configures official script initialization. When changing clientId, currency or intent, explicitly change the component/Provider key or use the official shared Provider resetOptions action; ordinary rerendering does not promise script reloading.

### Storybook organization and maintenance

Under `components/shared/`, `enums/payment.ts` contains payment enums, while `entitys/payment.ts` contains shared types and the payment execution error class. Applications import the public names from the package root.

Public API JSDoc uses multiline blocks: `/**` and `*/` each occupy their own line, and tags such as `@zh`, `@en` and `@since` appear on separate lines above the documented declaration or field. Formatting preserves existing descriptions and introduction versions without changing types, defaults or execution behavior.

Every story has an explicit display name in the form “category｜specific scenario”, adding parameter source, PC/H5 branch, Modal/Popup/Mask or the behavior under verification when needed. For example, “基础｜支付宝 H5｜直接传入表单｜确认弹窗” identifies direct HTML input, while “异步｜受管理下单慢响应与重复点击锁” identifies managed slow-order behavior. Basic demonstrations and automated regression cases are distinguished without numbered suffixes. Display names change; existing story IDs, links and execution behavior stay stable. The naming check covers all 529 stories and validates registered names against the inventory. See the [naming rules and examples](./docs/payment-storybook-matrix.md#场景命名).

New parameter cases for existing Button, Form, Modal and Popup entries live beside those entries. New execution APIs appear under `Components/Stripe/CheckoutButton`, `Components/Stripe/CheckoutHook`, the corresponding Airwallex entries, and `Components/Paypal/SmartButton`. Eight Payssion examples pass button labels and illustrative images through children, with sizes and styles set by the caller.

- `pnpm run typecheck:stories`: type-check every story and demo helper.
- `pnpm run test:story-coverage`: validate registration, classification, explicit play functions, PaymentMethod boundaries, Airwallex Element types and SDK field-signature changes.
- `pnpm run test-storybook --url http://localhost:6006`: execute all sdk-test cases against a maintainer-started Storybook.
- Optionally set `PAY_SDK_STORY_FILES='Pix.stories.tsx;Wechat.stories.tsx'` for focused debugging; omit it to run the complete inventory.

Coverage follows implemented SDK branches, business parameters, defaults/customization, asynchronous states and owned resources. It does not enumerate arbitrary provider options, CSS values or merchant environments. Render-only galleries, interaction assertions, native pointer checks and sandbox payments are reported separately.
