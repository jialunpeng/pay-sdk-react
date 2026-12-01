import { Meta, StoryObj } from '@storybook/react';
import { PayssionButton } from '../components/Payssion';
import { PAYSSION_URL } from './common';

/**
 * @zh Payssion 按钮示例，属性说明由组件类型中的双语 JSDoc 维护。
 * @en Payssion button examples; bilingual prop documentation is maintained in the component types.
 */
const metaButton: Meta<typeof PayssionButton> = {
  title: 'Components/Payssion/Button',
  component: PayssionButton,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof PayssionButton>;

export const PayssionH5: StoryButton = {
  name: '基础｜createOrder 获取支付链接',
  args: {
    createOrder: async () => {
      return {
        payssionUrl: PAYSSION_URL,
      };
    },
  },
};

export const PayssionPc: StoryButton = {
  name: '基础｜直接传入支付链接',
  args: {
    payssionUrl: PAYSSION_URL,
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Payssion', 'direct', 'modal'),
  name: '参数｜直接传入支付链接',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'direct', 'modal').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Payssion', 'create', 'modal'),
  name: '参数｜createOrder 获取支付链接',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'create', 'modal').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Payssion', 'disabled', 'modal'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'disabled', 'modal').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Payssion', 'loading', 'modal'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'loading', 'modal').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Payssion', 'keyboard', 'modal'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'keyboard', 'modal').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Payssion', 'custom', 'modal'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'custom', 'modal').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Payssion', 'empty', 'modal'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'empty', 'modal').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Payssion', 'nativeRef', 'modal'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'nativeRef', 'modal').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Payssion', 'slow', 'modal'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'slow', 'modal').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Payssion', 'cancel', 'modal'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'cancel', 'modal').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Payssion', 'unmount', 'modal'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'unmount', 'modal').play,
};

export const FailureRetry = {
  ...makeButtonStory('Payssion', 'failure', 'modal'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'failure', 'modal').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Payssion', 'invalid', 'modal'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'invalid', 'modal').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Payssion', 'before', 'modal'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'before', 'modal').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Payssion', 'null', 'modal'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'null', 'modal').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Payssion', 'prevent', 'modal'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'prevent', 'modal').play,
};

export const RefOpen = {
  ...makeButtonStory('Payssion', 'ref', 'modal'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Payssion', 'ref', 'modal').play,
};

export const MethodPixBrazil = {
  name: '方式展示｜Pix｜巴西｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'Pix' },
    children: (
      <>
        <img
          src="/methods/PixBrazil.svg"
          alt="Pix 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        Pix 支付
      </>
    ),
    style: { background: '#2bbbad', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'Pix 示意图 Pix 支付' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('Pix', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodKakaoPay = {
  name: '方式展示｜Kakao Pay｜韩国｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'Kakao Pay' },
    children: (
      <>
        <img
          src="/methods/KakaoPay.svg"
          alt="Kakao Pay 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        使用 Kakao Pay 支付
      </>
    ),
    style: { background: '#fee500', color: '#111' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'Kakao Pay 示意图 使用 Kakao Pay 支付' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('Kakao Pay', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodSamsungPay = {
  name: '方式展示｜Samsung Pay｜韩国｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'Samsung Pay' },
    children: (
      <>
        <img
          src="/methods/SamsungPay.svg"
          alt="Samsung Pay 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        使用 Samsung Pay 支付
      </>
    ),
    style: { background: '#1428a0', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', {
        name: 'Samsung Pay 示意图 使用 Samsung Pay 支付',
      })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('Samsung Pay', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodPayco = {
  name: '方式展示｜PAYCO｜韩国｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'PAYCO' },
    children: (
      <>
        <img
          src="/methods/Payco.svg"
          alt="PAYCO 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        使用 PAYCO 支付
      </>
    ),
    style: { background: '#e9272f', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'PAYCO 示意图 使用 PAYCO 支付' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('PAYCO', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodKoreaCreditCard = {
  name: '方式展示｜信用卡｜韩国｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'Credit Card' },
    children: (
      <>
        <img
          src="/methods/KoreaCreditCard.svg"
          alt="Credit Card 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        韩国信用卡支付
      </>
    ),
    style: { background: '#1463b8', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'Credit Card 示意图 韩国信用卡支付' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('Credit Card', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodKoreaEBanking = {
  name: '方式展示｜银行转账｜韩国｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'E-Banking' },
    children: (
      <>
        <img
          src="/methods/KoreaEBanking.svg"
          alt="E-Banking 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        韩国银行转账
      </>
    ),
    style: { background: '#145b7b', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'E-Banking 示意图 韩国银行转账' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('E-Banking', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodOxxoMexico = {
  name: '方式展示｜OXXO｜墨西哥｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'OXXO' },
    children: (
      <>
        <img
          src="/methods/OxxoMexico.svg"
          alt="OXXO 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        使用 OXXO 支付
      </>
    ),
    style: { background: '#cb1522', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'OXXO 示意图 使用 OXXO 支付' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('OXXO', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

export const MethodSpeiMexico = {
  name: '方式展示｜SPEI｜墨西哥｜children 图文',
  tags: ['sdk-test'],
  args: {
    payssionUrl: '/mock-checkout.html',
    maskProps: { autoOpenWindow: false, title: 'SPEI' },
    children: (
      <>
        <img
          src="/methods/SpeiMexico.svg"
          alt="SPEI 示意图"
          width={80}
          height={24}
          style={{ marginRight: 8, objectFit: 'contain' }}
        />
        使用 SPEI 支付
      </>
    ),
    style: { background: '#007f6d', color: 'white' },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const c = within(canvasElement);
    await expect(
      c.getByRole('button', { name: 'SPEI 示意图 使用 SPEI 支付' })
    ).toBeVisible();
    await expect(c.getByRole('img')).toHaveAttribute('width', '80');
    await userEvent.click(c.getByRole('button'));
    await expect(
      await within(canvasElement.ownerDocument.body).findByText('SPEI', {
        exact: true,
      })
    ).toBeVisible();
    await userEvent.click(
      canvasElement.ownerDocument.querySelector('.pay-mask-close')!
    );
  },
};

import { expect, userEvent, within } from '@storybook/test';

export const CustomChildren = {
  name: '内容优先级｜children 替换默认图文',
  tags: ['sdk-test'],
  args: {
    children: <strong>自定义支付内容</strong>,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: '自定义支付内容' })
    ).toBeVisible();
    await expect(
      within(canvasElement).queryByText('Payssion', { exact: true })
    ).toBeNull();
  },
};

export const NullChildren = {
  name: '内容优先级｜显式 null 隐藏默认内容',
  tags: ['sdk-test'],
  args: { children: null },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(
      within(canvasElement).queryByText('Payssion', { exact: true })
    ).toBeNull();
  },
};

export const EmptyChildren = {
  name: '内容优先级｜显式空字符串隐藏默认内容',
  tags: ['sdk-test'],
  args: { children: '' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(
      within(canvasElement).queryByText('Payssion', { exact: true })
    ).toBeNull();
  },
};

export const ZeroChildren = {
  name: '内容优先级｜数字 0 作为按钮内容',
  tags: ['sdk-test'],
  args: { children: 0 },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: '0' })
    ).toBeVisible();
    await expect(
      within(canvasElement).queryByText('Payssion', { exact: true })
    ).toBeNull();
  },
};
