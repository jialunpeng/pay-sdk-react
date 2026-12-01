import { Meta, StoryObj } from '@storybook/react';
import Stripe from '../components/Stripe';
import { STRIPE_MAP } from './common';

const metaStripe: Meta<typeof Stripe> = {
  title: 'Components/Stripe/Form',
  component: Stripe,
  tags: ['autodocs'],
};

export default metaStripe;

type StoryStripe = StoryObj<typeof Stripe>;

export const StripeForm: StoryStripe = {
  name: '基础｜直接传入凭证｜EmbeddedCheckout',
  args: {
    ...STRIPE_MAP,
  },
};

import { makeEmbeddedStory } from './_shared/presentationScenarios';

export const InstanceEvents = {
  ...makeEmbeddedStory('Stripe', 'events'),
  name: '事件｜内嵌初始化与完成回调',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Stripe', 'events').play,
};

export const InitializationFailure = {
  ...makeEmbeddedStory('Stripe', 'error'),
  name: '异常｜内嵌实例初始化失败',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Stripe', 'error').play,
};

export const SessionReplacement = {
  ...makeEmbeddedStory('Stripe', 'session'),
  name: '实例｜更换会话或配置重建实例',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Stripe', 'session').play,
};

export const MultipleInstances = {
  ...makeEmbeddedStory('Stripe', 'multiple'),
  name: '实例｜多个内嵌实例独立挂载',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Stripe', 'multiple').play,
};

export const UnmountCleanup = {
  ...makeEmbeddedStory('Stripe', 'unmount'),
  name: '资源｜卸载时清理内嵌实例',
  tags: ['sdk-test'],
  play: makeEmbeddedStory('Stripe', 'unmount').play,
};
