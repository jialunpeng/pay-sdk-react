import type { StoryObj } from '@storybook/react';
import { expect, waitFor, within } from '@storybook/test';
import { useState } from 'react';
import { Alipay } from '../../components';
import { click, status } from './storyUtils';
const AlipayDemo = ({ scenario }: { scenario: string }) => {
  const [version, setVersion] = useState(0),
    [events, setEvents] = useState<string[]>([]);
  const log = (e: string) => setEvents((v) => [...v, e]);
  return (
    <section>
      <Alipay
        formHtml={`<p>模拟支付 HTML ${version}</p>`}
        tipText={scenario === 'noTip' ? null : '请使用支付宝扫码'}
        wrapperClassName="old-wrapper"
        wrapperStyle={{ padding: 8 }}
        iframeClassName="old-iframe"
        iframeStyle={{
          width: scenario === 'size' ? 280 : 210,
          height: scenario === 'size' ? 240 : 210,
        }}
        loadingContent={
          scenario === 'loading' ? <span>表单加载中</span> : undefined
        }
        onFrameLoad={() => log('加载事件')}
        onFrameError={() => log('错误事件')}
        classNames={
          scenario === 'slots'
            ? { root: 'slot-root', iframe: 'slot-iframe', tip: 'slot-tip' }
            : undefined
        }
        styles={
          scenario === 'slots'
            ? {
                root: { padding: 24 },
                iframe: { border: '1px solid red' },
                tip: { color: 'blue' },
              }
            : undefined
        }
      />
      <button onClick={() => setVersion((v) => v + 1)}>更换 HTML</button>
      <button
        onClick={() =>
          document
            .querySelector('iframe[title="alipay-qrcode"]')
            ?.dispatchEvent(new Event('error'))
        }
      >
        模拟 iframe 错误
      </button>
      <output data-testid="result">{events.join(' | ') || '待加载'}</output>
    </section>
  );
};
export const makeAlipayStory = (scenario: string): StoryObj => ({
  render: () => <AlipayDemo scenario={scenario} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await status(canvasElement, '加载事件');
    const iframe = c.getByTitle('alipay-qrcode');
    if (scenario === 'size')
      await expect(iframe).toHaveStyle({ width: '280px', height: '240px' });
    if (scenario === 'slots') {
      for (const slot of ['root', 'iframe', 'tip'])
        await expect(
          canvasElement.querySelector(`.slot-${slot}`)
        ).not.toBeNull();
      await expect(canvasElement.querySelector('.slot-root')).toHaveStyle({
        padding: '24px',
      });
    }
    if (scenario === 'noTip')
      await expect(c.queryByText('请使用支付宝扫码')).toBeNull();
    if (scenario === 'error') {
      await click(canvasElement, '模拟 iframe 错误');
      await status(canvasElement, '错误事件');
    }
    if (scenario === 'update') {
      await click(canvasElement, '更换 HTML');
      await waitFor(() =>
        expect(iframe).toHaveAttribute('srcdoc', '<p>模拟支付 HTML 1</p>')
      );
    }
    if (scenario === 'loading')
      await expect(c.queryByText('表单加载中')).toBeNull();
  },
});
