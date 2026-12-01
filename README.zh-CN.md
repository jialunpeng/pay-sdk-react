<div align="center">

[English](./README.md) | 简体中文

</div>

# 特征

## 全面

支持支付宝、微信、PayPal、Stripe、Payssion、空中云汇（Airwallex）、PIX（巴西即时支付）等主流支付方式，覆盖绝大部分业务场景。

## 跨端适配

H5、PC、App跨端 场景均可用，适配多端，满足多样化业务需求。

## TypeScript 友好

所有组件均由 TypeScript 编写，类型安全，开发体验优秀。

## 多种承接形式

支持支付按钮、弹窗、二维码、表单、popup、modal、蒙层等多种支付承接方式，灵活组合，满足不同业务场景。

# 安装

[npm package](https://www.npmjs.com/package/pay-sdk-react)

```shell
# 使用 npm
npm install pay-sdk-react

# 使用 yarn
yarn add pay-sdk-react

# 使用 pnpm
pnpm add pay-sdk-react
```

## 示例

### 基础使用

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

### 按需加载

使用 babel-plugin-import

#### 1. 安装

```shell
npm i babel-plugin-import -D
```

#### 2. 添加配置：组件和样式的按需加载

在 babel 配置中加入：

```js
plugins: [
  [
    'babel-plugin-import',
    {
      libraryName: 'pay-sdk-react',
      libraryDirectory: 'es',
      camel2DashComponentName: false,
      style: true, // 样式按需加载
    },
  ],
];
```

# 支付场景与用法

## 支付宝

### PC 端

#### 方式一：使用 PayButton

引入 PayButton 按钮，点击唤起支付弹窗，展示支付宝二维码。用户扫码完成支付后，支付宝会通知业务后端支付结果。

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
      <h3>PayButton-基础用法</h3>
      <PayButton payMethod={PaymentMethod.AlipayPc} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default AlipayComponent;
```

#### 方式二：Alipay.Button

引入 Alipay，Alipay.Button 点击唤起支付弹窗，展示支付宝二维码。用户扫码完成支付后，支付宝会通知业务后端支付结果。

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

#### 方式三：按钮样式与弹窗配置

使用 `Alipay.Button`，通过 `children`、`className`、`style` 定制按钮，通过 `modalProps` 配置内置扫码弹窗。可通过按钮 ref 的 `openModal` / `closeModal` 主动开关。

如果业务已有自定义触发器，可继续使用 `Alipay.Modal` 或直接导入 `AlipayModal`，通过 `visible` 或 ref 控制打开与关闭。

#### 方式四：自定义承接

直接引入二维码组件，自定义承接方式&展示时机。用户扫码完成支付后，支付宝会通知业务后端支付结果。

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

### H5 端

#### 方式一：PayButton

引入支付按钮，点击唤起等待支付弹窗（或蒙层），自动提交 iframe 表单唤起支付宝 App，无 App 时跳转浏览器。用户完成支付后，支付宝会通知业务后端支付结果。等待结果承接：支持弹窗和蒙层两种方式。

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
      <h3>PayButton-基础用法</h3>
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

#### 方式二：MAlipay.Button

引入 MAlipay.Button 按钮，点击唤起等待支付弹窗（或蒙层），自动提交 iframe 表单唤起支付宝 App，无 App 时跳转浏览器。用户完成支付后，支付宝会通知业务后端支付结果。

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

#### 方式三：自定义表单

引入 MAlipay 表单组件，自定义触发表单时机。用户完成支付后，支付宝会通知业务后端支付结果。

```typescript
import { MAlipay } from "pay-sdk-react";

const formHtml = "";

const MAlipayComponent = () => {

  return (
    <div className="yfm-m-alipay-component">
      <h3>Alipay 表单</h3>
      <MAlipay formHtml={formHtml} />
    </div>
  );
};

export default MAlipayComponent;
```

## 微信

### PC 端

#### 方式一：PayButton

引入支付按钮，点击唤起支付弹窗，展示微信二维码。用户扫码完成支付后，微信会通知业务后端支付结果。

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
      <h3>PayButton-基础用法</h3>
      <PayButton payMethod={PaymentMethod.WechatPc} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default WechatComponent;
```

#### 方式二：Wechat.Button

引入 Wechat.Button 按钮，点击唤起支付弹窗，展示微信二维码。用户扫码完成支付后，微信会通知业务后端支付结果。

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

#### 方式三：按钮样式与弹窗配置

使用 `Wechat.Button`，通过 `children`、`className`、`style` 定制按钮，通过 `modalProps` 配置内置扫码弹窗。可通过按钮 ref 的 `openModal` / `closeModal` 主动开关。

如果业务已有自定义触发器，可继续使用 `Wechat.Modal` 或直接导入 `WechatModal`，通过 `visible` 或 ref 控制打开与关闭。

#### 方式四：自定义承接

直接引入二维码组件，自定义承接和唤起方式。用户扫码完成支付后，微信会通知业务后端支付结果。

```typescript
import { Wechat } from 'pay-sdk-react';

const wechatUrl = 'weixin://wxpay/...';

const WechatComponent = () => {
  return (
    <div className="wechat-component">
      <h3>直接使用 Wechat - 用户自定义承接方式&展示时机</h3>
      <Wechat wechatUrl={wechatUrl} />
    </div>
  );
};

export default WechatComponent;
```

### H5 端

#### 方式一：PayButton

引入支付按钮，点击唤起等待支付弹窗（或蒙层），自动打开微信支付链接，微信内浏览器自动唤起支付。用户完成支付后，微信会通知业务后端支付结果。等待结果承接：支持弹窗和蒙层两种方式。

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
      <h3>PayButton - 基础用法</h3>
      <PayButton payMethod={PaymentMethod.WechatH5} createOrder={createOrder}>
        Pay Button
      </PayButton>
      <h3>PayButton - mask</h3>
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

#### 方式二：MWechatButton

引入 MWechatButton 按钮，点击唤起等待支付弹窗（或蒙层），自动打开微信支付链接，微信内浏览器自动唤起支付。用户完成支付后，微信会通知业务后端支付结果。

```typescript
import { MWechatButton } from 'pay-sdk-react';

const wechatUrl = 'https://wx.tenpay.com/cgi-bin/mmpayweb-bin/checkmweb?...';

const MWechatComponent = () => {
  return (
    <div className="m-wechat-component">
      <h3>wechat Button - modal</h3>
      <MWechatButton displayType={'modal'} modalProps={{ payUrl: wechatUrl }}>
        Wechat Button
      </MWechatButton>
    </div>
  );
};

export default MWechatComponent;
```

## PayPal

引入支付按钮，点击唤起支付，自动打开 PayPal 支付链接，同时展示等待支付结果蒙层。PayPal 支付完成后，PayPal 官方会重定向到业务指定的结果页面，重定向地址由业务后端服务调用 PayPal 官方创建支付订单 API 时传入。

### 方式一：PayButton

引入支付按钮，点击唤起支付，自动打开 PayPal 支付链接，同时展示等待支付结果蒙层。用户完成支付后，PayPal 会重定向到业务指定的结果页面。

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
      <h3>PayButton-基础用法</h3>
      <PayButton payMethod={PaymentMethod.PaypalH5} createOrder={createOrder}>
        Pay Button
      </PayButton>

      <h3>PaypalButton - 不自动打开第三方支付页面 - 新tab</h3>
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

### 方式二：PaypalButton

引入 PaypalButton 按钮，点击唤起支付，自动打开 PayPal 支付链接，同时展示等待支付结果蒙层。用户完成支付后，PayPal 会重定向到业务指定的结果页面。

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
      <h3>PaypalButton - 自动打开第三方支付页面 - 当前tab</h3>
      <PaypalButton
        createOrder={createOrder}
        maskProps={{ openMode: 'replace' }}
      >
        Paypal Button
      </PaypalButton>

      <h3>PaypalButton - 不自动打开第三方支付页面 - 新tab</h3>
      <PaypalButton
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false }}
      >
        Paypal Button
      </PaypalButton>

      <h3>Paypal Button - 不自动打开第三方支付页面 - 当前tab</h3>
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

