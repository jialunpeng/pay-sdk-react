'use client';

import React, { useEffect, useRef } from 'react';
import {
  PayPalButtons,
  PayPalScriptProvider,
  usePayPalScriptReducer,
} from '@paypal/react-paypal-js';
import { PaypalSmartButtonProps } from './interface';

const SmartButtonContent = ({
  loadingContent,
  errorContent,
  onScriptError,
  ...props
}: Omit<PaypalSmartButtonProps, 'scriptOptions'>) => {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();
  const onError = useRef(onScriptError);
  onError.current = onScriptError;
  useEffect(() => {
    if (isRejected) onError.current?.();
  }, [isRejected]);
  if (isRejected && errorContent !== undefined) return <>{errorContent}</>;
  if (isPending && loadingContent !== undefined) return <>{loadingContent}</>;
  return <PayPalButtons {...props} />;
};
/**
 * @zh PayPal 官方按钮封装，业务负责确认订单。
 * @en Official PayPal button wrapper; the caller verifies orders.
 * @since 1.2.0
 */
const PaypalSmartButton = ({
  scriptOptions,
  ...props
}: PaypalSmartButtonProps) => {
  if (scriptOptions)
    return (
      <PayPalScriptProvider options={scriptOptions}>
        <SmartButtonContent {...props} />
      </PayPalScriptProvider>
    );
  return <SmartButtonContent {...props} />;
};
export default React.memo(PaypalSmartButton);
