import { Meta, StoryObj } from '@storybook/react';
import Airwallex from '../components/Airwallex';
import { PAYPAL_URL } from './common';

const metaPopup: Meta<typeof Airwallex.Popup> = {
  title: 'Components/Airwallex/Popup',
  component: Airwallex.Popup,
  tags: ['autodocs'],
};

export default metaPopup;

type StoryPopup = StoryObj<typeof Airwallex.Popup>;

export const AirwallexH5Popup: StoryPopup = {
  name: '基础｜visible 控制显示｜直接传入内嵌配置',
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
  ...makeOverlayStory('Airwallex', 'Popup', 'ref'),
  name: '显示控制｜非受控 ref 打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'ref').play,
};

export const CoverageControlledVisible = {
  ...makeOverlayStory('Airwallex', 'Popup', 'controlled'),
  name: '显示控制｜visible 受控打开与关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'controlled').play,
};

export const CoverageReopen = {
  ...makeOverlayStory('Airwallex', 'Popup', 'reopen'),
  name: '显示控制｜关闭后再次打开',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'reopen').play,
};

export const CoverageTop = {
  ...makeOverlayStory('Airwallex', 'Popup', 'top'),
  name: '展示｜Popup 从顶部弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'top').play,
};

export const CoverageBottom = {
  ...makeOverlayStory('Airwallex', 'Popup', 'bottom'),
  name: '展示｜Popup 从底部弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'bottom').play,
};

export const CoverageLeft = {
  ...makeOverlayStory('Airwallex', 'Popup', 'left'),
  name: '展示｜Popup 从左侧弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'left').play,
};

export const CoverageRight = {
  ...makeOverlayStory('Airwallex', 'Popup', 'right'),
  name: '展示｜Popup 从右侧弹出',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'right').play,
};

export const CoveragePreventMaskClose = {
  ...makeOverlayStory('Airwallex', 'Popup', 'maskPrevent'),
  name: '交互｜禁止点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'maskPrevent').play,
};

export const CoverageDestroyOnClose = {
  ...makeOverlayStory('Airwallex', 'Popup', 'destroy'),
  name: '资源｜关闭时销毁弹层内容',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'destroy').play,
};

export const CoverageForceRender = {
  ...makeOverlayStory('Airwallex', 'Popup', 'force'),
  name: '挂载｜隐藏时强制渲染内容',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'force').play,
};

export const CoverageAllowBodyScroll = {
  ...makeOverlayStory('Airwallex', 'Popup', 'scrollAllowed'),
  name: '滚动｜弹出时允许页面滚动',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'scrollAllowed').play,
};

export const CoverageDefaultErrorClose = {
  ...makeOverlayStory('Airwallex', 'Popup', 'default'),
  name: '异常｜默认在内嵌错误后关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'default').play,
};

export const CoverageKeepOnSuccessAndError = {
  ...makeOverlayStory('Airwallex', 'Popup', 'keepOpen'),
  name: '事件｜成功与错误后保留内嵌界面',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'keepOpen').play,
};

export const SwipeTop = {
  ...makeOverlayStory('Airwallex', 'Popup', 'swipeTop'),
  name: '手势｜顶部 Popup 滑动关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'swipeTop').play,
};

export const SwipeBottom = {
  ...makeOverlayStory('Airwallex', 'Popup', 'swipeBottom'),
  name: '手势｜底部 Popup 滑动关闭',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'swipeBottom').play,
};

export const CustomContainer = {
  ...makeOverlayStory('Airwallex', 'Popup', 'container'),
  name: '挂载｜指定自定义容器',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'container').play,
};

export const WithoutMask = {
  ...makeOverlayStory('Airwallex', 'Popup', 'noMask'),
  name: '展示｜不显示 Popup 遮罩',
  tags: ['sdk-test'],
  play: makeOverlayStory('Airwallex', 'Popup', 'noMask').play,
};
