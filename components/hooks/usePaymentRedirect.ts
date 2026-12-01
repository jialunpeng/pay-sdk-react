'use client';

import { useEffect, useRef } from 'react';
import { OpenPayUrlMode, PaymentErrorCode } from '../shared/enums';
import {
  PaymentExecutionError,
  type PaymentRedirectOptions,
} from '../shared/entitys/payment';
import { useLatestCallback } from './useLatestCallback';

let nextWindowId = 0;
export const usePaymentRedirect = (options: PaymentRedirectOptions = {}) => {
  const latest = useRef(options);
  latest.current = options;
  const owned = useRef<Window | null>(null);
  const monitor = useRef<ReturnType<typeof setInterval>>();
  const name = useRef<string>();
  const clearMonitor = () => {
    if (monitor.current !== undefined) clearInterval(monitor.current);
    monitor.current = undefined;
  };
  const close = useLatestCallback(() => {
    clearMonitor();
    owned.current?.close();
    owned.current = null;
  });
  const open = useLatestCallback((rawUrl: string) => {
    if (typeof window === 'undefined')
      throw new PaymentExecutionError(
        PaymentErrorCode.BrowserUnavailable,
        'A browser is required.'
      );
    let url: URL;
    try {
      url = new URL(rawUrl, window.location.href);
    } catch {
      throw new PaymentExecutionError(
        PaymentErrorCode.InvalidParameters,
        'Invalid payment URL.'
      );
    }
    if (!rawUrl?.trim() || !['https:', 'http:'].includes(url.protocol)) {
      throw new PaymentExecutionError(
        PaymentErrorCode.InvalidParameters,
        'Payment URL must use HTTP or HTTPS.'
      );
    }
    const mode = latest.current.openMode ?? OpenPayUrlMode.Href;
    if (mode === OpenPayUrlMode.Window) {
      close();
      if (!name.current) name.current = `pay_sdk_${++nextWindowId}`;
      const child = window.open(
        url.href,
        latest.current.windowName ?? name.current,
        latest.current.windowFeatures
      );
      if (!child)
        throw new PaymentExecutionError(
          PaymentErrorCode.WindowBlocked,
          'The payment window was blocked.'
        );
      owned.current = child;
      monitor.current = setInterval(() => {
        if (owned.current?.closed) {
          clearMonitor();
          owned.current = null;
          latest.current.onWindowClose?.();
        }
      }, 500);
    } else if (mode === OpenPayUrlMode.Replace) {
      window.location.replace(url.href);
    } else if (mode === OpenPayUrlMode.Href) {
      window.location.assign(url.href);
    } else {
      throw new PaymentExecutionError(
        PaymentErrorCode.InvalidParameters,
        'Unsupported opening mode.'
      );
    }
    latest.current.onOpen?.(url.href);
  });
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const config = latest.current;
      if (
        !owned.current ||
        event.source !== owned.current ||
        !config.allowedMessageOrigins?.includes(event.origin) ||
        !config.messageValidator
      )
        return;
      if (config.messageValidator(event)) config.onMessage?.(event);
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      clearMonitor();
      if (latest.current.closeWindowOnUnmount !== false) owned.current?.close();
      owned.current = null;
    };
  }, []);
  return { open, close };
};
