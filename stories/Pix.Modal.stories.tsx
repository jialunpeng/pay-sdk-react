import { Meta, StoryObj } from '@storybook/react';
import Pix from '../components/Pix';
import { PIX_CODE } from './common';

const metaButton: Meta<typeof Pix.Modal> = {
  title: 'Components/Pix/Modal',
  component: Pix.Modal,
  tags: ['autodocs'],
};

export default metaButton;

type StoryModal = StoryObj<typeof Pix.Modal>;

export const PixModal: StoryModal = {
  name: '基础｜visible 控制显示｜直接传入支付内容',
  args: {
    visible: false,
    pixProps: {
      pixCode: PIX_CODE,
    },
  },
};

import { makeOverlayStory } from './_shared/overlayScenarios';

export const CoverageUncontrolledRef = {
  ...makeOverlayStory('Pix', 'Modal', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Pix', 'Modal', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Pix', 'Modal', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Pix', 'Modal', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Pix', 'Modal', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Pix', 'Modal', 'reopen').play,
};

export const CoverageRichTitle = {
  ...makeOverlayStory('Pix', 'Modal', 'rich'),
  name: '展示｜ReactNode 标题与自定义样式',
  tags: ['sdk-test'],
  play: makeOverlayStory('Pix', 'Modal', 'rich').play,
};

export const CoverageCloseOnMask = {
  ...makeOverlayStory('Pix', 'Modal', 'maskClose'),
  name: '交互｜点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Pix', 'Modal', 'maskClose').play,
};
