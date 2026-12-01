'use client';

import React from 'react';
import Button from '../Button';
import { AirwallexCheckoutButtonProps } from './interface';
import { useAirwallexCheckout } from './hooks/useAirwallexCheckout';

/**
 * @zh Airwallex 托管支付按钮，复用 useAirwallexCheckout。
 * @en Hosted Airwallex button sharing useAirwallexCheckout.
 * @since 1.2.0
 */
const AirwallexCheckoutButton = (props: AirwallexCheckoutButtonProps) => {
  const {
    target,
    createOrder,
    redirectOptions,
    initOptions,
    beforePay,
    onLoadingChange,
    onPaymentError,
    onCancel,
    children = 'Airwallex',
    onClick,
    loading,
    ...buttonProps
  } = props;
  const checkout = useAirwallexCheckout({
    redirectOptions,
    initOptions,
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
          await checkout.openCheckout(createOrder ?? target ?? { url: '' });
      }}
    >
      {children}
    </Button>
  );
};
export default React.memo(AirwallexCheckoutButton);
