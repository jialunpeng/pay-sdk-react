'use client';

import React from 'react';
import Button from '../Button';
import { StripeCheckoutButtonProps } from './interface';
import { useStripeCheckout } from './hooks/useStripeCheckout';

/**
 * @zh Stripe 托管支付按钮，复用 useStripeCheckout。
 * @en Hosted Stripe button sharing useStripeCheckout.
 * @since 1.2.0
 */
const StripeCheckoutButton = (props: StripeCheckoutButtonProps) => {
  const {
    url,
    createOrder,
    redirectOptions,
    beforePay,
    onLoadingChange,
    onPaymentError,
    onCancel,
    children = 'Stripe',
    onClick,
    loading,
    ...buttonProps
  } = props;
  const checkout = useStripeCheckout({
    redirectOptions,
    beforePay,
    onLoadingChange,
    onPaymentError,
    onCancel,
  });
  return (
    <Button
      {...buttonProps}
      loading={checkout.loading || loading}
      onClick={async (event) => {
        event.persist();
        await onClick?.(event);
        if (!event.defaultPrevented)
          await checkout.openCheckout(createOrder ?? { url: url ?? '' });
      }}
    >
      {children}
    </Button>
  );
};
export default React.memo(StripeCheckoutButton);
