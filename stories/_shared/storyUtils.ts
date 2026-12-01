import { expect, userEvent, waitFor, within } from '@storybook/test';
export const pause = (time = 100) =>
  new Promise((resolve) => setTimeout(resolve, time));
export const bodyOf = (canvas: HTMLElement) =>
  within(canvas.ownerDocument.body);
export const click = async (canvas: HTMLElement, label: string) =>
  userEvent.click(within(canvas).getByRole('button', { name: label }));
export const status = async (canvas: HTMLElement, text: string) =>
  waitFor(() =>
    expect(within(canvas).getByTestId('result')).toHaveTextContent(text)
  );
export const closeOverlay = async (canvas: HTMLElement) => {
  const body = bodyOf(canvas);
  const close = body.queryByRole('button', { name: '关闭' });
  if (close) await userEvent.click(close);
  else {
    const node =
      canvas.ownerDocument.querySelector<HTMLButtonElement>('.pay-mask-close');
    if (node) await userEvent.click(node);
  }
};
export const description =
  '示例只使用本地模拟参数。模拟执行、第三方完成事件与业务订单成功分别处理。';
