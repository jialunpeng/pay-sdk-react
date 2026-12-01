import { useEffect, useRef, useState } from 'react';
import makeQrcode from '../utils/qrcode';
import type { PaymentQrAppearance } from '../shared/entitys/payment';

export const usePaymentQr = (
  value: string,
  image: boolean,
  options: PaymentQrAppearance
) => {
  const callbacks = useRef(options);
  callbacks.current = options;
  const [state, setState] = useState({
    imageUrl: '',
    loading: true,
    failed: false,
  });
  useEffect(() => {
    let active = true;
    setState({ imageUrl: '', loading: true, failed: false });
    const task = image ? Promise.resolve(value) : makeQrcode(value);
    task
      .then((imageUrl) => {
        if (!active) return;
        setState({ imageUrl, loading: false, failed: false });
        callbacks.current.onQrReady?.(imageUrl);
      })
      .catch(() => {
        if (!active) return;
        setState({ imageUrl: '', loading: false, failed: true });
        callbacks.current.onQrError?.();
      });
    return () => {
      active = false;
    };
  }, [value, image]);
  return state;
};
