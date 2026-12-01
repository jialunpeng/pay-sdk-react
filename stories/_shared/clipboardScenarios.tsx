import type { StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useEffect, useRef, useState } from 'react';
import { Pix } from '../../components';
import { click, pause, status } from './storyUtils';
const ClipboardDemo = ({ scenario }: { scenario: string }) => {
  const [events, setEvents] = useState<string[]>([]),
    [mounted, setMounted] = useState(true);
  const pending = useRef<() => void>();
  useEffect(() => {
    const descriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard'),
      copy = document.execCommand;
    const writeText = async () => {
      if (scenario === 'late')
        await new Promise<void>((resolve) => {
          pending.current = resolve;
        });
      else if (scenario === 'fallback' || scenario === 'failure')
        throw new Error('模拟剪贴板不可用');
    };
    const clipboard = { writeText };
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: clipboard,
    });
    document.execCommand = () => scenario === 'fallback';
    return () => {
      if (navigator.clipboard === (clipboard as unknown)) {
        if (descriptor)
          Object.defineProperty(navigator, 'clipboard', descriptor);
        else Reflect.deleteProperty(navigator, 'clipboard');
      }
      document.execCommand = copy;
    };
  }, [scenario]);
  return (
    <section>
      <p>此场景模拟剪贴板结果；真实复制仍受浏览器权限约束。</p>
      {mounted ? (
        <Pix
          pixCode="mock-copy-code"
          showCode
          copyText="复制支付码"
          copiedText="复制完成"
          onCopy={() => setEvents((e) => [...e, '复制事件'])}
          onCopyError={() => setEvents((e) => [...e, '复制失败'])}
        />
      ) : null}
      <button onClick={() => setMounted(false)}>卸载复制组件</button>
      <button onClick={() => pending.current?.()}>返回迟到复制结果</button>
      <output data-testid="result">{events.join(' | ') || '待复制'}</output>
    </section>
  );
};
export const makeClipboardStory = (scenario: string): StoryObj => ({
  render: () => <ClipboardDemo scenario={scenario} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(await c.findByRole('button', { name: '复制支付码' }));
    if (scenario === 'late') {
      await click(canvasElement, '卸载复制组件');
      await click(canvasElement, '返回迟到复制结果');
      await pause();
      await expect(c.getByTestId('result')).not.toHaveTextContent('复制事件');
      return;
    }
    if (scenario === 'failure') {
      await status(canvasElement, '复制失败');
      await expect(c.queryByText('复制完成')).toBeNull();
    } else {
      await status(canvasElement, '复制事件');
      await expect(c.getByText('复制完成')).toBeVisible();
    }
    await expect(
      canvasElement.ownerDocument.querySelector('textarea')
    ).toBeNull();
    if (scenario === 'reset') {
      await pause(2100);
      await expect(c.getByText('复制支付码')).toBeVisible();
    }
  },
});
