import { usePaymentExecution } from './usePaymentExecution';
import { useLatestCallback } from './useLatestCallback';
import { PaymentErrorCode } from '../shared/enums';
import {
  PaymentExecutionError,
  type PaymentExecutionOptions,
} from '../shared/entitys/payment';

export const useManagedOrder = <T>(
  factory: (() => Promise<T>) | undefined,
  receive: (target: T) => void,
  options?: PaymentExecutionOptions,
  validate?: (target: T) => boolean
) => {
  const execution = usePaymentExecution(options);
  const run = useLatestCallback(() =>
    execution.run(async (context) => {
      if (!factory)
        throw new PaymentExecutionError(
          PaymentErrorCode.InvalidParameters,
          'createOrder is required for managed order execution.'
        );
      const target = await factory();
      if (!context.isCurrent()) return;
      if (target == null) {
        execution.cancel();
        return;
      }
      if (validate && !validate(target))
        throw new PaymentExecutionError(
          PaymentErrorCode.InvalidParameters,
          'Invalid payment parameters returned by createOrder.'
        );
      receive(target);
    })
  );
  return { ...execution, run };
};