引入支付组件，使用 Stripe 支付。Stripe 支付完成后，Stripe 官方会重定向到业务指定的结果页面，重定向地址由业务后端服务调用 Stripe 官方创建支付订单 API 时传入。

### 方式一：PayButton

引入支付按钮，点击唤起支付 modal 或 popup，展示 Stripe 支付表单。用户完成支付后，Stripe 会重定向到业务指定的结果页面。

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
      <h3>PayButton-基础用法</h3>
      <PayButton payMethod={PaymentMethod.StripeH5} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default StripeComponent;
```

### 方式二：Stripe.Button

引入 Stripe.Button 按钮，点击唤起支付 modal 或 popup，展示 Stripe 支付表单。用户完成支付后，Stripe 会重定向到业务指定的结果页面。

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

### 方式三：自定义唤起 popup - 推荐 移动端 使用

使用自定义按钮，调用 Stripe.Popup 组件，展示 Stripe 支付表单。用户完成支付后，Stripe 会重定向到业务指定的结果页面。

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
      <h3>自定义 button-visible 参数唤起 popup</h3>
      <button onClick={() => setPopupVisible(true)}>自定义 button</button>
      <Stripe.Popup
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
        stripeProps={options}
      />
      <h3>自定义 button-ref open 方法唤起 popup</h3>
      <button onClick={() => createOrder()}>自定义 button</button>
      <Stripe.Popup ref={popupRef} />
    </div>
  );
};

export default StripeComponent;
```

