'use client';

import { useEffect, useRef, useState } from 'react';
import { PaymentErrorCode, PaymentExecutionStatus } from '../shared/enums';
import {
  PaymentExecutionError,
  type PaymentExecutionOptions,
  type PaymentExecutionResult,
} from '../shared/entitys/payment';
import { useLatestCallback } from './useLatestCallback';

export interface ExecutionContext {
  signal: AbortSignal;
  isCurrent: () => boolean;
}
export const usePaymentExecution = (options: PaymentExecutionOptions = {}) => {
  const latest = useRef(options);
  latest.current = options;
  const mounted = useRef(false);
  const sequence = useRef(0);
  const pending = useRef(false);
  const controller = useRef<AbortController>();
  const [status, setStatus] = useState(PaymentExecutionStatus.Idle);
  const [error, setError] = useState<PaymentExecutionError | null>(null);
  const cancel = useLatestCallback(() => {
    const wasPending = pending.current;
    sequence.current += 1;
    controller.current?.abort();
    pending.current = false;
    if (mounted.current && wasPending) {
      setStatus(PaymentExecutionStatus.Cancelled);
      latest.current.onLoadingChange?.(false);
      latest.current.onCancel?.();
    }
  });
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      sequence.current += 1;
      controller.current?.abort();
      pending.current = false;
    };
  }, []);
  const run = useLatestCallback(
    async <T>(
      task: (context: ExecutionContext) => T | Promise<T>
    ): Promise<PaymentExecutionResult<T>> => {
      if (!mounted.current) return { status: PaymentExecutionStatus.Cancelled };
      if (pending.current) return { status: PaymentExecutionStatus.Pending };
      const id = ++sequence.current;
      const request = new AbortController();
      controller.current = request;
      pending.current = true;
      setError(null);
      setStatus(PaymentExecutionStatus.Pending);
      const isCurrent = () =>
        mounted.current && sequence.current === id && !request.signal.aborted;
      let result: PaymentExecutionResult<T>;
      try {
        latest.current.onLoadingChange?.(true);
        const permitted = await latest.current.beforePay?.();
        if (!isCurrent()) return { status: PaymentExecutionStatus.Cancelled };
        if (permitted === false) {
          result = { status: PaymentExecutionStatus.Cancelled };
        } else {
          const value = await task({ signal: request.signal, isCurrent });
          if (!isCurrent()) return { status: PaymentExecutionStatus.Cancelled };
          result = { status: PaymentExecutionStatus.Completed, value };
        }
      } catch (cause) {
        if (!isCurrent()) return { status: PaymentExecutionStatus.Cancelled };
        const failure =
          cause instanceof PaymentExecutionError
            ? cause
            : new PaymentExecutionError(
                PaymentErrorCode.ExecutionFailed,
                'Payment execution failed.'
              );
        result = { status: PaymentExecutionStatus.Failed, error: failure };
        setError(failure);
      } finally {
        if (isCurrent()) pending.current = false;
      }
      if (isCurrent()) {
        setStatus(result.status);
        latest.current.onLoadingChange?.(false);
        if (result.error) latest.current.onPaymentError?.(result.error);
        if (result.status === PaymentExecutionStatus.Cancelled)
          latest.current.onCancel?.();
      }
      return result;
    }
  );
  return {
    run,
    cancel,
    status,
    error,
    loading: status === PaymentExecutionStatus.Pending,
  };
};
