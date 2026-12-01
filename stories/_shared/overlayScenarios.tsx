import type { StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useRef, useState } from 'react';
import { Airwallex, Alipay, Pix, Stripe, Wechat } from '../../components';
import { click, pause, status } from './storyUtils';
export const OverlayDemo = ({
  vendor,
  kind,
  scenario,
}: {
  vendor: 'Stripe' | 'Airwallex' | 'Wechat' | 'Alipay' | 'Pix';
  kind: 'Modal' | 'Popup';
  scenario: string;
}) => {
  const ref = useRef<any>(null),
    [visible, setVisible] = useState(false),
    [events, setEvents] = useState<string[]>([]);
  const log = (value: string) => setEvents((old) => [...old, value]);
  const host = useRef<HTMLDivElement>(null);
  const controlled = scenario === 'controlled';
  const Component = ({ Stripe, Airwallex, Wechat, Alipay, Pix }[vendor] as any)[
    kind
  ];
  const paymentProps: any =
    vendor === 'Stripe'
      ? {
          stripeKey: 'pk_mock',
          clientSecret: 'cs_mock',
          checkoutEvents: { onComplete: () => log('完成事件') },
        }
      : vendor === 'Airwallex'
        ? {
            type: 'card',
            options: {},
            instanceOptions: {},
            onSuccess: () => log('成功事件'),
            onError: () => log('错误事件'),
          }
        : {
            [vendor === 'Wechat'
              ? 'wechatUrl'
              : vendor === 'Alipay'
                ? 'formHtml'
                : 'pixCode']:
              vendor === 'Alipay' ? '<p>支付宝表单</p>' : 'mock-overlay-code',
            ...(vendor === 'Wechat' || vendor === 'Pix'
              ? { qrProps: { size: 200 } }
              : {}),
          };
  const key = {
    Stripe: 'stripeProps',
    Airwallex: 'airwallexProps',
    Wechat: 'wechatProps',
    Alipay: 'alipayProps',
    Pix: 'pixProps',
  }[vendor];
  const props: any = {
    [key]: paymentProps,
    onClose: () => {
      log('关闭事件');
      setVisible(false);
    },
    ...(controlled ? { visible } : {}),
  };
  if (vendor === 'Stripe' && scenario === 'autoClose')
    props.closeOnComplete = true;
  if (vendor === 'Airwallex' && scenario === 'keepOpen') {
    props.closeOnSuccess = false;
    props.closeOnError = false;
  }
  if (kind === 'Popup')
    Object.assign(props, {
      position:
        scenario === 'swipeTop'
          ? 'top'
          : ['top', 'left', 'right'].includes(scenario)
            ? scenario
            : 'bottom',
      showCloseButton: true,
      closeOnSwipe: scenario === 'swipeTop' || scenario === 'swipeBottom',
      mask: scenario !== 'noMask',
      getContainer:
        scenario === 'container'
          ? () => host.current ?? document.body
          : undefined,
      onMaskClick: () => log('遮罩事件'),
      closeIcon: <span>关闭</span>,
      closeOnMaskClick: scenario !== 'maskPrevent',
      round: true,
      destroyOnClose: scenario === 'destroy',
      forceRender: scenario === 'force',
      disableBodyScroll: scenario !== 'scrollAllowed',
      bodyClassName: 'story-popup-body',
      bodyStyle: { height: 320, padding: 24 },
      maskClassName: 'story-popup-mask',
      maskStyle: { background: 'rgba(0,0,0,.25)' },
      afterShow: () => log('已显示'),
      afterClose: () => log('已隐藏'),
    });
  else
    Object.assign(props, {
      title:
        scenario === 'rich' ? (
          <span>
            复杂标题 <b>订单摘要</b>
          </span>
        ) : (
          '支付弹窗'
        ),
      styles:
        scenario === 'rich'
          ? { content: { width: 460 }, title: { color: '#1677ff' } }
          : undefined,
      maskClosable: scenario === 'maskClose',
    });
  return (
    <section>
      <button
        onClick={() => {
          if (controlled) setVisible(true);
          else ref.current?.open();
        }}
      >
        打开支付弹层
      </button>
      <button
        onClick={() => {
          ref.current?.close();
          setVisible(false);
        }}
      >
        调用 ref 关闭
      </button>
      <div ref={host} data-testid="popup-container" />
      <Component ref={ref} {...props} />
      <output data-testid="result">{events.join(' | ') || '待打开'}</output>
    </section>
  );
};
export const makeOverlayStory = (
  vendor: 'Stripe' | 'Airwallex' | 'Wechat' | 'Alipay' | 'Pix',
  kind: 'Modal' | 'Popup',
  scenario: string
): StoryObj => ({
  render: () => <OverlayDemo vendor={vendor} kind={kind} scenario={scenario} />,
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await click(canvasElement, '打开支付弹层');
    const marker =
      vendor === 'Stripe'
        ? '模拟 Stripe 完成'
        : vendor === 'Airwallex'
          ? '模拟 Airwallex 完成'
          : vendor === 'Wechat'
            ? '请使用微信APP扫码支付'
            : vendor === 'Pix'
              ? '请使用银行App扫码支付'
              : '支付宝表单';
    if (vendor === 'Alipay')
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.querySelector('iframe')
        ).not.toBeNull()
      );
    else await expect(await body.findByText(marker)).toBeVisible();
    if (kind === 'Popup')
      await waitFor(() =>
        expect(
          getComputedStyle(
            canvasElement.ownerDocument.querySelector('.pay-popup-body')!
          ).pointerEvents
        ).toBe('auto')
      );
    if (kind === 'Popup' && ['top', 'left', 'right'].includes(scenario))
      await expect(
        canvasElement.ownerDocument.querySelector(
          `.pay-popup-body-position-${scenario}`
        )
      ).not.toBeNull();
    if (kind === 'Popup' && scenario === 'maskPrevent') {
      await userEvent.click(
        canvasElement.ownerDocument.querySelector('.story-popup-mask')!
      );
      await status(canvasElement, '遮罩事件');
      await expect(body.getByText(marker)).toBeVisible();
    }
    if (kind === 'Popup' && scenario === 'noMask')
      await expect(
        canvasElement.ownerDocument.querySelector('.story-popup-mask')
      ).toBeNull();
    if (kind === 'Popup' && scenario === 'container')
      await expect(
        within(canvasElement)
          .getByTestId('popup-container')
          .querySelector('.pay-popup')
      ).not.toBeNull();
    if (vendor === 'Stripe' && ['autoClose', 'default'].includes(scenario)) {
      await userEvent.click(body.getByText(marker));
      await status(canvasElement, '完成事件');
      if (scenario === 'autoClose')
        await waitFor(() => {
          const el = body.queryByText(marker);
          if (el) expect(el).not.toBeVisible();
        });
      else await expect(body.getByText(marker)).toBeVisible();
    }
    if (vendor === 'Airwallex' && ['default', 'keepOpen'].includes(scenario)) {
      await userEvent.click(body.getByText('模拟 Airwallex 失败'));
      await status(canvasElement, '错误事件');
      if (scenario === 'keepOpen') {
        await expect(body.getByText(marker)).toBeVisible();
        await userEvent.click(body.getByText(marker));
        await status(canvasElement, '成功事件');
      } else
        await waitFor(() => {
          const el = body.queryByText(marker);
          if (el) expect(el).not.toBeVisible();
        });
    }
    if (kind === 'Modal' && scenario === 'maskClose') {
      await userEvent.click(
        canvasElement.ownerDocument.querySelector('.pay-modal__mask')!
      );
      await status(canvasElement, '关闭事件');
    } else {
      await click(canvasElement, '调用 ref 关闭');
    }
    await pause(250);
    await click(canvasElement, '打开支付弹层');
    if (vendor !== 'Alipay')
      await expect(await body.findByText(marker)).toBeVisible();
    await click(canvasElement, '调用 ref 关闭');
  },
});
