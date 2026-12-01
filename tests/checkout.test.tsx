import React, { StrictMode } from 'react';
import { act, render, renderHook, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useStripeCheckout } from '../components/Stripe/hooks/useStripeCheckout';
import { useAirwallexCheckout } from '../components/Airwallex/hooks/useAirwallexCheckout';
import StripeCheckoutButton from '../components/Stripe/stripe-checkout-button';
import AirwallexCheckoutButton from '../components/Airwallex/airwallex-checkout-button';
import {
  OpenPayUrlMode,
  PaymentErrorCode,
  PaymentExecutionStatus,
} from '../components/shared/enums';
const official = vi.hoisted(() => ({ init: vi.fn(), redirect: vi.fn() }));
vi.mock('@airwallex/components-sdk', () => ({ init: official.init }));
const deferred = <T,>() => {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });
  return { promise, resolve };
};
const settle = async () => {
  await act(async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  });
};
const target = { url: 'https://payments.example/checkout' };
let children: {
  closed: boolean;
  close: ReturnType<typeof vi.fn>;
  focus: ReturnType<typeof vi.fn>;
}[];
const options = () => ({
  redirectOptions: { openMode: OpenPayUrlMode.Window },
});
beforeEach(() => {
  children = [];
  vi.spyOn(window, 'open').mockImplementation(() => {
    const child = {
      closed: false,
      close: vi.fn(function (this: { closed: boolean }) {
        this.closed = true;
      }),
      focus: vi.fn(),
    };
    children.push(child);
    return child as unknown as Window;
  });
  official.init
    .mockReset()
    .mockResolvedValue({ payments: { redirectToCheckout: official.redirect } });
  official.redirect.mockReset();
});
describe('Stripe 托管执行', () => {
  it('挂载不创建订单或打开窗口', () => {
    renderHook(() => useStripeCheckout(options()));
    expect(window.open).not.toHaveBeenCalled();
  });
  it('打开地址，状态只标识前端执行完成', async () => {
    const opened = vi.fn();
    const hook = renderHook(() =>
      useStripeCheckout({
        redirectOptions: { ...options().redirectOptions, onOpen: opened },
      })
    );
    let result;
    await act(async () => {
      result = await hook.result.current.openCheckout(target);
    });
    expect(result).toEqual({
      status: PaymentExecutionStatus.Completed,
      value: undefined,
    });
    expect(window.open).toHaveBeenCalledTimes(1);
    expect(opened).toHaveBeenCalledWith(target.url);
    expect(hook.result.current.loading).toBe(false);
  });
  it.each(['', 'javascript:alert(1)', 'data:text/html,wrong'])(
    '拒绝无效支付地址 %s',
    async (url) => {
      const error = vi.fn();
      const hook = renderHook(() =>
        useStripeCheckout({ ...options(), onPaymentError: error })
      );
      await act(async () => {
        await hook.result.current.openCheckout({ url });
      });
      expect(window.open).not.toHaveBeenCalled();
      expect(error).toHaveBeenCalledTimes(1);
      expect(hook.result.current.error?.code).toBe(
        PaymentErrorCode.InvalidParameters
      );
    }
  );
  it('报告被拦截的窗口，不伪造成功', async () => {
    vi.mocked(window.open).mockReturnValue(null);
    const hook = renderHook(() => useStripeCheckout(options()));
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    expect(hook.result.current.error?.code).toBe(
      PaymentErrorCode.WindowBlocked
    );
  });
  it('参数重新创建不会重开或关闭窗口', async () => {
    const hook = renderHook(() => useStripeCheckout(options()));
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    const method = hook.result.current.openCheckout;
    hook.rerender();
    expect(hook.result.current.openCheckout).toBe(method);
    expect(window.open).toHaveBeenCalledTimes(1);
    expect(children[0].close).not.toHaveBeenCalled();
  });
  it('同一执行同步拒绝重复调用', async () => {
    const pending = deferred<typeof target>();
    const factory = vi.fn(() => pending.promise);
    const hook = renderHook(() => useStripeCheckout(options()));
    let first: Promise<unknown>;
    act(() => {
      first = hook.result.current.openCheckout(factory);
    });
    let second;
    await act(async () => {
      second = await hook.result.current.openCheckout(factory);
    });
    expect(factory).toHaveBeenCalledTimes(1);
    expect(second).toEqual({ status: PaymentExecutionStatus.Pending });
    await act(async () => {
      pending.resolve(target);
      await first;
    });
    expect(window.open).toHaveBeenCalledTimes(1);
  });
  it.each(['cancel', 'unmount'])(
    '%s 后忽略迟到响应并中止信号',
    async (action) => {
      const pending = deferred<typeof target>();
      let signal: AbortSignal | undefined;
      const hook = renderHook(() => useStripeCheckout(options()));
      let result: Promise<unknown>;
      act(() => {
        result = hook.result.current.openCheckout((value) => {
          signal = value;
          return pending.promise;
        });
      });
      await settle();
      if (action === 'cancel') act(() => hook.result.current.cancel());
      else hook.unmount();
      expect(signal?.aborted).toBe(true);
      await act(async () => {
        pending.resolve(target);
        await result;
      });
      expect(window.open).not.toHaveBeenCalled();
    }
  );
  it('beforePay 拒绝时不创建订单', async () => {
    const create = vi.fn();
    const cancel = vi.fn();
    const hook = renderHook(() =>
      useStripeCheckout({
        ...options(),
        beforePay: async () => false,
        onCancel: cancel,
      })
    );
    await act(async () => {
      await hook.result.current.openCheckout(create);
    });
    expect(create).not.toHaveBeenCalled();
    expect(cancel).toHaveBeenCalledTimes(1);
  });
  it('null 正常结束，不制造永不结束的 Promise', async () => {
    const hook = renderHook(() => useStripeCheckout(options()));
    let result;
    await act(async () => {
      result = await hook.result.current.openCheckout(async () => null);
    });
    expect(result).toEqual({ status: PaymentExecutionStatus.Cancelled });
    expect(hook.result.current.loading).toBe(false);
  });
  it('失败后允许重新执行，加载事件顺序正确', async () => {
    const loading = vi.fn();
    const hook = renderHook(() =>
      useStripeCheckout({ ...options(), onLoadingChange: loading })
    );
    await act(async () => {
      await hook.result.current.openCheckout(async () => {
        throw new Error('private');
      });
    });
    expect(hook.result.current.error?.message).not.toContain('private');
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    expect(loading.mock.calls.map(([value]) => value)).toEqual([
      true,
      false,
      true,
      false,
    ]);
    expect(hook.result.current.error).toBe(null);
  });
  it('关闭当前实例窗口与手动关闭事件分开', async () => {
    vi.useFakeTimers();
    const closed = vi.fn();
    const hook = renderHook(() =>
      useStripeCheckout({
        redirectOptions: {
          ...options().redirectOptions,
          onWindowClose: closed,
        },
      })
    );
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    children[0].closed = true;
    act(() => vi.advanceTimersByTime(600));
    expect(closed).toHaveBeenCalledTimes(1);
    hook.rerender();
    act(() => vi.advanceTimersByTime(600));
    expect(closed).toHaveBeenCalledTimes(1);
  });
  it('新窗口实例彼此独立', async () => {
    const one = renderHook(() => useStripeCheckout(options()));
    const two = renderHook(() => useStripeCheckout(options()));
    await act(async () => {
      await one.result.current.openCheckout(target);
      await two.result.current.openCheckout(target);
    });
    expect(vi.mocked(window.open).mock.calls[0][1]).not.toBe(
      vi.mocked(window.open).mock.calls[1][1]
    );
    one.unmount();
    expect(children[0].close).toHaveBeenCalledTimes(1);
    expect(children[1].close).not.toHaveBeenCalled();
  });
  it('可保留卸载后的支付窗口', async () => {
    const hook = renderHook(() =>
      useStripeCheckout({
        redirectOptions: {
          ...options().redirectOptions,
          closeWindowOnUnmount: false,
        },
      })
    );
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    hook.unmount();
    expect(children[0].close).not.toHaveBeenCalled();
  });
  it('仅接收来源、窗口及当前校验均匹配的消息', async () => {
    const message = vi.fn();
    const hook = renderHook(() =>
      useStripeCheckout({
        redirectOptions: {
          ...options().redirectOptions,
          allowedMessageOrigins: ['https://payments.example'],
          messageValidator: (event) => event.data === 'verified',
          onMessage: message,
        },
      })
    );
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    for (const data of [
      {
        origin: 'https://wrong.example',
        source: children[0],
        data: 'verified',
      },
      { origin: 'https://payments.example', source: null, data: 'verified' },
      {
        origin: 'https://payments.example',
        source: children[0],
        data: 'wrong',
      },
      {
        origin: 'https://payments.example',
        source: children[0],
        data: 'verified',
      },
    ])
      act(() =>
        window.dispatchEvent(
          new MessageEvent('message', data as MessageEventInit)
        )
      );
    expect(message).toHaveBeenCalledTimes(1);
  });
  it('StrictMode 不自动打开支付', () => {
    renderHook(() => useStripeCheckout(options()), { wrapper: StrictMode });
    expect(window.open).not.toHaveBeenCalled();
  });
  it('按钮等待 createOrder，完成后只打开一次', async () => {
    const pending = deferred<typeof target>();
    const create = vi.fn(() => pending.promise);
    const view = render(
      <StripeCheckoutButton {...options()} createOrder={create}>
        Pay
      </StripeCheckoutButton>
    );
    fireEvent.click(view.getByRole('button'));
    await settle();
    expect(view.getByRole('button').hasAttribute('disabled')).toBe(true);
    fireEvent.click(view.getByRole('button'));
    await act(async () => pending.resolve(target));
    expect(create).toHaveBeenCalledTimes(1);
    expect(window.open).toHaveBeenCalledTimes(1);
  });
  it('按钮阻止默认事件后不下单', async () => {
    const create = vi.fn();
    const view = render(
      <StripeCheckoutButton
        createOrder={create}
        onClick={(event) => event.preventDefault()}
      >
        Pay
      </StripeCheckoutButton>
    );
    fireEvent.click(view.getByRole('button'));
    await settle();
    expect(create).not.toHaveBeenCalled();
  });
});
describe('Airwallex 托管执行', () => {
  const checkout = {
    client_secret: 'test-secret',
    intent_id: 'intent',
    currency: 'USD',
    mode: 'payment' as const,
  };
  it('URL 分支不加载官方 SDK', async () => {
    const hook = renderHook(() => useAirwallexCheckout(options()));
    await act(async () => {
      await hook.result.current.openCheckout(target);
    });
    expect(window.open).toHaveBeenCalledTimes(1);
    expect(official.init).not.toHaveBeenCalled();
  });
  it.each(['payment', 'recurring'] as const)(
    '完整透传 %s 参数',
    async (mode) => {
      const hook = renderHook(() =>
        useAirwallexCheckout({ initOptions: { env: 'demo' } })
      );
      const params = {
        ...checkout,
        mode,
        customer_id: 'customer',
        recurringOptions: {
          next_triggered_by: 'merchant' as const,
          merchant_trigger_reason: 'scheduled' as const,
          metadata: { order_id: 'order' },
        },
        successUrl: 'https://example.com/result',
      };
      await act(async () => {
        await hook.result.current.openCheckout({ checkout: params });
      });
      expect(official.init).toHaveBeenCalledWith({
        env: 'demo',
        enabledElements: ['payments'],
      });
      expect(official.redirect).toHaveBeenCalledWith(params);
    }
  );
  it('同配置重用初始化，失败可重试', async () => {
    official.init.mockRejectedValueOnce(new Error('offline'));
    const hook = renderHook(() => useAirwallexCheckout());
    await act(async () => {
      await hook.result.current.openCheckout({ checkout });
    });
    expect(hook.result.current.error?.code).toBe(
      PaymentErrorCode.InitializationFailed
    );
    await act(async () => {
      await hook.result.current.openCheckout({ checkout });
      await hook.result.current.openCheckout({ checkout });
    });
    expect(official.init).toHaveBeenCalledTimes(2);
  });
  it.each([
    { ...checkout, intent_id: '' },
    { ...checkout, client_secret: '' },
    { ...checkout, currency: '' },
    { ...checkout, mode: 'recurring' as const, customer_id: '' },
  ])('拒绝缺少必须凭证 %j', async (params) => {
    const hook = renderHook(() => useAirwallexCheckout());
    await act(async () => {
      await hook.result.current.openCheckout({ checkout: params });
    });
    expect(hook.result.current.error?.code).toBe(
      PaymentErrorCode.InvalidParameters
    );
    expect(official.init).not.toHaveBeenCalled();
  });
  it('凭证分支不承诺新窗口模式', async () => {
    const hook = renderHook(() => useAirwallexCheckout(options()));
    await act(async () => {
      await hook.result.current.openCheckout({ checkout });
    });
    expect(official.init).not.toHaveBeenCalled();
  });
  it('取消后迟到的初始化不跳转', async () => {
    const pending = deferred<any>();
    official.init.mockReturnValue(pending.promise);
    const hook = renderHook(() => useAirwallexCheckout());
    let result: Promise<unknown>;
    act(() => {
      result = hook.result.current.openCheckout({ checkout });
    });
    await settle();
    act(() => hook.result.current.cancel());
    await act(async () => {
      pending.resolve({ payments: { redirectToCheckout: official.redirect } });
      await result;
    });
    expect(official.redirect).not.toHaveBeenCalled();
  });
  it('按钮复用同一执行 Hook', async () => {
    const view = render(
      <AirwallexCheckoutButton target={target} {...options()}>
        Airwallex
      </AirwallexCheckoutButton>
    );
    fireEvent.click(view.getByRole('button'));
    await settle();
    expect(window.open).toHaveBeenCalledTimes(1);
  });
});
