import type { StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import type { PropsWithChildren } from 'react';
import { Component, useState } from 'react';
import { Paypal } from '../../components';
import { status } from './storyUtils';
class ProviderBoundary extends Component<
  PropsWithChildren,
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p>缺少 Provider，示例已捕获配置错误</p>
    ) : (
      this.props.children
    );
  }
}
export const PaypalDemo = ({ scenario }: { scenario: string }) => {
  const [message, setMessage] = useState('待执行'),
    [currency, setCurrency] = useState('USD');
  const options = {
    clientId:
      scenario === 'loading'
        ? 'mock-pending'
        : scenario === 'scriptError'
          ? 'mock-rejected'
          : 'mock-client',
    currency,
    ...(scenario === 'subscription'
      ? { vault: true, intent: 'subscription' }
      : {}),
  };
  const button = (
    <Paypal.SmartButton
      {...(scenario === 'external' || scenario === 'missing'
        ? {}
        : { scriptOptions: options })}
      disabled={scenario === 'disabled'}
      loadingContent="加载官方脚本"
      errorContent="官方脚本加载失败"
      onScriptError={() => setMessage('脚本失败事件')}
      style={
        scenario === 'style'
          ? {
              layout: 'horizontal',
              color: 'black',
              shape: 'pill',
              label: 'paypal',
            }
          : undefined
      }
      createOrder={
        scenario === 'subscription'
          ? undefined
          : async () => {
              if (scenario === 'createError') throw new Error('创建失败');
              return 'mock-order';
            }
      }
      createSubscription={
        scenario === 'subscription'
          ? async () => 'mock-subscription'
          : undefined
      }
      onApprove={async () => setMessage('批准通知，业务仍需确认订单')}
      onCancel={() => setMessage('取消通知')}
      onError={() => setMessage('错误通知')}
    />
  );
  return (
    <section>
      <ProviderBoundary key={currency}>
        {scenario === 'external' ? (
          <Paypal.Provider options={options}>{button}</Paypal.Provider>
        ) : (
          button
        )}
      </ProviderBoundary>
      <button
        onClick={() => {
          setCurrency('EUR');
          setMessage('已切换 EUR');
        }}
      >
        更换币种并重建 Provider
      </button>
      <output data-testid="result">{message}</output>
    </section>
  );
};
export const makePaypalStory = (scenario: string): StoryObj => ({
  render: () => <PaypalDemo scenario={scenario} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    if (scenario === 'missing') {
      await expect(
        c.getByText('缺少 Provider，示例已捕获配置错误')
      ).toBeVisible();
      return;
    }
    if (scenario === 'loading') {
      await expect(c.getByText('加载官方脚本')).toBeVisible();
      return;
    }
    if (scenario === 'scriptError') {
      await expect(c.getByText('官方脚本加载失败')).toBeVisible();
      await status(canvasElement, '脚本失败事件');
      return;
    }
    if (scenario === 'disabled') {
      await expect(c.getByText('模拟 PayPal 批准')).toBeDisabled();
      return;
    }
    if (scenario === 'currency') {
      await userEvent.click(c.getByText('更换币种并重建 Provider'));
      await status(canvasElement, '已切换 EUR');
    }
    if (scenario === 'cancel') {
      await userEvent.click(c.getByText('模拟 PayPal 取消'));
      await status(canvasElement, '取消通知');
      return;
    }
    if (scenario === 'error') {
      await userEvent.click(c.getByText('模拟 PayPal 失败'));
      await status(canvasElement, '错误通知');
      return;
    }
    await userEvent.click(c.getByText('模拟 PayPal 批准'));
    await status(
      canvasElement,
      scenario === 'createError' ? '错误通知' : '批准通知，业务仍需确认订单'
    );
  },
});
