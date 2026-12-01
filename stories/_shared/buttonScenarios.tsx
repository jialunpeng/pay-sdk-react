import type { StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import type { ElementType } from 'react';
import { useRef, useState } from 'react';
import {
  Airwallex,
  Alipay,
  MAlipay,
  MPixButton,
  MWechatButton,
  PayButton,
  PaymentMethod,
  PaypalButton,
  PayssionButton,
  Pix,
  Stripe,
  Wechat,
} from '../../components';
import { useDemoBrowser } from './browserMock';
import { click, closeOverlay, pause, status } from './storyUtils';

export type PaymentVendor =
  | 'Wechat'
  | 'Alipay'
  | 'Pix'
  | 'Stripe'
  | 'Airwallex'
  | 'Paypal'
  | 'Payssion'
  | 'MWechat'
  | 'MAlipay'
  | 'MPix';
export type ButtonScenario =
  | 'direct'
  | 'create'
  | 'slow'
  | 'cancel'
  | 'unmount'
  | 'failure'
  | 'invalid'
  | 'before'
  | 'null'
  | 'prevent'
  | 'ref'
  | 'disabled'
  | 'loading'
  | 'keyboard'
  | 'custom'
  | 'retry'
  | 'finish'
  | 'empty'
  | 'priority'
  | 'nativeRef'
  | 'payment';
const components: Record<PaymentVendor, ElementType> = {
  Wechat: Wechat.Button,
  Alipay: Alipay.Button,
  Pix: Pix.Button,
  Stripe: Stripe.Button,
  Airwallex: Airwallex.Button,
  Paypal: PaypalButton,
  Payssion: PayssionButton,
  MWechat: MWechatButton,
  MAlipay: MAlipay.Button,
  MPix: MPixButton,
};
const qrVendors = ['Wechat', 'Alipay', 'Pix'];
const mobileVendors = ['MWechat', 'MAlipay', 'MPix'];
const isManaged = (vendor: PaymentVendor) => !mobileVendors.includes(vendor);
export const paymentTarget = (vendor: PaymentVendor, url: string) => {
  switch (vendor) {
    case 'Wechat':
      return { wechatUrl: 'wechat-story-code', qrProps: { size: 180 } };
    case 'Alipay':
      return { formHtml: '<div>模拟支付宝收银台</div>' };
    case 'Pix':
      return { pixCode: 'pix-story-code', showCode: true };
    case 'Stripe':
      return { stripeKey: 'pk_mock', clientSecret: 'cs_mock' };
    case 'Airwallex':
      return {
        type: 'card',
        options: {},
        initOptions: { env: 'demo' },
        instanceOptions: {},
      };
    case 'Paypal':
      return { paypalUrl: url };
    case 'Payssion':
      return { payssionUrl: url };
    case 'MWechat':
      return { wechatUrl: url };
    case 'MAlipay':
      return {
        formHtml:
          '<form id="alipaysubmit" action="/mock-checkout.html" target="sdk-form-sink" method="get"><input name="demo" value="mock" /></form>',
      };
    case 'MPix':
      return { pixCode: url };
  }
};
export const ButtonScenarioDemo = ({
  vendor,
  scenario,
  display = 'modal',
  via,
  managed = true,
  overrides = {},
}: {
  vendor: PaymentVendor;
  scenario: ButtonScenario;
  display?: 'modal' | 'popup' | 'mask' | 'redirect';
  via?: PaymentMethod;
  managed?: boolean;
  overrides?: Record<string, unknown>;
}) => {
  const ref = useRef<any>(null),
    calls = useRef(0);
  const browser = useDemoBrowser();
  const [events, setEvents] = useState<string[]>([]),
    [mounted, setMounted] = useState(true),
    [paid, setPaid] = useState(false);
  const log = (value: string) => setEvents((old) => [...old, value]);
  const PaymentComponent = via ? PayButton : components[vendor];
  const target =
    vendor === 'Airwallex' && display === 'redirect'
      ? { airwallexUrl: browser.url }
      : paymentTarget(vendor, browser.url);
  const openName = display === 'popup' ? 'openPopup' : 'openModal',
    closeName = display === 'popup' ? 'closePopup' : 'closeModal';
  const urlMode =
    vendor === 'Paypal' ||
    vendor === 'Payssion' ||
    (vendor === 'Airwallex' && display === 'redirect');
  const close = () => {
    if (urlMode) ref.current?.closePayment?.();
    else ref.current?.[closeName]?.();
  };
  const create = async () => {
    const attempt = ++calls.current;
    log(`创建${attempt}`);
    if (['slow', 'cancel', 'unmount'].includes(scenario)) await pause(700);
    if (scenario === 'failure' && attempt === 1) {
      if (isManaged(vendor) && managed) throw new Error('模拟业务请求失败');
      log('业务捕获失败');
      return Object.fromEntries(Object.keys(target).map((k) => [k, '']));
    }
    if (scenario === 'invalid') return {};
    if (scenario === 'null') return null;
    return target;
  };
  const config: any = {
    ref,
    children: '执行支付',
    onClick: (event: React.MouseEvent) => {
      log('点击');
      if (scenario === 'prevent') event.preventDefault();
    },
    disabled: scenario === 'disabled',
    loading: scenario === 'loading',
    loadingText: '处理中',
    className: scenario === 'custom' ? 'story-custom-button' : undefined,
    style:
      scenario === 'custom'
        ? { background: '#1677ff', color: 'white', minWidth: 260 }
        : undefined,
  };
  const contentProps = {
    title: '示例支付弹窗',
    desc: '只演示前端操作，不表示支付成功',
    onClose: () => log('关闭'),
    retryButtonProps: {
      onClick: () => {
        close();
        log('重试通知');
      },
    },
    finishButtonProps: {
      onClick: () => {
        close();
        log('业务确认通知');
      },
    },
  };
  if (qrVendors.includes(vendor)) {
    const key = {
      Wechat: 'wechatProps',
      Alipay: 'alipayProps',
      Pix: 'pixProps',
    }[vendor as 'Wechat' | 'Alipay' | 'Pix'];
    config.modalProps = {
      ...contentProps,
      ...(scenario === 'direct' || scenario === 'priority'
        ? {
            [key]:
              scenario === 'priority'
                ? {
                    ...target,
                    [vendor === 'Wechat'
                      ? 'wechatUrl'
                      : vendor === 'Pix'
                        ? 'pixCode'
                        : 'formHtml']: 'direct-priority',
                  }
                : target,
          }
        : {}),
    };
  } else if (vendor === 'Stripe') {
    config.displayType = display === 'popup' ? 'popup' : 'modal';
    config[display === 'popup' ? 'stripePopupProps' : 'stripeModalProps'] = {
      ...contentProps,
      ...(scenario === 'direct' ? { stripeProps: target } : {}),
    };
  } else if (vendor === 'Airwallex') {
    config.payMode = display === 'redirect' ? 'redirect' : 'embedded';
    if (display === 'redirect') {
      config.airwallexUrl = browser.url;
      config.maskProps = { autoOpenWindow: false, onClose: () => log('关闭') };
    } else {
      config.displayType = display === 'popup' ? 'popup' : 'modal';
      config[display === 'popup' ? 'popupProps' : 'modalProps'] = {
        ...contentProps,
        ...(scenario === 'direct' ? { airwallexProps: target } : {}),
      };
    }
  } else if (mobileVendors.includes(vendor)) {
    config.displayType = display === 'mask' ? 'mask' : 'modal';
    config.modalProps = { ...contentProps, autoOpenWindow: false };
    config.maskProps = { autoOpenWindow: false, onClose: () => log('关闭') };
    if (scenario === 'direct' || scenario === 'priority')
      Object.assign(config, target);
  } else {
    Object.assign(
      config,
      scenario === 'direct' || scenario === 'priority' ? target : {}
    );
    config.maskProps = { autoOpenWindow: false, onClose: () => log('关闭') };
  }
  if (
    ![
      'direct',
      'ref',
      'disabled',
      'loading',
      'custom',
      'keyboard',
      'empty',
      'nativeRef',
    ].includes(scenario)
  )
    config.createOrder = create;
  if (isManaged(vendor) && managed && config.createOrder)
    config.executionOptions = {
      beforePay: () => scenario !== 'before',
      onLoadingChange: (loading: boolean) =>
        log(loading ? '加载中' : '加载结束'),
      onPaymentError: () => log('执行失败'),
      onCancel: () => log('取消'),
    };
  if (scenario === 'keyboard' || scenario === 'custom') {
    if (
      qrVendors.includes(vendor) ||
      vendor === 'Stripe' ||
      (vendor === 'Airwallex' && display !== 'redirect')
    )
      config.createOrder = create;
    else Object.assign(config, target);
  }
  if (scenario === 'empty') {
    delete config.modalProps;
    delete config.stripeModalProps;
    delete config.stripePopupProps;
    delete config.popupProps;
    delete config.maskProps;
    delete config.airwallexUrl;
  }
  if (scenario === 'payment') {
    config.isPayment = paid;
    config.closeWindowOnUnmount = false;
  }
  Object.assign(config, overrides);
  return (
    <section>
      <p>
        {vendor} / {display}；{managed ? '启用管理流程' : '原有执行流程'}
        。窗口与 HTML 提交均使用模拟目标。
      </p>
      <iframe name="sdk-form-sink" title="模拟表单提交目标" hidden />
      {mounted ? (
        <PaymentComponent {...config} {...(via ? { payMethod: via } : {})} />
      ) : null}
      <button
        onClick={() => {
          close();
          log('已调用关闭');
        }}
      >
        关闭或取消
      </button>
      <button onClick={() => setMounted(false)}>卸载支付组件</button>
      <button
        onClick={() => {
          if (urlMode) ref.current?.openPayment(target);
          else ref.current?.[openName]?.(target);
        }}
      >
        通过 ref 打开
      </button>
      <button
        onClick={() =>
          log(ref.current?.nativeElement ? '原生按钮可用' : '无原生按钮')
        }
      >
        读取原生按钮
      </button>
      {vendor === 'Paypal' ? (
        <button
          onClick={() => {
            setPaid(true);
            log('业务已确认订单');
          }}
        >
          模拟业务确认
        </button>
      ) : null}
      <output data-testid="result">{events.join(' | ') || '待执行'}</output>
    </section>
  );
};
export const makeButtonStory = (
  vendor: PaymentVendor,
  scenario: ButtonScenario,
  display: 'modal' | 'popup' | 'mask' | 'redirect' = 'modal',
  via?: PaymentMethod,
  managed = true
): StoryObj => ({
  render: (args) => (
    <ButtonScenarioDemo
      vendor={vendor}
      scenario={scenario}
      display={display}
      via={via}
      managed={managed}
      overrides={args}
    />
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    if (scenario === 'disabled' || scenario === 'loading') {
      await expect(
        c.getByRole('button', {
          name: scenario === 'loading' ? '处理中' : '执行支付',
        })
      ).toBeDisabled();
      return;
    }
    if (scenario === 'nativeRef') {
      await click(canvasElement, '读取原生按钮');
      await status(canvasElement, '原生按钮可用');
      return;
    }
    if (scenario === 'ref') await click(canvasElement, '通过 ref 打开');
    else if (scenario === 'keyboard') {
      const button = c.getByRole('button', { name: '执行支付' });
      button.focus();
      await userEvent.keyboard('{Enter}');
    } else await click(canvasElement, '执行支付');
    if (scenario === 'before') {
      await status(canvasElement, '取消');
      await expect(c.getByTestId('result')).not.toHaveTextContent('创建1');
      return;
    }
    if (scenario === 'prevent' && managed) {
      await expect(c.getByTestId('result')).not.toHaveTextContent('创建1');
      return;
    }
    if (scenario === 'null') {
      await status(canvasElement, '取消');
      return;
    }
    if (scenario === 'invalid') {
      await status(canvasElement, '执行失败');
      return;
    }
    if (scenario === 'empty') {
      await expect(
        canvasElement.ownerDocument.querySelector('.pay-modal')
      ).toBeNull();
      return;
    }
    if (scenario === 'cancel' || scenario === 'unmount') {
      await status(canvasElement, '创建1');
      await click(
        canvasElement,
        scenario === 'cancel' ? '关闭或取消' : '卸载支付组件'
      );
      await pause(800);
      await expect(
        canvasElement.ownerDocument.querySelector('.pay-modal')
      ).toBeNull();
      return;
    }
    if (scenario === 'slow') {
      await expect(c.getByRole('button', { name: '处理中' })).toBeDisabled();
      await pause(800);
      await expect(c.getByTestId('result')).not.toHaveTextContent('创建2');
    }
    if (scenario === 'failure') {
      await status(
        canvasElement,
        isManaged(vendor) && managed ? '执行失败' : '业务捕获失败'
      );
      await click(canvasElement, '执行支付');
      await status(canvasElement, '创建2');
    }
    if (scenario === 'retry' || scenario === 'finish') {
      const label = scenario === 'retry' ? '重新支付' : '支付完成';
      const button = await within(canvasElement.ownerDocument.body).findByRole(
        'button',
        { name: label }
      );
      await userEvent.click(button);
      await status(
        canvasElement,
        scenario === 'retry' ? '重试通知' : '业务确认通知'
      );
      return;
    }
    if (scenario === 'payment') {
      await click(canvasElement, '模拟业务确认');
      await status(canvasElement, '业务已确认订单');
    }
    if (
      scenario === 'create' ||
      scenario === 'priority' ||
      scenario === 'keyboard' ||
      scenario === 'custom'
    )
      await waitFor(() =>
        expect(c.getByTestId('result')).toHaveTextContent('点击')
      );
    if (
      scenario === 'ref' ||
      scenario === 'direct' ||
      scenario === 'create' ||
      scenario === 'failure' ||
      scenario === 'priority'
    ) {
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.querySelector(
            '.pay-modal,.pay-mask,.pay-popup'
          )
        ).not.toBeNull()
      );
    }
    await closeOverlay(canvasElement);
  },
});