### 方式四：自定义唤起 modal - 推荐 PC 端使用

使用自定义按钮，调用 Stripe.Modal 组件，展示 Stripe 支付表单。用户完成支付后，Stripe 会重定向到业务指定的结果页面。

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
      <h3>自定义 button-visible 参数唤起 modal</h3>
      <button onClick={() => setModalVisible(true)}>自定义 button</button>
      <Stripe.Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        stripeProps={options}
      />

      <h3>自定义 button-ref open 方法唤起 modal</h3>
      <button onClick={createOrder}>自定义 button</button>
      <Stripe.Modal ref={modalRef} />
    </div>
  );
};

export default StripeComponent;
```

### 方式五：Stripe 表单

引入 Stripe 表单组件，自定义承接和展示时机。用户完成支付后，Stripe 会重定向到业务指定的结果页面。

```typescript
import { Stripe } from 'pay-sdk-react';

const options = {
  stripeKey: '***',
  clientSecret: '***',
} as const;

const StripeComponent = () => {
  return (
    <div className="stripe-component">
      <h3>Stripe表单</h3>
      <Stripe {...options} />
    </div>
  );
};

export default StripeComponent;
```

## 空中云汇（Airwallex）

引入支付组件，使用空中云汇支付。空中云汇支付完成后，空中云汇支付组件会回调 onSuccess 方法，业务执行后续逻辑。

### 方式一：PayButton

引入支付按钮，点击唤起 popup 承接表单（推荐移动端），PC 端推荐唤起 modal。用户完成支付后，空中云汇支付组件会回调 onSuccess 方法，业务执行后续逻辑。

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
        window.location.replace('支付成功结果页');
      },
    };
  };

  return (
    <div className="airwallex-component">
      <h3>PayButton-基础用法</h3>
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

### 方式二：自定义唤起 popup

使用自定义按钮，调用 Airwallex.Popup 组件，展示空中云汇支付表单。用户完成支付后，空中云汇支付组件会回调 onSuccess 方法，业务执行后续逻辑。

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
    window.location.replace('支付成功结果页');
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
        window.location.replace('支付成功结果页');
      },
    });
  };

  return (
    <div className="airwallex-component">
      <h3>自定义 button - visible 参数唤起 popup</h3>
      <button onClick={() => setPopupVisible(true)}>自定义 button</button>
      <Airwallex.Popup
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
        airwallexProps={options}
      />

      <h3>自定义 button - ref open 方法唤起 popup</h3>
      <button onClick={createOrder}>自定义 button</button>
      <Airwallex.Popup ref={popupRef} />
    </div>
  );
};

export default AirwallexComponent;
```

### 方式三：唤起 modal

使用自定义按钮，调用 Airwallex.Modal 组件，展示空中云汇支付表单。用户完成支付后，空中云汇支付组件会回调 onSuccess 方法，业务执行后续逻辑。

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
    window.location.replace('支付成功结果页');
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
        window.location.replace('支付成功结果页');
      },
    });
  };

  return (
    <div className="airwallex-component">
      <h3>自定义 button-visible 参数唤起 modal</h3>
      <button onClick={() => setModalVisible(true)}>自定义 button</button>
      <Airwallex.Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        airwallexProps={options}
      />

      <h3>Airwallex.button - ref open 方法唤起 modal</h3>
      <button onClick={createOrder}>自定义button</button>
      <Airwallex.Modal ref={modalRef} />
    </div>
  );
};

export default AirwallexComponent;
```

### 方式四：自定义承接

引入 Airwallex 表单组件，自定义承接和展示时机。用户完成支付后，空中云汇支付组件会回调 onSuccess 方法，业务执行后续逻辑。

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
    window.location.replace('支付成功结果页');
  },
} as const;

const AirwallexComponent = () => {
  return (
    <div className="airwallex-component">
      <h3>Airwallex表单</h3>
      <Airwallex {...options} />
    </div>
  );
};

export default AirwallexComponent;
```

### 方式五：Airwallex.Button

引入支付按钮，点击打开第三方支付链接，同时唤起等待支付结果蒙层。用户完成支付后，空中云汇会重定向到业务指定的结果页面。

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

## PIX（巴西即时支付）

引入支付组件，使用 PIX 巴西即时支付。用户扫码完成支付后，业务后端会收到支付通知。

### PC 端

#### 方式一：PayButton

引入 PayButton 按钮，点击唤起支付弹窗，展示 PIX 二维码。用户扫码完成支付后，业务后端会收到支付通知。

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
      <h3>PayButton-基础用法</h3>
      <PayButton payMethod={PaymentMethod.PixPc} createOrder={createOrder}>
        Pay Button
      </PayButton>
    </div>
  );
};

