'use client';

import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { loadAirwallex } from 'airwallex-payment-elements';
import type { AirwallexProps } from './interface';

const AirwallexManaged = React.forwardRef<HTMLElement, AirwallexProps>(
  (props, ref) => {
    const {
      type,
      options,
      initOptions,
      instanceOptions,
      onReady,
      onSuccess,
      onError,
      style,
      ...others
    } = props;
    const container = useRef<HTMLDivElement>(null);
    const latest = useRef(props);
    latest.current = props;
    const configuration = JSON.stringify([type, options, initOptions]);
    useImperativeHandle(ref, () => container.current as HTMLElement);
    useEffect(() => {
      let active = true;
      let element: { unmount: () => void } | null = null;
      const node = container.current;
      if (!node) return;
      const ready = (event: Event) => latest.current.onReady?.(event);
      const success = (event: Event) => latest.current.onSuccess?.(event);
      const error = (event: Event) => latest.current.onError?.(event);
      node.addEventListener('onReady', ready);
      node.addEventListener('onSuccess', success);
      node.addEventListener('onError', error);
      const snapshot = latest.current;
      loadAirwallex({ env: 'demo', ...snapshot.initOptions })
        .then((sdk) => {
          if (!active || !sdk) return;
          const created = sdk.createElement(snapshot.type, snapshot.options);
          if (!created) throw new Error('Payment element unavailable.');
          element = created;
          created.mount(node);
        })
        .catch(() => {
          if (active)
            latest.current.onError?.(
              new Error('Unable to initialize Airwallex element.')
            );
        });
      return () => {
        active = false;
        node.removeEventListener('onReady', ready);
        node.removeEventListener('onSuccess', success);
        node.removeEventListener('onError', error);
        element?.unmount();
      };
    }, [configuration]);
    // callbacks are read through latest; keep them out of the DOM.
    void onReady;
    void onSuccess;
    void onError;
    return (
      <div
        {...others}
        ref={container}
        id={instanceOptions?.containerId}
        style={{ width: '100%', ...style }}
      />
    );
  }
);
AirwallexManaged.displayName = 'AirwallexManaged';
export default AirwallexManaged;
