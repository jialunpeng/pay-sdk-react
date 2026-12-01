import { createRef } from 'react';
import { act, render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StripeModal, StripePopup } from '../components/Stripe';
import { AirwallexModal, AirwallexPopup } from '../components/Airwallex';
vi.mock('../components/Stripe/stripe', () => ({
  default: (props: any) => (
    <button onClick={() => props.checkoutEvents?.onComplete?.()}>
      完成事件
    </button>
  ),
}));
vi.mock('../components/Airwallex/airwallex', () => ({
  default: (props: any) => (
    <>
      <button onClick={() => props.onSuccess?.({})}>成功事件</button>
      <button onClick={() => props.onError?.({})}>错误事件</button>
    </>
  ),
}));
vi.mock('../components/pay-popup', () => ({
  default: (props: any) => (props.visible ? <div>{props.children}</div> : null),
}));
const stripeProps = { stripeKey: 'pk_mock', clientSecret: 'cs_mock' };
for (const [label, Component] of [
  ['Modal', StripeModal],
  ['Popup', StripePopup],
] as const) {
  describe(`Stripe ${label} 完成策略`, () => {
    it.each([undefined, false, true])('非受控 closeOnComplete=%s', (flag) => {
      const ref = createRef<any>(),
        event = vi.fn();
      const v = render(
        <Component
          ref={ref}
          closeOnComplete={flag}
          stripeProps={{
            ...stripeProps,
            checkoutEvents: { onComplete: event },
          }}
        />
      );
      act(() => ref.current.open());
      fireEvent.click(v.getByText('完成事件'));
      expect(event).toHaveBeenCalledTimes(1);
      expect(Boolean(v.queryByText('完成事件'))).toBe(flag !== true);
    });
    it('受控显示只通知关闭，由调用方更新 visible', () => {
      const close = vi.fn();
      const v = render(
        <Component
          visible
          closeOnComplete
          onClose={close}
          stripeProps={stripeProps}
        />
      );
      fireEvent.click(v.getByText('完成事件'));
      expect(close).toHaveBeenCalledTimes(1);
      expect(v.getByText('完成事件')).toBeTruthy();
      v.rerender(
        <Component visible={false} closeOnComplete stripeProps={stripeProps} />
      );
      expect(v.queryByText('完成事件')).toBe(null);
    });
  });
}
for (const [label, Component] of [
  ['Modal', AirwallexModal],
  ['Popup', AirwallexPopup],
] as const) {
  describe(`Airwallex ${label} 关闭策略`, () => {
    it.each(['onSuccess', 'onError'] as const)(
      '%s 默认关闭，可选保留',
      (event) => {
        const key = event === 'onSuccess' ? 'closeOnSuccess' : 'closeOnError',
          text = event === 'onSuccess' ? '成功事件' : '错误事件';
        for (const value of [undefined, false, true]) {
          const ref = createRef<any>(),
            callback = vi.fn();
          const v = render(
            <Component
              ref={ref}
              {...{ [key]: value }}
              airwallexProps={{ type: 'card', options: {}, [event]: callback }}
            />
          );
          act(() => ref.current.open());
          fireEvent.click(v.getByText(text));
          expect(callback).toHaveBeenCalledTimes(1);
          expect(Boolean(v.queryByText(text))).toBe(value === false);
          v.unmount();
        }
      }
    );
    it('受控显示通过支付事件交给业务更新', () => {
      const callback = vi.fn();
      const v = render(
        <Component
          visible
          airwallexProps={{ type: 'card', options: {}, onSuccess: callback }}
        />
      );
      fireEvent.click(v.getByText('成功事件'));
      expect(callback).toHaveBeenCalledTimes(1);
      expect(v.getByText('成功事件')).toBeTruthy();
    });
  });
}
