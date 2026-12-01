import { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Stripe from '../components/Stripe';
import { StripeButtonRef } from '../components/Stripe/interface';
import { STRIPE_MAP } from './common';

const metaButton: Meta<typeof Stripe.Button> = {
  title: 'Components/Stripe/Button',
  component: Stripe.Button,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Stripe.Button>;

export const StripeH5: StoryButton = {
  name: '基础｜内嵌｜createOrder 获取凭证｜Popup',
  args: {
    createOrder: async () => {
      return STRIPE_MAP;
    },
  },
};

export const StripePc: StoryButton = {
  name: '基础｜内嵌｜直接传入凭证｜Popup',
  args: {
    stripePopupProps: {
      stripeProps: STRIPE_MAP,
    },
  },
};

export const StripePcModal: StoryButton = {
  name: '基础｜内嵌｜直接传入凭证｜Modal',
  args: {
    displayType: 'modal',
    stripeModalProps: {
      stripeProps: STRIPE_MAP,
    },
  },
};

export const StripeButtonWithRef: StoryButton = {
  name: '基础｜ref 手动打开内嵌收银台',
  render: (args) => <StripeButtonWithRefExample {...args} />,
  args: {},
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Stripe', 'direct', 'modal'),
  name: '参数｜直接传入内嵌凭证',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Stripe', 'create', 'modal'),
  name: '参数｜createOrder 获取内嵌凭证',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Stripe', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Stripe', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Stripe', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Stripe', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Stripe', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Stripe', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'nativeRef', 'modal').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Stripe', 'slow', 'modal'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'slow', 'modal').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Stripe', 'cancel', 'modal'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'cancel', 'modal').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Stripe', 'unmount', 'modal'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'unmount', 'modal').play,
};

export const FailureRetry = {
  ...makeButtonStory('Stripe', 'failure', 'modal'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'failure', 'modal').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Stripe', 'invalid', 'modal'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'invalid', 'modal').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Stripe', 'before', 'modal'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'before', 'modal').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Stripe', 'null', 'modal'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'null', 'modal').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Stripe', 'prevent', 'modal'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'prevent', 'modal').play,
};

export const RefOpen = {
  ...makeButtonStory('Stripe', 'ref', 'modal'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'ref', 'modal').play,
};

export const PopupDirect = {
  ...makeButtonStory('Stripe', 'direct', 'popup'),
  name: '内嵌｜直接传入凭证｜Popup',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'direct', 'popup').play,
};

export const PopupCreate = {
  ...makeButtonStory('Stripe', 'create', 'popup'),
  name: '内嵌｜createOrder 获取凭证｜Popup',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'create', 'popup').play,
};

export const PopupRef = {
  ...makeButtonStory('Stripe', 'ref', 'popup'),
  name: '内嵌｜ref 手动打开｜Popup',
  tags: ['sdk-test'],
  play: makeButtonStory('Stripe', 'ref', 'popup').play,
};

const StripeButtonWithRefExample = (_args: any) => {
  const stripeButtonRef = React.useRef<StripeButtonRef>(null);

  return (
    <div>
      <Stripe.Button
        ref={stripeButtonRef}
        displayType="modal"
        onClick={() =>
          stripeButtonRef.current?.openModal({
            clientSecret: STRIPE_MAP.clientSecret,
            stripeKey: STRIPE_MAP.stripeKey,
          })
        }
        // stripeModalProps={{
        //   retryButtonProps: {
        //     onClick: () => {
        //       stripeButtonRef.current?.closeModal();
        //     },
        //   },
        //   finishButtonProps: {
        //     onClick: () => {
        //       stripeButtonRef.current?.closeModal();
        //     },
        //   },
        // }}
      >
        Ref Modal Stripe
      </Stripe.Button>
      <div style={{ marginTop: '16px' }}>
        <Stripe.Button
          ref={stripeButtonRef}
          displayType="popup"
          onClick={() =>
            stripeButtonRef.current?.openPopup({
              clientSecret: STRIPE_MAP.clientSecret,
              stripeKey: STRIPE_MAP.stripeKey,
            })
          }
        >
          Ref Popup Stripe
        </Stripe.Button>
      </div>
    </div>
  );
};
