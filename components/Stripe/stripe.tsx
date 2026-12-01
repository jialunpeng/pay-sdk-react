import React, {
  memo,
  PropsWithChildren,
  useImperativeHandle,
  useMemo,
  useEffect,
  useRef,
} from 'react';
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useLatestCallback } from '../hooks/useLatestCallback';
import { StripeProps } from './interface';
import cs from '../utils/classNames';
import { getPrefixCls } from '../utils/getPrefixCls';

const Stripe = React.forwardRef<HTMLElement, PropsWithChildren<StripeProps>>(
  (props, ref) => {
    const {
      stripeKey,
      clientSecret,
      checkoutEvents,
      instanceKey,
      className = '',
      ...others
    } = props;

    const events = useRef(checkoutEvents);
    events.current = checkoutEvents;
    const onComplete = useLatestCallback(() => events.current?.onComplete?.());
    const stripeRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => stripeRef.current as HTMLElement);

    const stripePromise = useMemo(() => {
      if (!stripeKey) {
        return null;
      }
      return loadStripe?.(stripeKey);
    }, [stripeKey]);

    const observeCheckout = Boolean(checkoutEvents);
    useEffect(() => {
      if (!observeCheckout || !stripePromise) return;
      let active = true;
      Promise.resolve(stripePromise)
        .then((instance) => {
          if (!active) return;
          if (instance) events.current?.onInitialized?.();
          else events.current?.onInitializationError?.();
        })
        .catch(() => {
          if (active) events.current?.onInitializationError?.();
        });
      return () => {
        active = false;
      };
    }, [stripePromise, observeCheckout]);

    const classNames = cs(getPrefixCls('pay-stripe'), className);

    return (
      <div ref={stripeRef} {...others} className={classNames}>
        {clientSecret && stripePromise && (
          <EmbeddedCheckoutProvider
            key={instanceKey}
            stripe={stripePromise}
            options={{
              clientSecret,
              ...(observeCheckout ? { onComplete } : {}),
            }}
          >
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        )}
      </div>
    );
  }
);

Stripe.displayName = 'Stripe';

export default memo(Stripe);
