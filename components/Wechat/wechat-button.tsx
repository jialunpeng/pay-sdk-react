import { useManagedOrder } from '../hooks/useManagedOrder';
import React, {
  forwardRef,
  memo,
  PropsWithChildren,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import cs from '../utils/classNames';
import {
  WechatButtonProps,
  WechatButtonRef,
  WechatModalRef,
  WechatProps,
} from './interface';
import WechatModal from './wechat-modal';
import Button from '../Button';
import { IconWechatPay } from '../icons';
import { getPrefixCls } from '../utils/getPrefixCls';

const WechatButton = forwardRef<
  WechatButtonRef,
  PropsWithChildren<WechatButtonProps>
>((props, ref) => {
  const {
    className,
    children = (
      <>
        <IconWechatPay />
        微信支付
      </>
    ),
    onClick,
    createOrder,
    executionOptions,
    modalProps,
    ...others
  } = props;

  const wechatButtonRef = useRef<WechatButtonRef>(null);
  const wechatModalRef = useRef<WechatModalRef>(null);

  useImperativeHandle(ref, () => ({
    get nativeElement() {
      return wechatButtonRef.current?.nativeElement || null;
    },
    openModal: (options?: WechatProps) => {
      wechatModalRef.current?.open(options);
    },
    closeModal: () => {
      if (executionOptions) managed.cancel();
      wechatModalRef.current?.close();
    },
    current: wechatButtonRef.current,
  }));

  const managed = useManagedOrder(
    createOrder,
    (target) => {
      wechatModalRef.current?.open(target);
    },
    executionOptions,
    (target) =>
      typeof target.wechatUrl === 'string' && Boolean(target.wechatUrl.trim())
  );

  const managedRun = managed.run;

  const handlePayCreateOrder = useCallback(async () => {
    if (createOrder) {
      const options = await createOrder();
      wechatModalRef.current?.open(options);
    }
  }, [createOrder]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (createOrder) {
        if (executionOptions) {
          onClick?.(e);
          if (e.defaultPrevented) return;
          return managedRun().then(() => undefined);
        }
        handlePayCreateOrder();
      } else if (modalProps?.wechatProps?.wechatUrl) {
        wechatModalRef?.current?.open();
      }
      onClick?.(e);
    },
    [
      executionOptions,
      managedRun,
      onClick,
      createOrder,
      handlePayCreateOrder,
      modalProps,
    ]
  );

  return (
    <React.Fragment>
      <Button
        ref={wechatButtonRef}
        className={cs(getPrefixCls('wechat-btn'), className)}
        onClick={handleClick}
        {...others}
        loading={
          executionOptions ? managed.loading || others.loading : others.loading
        }
      >
        {children}
      </Button>
      <WechatModal ref={wechatModalRef} {...modalProps} />
    </React.Fragment>
  );
});

WechatButton.displayName = 'WechatButton';

export default memo(WechatButton);
