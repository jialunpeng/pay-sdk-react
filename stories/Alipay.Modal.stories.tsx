import { Meta, StoryObj } from '@storybook/react';
import Alipay from '../components/Alipay';
import { ALIPAY_FORM_HTML } from './common';

const metaButton: Meta<typeof Alipay.Modal> = {
  title: 'Components/Alipay/Modal',
  component: Alipay.Modal,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Alipay.Modal>;

export const AlipayModal: StoryButton = {
  name: '基础｜独立弹窗｜直接传入支付内容',
  args: {
    visible: true,
    alipayProps: {
      formHtml: ALIPAY_FORM_HTML,
    },
  },
};

import { makeOverlayStory } from './_shared/overlayScenarios';

export const CoverageUncontrolledRef = {
  ...makeOverlayStory('Alipay', 'Modal', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Alipay', 'Modal', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Alipay', 'Modal', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Alipay', 'Modal', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Alipay', 'Modal', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Alipay', 'Modal', 'reopen').play,
};

export const CoverageRichTitle = {
  ...makeOverlayStory('Alipay', 'Modal', 'rich'),
  name: '展示｜ReactNode 标题与自定义样式',
  tags: ['sdk-test'],
  play: makeOverlayStory('Alipay', 'Modal', 'rich').play,
};

export const CoverageCloseOnMask = {
  ...makeOverlayStory('Alipay', 'Modal', 'maskClose'),
  name: '交互｜点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Alipay', 'Modal', 'maskClose').play,
};
