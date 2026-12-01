import type { Meta } from '@storybook/react';
import PayModal from '../components/pay-modal';
import { makeModalStory } from './_shared/presentationScenarios';
const meta: Meta<typeof PayModal> = {
  title: 'Components/PayModal',
  component: PayModal,
  tags: ['autodocs', 'sdk-test'],
  parameters: {
    docs: {
      description: {
        component:
          '本地模拟示例；不同参数、前端执行阶段与业务支付结果分开验证。',
      },
    },
  },
};
export default meta;

export const RichTitle = {
  ...makeModalStory('rich'),
  name: '展示｜ReactNode 标题与自定义正文',
  tags: ['sdk-test'],
  play: makeModalStory('rich').play,
};

export const NumericTitle = {
  ...makeModalStory('zero'),
  name: '边界｜数字 0 作为 ReactNode 标题',
  tags: ['sdk-test'],
  play: makeModalStory('zero').play,
};

export const AllSlots = {
  ...makeModalStory('slots'),
  name: '展示｜全部语义区域样式插槽',
  tags: ['sdk-test'],
  play: makeModalStory('slots').play,
};

export const StylePrecedence = {
  ...makeModalStory('precedence'),
  name: '展示｜新旧样式配置覆盖优先级',
  tags: ['sdk-test'],
  play: makeModalStory('precedence').play,
};

export const HideFooter = {
  ...makeModalStory('noFooter'),
  name: '展示｜隐藏默认页脚',
  tags: ['sdk-test'],
  play: makeModalStory('noFooter').play,
};

export const FooterNode = {
  ...makeModalStory('footerNode'),
  name: '展示｜ReactNode 自定义页脚',
  tags: ['sdk-test'],
  play: makeModalStory('footerNode').play,
};

export const FooterFunction = {
  ...makeModalStory('footerFunction'),
  name: '展示｜函数渲染自定义页脚',
  tags: ['sdk-test'],
  play: makeModalStory('footerFunction').play,
};

export const CustomCloseIcon = {
  ...makeModalStory('closeIcon'),
  name: '展示｜自定义关闭图标',
  tags: ['sdk-test'],
  play: makeModalStory('closeIcon').play,
};

export const HideClose = {
  ...makeModalStory('noClose'),
  name: '展示｜隐藏关闭按钮',
  tags: ['sdk-test'],
  play: makeModalStory('noClose').play,
};

export const CloseOnMask = {
  ...makeModalStory('maskClose'),
  name: '交互｜点击遮罩关闭',
  tags: ['sdk-test'],
  play: makeModalStory('maskClose').play,
};

export const CustomContainer = {
  ...makeModalStory('container'),
  name: '挂载｜指定自定义容器',
  tags: ['sdk-test'],
  play: makeModalStory('container').play,
};
