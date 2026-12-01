import type { Meta } from '@storybook/react';
import { OpenPayUrlMode } from '../components';
import PayMask from '../components/PayMask';
import { makeDialogStory } from './_shared/dialogScenarios';
const meta: Meta<typeof PayMask> = {
  title: 'Components/PayMask',
  component: PayMask,
  tags: ['autodocs', 'sdk-test'],
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
export default meta;
export const ManualOpen = {
  ...makeDialogStory('PayMask', 'manual'),
  name: '跳转｜点击按钮后打开支付链接',
  play: makeDialogStory('PayMask', 'manual').play,
};
export const AutoOpen = {
  ...makeDialogStory('PayMask', 'auto'),
  name: '跳转｜显示时自动打开支付链接',
  play: makeDialogStory('PayMask', 'auto').play,
};
export const ForceNewWindow = {
  ...makeDialogStory('PayMask', 'forceWindow'),
  name: '窗口｜forceNewWindow 强制打开新窗口',
  play: makeDialogStory('PayMask', 'forceWindow').play,
};
export const RetainWindow = {
  ...makeDialogStory('PayMask', 'retain'),
  name: '资源｜卸载时保留支付窗口',
  play: makeDialogStory('PayMask', 'retain').play,
};
export const CustomContainer = {
  ...makeDialogStory('PayMask', 'container'),
  name: '挂载｜指定自定义容器',
  play: makeDialogStory('PayMask', 'container').play,
};
export const CustomOpacity = {
  ...makeDialogStory('PayMask', 'opacity'),
  name: '展示｜自定义遮罩透明度',
  play: makeDialogStory('PayMask', 'opacity').play,
};
export const WhiteMask = {
  ...makeDialogStory('PayMask', 'white'),
  name: '展示｜白色遮罩预设',
  play: makeDialogStory('PayMask', 'white').play,
};
export const BodyScroll = {
  ...makeDialogStory('PayMask', 'scroll'),
  name: '滚动｜显示蒙层时允许页面滚动',
  play: makeDialogStory('PayMask', 'scroll').play,
};
export const DestroyOnClose = {
  ...makeDialogStory('PayMask', 'destroy'),
  name: '资源｜关闭时销毁蒙层内容',
  play: makeDialogStory('PayMask', 'destroy').play,
};
export const ForceRender = {
  ...makeDialogStory('PayMask', 'force'),
  name: '挂载｜隐藏时强制渲染内容',
  play: makeDialogStory('PayMask', 'force').play,
};
export const Href = {
  ...makeDialogStory('PayMask', 'auto', OpenPayUrlMode.Href),
  name: '跳转｜Href 在当前页打开',
  play: makeDialogStory('PayMask', 'auto', OpenPayUrlMode.Href).play,
};
export const Replace = {
  ...makeDialogStory('PayMask', 'auto', OpenPayUrlMode.Replace),
  name: '跳转｜Replace 替换当前页记录',
  play: makeDialogStory('PayMask', 'auto', OpenPayUrlMode.Replace).play,
};

export const ThinOpacity = {
  ...makeDialogStory('PayMask', 'thin'),
  name: '展示｜浅色透明度预设',
  play: makeDialogStory('PayMask', 'thin').play,
};

export const ThickOpacity = {
  ...makeDialogStory('PayMask', 'thick'),
  name: '展示｜深色透明度预设',
  play: makeDialogStory('PayMask', 'thick').play,
};

export const CustomColor = {
  ...makeDialogStory('PayMask', 'customColor'),
  name: '展示｜自定义 CSS 背景色',
  play: makeDialogStory('PayMask', 'customColor').play,
};
