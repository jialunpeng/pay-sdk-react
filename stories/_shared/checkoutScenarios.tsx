import type { StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useState } from 'react';
import {
  Airwallex,
  OpenPayUrlMode,
  Stripe,
  useAirwallexCheckout,
  useStripeCheckout,
} from '../../components';
import type { BrowserController } from './browserMock';
import { useDemoBrowser } from './browserMock';
import { click, pause, status } from './storyUtils';
type Vendor = 'Stripe' | 'Airwallex';
export type CheckoutScenario =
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
  | 'disabled'
  | 'loading'
  | 'keyboard'
  | 'window'
  | 'blocked'
  | 'windowClose'
  | 'rerender'
  | 'repeat'
  | 'messages'
  | 'untrusted'
  | 'retainWindow'
  | 'cleanupWindow'
  | 'customWindow'
  | 'payment'
  | 'recurring'
  | 'initFailure'
  | 'missingCredentials'
  | 'unsupportedMode'
  | 'multiple';
const HookInstance = ({
  vendor,
  scenario,
  mode,
  browser,
  log,
}: {
  vendor: Vendor;
  scenario: CheckoutScenario;
  mode: OpenPayUrlMode;
  browser: BrowserController;
  log: (text: string) => void;
}) => {
  const [attempt, setAttempt] = useState(0),
    [renders, setRenders] = useState(0);
  const options = {
    beforePay: () => scenario !== 'before',
    onLoadingChange: (v: boolean) => log(v ? '加载中' : '加载结束'),
    onCancel: () => log('取消'),
    onPaymentError: (error: { code: string }) => log(`错误:${error.code}`),
    redirectOptions: {
      openMode: mode,
      closeWindowOnUnmount: scenario !== 'retainWindow',
      windowName:
        scenario === 'customWindow' ? 'custom-demo-window' : undefined,
      windowFeatures:
        scenario === 'customWindow' ? 'width=500,height=600' : undefined,
      onOpen: () => log(`已打开:${browser.opens}`),
      onWindowClose: () => log('用户关闭窗口'),
      allowedMessageOrigins: [window.location.origin],
      messageValidator: (event: MessageEvent) =>
        event.data === 'verified-order',
      onMessage: () => log('收到可信消息'),
    },
  };
  const stripe = useStripeCheckout(options),
    air = useAirwallexCheckout({
      ...options,
      initOptions: {
        env: 'demo',
        ...(scenario === 'initFailure' ? { locale: 'mock-error' as any } : {}),
      },
    });
  const checkout = vendor === 'Stripe' ? stripe : air;
  const source = () => {
    if (
      [
        'payment',
        'recurring',
        'initFailure',
        'missingCredentials',
        'unsupportedMode',
      ].includes(scenario)
    )
      return {
        checkout: {
          mode:
            scenario === 'recurring'
              ? ('recurring' as const)
              : ('payment' as const),
          intent_id: scenario === 'missingCredentials' ? '' : 'mock-intent',
          client_secret: 'mock-secret',
          customer_id: 'mock-customer',
          currency: 'USD',
          successUrl: 'https://example.invalid/result',
          recurringOptions: {
            next_triggered_by: 'merchant' as const,
            merchant_trigger_reason: 'scheduled' as const,
          },
        },
      };
    return {
      url:
        scenario === 'invalid'
          ? 'javascript:alert(1)'
          : mode === OpenPayUrlMode.Window
            ? browser.url
            : '#sdk-checkout',
    };
  };
  const run = async () => {
    const current = attempt + 1;
    setAttempt(current);
    const factory = async (signal: AbortSignal) => {
      log('创建目标');
      if (['slow', 'cancel', 'unmount'].includes(scenario)) await pause(700);
      if (signal.aborted) log('信号已中止');
      if (scenario === 'failure' && current === 1) throw new Error('模拟失败');
      if (scenario === 'null') return null;
      return source();
    };
    if (vendor === 'Airwallex')
      await air.openCheckout(scenario === 'direct' ? source() : factory);
    else
      await stripe.openCheckout(
        scenario === 'direct'
          ? {
              url:
                mode === OpenPayUrlMode.Window ? browser.url : '#sdk-checkout',
            }
          : async (signal) => {
              const target = await factory(signal);
              return target && 'url' in target ? { url: target.url! } : null;
            }
      );
  };
  return (
    <div>
      <p>
        Hook 实例：{vendor}；普通重渲染次数：{renders}
      </p>
      <p data-testid="execution-state">{checkout.status}</p>
      <button disabled={checkout.loading} onClick={run}>
        执行支付
      </button>
      <button onClick={checkout.closeCheckout}>取消并关闭</button>
      <button onClick={() => setRenders((v) => v + 1)}>普通重渲染</button>
      <button onClick={() => browser.closeByUser()}>模拟关闭窗口</button>
      <button onClick={() => browser.message(true)}>发送可信消息</button>
      <button onClick={() => browser.message(false)}>发送无关消息</button>
    </div>
  );
};
export const CheckoutScenarioDemo = ({
  vendor,
  scenario,
  mode = OpenPayUrlMode.Window,
  button = false,
  overrides = {},
}: {
  vendor: Vendor;
  scenario: CheckoutScenario;
  mode?: OpenPayUrlMode;
  button?: boolean;
  overrides?: Record<string, unknown>;
}) => {
  const browser = useDemoBrowser();
  browser.blocked = scenario === 'blocked';
  const [events, setEvents] = useState<string[]>([]),
    [mounted, setMounted] = useState(true),
    [attempt, setAttempt] = useState(0);
  const log = (value: string) => setEvents((old) => [...old, value]);
  const create = async () => {
    setAttempt((v) => v + 1);
    log('创建目标');
    if (['slow', 'cancel', 'unmount'].includes(scenario)) await pause(700);
    if (scenario === 'failure' && attempt === 0) throw new Error('模拟失败');
    if (scenario === 'null') return null;
    return {
      url:
        scenario === 'invalid'
          ? 'javascript:alert(1)'
          : mode === OpenPayUrlMode.Window
            ? browser.url
            : '#sdk-button',
    };
  };
  const common = {
    children: '执行支付',
    disabled: scenario === 'disabled',
    loading: scenario === 'loading',
    loadingText: '处理中',
    beforePay: () => scenario !== 'before',
    onClick: (event: React.MouseEvent) => {
      if (scenario === 'prevent') event.preventDefault();
    },
    onLoadingChange: (v: boolean) => log(v ? '加载中' : '加载结束'),
    onCancel: () => log('取消'),
    onPaymentError: () => log('执行失败'),
    redirectOptions: { openMode: mode, onOpen: () => log('已打开') },
  };
  return (
    <section>
      <p>此窗口场景使用可控模拟窗口；不执行真实支付。模式：{mode}</p>
      {mounted ? (
        button ? (
          vendor === 'Stripe' ? (
            <Stripe.CheckoutButton
              {...common}
              {...(scenario === 'direct'
                ? {
                    url:
                      mode === OpenPayUrlMode.Window
                        ? browser.url
                        : '#sdk-button',
                  }
                : { createOrder: create })}
              {...overrides}
            />
          ) : (
            <Airwallex.CheckoutButton
              {...common}
              {...(scenario === 'direct'
                ? {
                    target: {
                      url:
                        mode === OpenPayUrlMode.Window
                          ? browser.url
                          : '#sdk-button',
                    },
                  }
                : { createOrder: create })}
              {...overrides}
            />
          )
        ) : (
          <HookInstance
            vendor={vendor}
            scenario={scenario}
            mode={mode}
            browser={browser}
            log={log}
          />
        )
      ) : null}
      {scenario === 'multiple' ? (
        <HookInstance
          vendor={vendor}
          scenario="direct"
          mode={mode}
          browser={browser}
          log={(value) => log('第二实例:' + value)}
        />
      ) : null}
      <button onClick={() => setMounted(false)}>卸载支付实例</button>
      <button onClick={() => log(`窗口关闭次数:${browser.closes}`)}>
        读取窗口资源
      </button>
      <output data-testid="result">{events.join(' | ') || '待执行'}</output>
    </section>
  );
};
export const makeCheckoutStory = (
  vendor: Vendor,
  scenario: CheckoutScenario,
  button = false,
  mode = OpenPayUrlMode.Window
): StoryObj => ({
  render: (args) => (
    <CheckoutScenarioDemo
      vendor={vendor}
      scenario={scenario}
      button={button}
      overrides={args}
      mode={mode}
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
    if (scenario === 'multiple') {
      const buttons = c.getAllByRole('button', {
        name: '执行支付',
      });
      await userEvent.click(buttons[0]);
      await userEvent.click(buttons[1]);
      await status(canvasElement, '第二实例:已打开');
      await click(canvasElement, '卸载支付实例');
      return;
    }
    if (scenario === 'keyboard') {
      c.getByRole('button', { name: '执行支付' }).focus();
      await userEvent.keyboard('{Enter}');
    } else await click(canvasElement, '执行支付');
    if (scenario === 'prevent') {
      await expect(c.getByTestId('result')).not.toHaveTextContent('创建目标');
      return;
    }
    if (scenario === 'before' || scenario === 'null') {
      await status(canvasElement, '取消');
      return;
    }
    if (scenario === 'cancel' || scenario === 'unmount') {
      await status(canvasElement, '创建目标');
      await click(
        canvasElement,
        scenario === 'unmount' ? '卸载支付实例' : '取消并关闭'
      );
      await pause(800);
      await expect(c.getByTestId('result')).not.toHaveTextContent('已打开');
      return;
    }
    if (scenario === 'failure') {
      await status(
        canvasElement,
        button ? '执行失败' : '错误:execution_failed'
      );
      await click(canvasElement, '执行支付');
      await status(canvasElement, '已打开');
      return;
    }
    if (
      [
        'invalid',
        'blocked',
        'initFailure',
        'missingCredentials',
        'unsupportedMode',
      ].includes(scenario)
    ) {
      await status(canvasElement, button ? '执行失败' : '错误:');
      return;
    }
    if (['payment', 'recurring'].includes(scenario)) {
      await waitFor(() =>
        expect(c.getByTestId('execution-state')).toHaveTextContent('completed')
      );
      return;
    }
    await status(canvasElement, '已打开');
    if (scenario === 'windowClose') {
      await click(canvasElement, '模拟关闭窗口');
      await status(canvasElement, '用户关闭窗口');
    }
    if (scenario === 'rerender') {
      await click(canvasElement, '普通重渲染');
      await click(canvasElement, '读取窗口资源');
      await status(canvasElement, '窗口关闭次数:0');
    }
    if (scenario === 'repeat') {
      await click(canvasElement, '执行支付');
      await status(canvasElement, '已打开:2');
    }
    if (scenario === 'messages') {
      await click(canvasElement, '发送可信消息');
      await status(canvasElement, '收到可信消息');
    }
    if (scenario === 'untrusted') {
      await click(canvasElement, '发送无关消息');
      await expect(c.getByTestId('result')).not.toHaveTextContent(
        '收到可信消息'
      );
    }
    if (scenario === 'cleanupWindow' || scenario === 'retainWindow') {
      await click(canvasElement, '卸载支付实例');
      await click(canvasElement, '读取窗口资源');
      await status(
        canvasElement,
        scenario === 'retainWindow' ? '窗口关闭次数:0' : '窗口关闭次数:1'
      );
    }
    if (scenario === 'customWindow')
      await expect(c.getByTestId('execution-state')).toHaveTextContent(
        'completed'
      );
  },
});
