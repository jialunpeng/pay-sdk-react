import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
export const loadStripe = async (key: string) => {
  if (key === 'pk_mock_error') throw new Error('模拟初始化失败');
  return { mock: true };
};
const Context = createContext<{ onComplete?: () => void }>({});
export const EmbeddedCheckoutProvider = ({
  options,
  children,
}: PropsWithChildren<{ options: { onComplete?: () => void } }>) => (
  <Context.Provider value={options}>{children}</Context.Provider>
);
export const EmbeddedCheckout = () => {
  const { onComplete } = useContext(Context);
  return (
    <div style={{ padding: 24, border: '1px dashed #635bff' }}>
      <p>Stripe 内嵌收银台模拟</p>
      <button onClick={onComplete}>模拟 Stripe 完成</button>
    </div>
  );
};