export default PixComponent;
```

#### 方式二：Pix.Button

引入 Pix.Button，点击唤起支付弹窗，展示 PIX 二维码。用户扫码完成支付后，业务后端会收到支付通知。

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

#### 方式三：自定义按钮

使用自定义按钮，调用支付弹窗组件，展示 PIX 二维码。用户扫码完成支付后，业务后端会收到支付通知。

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
      <h3>自定义 Button - visible 参数唤起 modal</h3>
      <button onClick={() => setModalVisible(true)}>自定义 Button</button>
      <Pix.Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        pixProps={{ pixCode }}
      />

      <h3>自定义 Button - ref open 方法唤起 modal</h3>
      <button onClick={() => createOrder()}>自定义 Button</button>
      <Pix.Modal ref={modalRef} />
    </div>
  );
};

export default PixComponent;
```

#### 方式四：自定义承接

直接引入 PIX 二维码组件，自定义承接方式&展示时机。用户扫码完成支付后，业务后端会收到支付通知。

```typescript
import { Pix } from 'pay-sdk-react';

const pixCode = '00020126580014br.gov.bcb.pix...';

const PixComponent = () => {
  return (
    <div className="pix-component">
      <h3>Pix 表单 - 自定义承接</h3>
      <Pix pixCode={pixCode} />
    </div>
  );
};

export default PixComponent;
```

### H5 端

#### 方式一：PayButton

引入支付按钮，点击唤起等待支付弹窗（或蒙层），自动打开 PIX 支付链接。用户完成支付后，业务后端会收到支付通知。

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
      <h3>PayButton - 基础用法</h3>
      <PayButton payMethod={PaymentMethod.PixH5} createOrder={createOrder}>
        Pay Button
      </PayButton>
      <h3>PayButton - mask</h3>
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

#### 方式二：MPix.Button

引入 MPix.Button 按钮，点击唤起等待支付弹窗（或蒙层），自动打开 PIX 支付链接。用户完成支付后，业务后端会收到支付通知。

```typescript
import { MPixButton } from 'pay-sdk-react';

const pixCode = '00020126580014br.gov.bcb.pix...';

const MPixComponent = () => {
  return (
    <div className="m-pix-component">
      <h3>PIX Button - modal</h3>
      <MPixButton displayType="modal" pixCode={pixCode}>
        PIX Button
      </MPixButton>
      <h3>PIX Button - mask</h3>
      <MPixButton displayType="mask" pixCode={pixCode}>
        PIX Button
      </MPixButton>
    </div>
  );
};

export default MPixComponent;
```

## Payssion

引入支付组件，使用 Payssion 支付。Payssion 支付完成后，Payssion 官方会重定向到业务指定的结果页面，重定向地址由业务后端服务调用 Payssion 官方创建支付订单 API 时传入。

### 方式一：PayButton

引入支付按钮，点击打开第三方支付链接，同时唤起等待支付结果蒙层。用户完成支付后，Payssion 会重定向到业务指定的结果页面。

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
      <h3>PayButton-基础用法</h3>
      <PayButton payMethod={PaymentMethod.Payssion} createOrder={createOrder}>
        Pay Button
      </PayButton>

      <h3>Pay Button - 不自动打开第三方支付页面</h3>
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

### 方式二：PayssionButton

引入 PayssionButton 按钮，点击打开第三方支付链接，同时唤起等待支付结果蒙层。用户完成支付后，Payssion 会重定向到业务指定的结果页面。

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
      <h3>Payssion Button - 自动打开第三方支付页面 - 当前tab</h3>
      <PayssionButton
        createOrder={createOrder}
        maskProps={{ openMode: 'replace' }}
      >
        Payssion Button
      </PayssionButton>

      <h3>PaypalButton - 不自动打开第三方支付页面 - 新tab</h3>
      <PayssionButton
        createOrder={createOrder}
        maskProps={{ autoOpenWindow: false }}
      >
        Payssion Button
      </PayssionButton>

      <h3>PayssionButton - 不自动打开第三方支付页面 - 当前tab</h3>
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

# 开发与维护规范

维护本 SDK 前请阅读 [AGENTS.md](./AGENTS.md)。Agent 开发与评审流程见 [pay-sdk-development Skill](./.agents/skills/pay-sdk-development/SKILL.md)。

