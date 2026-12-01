const fs = require('fs'),
  vm = require('vm'),
  path = require('path'),
  assert = require('assert');
const root = process.argv[2] || path.resolve(__dirname, '..');
const React = require(path.join(root, 'node_modules/react'));
const ReactDOM = require(path.join(root, 'node_modules/react-dom'));
const { renderToString } = require(
  path.join(root, 'node_modules/react-dom/server')
);
const sdk = require(path.join(root, 'dist/lib/index.js'));
const keys = [
  'useStripeCheckout',
  'useAirwallexCheckout',
  'StripeCheckoutButton',
  'AirwallexCheckoutButton',
  'PaypalSmartButton',
  'PaypalProvider',
  'PaymentExecutionStatus',
  'PaymentErrorCode',
  'WechatModal',
  'AlipayModal',
];
for (const key of keys) assert(sdk[key], `缺少公开导出 ${key}`);
assert.equal(sdk.Stripe.CheckoutButton, sdk.StripeCheckoutButton);
assert.equal(sdk.Airwallex.CheckoutButton, sdk.AirwallexCheckoutButton);
assert.equal(sdk.Paypal.SmartButton, sdk.PaypalSmartButton);
assert.equal(sdk.Wechat.Modal, sdk.WechatModal);
assert.equal(sdk.Alipay.Modal, sdk.AlipayModal);
assert.equal(sdk.Wechat.Button, sdk.WechatButton);
assert.equal(sdk.Alipay.Button, sdk.AlipayButton);
for (const element of [
  React.createElement(sdk.StripeCheckoutButton, { url: '#mock' }, '支付'),
  React.createElement(
    sdk.AirwallexCheckoutButton,
    { target: { url: '#mock' } },
    '支付'
  ),
  React.createElement(sdk.Wechat, {
    wechatUrl: 'mock',
    qrProps: { size: 120 },
  }),
  React.createElement(sdk.Pix, { pixCode: 'mock', showCode: true }),
  React.createElement(sdk.Airwallex, {
    type: 'card',
    options: {},
    instanceOptions: {},
  }),
  React.createElement(sdk.PaypalSmartButton, {
    scriptOptions: { clientId: 'mock-client' },
  }),
])
  renderToString(element);
const sandbox = {
  React,
  ReactDOM,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  console,
};
vm.runInNewContext(
  fs.readFileSync(path.join(root, 'dist/umd/pay-sdk-react.umd.js'), 'utf8'),
  sandbox
);
for (const key of keys) assert(sandbox.PaySDK[key], `UMD 缺少导出 ${key}`);
assert.equal(sandbox.PaySDK.Wechat.Modal, sandbox.PaySDK.WechatModal);
assert.equal(sandbox.PaySDK.Alipay.Modal, sandbox.PaySDK.AlipayModal);
for (const file of [
  'dist/css/index.css',
  'dist/css/index.min.css',
  'dist/es/index.d.ts',
])
  assert(fs.statSync(path.join(root, file)).size > 0);
console.log(
  'CommonJS、SSR、UMD 浏览器全局、命名空间、类型和 CSS 产物验证通过。'
);
