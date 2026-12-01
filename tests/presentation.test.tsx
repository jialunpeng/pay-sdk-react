import React, { createRef } from 'react';
import { act, render, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Wechat from '../components/Wechat';
import Pix from '../components/Pix';
import Alipay from '../components/Alipay';
import { PayssionButton } from '../components/Payssion';
import Stripe from '../components/Stripe';
import Airwallex from '../components/Airwallex';
import PaypalSmartButton from '../components/Paypal/paypal-smart-button';
import PayModal from '../components/pay-modal';
import { WechatButtonRef } from '../components/Wechat/interface';
const mocks = vi.hoisted(() => ({
  qr: vi.fn(),
  stripe: vi.fn(),
  provider: vi.fn(),
  loadAir: vi.fn(),
  mount: vi.fn(),
  unmount: vi.fn(),
  paypal: vi.fn(),
  script: vi.fn(),
}));
vi.mock('../components/utils/qrcode', () => ({ default: mocks.qr }));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: mocks.stripe }));
vi.mock('@stripe/react-stripe-js', () => ({
  EmbeddedCheckoutProvider: (p: any) => {
    mocks.provider(p);
    return (
      <div>
        <button onClick={p.options.onComplete}>模拟完成</button>
        {p.children}
      </div>
    );
  },
  EmbeddedCheckout: () => <span>内嵌支付</span>,
}));
vi.mock('airwallex-payment-elements', () => ({ loadAirwallex: mocks.loadAir }));
vi.mock('@paypal/react-paypal-js', () => ({
  PayPalScriptProvider: (p: any) => {
    mocks.script(p);
    return p.children;
  },
  usePayPalScriptReducer: () => [{ isPending: false }],
  PayPalButtons: (p: any) => {
    mocks.paypal(p);
    return (
      <button onClick={() => p.onApprove?.({ orderID: 'mock' }, {})}>
        官方按钮
      </button>
    );
  },
}));
const settle = async () => {
  await act(async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
  });
};
const deferred = <T,>() => {
  let resolve!: (v: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
};
beforeEach(() => {
  mocks.qr.mockReset().mockResolvedValue('data:image/png;base64,mock');
  mocks.stripe.mockReset().mockResolvedValue({});
  mocks.provider.mockClear();
  mocks.mount.mockClear();
  mocks.unmount.mockClear();
  mocks.loadAir.mockReset().mockResolvedValue({
    createElement: () => ({ mount: mocks.mount, unmount: mocks.unmount }),
  });
  mocks.paypal.mockClear();
  mocks.script.mockClear();
});
describe('扫码与展示配置', () => {
  it('微信旧文案、容器类名与尺寸仍可使用', async () => {
    const v = render(<Wechat wechatUrl="code" />);
    await settle();
    expect(v.getByText('请使用微信APP扫码支付')).toBeTruthy();
    expect(
      v.container.querySelector('.pay-wechat-qrcode__container')
    ).toBeTruthy();
  });
  it('微信尺寸、覆盖内容和区域样式', async () => {
    const ready = vi.fn();
    const v = render(
      <Wechat
        wechatUrl="image"
        wechatType="image"
        qrProps={{
          size: 240,
          overlay: <b>中心</b>,
          onQrReady: ready,
          classNames: { root: 'custom' },
          styles: { tip: { color: 'red' } },
        }}
      />
    );
    await settle();
    expect(v.getByText('中心')).toBeTruthy();
    expect(
      v.container
        .querySelector('.pay-wechat-qrcode__container')
        ?.getAttribute('style')
    ).toContain('240px');
    expect(v.container.firstElementChild?.classList.contains('custom')).toBe(
      true
    );
    expect(ready).toHaveBeenCalledWith('image');
  });
  it('微信支持加载、失败和重新生成', async () => {
    const pending = deferred<string>();
    mocks.qr.mockReturnValueOnce(pending.promise);
    const v = render(
      <Wechat
        wechatUrl="old"
        qrProps={{ loadingContent: '生成中', errorContent: '生成失败' }}
      />
    );
    expect(v.getByText('生成中')).toBeTruthy();
    v.rerender(<Wechat wechatUrl="new" qrProps={{}} />);
    await settle();
    await act(async () => pending.resolve('old-image'));
    expect(v.getByRole('img').getAttribute('src')).not.toBe('old-image');
    mocks.qr.mockRejectedValueOnce(new Error());
    v.rerender(
      <Wechat wechatUrl="bad" qrProps={{ errorContent: '生成失败' }} />
    );
    await settle();
    expect(v.getByText('生成失败')).toBeTruthy();
  });
  it('Pix 旧默认不显示支付码，保留复制文案', async () => {
    const v = render(<Pix pixCode="pix-code" />);
    await settle();
    expect(v.getByText('复制 PIX Code')).toBeTruthy();
    expect(v.container.querySelector('code')).toBe(null);
  });
  it('Pix 展示支付码、可覆盖文案、确认只通知调用方', async () => {
    const copy = vi.fn();
    const confirm = vi.fn();
    vi.stubGlobal('navigator', {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    const v = render(
      <Pix
        pixCode="pix-code"
        showCode
        copyText="复制"
        copiedText="已保存"
        confirmText="查询订单"
        onCopy={copy}
        onConfirm={confirm}
        qrProps={{ size: 220, overlay: '标识' }}
      />
    );
    await settle();
    fireEvent.click(v.getByText('复制'));
    await settle();
    expect(v.getByText('已保存')).toBeTruthy();
    expect(copy).toHaveBeenCalledTimes(1);
    fireEvent.click(v.getByText('查询订单'));
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(v.container.querySelector('code')?.textContent).toBe('pix-code');
  });
  it('Pix 失败复制后清理临时 DOM，不伪造复制成功', async () => {
    vi.stubGlobal('navigator', {});
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn(() => false),
    });
    const error = vi.fn(),
      copy = vi.fn();
    const v = render(<Pix pixCode="code" onCopyError={error} onCopy={copy} />);
    await settle();
    fireEvent.click(v.getByText('复制 PIX Code'));
    await settle();
    expect(error).toHaveBeenCalledTimes(1);
    expect(copy).not.toHaveBeenCalled();
    expect(document.querySelector('textarea')).toBe(null);
  });
  it('Pix 生成加载和失败内容', async () => {
    mocks.qr.mockRejectedValueOnce(new Error());
    const v = render(
      <Pix
        pixCode="code"
        qrProps={{ loadingContent: '加载码', errorContent: '码失败' }}
      />
    );
    expect(v.getByText('加载码')).toBeTruthy();
    await settle();
    expect(v.getByText('码失败')).toBeTruthy();
  });
  it('支付宝保留默认尺寸，可配置外框和加载事件', () => {
    const loaded = vi.fn(),
      failed = vi.fn();
    const v = render(
      <Alipay
        formHtml="<div>支付</div>"
        loadingContent="加载表单"
        onFrameLoad={loaded}
        onFrameError={failed}
        iframeStyle={{ width: 250 }}
        styles={{ tip: { color: 'red' } }}
      />
    );
    const frame = v.getByTitle('alipay-qrcode');
    expect(frame.getAttribute('style')).toContain('250px');
    fireEvent.load(frame);
    expect(loaded).toHaveBeenCalledTimes(1);
    fireEvent.error(frame);
    expect(failed).toHaveBeenCalledTimes(1);
  });
  it.each([null, '', 0])(
    'Payssion 显式 children 替换默认图文 (%s)',
    (children) => {
      const v = render(<PayssionButton>{children}</PayssionButton>);
      expect(v.queryByText('Payssion')).toBe(null);
      expect(v.getByRole('button').textContent).toBe(children === 0 ? '0' : '');
    }
  );
  it('Payssion 默认品牌与业务传入的图文和蒙层标题', () => {
    const v = render(<PayssionButton />);
    expect(v.getByText('Payssion')).toBeTruthy();
    v.rerender(
      <PayssionButton
        payssionUrl="#checkout"
        maskProps={{ autoOpenWindow: false, title: 'Kakao Pay' }}
      >
        <img src="/kakao.png" alt="Kakao Pay 标识" width={60} height={20} />
        使用 Kakao Pay
      </PayssionButton>
    );
    const button = v.getByRole('button', {
      name: 'Kakao Pay 标识 使用 Kakao Pay',
    });
    expect(v.getByRole('img').getAttribute('width')).toBe('60');
    fireEvent.click(button);
    expect(v.getByText('Kakao Pay', { exact: true })).toBeTruthy();
  });
  it('弹窗支持复杂标题和所有语义区域样式', () => {
    const close = vi.fn();
    const slots = [
      'root',
      'mask',
      'content',
      'close',
      'icon',
      'title',
      'description',
      'body',
      'footer',
    ] as const;
    const classNames = Object.fromEntries(slots.map((s) => [s, `slot-${s}`]));
    const v = render(
      <PayModal
        visible
        title={<b>复杂标题</b>}
        icon={<i>标识</i>}
        desc="描述"
        closeIcon="收起"
        closeLabel="关闭支付"
        onClose={close}
        classNames={classNames}
      >
        正文
      </PayModal>
    );
    for (const slot of slots)
      expect(document.querySelector(`.slot-${slot}`)).toBeTruthy();
    fireEvent.click(v.getByRole('button', { name: '关闭支付' }));
    expect(close).toHaveBeenCalledTimes(1);
  });
});
describe('受管理 createOrder', () => {
  it('旧按钮默认仍调用创建回调和 onClick', async () => {
    const order = vi.fn().mockResolvedValue({ wechatUrl: 'code' }),
      click = vi.fn();
    const v = render(<Wechat.Button createOrder={order} onClick={click} />);
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(order).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
  });
  it('加载锁、取消后迟到响应、错误重试', async () => {
    const pending = deferred<any>();
    const ref = createRef<WechatButtonRef>();
    const loading = vi.fn(),
      error = vi.fn(),
      click = vi.fn();
    const create = vi
      .fn()
      .mockReturnValueOnce(pending.promise)
      .mockRejectedValueOnce(new Error('private'))
      .mockResolvedValue({ wechatUrl: 'new' });
    const v = render(
      <Wechat.Button
        ref={ref}
        createOrder={create}
        onClick={click}
        executionOptions={{ onLoadingChange: loading, onPaymentError: error }}
      />
    );
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(v.getByRole('button').hasAttribute('disabled')).toBe(true);
    act(() => ref.current?.closeModal());
    await act(async () => pending.resolve({ wechatUrl: 'old' }));
    expect(v.queryByText('请使用微信APP扫码支付')).toBe(null);
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(error).toHaveBeenCalledTimes(1);
    fireEvent.click(v.getByRole('button'));
    await settle();
    expect(v.getByText('请使用微信APP扫码支付')).toBeTruthy();
    expect(click).toHaveBeenCalledTimes(3);
  });
});
describe('第三方事件与实例管理', () => {
  it('Stripe 事件采用最新回调，显式会话 key 可替换实例', async () => {
    const first = vi.fn(),
      next = vi.fn(),
      ready = vi.fn();
    const v = render(
      <Stripe
        stripeKey="pk_mock"
        clientSecret="cs_mock"
        instanceKey="one"
        checkoutEvents={{ onInitialized: ready, onComplete: first }}
      />
    );
    await settle();
    expect(ready).toHaveBeenCalledTimes(1);
    v.rerender(
      <Stripe
        stripeKey="pk_mock"
        clientSecret="cs_mock"
        instanceKey="two"
        checkoutEvents={{ onComplete: next }}
      />
    );
    fireEvent.click(v.getByText('模拟完成'));
    expect(next).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
  });
  it('Stripe 初始化失败提供独立事件', async () => {
    mocks.stripe.mockRejectedValueOnce(new Error());
    const error = vi.fn();
    render(
      <Stripe
        stripeKey="pk_mock"
        clientSecret="cs_mock"
        checkoutEvents={{ onInitializationError: error }}
      />
    );
    await settle();
    expect(error).toHaveBeenCalledTimes(1);
  });
  it('Airwallex 新模式挂载到实例容器，重渲染不重建，配置变化和卸载释放', async () => {
    const ready = vi.fn();
    const props = {
      type: 'card' as const,
      options: {},
      instanceOptions: {},
      onReady: ready,
    };
    const v = render(<Airwallex {...props} />);
    await settle();
    const node = mocks.mount.mock.calls[0][0];
    expect(node).toBe(v.container.firstChild);
    fireEvent(node, new Event('onReady'));
    expect(ready).toHaveBeenCalledTimes(1);
    v.rerender(<Airwallex {...props} instanceOptions={{}} />);
    await settle();
    expect(mocks.mount).toHaveBeenCalledTimes(1);
    v.rerender(<Airwallex {...props} initOptions={{ env: 'prod' }} />);
    await settle();
    expect(mocks.unmount).toHaveBeenCalledTimes(1);
    expect(mocks.mount).toHaveBeenCalledTimes(2);
    v.unmount();
    expect(mocks.unmount).toHaveBeenCalledTimes(2);
  });
  it('Airwallex 多实例与迟到初始化隔离', async () => {
    const pending = deferred<any>();
    mocks.loadAir.mockReturnValueOnce(pending.promise);
    const v = render(
      <Airwallex type="card" options={{}} instanceOptions={{}} />
    );
    v.unmount();
    await act(async () =>
      pending.resolve({
        createElement: () => ({ mount: mocks.mount, unmount: mocks.unmount }),
      })
    );
    expect(mocks.mount).not.toHaveBeenCalled();
  });
  it('PayPal 包装官方 Provider 和事件透传，不自行 capture', async () => {
    const approve = vi.fn(),
      create = vi.fn(),
      options = { clientId: 'mock-client', currency: 'USD' };
    const v = render(
      <PaypalSmartButton
        scriptOptions={options}
        createOrder={create}
        onApprove={approve}
      />
    );
    expect(mocks.script.mock.calls[0][0].options).toBe(options);
    expect(mocks.paypal.mock.calls[0][0].createOrder).toBe(create);
    fireEvent.click(v.getByText('官方按钮'));
    expect(approve).toHaveBeenCalledWith({ orderID: 'mock' }, {});
  });
  it('数字标题作为 ReactNode 在标题区域展示', () => {
    render(<PayModal visible title={0} footer={null} />);
    expect(document.querySelector('.pay-modal__title')?.textContent).toBe('0');
  });
});
