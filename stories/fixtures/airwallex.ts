let instances = 0;
export const init = async (options?: { locale?: string }) => {
  if (options?.locale === 'mock-error') throw new Error('模拟初始化失败');
  return {
    payments: {
      redirectToCheckout: async (options: unknown) => {
        window.dispatchEvent(
          new CustomEvent('sdk-demo-hosted', { detail: options })
        );
      },
    },
  };
};
export const loadAirwallex = async (options?: { locale?: string }) => {
  if (options?.locale === 'mock-error') throw new Error('模拟内嵌初始化失败');
  return {
    createElement: (type: string, _options?: unknown) => {
      let node: HTMLElement | null = null;
      const mount = (target: HTMLElement | string) => {
        node =
          typeof target === 'string' ? document.querySelector(target) : target;
        if (!node) return;
        node.textContent = '';
        node.dataset.mockType = type;
        node.dataset.mockInstance = String(++instances);
        for (const [label, event] of [
          ['模拟 Airwallex 完成', 'onSuccess'],
          ['模拟 Airwallex 失败', 'onError'],
        ]) {
          const button = document.createElement('button');
          button.textContent = label;
          button.onclick = () => node?.dispatchEvent(new CustomEvent(event));
          node.appendChild(button);
        }
        node.dispatchEvent(new CustomEvent('onReady'));
      };
      return {
        mount,
        unmount: () => {
          if (node) node.textContent = '';
          node = null;
        },
      };
    },
  };
};
