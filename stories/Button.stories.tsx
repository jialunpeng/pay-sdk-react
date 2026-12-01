import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { useState } from 'react';
import Button from '../components/Button';
const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs', 'sdk-test'],
};
export default meta;
type Story = StoryObj<typeof Button>;
export const Colors: Story = {
  name: '展示｜全部 color 预设',
  render: () => (
    <div>
      {(['default', 'primary', 'success', 'warning', 'danger'] as const).map(
        (color) => (
          <Button key={color} color={color}>
            {color}
          </Button>
        )
      )}
    </div>
  ),
};
export const Fills: Story = {
  name: '展示｜全部 fill 预设',
  render: () => (
    <div>
      {(['solid', 'outline', 'none'] as const).map((fill) => (
        <Button key={fill} fill={fill}>
          {fill}
        </Button>
      ))}
    </div>
  ),
};
export const Sizes: Story = {
  name: '展示｜全部 size 预设',
  render: () => (
    <div>
      {(['mini', 'small', 'middle', 'large'] as const).map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};
export const Shapes: Story = {
  name: '展示｜全部 shape 预设',
  render: () => (
    <div>
      {(['default', 'rounded', 'rectangular'] as const).map((shape) => (
        <Button key={shape} shape={shape}>
          {shape}
        </Button>
      ))}
    </div>
  ),
};
export const FullWidth: Story = {
  name: '展示｜block 按钮占满容器',
  args: { block: true, children: '全宽按钮' },
};
const AsyncDemo = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      <Button
        loading="auto"
        loadingText="执行中"
        onClick={async () => {
          await new Promise((resolve) => setTimeout(resolve, 400));
          setCount((v) => v + 1);
        }}
      >
        异步按钮
      </Button>
      <output>{count}</output>
    </>
  );
};
export const AutoLoading: Story = {
  name: '异步｜等待 Promise 自动显示 loading',
  render: () => <AsyncDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByText('异步按钮'));
    await expect(await c.findByText('执行中')).toBeVisible();
    await expect(await c.findByText('1')).toBeVisible();
  },
};
const NativeFormDemo = () => {
  const [events, setEvents] = useState<string[]>([]);
  return (
    <>
      <form
        id="story-payment-form"
        onSubmit={(event) => {
          event.preventDefault();
          setEvents((v) => [...v, '提交']);
        }}
      >
        <input aria-label="表单输入" defaultValue="初值" />
        <Button type="reset">重置表单</Button>
        <Button type="submit">提交表单</Button>
      </form>
      <Button
        id="external-pay-button"
        type="submit"
        form="story-payment-form"
        onMouseDown={() => setEvents((v) => [...v, '按下'])}
        onMouseUp={() => setEvents((v) => [...v, '抬起'])}
        onTouchStart={() => setEvents((v) => [...v, '触摸开始'])}
        onTouchEnd={() => setEvents((v) => [...v, '触摸结束'])}
      >
        外部关联按钮
      </Button>
      <output data-testid="native-events">{events.join('|')}</output>
    </>
  );
};
export const NativeFormAndEvents: Story = {
  name: '交互｜原生表单属性与输入事件',
  render: () => <NativeFormDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText('表单输入'), '修改');
    await userEvent.click(c.getByText('重置表单'));
    await expect(c.getByLabelText('表单输入')).toHaveValue('初值');
    await userEvent.click(c.getByText('外部关联按钮'));
    await expect(c.getByTestId('native-events')).toHaveTextContent(
      '按下|抬起|提交'
    );
    c.getByText('外部关联按钮').dispatchEvent(
      new Event('touchstart', { bubbles: true })
    );
    c.getByText('外部关联按钮').dispatchEvent(
      new Event('touchend', { bubbles: true })
    );
    await waitFor(() =>
      expect(c.getByTestId('native-events')).toHaveTextContent(
        '触摸开始|触摸结束'
      )
    );
  },
};
export const CustomLoadingContent: Story = {
  name: '展示｜自定义加载图标与文案',
  args: {
    loading: true,
    loadingText: '正在准备支付',
    loadingIcon: <span aria-label="加载图标">⏳</span>,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button')).toBeDisabled();
    await expect(within(canvasElement).getByText('正在准备支付')).toBeVisible();
  },
};
