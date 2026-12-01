import { Meta, StoryObj } from '@storybook/react';
import Stripe from '../components/Stripe';
import { STRIPE_MAP } from './common';

const metaPopup: Meta<typeof Stripe.Popup> = {
  title: 'Components/Stripe/Popup',
  component: Stripe.Popup,
  tags: ['autodocs'],
};

export default metaPopup;

type StoryPopup = StoryObj<typeof Stripe.Popup>;

export const StripePopup: StoryPopup = {
  name: '基础｜visible 控制显示｜直接传入内嵌凭证',
  args: {
    visible: false,
    stripeProps: STRIPE_MAP,
  },
};

import { makeOverlayStory } from './_shared/overlayScenarios';

export const CoverageUncontrolledRef = {
  ...makeOverlayStory('Stripe', 'Popup', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Stripe', 'Popup', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Stripe', 'Popup', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'reopen').play,
};

export const CoverageTop = {
  ...makeOverlayStory('Stripe', 'Popup', 'top'),
  name: '展示｜Popup 从顶部弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'top').play,
};

export const CoverageBottom = {
  ...makeOverlayStory('Stripe', 'Popup', 'bottom'),
  name: '展示｜Popup 从底部弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'bottom').play,
};

export const CoverageLeft = {
  ...makeOverlayStory('Stripe', 'Popup', 'left'),
  name: '展示｜Popup 从左侧弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'left').play,
};

export const CoverageRight = {
  ...makeOverlayStory('Stripe', 'Popup', 'right'),
  name: '展示｜Popup 从右侧弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'right').play,
};

export const CoveragePreventMaskClose = {
  ...makeOverlayStory('Stripe', 'Popup', 'maskPrevent'),
  name: '交互｜禁止点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'maskPrevent').play,
};

export const CoverageDestroyOnClose = {
  ...makeOverlayStory('Stripe', 'Popup', 'destroy'),
  name: '资源｜关闭时销毁弹层内容',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'destroy').play,
};

export const CoverageForceRender = {
  ...makeOverlayStory('Stripe', 'Popup', 'force'),
  name: '挂载｜隐藏时强制渲染内容',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'force').play,
};

export const CoverageAllowBodyScroll = {
  ...makeOverlayStory('Stripe', 'Popup', 'scrollAllowed'),
  name: '滚动｜弹出时允许页面滚动',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'scrollAllowed').play,
};

export const CoverageDefaultCompletion = {
  ...makeOverlayStory('Stripe', 'Popup', 'default'),
  name: '事件｜默认在内嵌完成后保持显示',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'default').play,
};

export const CoverageCloseOnComplete = {
  ...makeOverlayStory('Stripe', 'Popup', 'autoClose'),
  name: '事件｜内嵌完成后自动关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'autoClose').play,
};

export const SwipeTop = {
  ...makeOverlayStory('Stripe', 'Popup', 'swipeTop'),
  name: '手势｜顶部 Popup 滑动关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'swipeTop').play,
};

export const SwipeBottom = {
  ...makeOverlayStory('Stripe', 'Popup', 'swipeBottom'),
  name: '手势｜底部 Popup 滑动关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'swipeBottom').play,
};

export const CustomContainer = {
  ...makeOverlayStory('Stripe', 'Popup', 'container'),
  name: '挂载｜指定自定义容器',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'container').play,
};

export const WithoutMask = {
  ...makeOverlayStory('Stripe', 'Popup', 'noMask'),
  name: '展示｜不显示 Popup 遮罩',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Popup', 'noMask').play,
};
