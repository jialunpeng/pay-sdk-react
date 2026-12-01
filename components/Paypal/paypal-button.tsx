import { useManagedOrder } from '../hooks/useManagedOrder';
import React, {
  forwardRef,
  memo,
  PropsWithChildren,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  useEffect,
} from 'react';
import { IconPaypalText, IconPaypalWhite } from '../icons';
import {
  PaypalButtonProps,
  PaypalButtonRef,
  PaypalSecretMap,
} from './interface';
import cs from '../utils/classNames';
import PayMask from '../PayMask';
import Button from '../Button';
import { getPrefixCls } from '../utils/getPrefixCls';

const PaypalButton = forwardRef<
  PaypalButtonRef,
  PropsWithChildren<PaypalButtonProps>
>((props, ref) => {
  const {
    className,
    children = (
      <>
        <IconPaypalText /> Buy Now
      </>
    ),
    onClick,
    paypalUrl: propsPaypalUrl,
    createOrder,
    executionOptions,
    maskProps,
    isPayment,
    closeWindowOnUnmount = true,
    ...others
  } = props;

  const { onClose: onMaskClose, ...restMaskProps } = maskProps || {};

  const paypalButtonRef = useRef<PaypalButtonRef>(null);

  const [showMask, setShowMask] = useState(false);
  const [paypalUrl, setPaypalUrl] = useState<string>();

  useEffect(() => {
    if (createOrder && isPayment) {
      setShowMask(false);
    }
  }, [createOrder, isPayment]);

  useImperativeHandle(ref, () => ({
    get nativeElement() {
      return paypalButtonRef.current?.nativeElement || null;
    },
    openPayment: (options?: PaypalSecretMap) => {
      if (options) {
        setPaypalUrl(options.paypalUrl);
        setShowMask(true);
      }
    },
    closePayment: () => {
      if (executionOptions) managed.cancel();
      setShowMask(false);
    },
    current: paypalButtonRef.current,
  }));

  const managed = useManagedOrder(
    createOrder,
    (target) => {
      if (target.paypalUrl) {
        setPaypalUrl(target.paypalUrl);
        setShowMask(true);
      }
    },
    executionOptions,
    (target) =>
      typeof target.paypalUrl === 'string' && Boolean(target.paypalUrl.trim())
  );

  const managedRun = managed.run;

  const handlePayCreateOrder = useCallback(async () => {
    if (createOrder) {
      // 1. 业务侧创建订单，获取参数
      const { paypalUrl } = await createOrder();
      if (paypalUrl) {
        // 2. 唤起蒙层
        setShowMask(true);
        setPaypalUrl(paypalUrl);
      }
    }
  }, [createOrder]);

  const handleOpen = useCallback(() => {
    if (propsPaypalUrl) {
      setShowMask(true);
      setPaypalUrl(propsPaypalUrl);
    }
  }, [propsPaypalUrl]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (createOrder) {
        if (executionOptions) {
          onClick?.(e);
          if (e.defaultPrevented) return;
          return managedRun().then(() => undefined);
        }
        handlePayCreateOrder();
      } else {
        handleOpen();
      }
      onClick?.(e);
    },
    [
      executionOptions,
      managedRun,
      onClick,
      createOrder,
      handlePayCreateOrder,
      handleOpen,
    ]
  );

  return (
    <React.Fragment>
      <Button
        ref={paypalButtonRef}
        className={cs(getPrefixCls('paypal-btn'), className)}
        onClick={handleClick}
        {...others}
        loading={
          executionOptions ? managed.loading || others.loading : others.loading
        }
      >
        {children}
      </Button>
      {showMask && paypalUrl && (
        <PayMask
          visible={showMask}
          onClose={() => {
            setShowMask(false);
            onMaskClose?.();
          }}
          payUrl={paypalUrl}
          title={
            <>
              <IconPaypalWhite />
              PayPal
            </>
          }
          closeWindowOnUnmount={closeWindowOnUnmount}
          {...restMaskProps}
        />
      )}
    </React.Fragment>
  );
});

PaypalButton.displayName = 'PaypalButton';

export default memo(PaypalButton);
