import type { StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useState } from 'react';
import { Airwallex, Pix, Stripe, Wechat } from '../../components';
import type { PayModalSlot } from '../../components/pay-modal';
import PayModal from '../../components/pay-modal';
import { click, pause, status } from './storyUtils';
const qrSlots = ['root', 'container', 'image', 'tip', 'overlay'] as const;
export const QrDemo = ({
  vendor,
  scenario,
  overrides = {},
}: {
  overrides?: Record<string, unknown>;
  vendor: 'Wechat' | 'Pix';
  scenario: string;
}) => {
  const [value, setValue] = useState('mock-initial-code'),
    [mounted, setMounted] = useState(true),
    [events, setEvents] = useState<string[]>([]);
  const log = (value: string) => setEvents((old) => [...old, value]);
  const props: any =
    scenario === 'legacy'
      ? {}
      : {
          qrProps: {
            size: scenario === 'size' ? 260 : 180,
            overlay:
              scenario === 'overlay' || scenario === 'styles' ? (
                <span>中心品牌</span>
              ) : undefined,
            loadingContent: '生成中',
            errorContent: '生成失败',
            onQrReady: () => log('生成完成'),
            onQrError: () => log('生成错误'),
            classNames:
              scenario === 'styles'
                ? Object.fromEntries(
                    qrSlots.map((slot) => [slot, `story-qr-${slot}`])
                  )
                : undefined,
            styles:
              scenario === 'styles'
                ? {
                    root: { padding: 16 },
                    container: { border: '6px solid #eee' },
                    image: { objectFit: 'contain' },
                    tip: { color: '#1677ff' },
                    overlay: { background: 'white' },
                  }
                : undefined,
          },
        };
  if (vendor === 'Pix' && scenario !== 'legacy')
    Object.assign(props, {
      showCode: scenario !== 'hiddenCode',
      showCopyButton: scenario !== 'hiddenCopy',
      copyText: '复制支付码',
      copiedText: '复制成功',
      confirmText:
        scenario === 'confirm' || scenario === 'styles'
          ? '查询订单'
          : undefined,
      onConfirm: () => log('业务查询通知'),
      onCopy: () => log('复制事件'),
      onCopyError: () => log('复制失败事件'),
      actionClassNames:
        scenario === 'styles'
          ? {
              code: 'story-action-code',
              copy: 'story-action-copy',
              confirm: 'story-action-confirm',
            }
          : undefined,
      actionStyles:
        scenario === 'styles'
          ? {
              code: { padding: 12 },
              copy: { color: '#1677ff' },
              confirm: { padding: 12 },
            }
          : undefined,
    });
  if (scenario === 'noTip') props.tipText = '';
  return (
    <section>
      {mounted ? (
        vendor === 'Wechat' ? (
          <Wechat
            {...props}
            wechatUrl={scenario === 'image' ? '/mock-qr-image.svg' : value}
            wechatType={scenario === 'image' ? 'image' : 'qrcode'}
            {...overrides}
          />
        ) : (
          <Pix {...props} pixCode={value} {...overrides} />
        )
      ) : null}
      <button onClick={() => setValue('mock-updated-code')}>更新二维码</button>
      <button onClick={() => setValue('mock-qr-error')}>加载错误二维码</button>
      <button onClick={() => setValue('mock-qr-slow-code')}>
        生成慢二维码
      </button>
      <button onClick={() => setMounted(false)}>卸载二维码</button>
      <output data-testid="result">{events.join(' | ') || '待执行'}</output>
    </section>
  );
};
export const makeQrStory = (
  vendor: 'Wechat' | 'Pix',
  scenario: string
): StoryObj => ({
  render: (args) => (
    <QrDemo vendor={vendor} scenario={scenario} overrides={args} />
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByRole('img')).toBeVisible());
    if (scenario === 'size')
      await expect(c.getByRole('img').parentElement).toHaveStyle({
        width: '260px',
        height: '260px',
      });
    if (scenario === 'image')
      await expect(c.getByRole('img')).toHaveAttribute(
        'src',
        '/mock-qr-image.svg'
      );
    if (scenario === 'overlay' || scenario === 'styles')
      await expect(c.getByText('中心品牌')).toBeVisible();
    if (scenario === 'styles') {
      for (const slot of qrSlots)
        await expect(
          canvasElement.querySelector(`.story-qr-${slot}`)
        ).not.toBeNull();
      if (vendor === 'Pix')
        for (const slot of ['code', 'copy', 'confirm'])
          await expect(
            canvasElement.querySelector(`.story-action-${slot}`)
          ).not.toBeNull();
    }
    if (scenario === 'error') {
      await click(canvasElement, '加载错误二维码');
      await expect(await c.findByText('生成失败')).toBeVisible();
      await status(canvasElement, '生成错误');
    }
    if (scenario === 'slow' || scenario === 'unmount') {
      await click(canvasElement, '生成慢二维码');
      await expect(await c.findByText('生成中')).toBeVisible();
      if (scenario === 'unmount') {
        const beforeUnmount = c.getByTestId('result').textContent;
        await click(canvasElement, '卸载二维码');
        await pause(800);
        await expect(c.queryByRole('img')).toBeNull();
        await expect(c.getByTestId('result').textContent).toBe(beforeUnmount);
      } else await expect(await c.findByRole('img')).toBeVisible();
    }
    if (scenario === 'update') {
      await click(canvasElement, '更新二维码');
      await status(canvasElement, '生成完成');
      if (vendor === 'Pix')
        await expect(c.getByText('mock-updated-code')).toBeVisible();
    }
    if (scenario === 'confirm') {
      await click(canvasElement, '查询订单');
      await status(canvasElement, '业务查询通知');
    }
    if (scenario === 'hiddenCode')
      await expect(canvasElement.querySelector('code')).toBeNull();
    if (scenario === 'hiddenCopy')
      await expect(c.queryByRole('button', { name: '复制支付码' })).toBeNull();
    if (scenario === 'noTip')
      await expect(canvasElement.querySelector('[class$="__tip"]')).toBeNull();
  },
});
const slots: PayModalSlot[] = [
  'root',
  'mask',
  'content',
  'close',
  'icon',
  'title',
  'description',
  'body',
  'footer',
];
const ModalDemo = ({ scenario }: { scenario: string }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false),
    [event, setEvent] = useState('待打开');
  return (
    <section>
      <button onClick={() => setVisible(true)}>打开弹窗</button>
      <output data-testid="result">{event}</output>
      <div data-testid="modal-container" ref={setContainer} />
      <PayModal
        visible={visible}
        container={
          scenario === 'container' ? (container ?? undefined) : undefined
        }
        title={
          scenario === 'zero' ? (
            0
          ) : (
            <span>
              复杂标题 <small>订单说明</small>
            </span>
          )
        }
        desc="多语言与长内容由调用方提供"
        icon={<b>图标</b>}
        onClose={() => {
          setVisible(false);
          setEvent('已关闭');
        }}
        showClose={scenario !== 'noClose'}
        maskClosable={scenario === 'maskClose'}
        closeLabel="关闭支付"
        closeIcon={scenario === 'closeIcon' ? <span>收起</span> : undefined}
        className="legacy-root"
        contentClassName="legacy-content"
        style={{ zIndex: 1000 }}
        contentStyle={{ width: 300 }}
        classNames={
          scenario === 'slots'
            ? Object.fromEntries(slots.map((slot) => [slot, `slot-${slot}`]))
            : undefined
        }
        styles={{
          ...(scenario === 'slots'
            ? Object.fromEntries(
                slots.map((slot) => [slot, { outline: '1px dotted #1677ff' }])
              )
            : {}),
          ...(scenario === 'precedence' ? { content: { width: 400 } } : {}),
        }}
        footer={
          scenario === 'noFooter' ? null : scenario === 'footerNode' ? (
            <button onClick={() => setEvent('自定义页脚')}>自定义操作</button>
          ) : scenario === 'footerFunction' ? (
            (retry, finish) => (
              <div>
                <span>函数页脚</span>
                {retry}
                {finish}
              </div>
            )
          ) : undefined
        }
        retryButtonProps={{ onClick: () => setEvent('重试通知') }}
        finishButtonProps={{ onClick: () => setEvent('业务确认通知') }}
      >
        <p>支付正文</p>
        <button onClick={() => setVisible(false)}>业务关闭</button>
      </PayModal>
    </section>
  );
};
export const makeModalStory = (scenario: string): StoryObj => ({
  render: () => <ModalDemo scenario={scenario} />,
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await click(canvasElement, '打开弹窗');
    await expect(body.getByText('支付正文')).toBeVisible();
    if (scenario === 'container')
      await expect(
        within(canvasElement)
          .getByTestId('modal-container')
          .querySelector('.pay-modal')
      ).not.toBeNull();
    if (scenario === 'slots')
      for (const slot of slots)
        await expect(
          canvasElement.ownerDocument.querySelector(`.slot-${slot}`)
        ).not.toBeNull();
    if (scenario === 'zero')
      await expect(
        canvasElement.ownerDocument.querySelector('.pay-modal__title')
      ).toHaveTextContent('0');
    if (scenario === 'precedence')
      await expect(
        canvasElement.ownerDocument.querySelector('.pay-modal__content')
      ).toHaveStyle({ width: '400px' });
    if (scenario === 'noFooter')
      await expect(body.queryByRole('button', { name: '重新支付' })).toBeNull();
    if (scenario === 'footerNode') {
      await userEvent.click(body.getByText('自定义操作'));
      await status(canvasElement, '自定义页脚');
    }
    if (scenario === 'footerFunction')
      await expect(body.getByText('函数页脚')).toBeVisible();
    if (scenario === 'maskClose') {
      await userEvent.click(
        canvasElement.ownerDocument.querySelector('.pay-modal__mask')!
      );
      await status(canvasElement, '已关闭');
    } else {
      if (scenario === 'noClose') {
        await expect(
          body.queryByRole('button', { name: '关闭支付' })
        ).toBeNull();
        await userEvent.click(body.getByText('业务关闭'));
      } else
        await userEvent.click(body.getByRole('button', { name: '关闭支付' }));
    }
    await click(canvasElement, '打开弹窗');
    await expect(body.getByText('支付正文')).toBeVisible();
    await userEvent.click(body.getByText('业务关闭'));
  },
});
export const EmbeddedDemo = ({
  vendor,
  scenario,
}: {
  vendor: 'Stripe' | 'Airwallex';
  scenario: string;
}) => {
  const [session, setSession] = useState(0),
    [mounted, setMounted] = useState(true),
    [events, setEvents] = useState<string[]>([]);
  const log = (value: string) => setEvents((old) => [...old, value]);
  const render = (suffix: number) =>
    vendor === 'Stripe' ? (
      <Stripe
        stripeKey={scenario === 'error' ? 'pk_mock_error' : 'pk_mock'}
        clientSecret={`cs_mock_${session}_${suffix}`}
        instanceKey={`${session}_${suffix}`}
        checkoutEvents={{
          onInitialized: () => log('初始化完成'),
          onInitializationError: () => log('初始化失败'),
          onComplete: () => log(`完成会话${session}`),
        }}
      />
    ) : (
      <Airwallex
        type="card"
        options={{ style: { base: { fontSize: session ? '18px' : '16px' } } }}
        initOptions={
          scenario === 'error' ? { locale: 'mock-error' as any } : undefined
        }
        instanceOptions={{ containerId: `air-demo-${suffix}` }}
        onReady={() => log('实例就绪')}
        onSuccess={() => log('完成事件')}
        onError={() => log('错误事件')}
      />
    );
  return (
    <section>
      {mounted ? render(0) : null}
      {scenario === 'multiple' ? render(1) : null}
      <button onClick={() => setSession((s) => s + 1)}>更换会话</button>
      <button onClick={() => setMounted(false)}>卸载内嵌实例</button>
      <output data-testid="result">{events.join(' | ') || '待执行'}</output>
    </section>
  );
};
export const makeEmbeddedStory = (
  vendor: 'Stripe' | 'Airwallex',
  scenario: string
): StoryObj => ({
  render: () => <EmbeddedDemo vendor={vendor} scenario={scenario} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    if (scenario === 'error') {
      await status(
        canvasElement,
        vendor === 'Stripe' ? '初始化失败' : '错误事件'
      );
      return;
    }
    await status(
      canvasElement,
      vendor === 'Stripe' ? '初始化完成' : '实例就绪'
    );
    if (scenario === 'multiple') {
      await expect(
        await c.findAllByText(
          vendor === 'Stripe' ? '模拟 Stripe 完成' : '模拟 Airwallex 完成'
        )
      ).toHaveLength(2);
      return;
    }
    if (scenario === 'session') await click(canvasElement, '更换会话');
    await userEvent.click(
      await c.findByText(
        vendor === 'Stripe' ? '模拟 Stripe 完成' : '模拟 Airwallex 完成'
      )
    );
    await status(
      canvasElement,
      vendor === 'Stripe'
        ? `完成会话${scenario === 'session' ? 1 : 0}`
        : '完成事件'
    );
    if (scenario === 'unmount') {
      await click(canvasElement, '卸载内嵌实例');
      await expect(
        c.queryByText(
          vendor === 'Stripe' ? '模拟 Stripe 完成' : '模拟 Airwallex 完成'
        )
      ).toBeNull();
    }
  },
});
