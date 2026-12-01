import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
const Context = createContext<{
  isPending: boolean;
  isRejected: boolean;
} | null>(null);
export const PayPalScriptProvider = ({
  options,
  children,
}: PropsWithChildren<{ options: { clientId: string } }>) => (
  <Context.Provider
    value={{
      isPending: options.clientId === 'mock-pending',
      isRejected: options.clientId === 'mock-rejected',
    }}
  >
    {children}
  </Context.Provider>
);
export const usePayPalScriptReducer = () => {
  const value = useContext(Context);
  if (!value) throw new Error('PayPal 需要 Provider 或 scriptOptions');
  return [value];
};
export const PayPalButtons = ({
  createOrder,
  createSubscription,
  onApprove,
  onCancel,
  onError,
  disabled,
}: any) => (
  <div>
    <button
      disabled={disabled}
      onClick={async () => {
        try {
          const id = await (createOrder?.({}, {}) ??
            createSubscription?.({}, {}));
          await onApprove?.({ orderID: id, subscriptionID: id }, {});
        } catch (error) {
          onError?.(error);
        }
      }}
    >
      模拟 PayPal 批准
    </button>
    <button onClick={() => onCancel?.({}, {})}>模拟 PayPal 取消</button>
    <button onClick={() => onError?.(new Error('模拟错误'))}>
      模拟 PayPal 失败
    </button>
  </div>
);
