import { act, render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Wechat from '../components/Wechat';
import Alipay from '../components/Alipay';
import Pix from '../components/Pix';
import Stripe from '../components/Stripe';
import Airwallex from '../components/Airwallex';
import { PaypalButton } from '../components/Paypal';
import { PayssionButton } from '../components/Payssion';
const cases = [
  ['Wechat', Wechat.Button, {}],
  ['Alipay', Alipay.Button, {}],
  ['Pix', Pix.Button, {}],
  ['Stripe', Stripe.Button, {}],
  ['Airwallex', Airwallex.Button, { payMode: 'redirect' }],
  ['Paypal', PaypalButton, {}],
  ['Payssion', PayssionButton, {}],
] as const;
const settle = async () => {
  await act(async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  });
};
describe.each(cases)('%s 可选管理流程', (_name, Component, props) => {
  it('加载期间不会重复下单；卸载后不打开支付 UI', async () => {
    let resolve!: (v: any) => void;
    const create = vi.fn(
        () =>
          new Promise<any>((r) => {
            resolve = r;
          })
      ),
      click = vi.fn(),
      loading = vi.fn();
    const AnyComponent = Component as any;
    const v = render(
      <AnyComponent
        {...props}
        createOrder={create}
        onClick={click}
        executionOptions={{ onLoadingChange: loading }}
      />
    );
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(v.getByRole('button').hasAttribute('disabled')).toBe(true);
    fireEvent.click(v.getByRole('button'));
    expect(create).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
    v.unmount();
    await act(async () => resolve({}));
    expect(loading.mock.calls.map((c) => c[0])).toEqual([true]);
  });
  it('beforePay 中止时不调用创建回调', async () => {
    const create = vi.fn(),
      cancel = vi.fn();
    const AnyComponent = Component as any;
    const v = render(
      <AnyComponent
        {...props}
        createOrder={create}
        executionOptions={{ beforePay: () => false, onCancel: cancel }}
      />
    );
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(create).not.toHaveBeenCalled();
    expect(cancel).toHaveBeenCalledTimes(1);
  });
  it('创建失败后通知一次，可再次点击重试', async () => {
    const create = vi.fn().mockRejectedValue(new Error('private')),
      error = vi.fn();
    const AnyComponent = Component as any;
    const v = render(
      <AnyComponent
        {...props}
        createOrder={create}
        executionOptions={{ onPaymentError: error }}
      />
    );
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0][0].message).not.toContain('private');
    expect(v.getByRole('button').hasAttribute('disabled')).toBe(false);
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(error).toHaveBeenCalledTimes(2);
  });
  it('阻止默认事件时不会执行 createOrder', async () => {
    const create = vi.fn();
    const AnyComponent = Component as any;
    const v = render(
      <AnyComponent
        {...props}
        createOrder={create}
        onClick={(e: any) => e.preventDefault()}
        executionOptions={{}}
      />
    );
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(create).not.toHaveBeenCalled();
  });
  it('无效创建结果会报告参数错误，不打开无效支付界面', async () => {
    const error = vi.fn();
    const AnyComponent = Component as any;
    const v = render(
      <AnyComponent
        {...props}
        createOrder={async () => ({})}
        executionOptions={{ onPaymentError: error }}
      />
    );
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0][0].code).toBe('invalid_parameters');
  });
});
