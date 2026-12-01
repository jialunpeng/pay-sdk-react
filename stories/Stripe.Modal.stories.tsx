import { Meta, StoryObj } from '@storybook/react';
import Stripe from '../components/Stripe';
import { STRIPE_MAP } from './common';

const metaModal: Meta<typeof Stripe.Modal> = {
  title: 'Components/Stripe/Modal',
  component: Stripe.Modal,
  tags: ['autodocs'],
};

export default metaModal;

type StoryModal = StoryObj<typeof Stripe.Modal>;

export const StripeModal: StoryModal = {
  name: '基础｜visible 控制显示｜直接传入支付内容',
  args: {
    visible: false,
    stripeProps: STRIPE_MAP,
  },
};

import { makeOverlayStory } from './_shared/overlayScenarios';

export const CoverageUncontrolledRef = {
  ...makeOverlayStory('Stripe', 'Modal', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Stripe', 'Modal', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Stripe', 'Modal', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'reopen').play,
};

export const CoverageRichTitle = {
  ...makeOverlayStory('Stripe', 'Modal', 'rich'),
  name: '展示｜ReactNode 标题与自定义样式',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'rich').play,
};

export const CoverageCloseOnMask = {
  ...makeOverlayStory('Stripe', 'Modal', 'maskClose'),
  name: '交互｜点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'maskClose').play,
};

export const CoverageDefaultCompletion = {
  ...makeOverlayStory('Stripe', 'Modal', 'default'),
  name: '事件｜默认在内嵌完成后保持显示',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'default').play,
};

export const CoverageCloseOnComplete = {
  ...makeOverlayStory('Stripe', 'Modal', 'autoClose'),
  name: '事件｜内嵌完成后自动关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Stripe', 'Modal', 'autoClose').play,
};
