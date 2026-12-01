import { useEffect, useRef, useState } from 'react';

export interface DemoWindow {
  closed: boolean;
  close: () => void;
  focus: () => void;
}
export interface BrowserController {
  url: string;
  blocked: boolean;
  opens: number;
  closes: number;
  features: string | undefined;
  name: string | undefined;
  child: DemoWindow | null;
  closeByUser: () => void;
  message: (valid: boolean) => void;
}
let count = 0;
const controllers = new Map<string, BrowserController>();
let original: typeof window.open | undefined;
const install = () => {
  if (original) return;
  original = window.open;
  window.open = ((url?: string | URL, name?: string, features?: string) => {
    const parsed = new URL(String(url), window.location.href);
    const control = controllers.get(
      parsed.searchParams.get('sdkScenario') ?? ''
    );
    if (!control) return original?.call(window, url, name, features) ?? null;
    control.opens++;
    control.features = features;
    control.name = name;
    if (control.blocked) return null;
    const child: DemoWindow = {
      closed: false,
      focus: () => undefined,
      close: () => {
        if (!child.closed) control.closes++;
        child.closed = true;
      },
    };
    control.child = child;
    return child as unknown as Window;
  }) as typeof window.open;
};
export const useDemoBrowser = () => {
  const [id] = useState(() => `scenario-${++count}`);
  const ref = useRef<BrowserController>();
  if (!ref.current) {
    const control: BrowserController = {
      url: `${window.location.origin}/mock-checkout.html?sdkScenario=${id}`,
      blocked: false,
      opens: 0,
      closes: 0,
      features: undefined,
      name: undefined,
      child: null,
      closeByUser: () => {
        if (control.child) control.child.closed = true;
      },
      message: (valid) => {
        const event = new MessageEvent('message', {
          origin: valid ? window.location.origin : 'https://untrusted.example',
          data: valid ? 'verified-order' : 'unrelated',
        });
        Object.defineProperty(event, 'source', { value: control.child });
        window.dispatchEvent(event);
      },
    };
    ref.current = control;
  }
  useEffect(() => {
    const control = ref.current!;
    controllers.set(id, control);
    install();
    return () => {
      control.child?.close();
      controllers.delete(id);
      if (!controllers.size && original) {
        window.open = original;
        original = undefined;
      }
    };
  }, [id]);
  return ref.current;
};
