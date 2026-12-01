'use client';

import { usePaymentExecution } from '../../hooks/usePaymentExecution';
import { usePaymentRedirect } from '../../hooks/usePaymentRedirect';
import { useLatestCallback } from '../../hooks/useLatestCallback';
import { PaymentErrorCode } from '../../shared/enums';
import {
  PaymentExecutionError,
  type CheckoutSource,
} from '../../shared/entitys/payment';
import {
  StripeCheckoutTarget,
  UseStripeCheckoutOptions,
  UseStripeCheckoutReturn,
} from '../interface';

/**
 * @zh 打开 Stripe 托管支付页面，不自动下单。
 * @en Open hosted Stripe checkout; no automatic order creation.
 * @since 1.2.0
 */
export const useStripeCheckout = (
  options: UseStripeCheckoutOptions = {}
): UseStripeCheckoutReturn => {
  const execution = usePaymentExecution(options);
  const redirect = usePaymentRedirect(options.redirectOptions);
  const openCheckout = useLatestCallback(
    (source: CheckoutSource<StripeCheckoutTarget>) =>
      execution.run(async (context) => {
        const target =
          typeof source === 'function' ? await source(context.signal) : source;
        if (!context.isCurrent()) return;
        if (target === null) {
          execution.cancel();
          return;
        }
        if (!target || typeof target.url !== 'string')
          throw new PaymentExecutionError(
            PaymentErrorCode.InvalidParameters,
            'A payment URL is required.'
          );
        redirect.open(target.url);
      })
  );
  const closeCheckout = useLatestCallback(() => {
    execution.cancel();
    redirect.close();
  });
  return { ...execution, openCheckout, closeCheckout };
};
