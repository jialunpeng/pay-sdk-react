import type { StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useRef, useState } from 'react';
import { OpenPayUrlMode } from '../../components';
import ConfirmModal from '../../components/confirm-modal';
import PayMask from '../../components/PayMask';
import { useDemoBrowser } from './browserMock';
import { click, pause, status } from './storyUtils';
const DialogDemo = ({
  kind,
  scenario,
  mode,
}: {
  kind: 'PayMask' | 'ConfirmModal';
  scenario: string;
  mode: OpenPayUrlMode;
}) => {
  const browser = useDemoBrowser(),
    container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false),
    [mounted, setMounted] = useState(true),
    [events, setEvents] = useState<string[]>([]);
  const log = (text: string) => setEvents((old) => [...old, text]);
  const common = {
    visible,
    payUrl: mode === OpenPayUrlMode.Window ? browser.url : '#mock-payment',
    openMode: mode,
    autoOpenWindow: scenario === 'auto',
    forceNewWindow: scenario === 'forceWindow',
    title: <span>自定义支付标题</span>,
    desc: <span>调用方决定何时查询订单</span>,
    onClose: () => {
      setVisible(false);
      log('关闭通知');
    },
  };
  return (
    <section>
      <p>本地模拟窗口与确认界面，前端关闭不表示订单支付成功。</p>
      <button
        onClick={() => {
          setMounted(true);
          setVisible(true);
        }}
      >
        打开确认界面
      </button>
      <button onClick={() => setMounted(false)}>卸载确认界面</button>
      <button onClick={() => log(`打开次数:${browser.opens}`)}>
        读取打开次数
      </button>
      <div ref={container} data-testid="custom-container" />
      {mounted ? (
        kind === 'PayMask' ? (
          <PayMask
            {...common}
            closeWindowOnUnmount={scenario !== 'retain'}
            onContinue={() => log('继续通知')}
            onMaskClick={() => log('遮罩通知')}
            buttonText="继续支付"
            className="custom-pay-mask"
            style={{ zIndex: 2000 }}
            disableBodyScroll={scenario !== 'scroll'}
            destroyOnClose={scenario === 'destroy'}
            forceRender={scenario === 'force'}
            opacity={
              scenario === 'opacity'
                ? 0.35
                : scenario === 'thin'
                  ? 'thin'
                  : scenario === 'thick'
                    ? 'thick'
                    : 'default'
            }
            color={
              scenario === 'white'
                ? 'white'
                : scenario === 'customColor'
                  ? '#1677ff'
                  : 'black'
            }
            getContainer={
              scenario === 'container'
                ? () => container.current ?? document.body
                : undefined
            }
            afterShow={() => log('显示完成')}
            afterClose={() => log('隐藏完成')}
          />
        ) : (
          <ConfirmModal
            {...common}
            maskClosable={scenario === 'maskClose'}
            showClose={scenario !== 'noClose'}
            retryButtonProps={{
              children: '再次支付',
              onClick: () => {
                setVisible(false);
                log('重试通知');
              },
            }}
            finishButtonProps={{
              children: '检查订单',
              onClick: () => {
                setVisible(false);
                log('业务确认通知');
              },
            }}
          />
        )
      ) : null}
      <output data-testid="result">{events.join(' | ') || '待执行'}</output>
    </section>
  );
};
export const makeDialogStory = (
  kind: 'PayMask' | 'ConfirmModal',
  scenario: string,
  mode = OpenPayUrlMode.Window
): StoryObj => ({
  render: () => <DialogDemo kind={kind} scenario={scenario} mode={mode} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    await click(canvasElement, '打开确认界面');
    await waitFor(() => expect(body.getByText('自定义支付标题')).toBeVisible());
    if (kind === 'PayMask') {
      await pause(350);
      if (scenario === 'container')
        await expect(
          c.getByTestId('custom-container').querySelector('.custom-pay-mask')
        ).not.toBeNull();
      if (scenario !== 'auto') {
        await userEvent.click(body.getByText('继续支付'));
        await status(canvasElement, '继续通知');
      }
      if (mode === OpenPayUrlMode.Window) {
        await click(canvasElement, '读取打开次数');
        await waitFor(() =>
          expect(c.getByTestId('result').textContent).toMatch(/打开次数:[1-9]/)
        );
      }
      if (scenario === 'retain') {
        await click(canvasElement, '卸载确认界面');
        return;
      }
      await userEvent.click(
        canvasElement.ownerDocument.querySelector('.pay-mask-close')!
      );
      await status(canvasElement, '关闭通知');
    } else {
      if (scenario === 'retry' || scenario === 'finish') {
        await userEvent.click(
          body.getByText(scenario === 'retry' ? '再次支付' : '检查订单')
        );
        await status(
          canvasElement,
          scenario === 'retry' ? '重试通知' : '业务确认通知'
        );
      } else if (scenario === 'noClose') {
        await expect(body.queryByRole('button', { name: '关闭' })).toBeNull();
        await click(canvasElement, '卸载确认界面');
      } else if (scenario === 'maskClose') {
        await userEvent.click(
          canvasElement.ownerDocument.querySelector('.pay-modal__mask')!
        );
        await status(canvasElement, '关闭通知');
      } else {
        await userEvent.click(body.getByRole('button', { name: '关闭' }));
        await status(canvasElement, '关闭通知');
      }
    }
  },
});