所有变更应保持现有公开 API 的兼容性，并同步维护中英文 README、对应 Storybook 场景和版本记录。新增公开 API 使用 `@since` 记录首次支持版本；明确弃用时使用 `@deprecated` 说明替代方案。版本遵循 [SemVer 2.0.0](https://semver.org/spec/v2.0.0.html)。

## 支付执行扩展（1.2.0）

本节扩展在 1.2.0 引入。新 API 与属性使用 `@since 1.2.0` 记录。

原 PC 扫码入口 `WechatModal`、`AlipayModal`、`Wechat.Modal` 和 `Alipay.Modal`，以及 `WechatModalRef`、`AlipayModalRef` 类型继续可用。也可以通过 `WechatButton` 或 `AlipayButton` 的 `modalProps` 配置按钮内置弹窗。

SDK 执行跳转、二维码、可信支付 HTML、Stripe 内嵌、Airwallex 内嵌／托管，以及对应的加载、取消、错误和资源清理。地区身份、可用渠道、创建订单、一次性／订阅业务选择、最终支付状态和权益由调用方负责。`completed`、`onOpen`、第三方 `onComplete` 与窗口关闭均不能代替后端订单确认。

### 新入口与兼容关系

| 入口／属性                                                                     | 能力与兼容关系                                                                                                                         | 首次支持          |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `useStripeCheckout`、`Stripe.CheckoutButton`、`StripeCheckoutButton`           | 使用业务后端返回的 Checkout URL；不需要 Stripe 公钥。旧 `Stripe` / `Stripe.Button` 继续使用 EmbeddedCheckout                           | 1.2.0             |
| `useAirwallexCheckout`、`Airwallex.CheckoutButton`、`AirwallexCheckoutButton`  | URL 跳转，或使用官方 `@airwallex/components-sdk` 凭证执行托管 Checkout。旧内嵌组件与 URL 按钮保留                                      | 1.2.0             |
| `Paypal.SmartButton`、`PaypalSmartButton`、`Paypal.Provider`、`PaypalProvider` | 封装官方 React PayPal Buttons / ScriptProvider。旧 `PaypalButton` 以及新增命名空间中的 `Paypal.Button` 继续按 URL 执行                 | 1.2.0             |
| 七种 PC 按钮的 `executionOptions`                                              | 显式启用受管理的 **createOrder** 流程；不传保持旧执行分支。适用于 Wechat、Alipay、Pix、Stripe、Airwallex、PaypalButton、PayssionButton | 1.2.0             |
| `Wechat.qrProps`、`Pix.qrProps`、Pix 操作属性、Alipay 区域配置                 | 可选展示配置，不内置业务渠道、Logo 地址或国际化框架                                                                                    | 1.2.0             |
| `PayModalProps.title` 扩展为 `ReactNode`                                       | 原字符串标题继续有效；Wechat / Alipay / Pix / Stripe / Airwallex 的 Modal 透传公共弹窗属性                                             | 1.2.0（类型扩展） |

Hook 通过主入口 named export，模块内部实现位于 `components/Stripe/hooks/` 和 `components/Airwallex/hooks/`；按钮复用同一 Hook。Hook 本身不渲染 DOM，也不在挂载时自动下单或跳转。公开导入只使用 `pay-sdk-react` 及 exports 中声明的 CSS 入口，不使用 `pay-sdk-react/es/...` 内部路径。

```tsx
import {
  useStripeCheckout,
  Stripe,
  Airwallex,
  OpenPayUrlMode,
} from 'pay-sdk-react';
import 'pay-sdk-react/css/index.css';

// 业务自备按钮：Hook 不占页面位置。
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
        前往支付
      </button>
      <button onClick={closeCheckout}>取消本次前端执行</button>
      {error ? <span>{error.code}</span> : null}
    </>
  );
};

// SDK 按钮：createOrder 优先于直接 url / target。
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

示例里的地址、URL 和支付凭证由调用方提供；必须与后端建立的会话模式对应。Airwallex 订阅传 `mode: 'recurring'`、`customer_id`、`client_secret`、`currency` 及官方支持的 `recurringOptions`；SDK 完整透传，不生成订阅计划。同页官方 SDK 的环境及初始化配置应保持一致。

### Checkout 与公共执行 API

以下均首次支持于 **1.2.0**。除明确标为必填外均可选。

| 名称                            | 类型                                                             | 必填／默认            | 说明                                                                                                                   |
| ------------------------------- | ---------------------------------------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `openCheckout(source)`          | `CheckoutSource<T> => Promise<PaymentExecutionResult>`           | 方法参数必填          | `T` 是 Stripe 的 `{url}` 或 Airwallex 的 `{url} / {checkout}`；回调接收 `AbortSignal`，可以返回目标、Promise 或 `null` |
| `closeCheckout()`               | `() => void`                                                     | —                     | 取消待执行流程并关闭当前实例拥有的支付窗口                                                                             |
| `cancel()`                      | `() => void`                                                     | —                     | 取消当前前端异步执行；不关闭已打开窗口、不撤销业务订单                                                                 |
| `loading / status / error`      | `boolean / PaymentExecutionStatus / PaymentExecutionError或null` | `false / Idle / null` | 当前实例执行状态；错误不包含原始凭证或订单 HTML                                                                        |
| 返回值 `status / value / error` | `PaymentExecutionStatus / 可选执行值 / 可选错误`                 | `status` 必填         | `Idle`、`Pending`、`Completed`、`Cancelled`、`Failed`；均为前端阶段，Checkout 不提供业务支付成功值                     |
| `beforePay`                     | `() => boolean或Promise<boolean>`                                | 默认继续              | 返回 false 中止，且不会调用 createOrder                                                                                |
| `onLoadingChange`               | `(loading: boolean) => void`                                     | 无                    | 从执行前校验、createOrder 到初始化／发起跳转；不覆盖后续第三方支付等待时间                                             |
| `onPaymentError`                | `(error: PaymentExecutionError) => void`                         | 无                    | 与 Promise 返回的 Failed 结果表示同一次失败；SDK 不主动抛出该执行错误                                                  |
| `onCancel`                      | `() => void`                                                     | 无                    | 显式取消、beforePay false 或 source 返回 null；卸载仅静默清理                                                          |
| `redirectOptions`               | `PaymentRedirectOptions`                                         | 见下表                | URL 分支的打开方式和窗口管理；不用于官方凭证分支                                                                       |
| Airwallex `initOptions`         | `Omit<SDKOptions,'enabledElements'>`                             | 官方默认              | 官方初始化；SDK 设置 enabledElements 为 payments；建议显式指定环境                                                     |
| Stripe 按钮 `url`               | `string`                                                         | 无                    | HTTP(S) 地址；可用 createOrder 代替                                                                                    |
| Airwallex 按钮 `target`         | `AirwallexCheckoutTarget`                                        | 无                    | URL 与官方凭证互斥；可用 createOrder 代替                                                                              |
| 两种按钮 `createOrder`          | `(signal) => Promise<T或null>`                                   | 无                    | 点击触发、优先于直接目标。可传旧 Button 的 disabled/loading/children 等基础属性                                        |

同一实例执行中再次调用返回 `Pending`，不会重复创建订单。取消或卸载后会 abort 信号并忽略迟到结果；业务请求是否真正停止取决于调用方是否使用 signal。取消立即更新可观察状态；未响应 abort 的业务 Promise 仍需自身结束，SDK 不会替业务中断网络或第三方扣款。消费者事件回调自行避免抛错。

`PaymentErrorCode` 包含 `InvalidParameters`、`BrowserUnavailable`、`WindowBlocked`、`InitializationFailed`、`ExecutionFailed`。失败后可重新调用。URL 只允许 HTTP(S)，支持相对地址；移动端 App 协议继续使用原 H5 组件。

| `PaymentRedirectOptions` 字段 | 类型                               | 必填／默认                 | 说明（均 1.2.0）                                                                                   |
| ----------------------------- | ---------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| `openMode`                    | `OpenPayUrlMode`                   | `Href`                     | URL 支持 Href / Replace / Window。Airwallex **凭证**托管仅支持当前页跳转；配置其他模式返回参数错误 |
| `windowName / windowFeatures` | `string`                           | 每实例独立名称／浏览器默认 | 仅 Window；自定义相同 name 可能由浏览器复用窗口，建议保持默认                                      |
| `closeWindowOnUnmount`        | `boolean`                          | `true`                     | 卸载时只关闭当前实例拥有的窗口；设 false 保留第三方窗口                                            |
| `onOpen`                      | `(url: string) => void`            | 无                         | URL 已发起打开，非支付成功；凭证分支不发此事件                                                     |
| `onWindowClose`               | `() => void`                       | 无                         | 轮询观察到用户关闭窗口；主动 closeCheckout 和卸载不发送此事件                                      |
| `allowedMessageOrigins`       | `string[]`                         | 无                         | 与 messageValidator 同时配置才接收跨窗口消息                                                       |
| `messageValidator`            | `(event: MessageEvent) => boolean` | 无                         | 在 source、origin 验证后，由业务核验当前订单标识／nonce，不仅匹配固定文字                          |
| `onMessage`                   | `(event: MessageEvent) => void`    | 无                         | 只接收当前实例窗口的可信且通过校验消息，仍需后端确认订单                                           |

新窗口可能被浏览器拦截，尤其异步创建订单耗时较长时；通过 WindowBlocked 提供当前页重试。普通重渲染不重开窗口；再次打开前会关闭本实例原窗口。同页跳转后原页面不能继续观察第三方界面。

### 扫码、HTML、弹窗和品牌配置

下列新增属性均为可选、首次支持 **1.2.0**，不传保留旧默认。

| 对象／字段                            | 类型                   | 默认          | 说明                                                                                                                                 |
| ------------------------------------- | ---------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Wechat / Pix `qrProps`                | `PaymentQrAppearance`  | 无            | `size?:number`、`overlay?:ReactNode`、`loadingContent/errorContent?:ReactNode`、`onQrReady?:(imageUrl)=>void`、`onQrError?:()=>void` |
| `qrProps.classNames / styles`         | 区域映射               | 无            | `root/container/image/tip/overlay`；size 保持正方形，overlay 尺寸由调用方控制，避免遮盖过多二维码                                    |
| Pix `showCode`                        | `boolean`              | `false`       | 显示完整支付码；原 showCopyButton 仍只控制复制按钮                                                                                   |
| Pix `copyText / copiedText`           | `ReactNode`            | 原文案        | 复制前／后内容，可传业务翻译；复制失败不显示成功                                                                                     |
| Pix `onCopy / onCopyError`            | `() => void`           | 无            | 分别为成功和失败通知；剪贴板失败尝试兼容复制并清理临时 DOM                                                                           |
| Pix `confirmText / onConfirm`         | `ReactNode / ()=>void` | 无            | 提供 confirmText 显示确认按钮，只表达用户操作意图                                                                                    |
| Pix `actionClassNames / actionStyles` | 区域映射               | 无            | `code/copy/confirm`                                                                                                                  |
| Alipay `classNames / styles`          | 区域映射               | 无            | `root/iframe/tip`；样式优先于 wrapperStyle / iframeStyle；无法修改第三方 iframe 内部页面                                             |
| Alipay `loadingContent`               | `ReactNode`            | 原加载组件    | 显式配置时 HTML 更新重新进入加载，iframe load 后移除                                                                                 |
| Alipay `onFrameLoad / onFrameError`   | `()=>void`             | 无            | 页面加载／浏览器能观测的加载失败，非支付结果；跨域 iframe 错误观测受浏览器限制                                                       |
| Modal `title`                         | `ReactNode`            | 原默认        | 字符串或复杂标题，原调用不必迁移                                                                                                     |
| Modal `classNames / styles`           | 区域映射               | 无            | `root/mask/content/close/icon/title/description/body/footer`；新 styles 在对应旧 style/contentStyle 之后合并                         |
| Modal `closeIcon / closeLabel`        | `ReactNode / string`   | `× / 关闭`    | 关闭图标及无障碍名称，仍受 showClose 控制                                                                                            |
| Payssion `children`                   | `ReactNode`            | Payssion 图文 | 调用方提供完整图文。null、空字符串和 0 会按传入值渲染。蒙层标题用 `maskProps.title` 设置。                                           |

```tsx
import { Wechat, Pix, PayssionButton } from 'pay-sdk-react';
<Wechat.Button
  modalProps={{
    title: <strong>微信扫码支付</strong>,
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
  copyText="复制支付码"
  copiedText="已复制"
  confirmText="查询订单"
  onConfirm={checkBusinessOrder}
  qrProps={{ size: 220 }}
/>;
<PayssionButton payssionUrl={paymentUrl} maskProps={{ title: 'OXXO' }}>
  <img src={logoUrl} alt="" width={80} height={24} />
  使用 OXXO 支付
</PayssionButton>;
```

`executionOptions` 仅增强旧 PC 按钮的异步 createOrder：同步重复点击锁、加载、取消后忽略响应、错误通知及失败重试；不改旧 PayMask 的窗口协议。新 URL 窗口管理使用 Checkout Hook。调用旧 ref 的 closeModal/closePopup/closePayment 会取消待处理创建流程。没有 createOrder 时仍使用旧直接参数／ref 路径；beforePay 不拦截这条路径。新流程的 onClick 先执行，preventDefault 可阻止创建；不传 executionOptions 时保持旧回调顺序。

### 内嵌事件与 PayPal 官方按钮

下列新增项首次支持 **1.2.0**。

| 对象／字段                                                                                     | 类型                        | 必填／默认    | 说明                                                                                                 |
| ---------------------------------------------------------------------------------------------- | --------------------------- | ------------- | ---------------------------------------------------------------------------------------------------- |
| Stripe `checkoutEvents.onInitialized / onInitializationError`                                  | `()=>void`                  | 无            | Stripe.js 初始化完成／失败；不表示内嵌 iframe 已可见                                                 |
| Stripe `checkoutEvents.onComplete`                                                             | `()=>void`                  | 无            | 官方 EmbeddedCheckout 完成通知，业务仍需验证订单                                                     |
| Stripe `instanceKey`                                                                           | `string`                    | 无            | 显式替换 Provider 会话；更换 clientSecret 时同时更换 instanceKey                                     |
| Stripe Modal / Popup `closeOnComplete`                                                         | `boolean`                   | `false`       | 完成后请求关闭；受控 visible 仍由调用方更新                                                          |
| Airwallex `instanceOptions`                                                                    | `{containerId?:string}`     | 无            | `{}` 显式启用独立 DOM 容器、监听和卸载管理；不传走原实现。containerId 可选                           |
| Airwallex Modal / Popup `closeOnSuccess / closeOnError`                                        | `boolean`                   | `true / true` | 可关闭非受控弹层的自动关闭；受控调用方监听 onSuccess/onError 更新 visible                            |
| `PaypalSmartButton.scriptOptions`                                                              | 官方 ScriptProvider options | 无            | 有配置时组件提供 Provider；不传时必须已有 Paypal.Provider，不能两者都缺失。同页优先共用一个 Provider |
| `loadingContent / errorContent`                                                                | `ReactNode`                 | 官方行为      | 脚本加载／加载失败内容                                                                               |
| `onScriptError`                                                                                | `()=>void`                  | 无            | 官方脚本失败通知，与 PayPalButtons 的 onError 分开                                                   |
| 官方 `createOrder / createSubscription / onApprove / onCancel / onError / style / disabled` 等 | 官方 PayPalButtonsProps     | 遵循官方      | 完整透传，创建、批准、capture、订阅确认由业务回调处理；SDK 不默认 capture                            |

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
// 订阅需使用官方 vault / intent 配置及 createSubscription，不能混用订单模式。
```

### Storybook 与验证

支付示例按 `Components/{支付方式}/{入口}` 归类，覆盖原有 PC/H5 及新增 Checkout、SmartButton。查看[参数与场景矩阵](./docs/payment-storybook-matrix.md)和[可检查的场景清单](./docs/payment-storybook-coverage.json)。Storybook 使用本地第三方、窗口、二维码与剪贴板模拟，发布 SDK 使用真实实现。

- `pnpm test`：Vitest / jsdom 回归，覆盖重复调用、取消／卸载后响应、可信消息、窗口拦截、StrictMode、多实例与展示兼容。
- `pnpm run test-storybook --url http://localhost:6006`：用户启动 Storybook 后执行带 sdk-test 标签的浏览器场景；不自动启动服务。
- `pnpm run build-storybook`：构建示例；不能代替上述 play 执行，也不代表真实支付验证。
- [场景与验证对应表](./docs/checkout-verification.md) 说明浏览器原生行为及真实第三方沙箱的验证边界。

浏览器 Runner 默认使用 Playwright 管理的 Chromium；可用 `PAY_SDK_CHROMIUM_PATH=/绝对路径/Chromium` 指定已有可执行文件，无需修改仓库配置。

构建后运行 `pnpm run test:package`，验证 CommonJS 入口、SSR 渲染、新命名空间、无需 Node 全局的 UMD、类型及 CSS 文件。此检查不创建订单。

`scriptOptions` 用于官方脚本初始化。更换 PayPal 的 clientId、currency 或 intent 时，显式更换组件／Provider 的 key，或使用官方共享 Provider 的 resetOptions；不要假定普通重渲染会重新加载脚本。

### Storybook 场景位置与维护

`components/shared/` 下的支付枚举放在 `enums/payment.ts`，共享类型与支付执行错误类放在 `entitys/payment.ts`。业务侧从包根导入公开名称。

公开 API 的 JSDoc 统一使用多行块，`/**` 与 `*/` 各占一行，`@zh`、`@en`、`@since` 等标签分别成行，放在对应声明或字段上方。格式整理保留已有说明与首次支持版本，不改变类型、默认值或执行行为。

示例显示名统一为“分类｜具体场景”，按需追加参数来源、PC/H5、Modal/Popup/Mask 或验证行为。例如“基础｜支付宝 H5｜直接传入表单｜确认弹窗”和“异步｜受管理下单慢响应与重复点击锁”。基础演示与自动交互回归明确区分；不再依赖导出名生成含义不明的数字后缀。只改显示名，原 Story ID、链接与执行行为保留。命名检查覆盖全部 529 个示例，登记清单的名称同步校验；详见[命名规则与对照](./docs/payment-storybook-matrix.md#场景命名)。

原有 Button、Form、Modal、Popup 的新参数场景直接补在原节点。新增入口位于 `Components/Stripe/CheckoutButton`、`Components/Stripe/CheckoutHook`、对应的 Airwallex 节点，以及 `Components/Paypal/SmartButton`。Payssion 的八个渠道示例通过 children 传入图文，由调用方设置尺寸、样式和蒙层标题。

- `pnpm run typecheck:stories`：检查全部示例和辅助演示代码的类型。
- `pnpm run test:story-coverage`：检查场景登记、目录归类、显式 play、PaymentMethod 支持边界、Airwallex Element 类型及 SDK 字段签名变化。
- `pnpm run test-storybook --url http://localhost:6006`：执行全部 sdk-test 场景；必须先由维护者启动 Storybook。
- 定向排查可设置 `PAY_SDK_STORY_FILES='Pix.stories.tsx;Wechat.stories.tsx'`，不设置则运行全部登记场景。

覆盖以 SDK 已实现的执行分支、业务参数、默认与定制、异步及资源状态为单位；不声称穷举第三方任意 options、CSS 取值或真实商户环境。仅渲染的外观画廊、交互断言、原生指针验证和沙箱支付分别记录。
