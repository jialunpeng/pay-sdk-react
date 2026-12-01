import { Meta, StoryObj } from '@storybook/react';
import Wechat from '../components/Wechat';
import { WECHAT_URL } from './common';

const metaButton: Meta<typeof Wechat.Modal> = {
  title: 'Components/Wechat/Modal',
  component: Wechat.Modal,
  tags: ['autodocs'],
};

export default metaButton;

type StoryModal = StoryObj<typeof Wechat.Modal>;

export const WechatModal: StoryModal = {
  name: '基础｜独立弹窗｜直接传入支付内容',
  args: {
    visible: true,
    wechatProps: {
      wechatUrl: WECHAT_URL,
    },
  },
};

import { makeOverlayStory } from './_shared/overlayScenarios';

export const CoverageUncontrolledRef = {
  ...makeOverlayStory('Wechat', 'Modal', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Wechat', 'Modal', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Wechat', 'Modal', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Wechat', 'Modal', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Wechat', 'Modal', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Wechat', 'Modal', 'reopen').play,
};

export const CoverageRichTitle = {
  ...makeOverlayStory('Wechat', 'Modal', 'rich'),
  name: '展示｜ReactNode 标题与自定义样式',
  tags: ['sdk-test'],
  play: makeOverlayStory('Wechat', 'Modal', 'rich').play,
};

export const CoverageCloseOnMask = {
  ...makeOverlayStory('Wechat', 'Modal', 'maskClose'),
  name: '交互｜点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Wechat', 'Modal', 'maskClose').play,
};
