import { Meta, StoryObj } from '@storybook/react';
import Pix from '../components/Pix';
import { PIX_CODE } from './common';

const metaButton: Meta<typeof Pix> = {
  title: 'Components/Pix/Form',
  component: Pix,
  tags: ['autodocs'],
};

export default metaButton;

type StoryForm = StoryObj<typeof Pix>;

export const PixForm: StoryForm = {
  name: '基础｜直接传入 Pix 支付码展示二维码',
  args: {
    pixCode: PIX_CODE,
  },
};

import { makeQrStory } from './_shared/presentationScenarios';

export const DefaultAppearance = {
  ...makeQrStory('Pix', 'legacy'),
  name: '展示｜保留原有默认外观',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'legacy').play,
};

export const QrSize = {
  ...makeQrStory('Pix', 'size'),
  name: '展示｜自定义二维码尺寸',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'size').play,
};

export const QrOverlay = {
  ...makeQrStory('Pix', 'overlay'),
  name: '展示｜二维码中心覆盖内容',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'overlay').play,
};

export const SemanticSlots = {
  ...makeQrStory('Pix', 'styles'),
  name: '展示｜语义区域样式与覆盖优先级',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'styles').play,
};

export const GenerationLoading = {
  ...makeQrStory('Pix', 'slow'),
  name: '状态｜二维码生成中的加载反馈',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'slow').play,
};

export const GenerationFailure = {
  ...makeQrStory('Pix', 'error'),
  name: '异常｜二维码生成失败的反馈',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'error').play,
};

export const UpdatedCode = {
  ...makeQrStory('Pix', 'update'),
  name: '参数｜更新支付码后重新生成二维码',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'update').play,
};

export const UnmountDuringGeneration = {
  ...makeQrStory('Pix', 'unmount'),
  name: '资源｜生成二维码时卸载组件',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'unmount').play,
};

export const HiddenTip = {
  ...makeQrStory('Pix', 'noTip'),
  name: '展示｜隐藏提示文案',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'noTip').play,
};

export const ShowPaymentCode = {
  ...makeQrStory('Pix', 'code'),
  name: '展示｜显示完整 Pix 支付码',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'code').play,
};

export const HiddenPaymentCode = {
  ...makeQrStory('Pix', 'hiddenCode'),
  name: '展示｜隐藏 Pix 支付码',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'hiddenCode').play,
};

export const HiddenCopyAction = {
  ...makeQrStory('Pix', 'hiddenCopy'),
  name: '展示｜隐藏复制支付码按钮',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'hiddenCopy').play,
};

export const ConfirmAction = {
  ...makeQrStory('Pix', 'confirm'),
  name: '事件｜点击确认触发业务回调',
  tags: ['sdk-test'],
  play: makeQrStory('Pix', 'confirm').play,
};

import { makeClipboardStory } from './_shared/clipboardScenarios';
export const CopySuccess = {
  ...makeClipboardStory('success'),
  name: '复制｜剪贴板写入成功',
  tags: ['sdk-test'],
  play: makeClipboardStory('success').play,
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
export const CopyFallback = {
  ...makeClipboardStory('fallback'),
  name: '复制｜剪贴板失败后使用回退方案',
  tags: ['sdk-test'],
  play: makeClipboardStory('fallback').play,
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
export const CopyFailure = {
  ...makeClipboardStory('failure'),
  name: '复制｜全部写入失败的通知与清理',
  tags: ['sdk-test'],
  play: makeClipboardStory('failure').play,
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
export const CopyReset = {
  ...makeClipboardStory('reset'),
  name: '复制｜成功反馈恢复为默认状态',
  tags: ['sdk-test'],
  play: makeClipboardStory('reset').play,
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
export const CopyLateResult = {
  ...makeClipboardStory('late'),
  name: '资源｜忽略卸载后返回的复制结果',
  tags: ['sdk-test'],
  play: makeClipboardStory('late').play,
  parameters: { docs: { story: { inline: false, height: '620px' } } },
};
