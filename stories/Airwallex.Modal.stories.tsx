import { Meta, StoryObj } from '@storybook/react';
import Airwallex from '../components/Airwallex';
import { PAYPAL_URL } from './common';

const metaModal: Meta<typeof Airwallex.Modal> = {
  title: 'Components/Airwallex/Modal',
  component: Airwallex.Modal,
  tags: ['autodocs'],
};

export default metaModal;

type StoryModal = StoryObj<typeof Airwallex.Modal>;

export const AirwallexH5Modal: StoryModal = {
  name: '基础｜visible 控制显示｜直接传入支付内容',
  args: {
    visible: false,
    airwallexProps: {
      type: 'fullFeaturedCard',
      initOptions: {
        env: 'demo',
        locale: 'en',
      },
      options: {
        currency: 'USD',
        intent: {
          id: 'test_id',
          client_secret: 'test_client_secret',
        },
        client_secret: 'test_client_secret',
      },
      onSuccess: () => {
        // 支付成功后跳转的页面
        window.location.replace(PAYPAL_URL);
      },
      onError: () => {},
    },
  },
};

import { makeOverlayStory } from './_shared/overlayScenarios';

export const CoverageUncontrolledRef = {
  ...makeOverlayStory('Airwallex', 'Modal', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Airwallex', 'Modal', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Airwallex', 'Modal', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'reopen').play,
};

export const CoverageRichTitle = {
  ...makeOverlayStory('Airwallex', 'Modal', 'rich'),
  name: '展示｜ReactNode 标题与自定义样式',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'rich').play,
};

export const CoverageCloseOnMask = {
  ...makeOverlayStory('Airwallex', 'Modal', 'maskClose'),
  name: '交互｜点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'maskClose').play,
};

export const CoverageDefaultErrorClose = {
  ...makeOverlayStory('Airwallex', 'Modal', 'default'),
  name: '异常｜默认在内嵌错误后关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'default').play,
};

export const CoverageKeepOnSuccessAndError = {
  ...makeOverlayStory('Airwallex', 'Modal', 'keepOpen'),
  name: '事件｜成功与错误后保留内嵌界面',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Modal', 'keepOpen').play,
};
