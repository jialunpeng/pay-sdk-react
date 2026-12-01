import type { Meta } from '@storybook/react';
import { OpenPayUrlMode } from '../components';
import ConfirmModal from '../components/confirm-modal';
import { makeDialogStory } from './_shared/dialogScenarios';
const meta: Meta<typeof ConfirmModal> = {
  title: 'Components/ConfirmModal',
  component: ConfirmModal,
  tags: ['autodocs', 'sdk-test'],
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
export default meta;
export const ManualOpen = {
  ...makeDialogStory('ConfirmModal', 'manual'),
  name: '跳转｜点击按钮后打开支付链接',
  play: makeDialogStory('ConfirmModal', 'manual').play,
};
export const AutoOpen = {
  ...makeDialogStory('ConfirmModal', 'auto'),
  name: '跳转｜显示时自动打开支付链接',
  play: makeDialogStory('ConfirmModal', 'auto').play,
};
export const ForceNewWindow = {
  ...makeDialogStory('ConfirmModal', 'forceWindow'),
  name: '窗口｜forceNewWindow 强制打开新窗口',
  play: makeDialogStory('ConfirmModal', 'forceWindow').play,
};
export const RetryButton = {
  ...makeDialogStory('ConfirmModal', 'retry'),
  name: '事件｜点击重新支付触发重试回调',
  play: makeDialogStory('ConfirmModal', 'retry').play,
};
export const FinishButton = {
  ...makeDialogStory('ConfirmModal', 'finish'),
  name: '事件｜点击完成通知业务确认',
  play: makeDialogStory('ConfirmModal', 'finish').play,
};
export const NoCloseButton = {
  ...makeDialogStory('ConfirmModal', 'noClose'),
  name: '展示｜隐藏确认弹窗关闭入口',
  play: makeDialogStory('ConfirmModal', 'noClose').play,
};
export const CloseOnMask = {
  ...makeDialogStory('ConfirmModal', 'maskClose'),
  name: '交互｜点击遮罩关闭',
  play: makeDialogStory('ConfirmModal', 'maskClose').play,
};
export const Href = {
  ...makeDialogStory('ConfirmModal', 'auto', OpenPayUrlMode.Href),
  name: '跳转｜Href 在当前页打开',
  play: makeDialogStory('ConfirmModal', 'auto', OpenPayUrlMode.Href).play,
};
export const Replace = {
  ...makeDialogStory('ConfirmModal', 'auto', OpenPayUrlMode.Replace),
  name: '跳转｜Replace 替换当前页记录',
  play: makeDialogStory('ConfirmModal', 'auto', OpenPayUrlMode.Replace).play,
};
