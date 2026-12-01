'use client';

import { useRef } from 'react';
import type { InitResult, SDKOptions } from '@airwallex/components-sdk';
import { usePaymentExecution } from '../../hooks/usePaymentExecution';
import { usePaymentRedirect } from '../../hooks/usePaymentRedirect';
import { useLatestCallback } from '../../hooks/useLatestCallback';
import { OpenPayUrlMode, PaymentErrorCode } from '../../shared/enums';
import {
  PaymentExecutionError,
  type CheckoutSource,
} from '../../shared/entitys/payment';
import {
  AirwallexCheckoutTarget,
  UseAirwallexCheckoutOptions,
  UseAirwallexCheckoutReturn,
} from '../interface';

/**
 * @zh URL 跳转或官方托管 Checkout；不在挂载时执行。
 * @en URL or official hosted checkout; no mount-time execution.
 * @since 1.2.0
 */
export const useAirwallexCheckout = (
  options: UseAirwallexCheckoutOptions = {}
): UseAirwallexCheckoutReturn => {
  const latest = useRef(options);
  latest.current = options;
  const initialized = useRef<{ key: string; value: Promise<InitResult> }>();
  const execution = usePaymentExecution(options);
  const redirect = usePaymentRedirect(options.redirectOptions);
  const openCheckout = useLatestCallback(
    (source: CheckoutSource<AirwallexCheckoutTarget>) =>
      execution.run(async (context) => {
        const target =
          typeof source === 'function' ? await source(context.signal) : source;
        if (!context.isCurrent()) return;
        if (target === null) {
          execution.cancel();
          return;
        }
        if (target && typeof target.url === 'string') {
          redirect.open(target.url);
          return;
        }
        const params = target?.checkout;
        if (
          !params?.client_secret ||
          !params.currency ||
          (params.mode === 'recurring'
            ? !params.customer_id
            : !params.intent_id)
        ) {
          throw new PaymentExecutionError(
            PaymentErrorCode.InvalidParameters,
            'Required hosted checkout parameters are missing.'
          );
        }
        const mode = latest.current.redirectOptions?.openMode;
        if (mode && mode !== OpenPayUrlMode.Href)
          throw new PaymentExecutionError(
            PaymentErrorCode.InvalidParameters,
            'Official hosted checkout navigates the current page.'
          );
        if (typeof window === 'undefined')
          throw new PaymentExecutionError(
            PaymentErrorCode.BrowserUnavailable,
            'A browser is required.'
          );
        const initOptions: SDKOptions = {
          ...latest.current.initOptions,
          enabledElements: ['payments'],
        };
        const key = JSON.stringify(initOptions);
        if (!initialized.current || initialized.current.key !== key) {
          const value = import('@airwallex/components-sdk').then(({ init }) =>
            init(initOptions)
          );
          initialized.current = { key, value };
          value.catch(() => {
            if (initialized.current?.value === value)
              initialized.current = undefined;
          });
        }
        let instance: InitResult;
        try {
          instance = await initialized.current.value;
        } catch {
          throw new PaymentExecutionError(
            PaymentErrorCode.InitializationFailed,
            'Unable to initialize Airwallex.'
          );
        }
        if (!context.isCurrent()) return;
        if (!instance.payments)
          throw new PaymentExecutionError(
            PaymentErrorCode.InitializationFailed,
            'Airwallex payments are unavailable.'
          );
        await instance.payments.redirectToCheckout(params);
      })
  );
  const closeCheckout = useLatestCallback(() => {
    execution.cancel();
    redirect.close();
  });
  return { ...execution, openCheckout, closeCheckout };
};
