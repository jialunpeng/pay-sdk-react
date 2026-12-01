import { useManagedOrder } from '../hooks/useManagedOrder';
import React, {
  forwardRef,
  memo,
  PropsWithChildren,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import {
  StripeButtonProps,
  StripeButtonRef,
  StripeModalRef,
  StripePopupRef,
  BasesStripeProps,
} from './interface';
import StripePopup from './stripe-popup';
import StripeModal from './stripe-modal';
import Button from '../Button';

const StripeButton = forwardRef<
  StripeButtonRef,
  PropsWithChildren<StripeButtonProps>
>((props, ref) => {
  const {
    children = 'Stripe',
    onClick,
    displayType = 'popup',
    stripePopupProps,
    stripeModalProps,
    createOrder,
    executionOptions,
    ...others
  } = props;

  const stripeButtonRef = useRef<StripeButtonRef>(null);

  const stripePopupRef = useRef<StripePopupRef>(null);
  const stripeModalRef = useRef<StripeModalRef>(null);

  useImperativeHandle(ref, () => ({
    get nativeElement() {
      return stripeButtonRef.current?.nativeElement || null;
    },
    openPopup: (options?: BasesStripeProps) => {
      stripePopupRef.current?.open(options);
    },
    closePopup: () => {
      if (executionOptions) managed.cancel();
      stripePopupRef.current?.close();
    },
    openModal: (options?: BasesStripeProps) => {
      stripeModalRef.current?.open(options);
    },
    closeModal: () => {
      if (executionOptions) managed.cancel();
      stripeModalRef.current?.close();
    },
    current: stripeButtonRef.current,
  }));

  const managed = useManagedOrder(
    createOrder,
    (target) => {
      if (target.clientSecret && target.stripeKey) {
        if (displayType === 'modal') stripeModalRef.current?.open(target);
        else stripePopupRef.current?.open(target);
      }
    },
    executionOptions,
    (target) =>
      typeof target.clientSecret === 'string' &&
      Boolean(target.clientSecret.trim()) &&
      typeof target.stripeKey === 'string' &&
      Boolean(target.stripeKey.trim())
  );

  const managedRun = managed.run;

  const handlePayCreateOrder = useCallback(async () => {
    if (createOrder) {
      // 1. 业务侧创建订单，获取参数
      const options = await createOrder();
      if (options?.clientSecret && options?.stripeKey) {
        // 2. 唤起弹窗
        if (displayType === 'modal') {
          stripeModalRef.current?.open(options);
        } else {
          stripePopupRef.current?.open(options);
        }
      }
    }
  }, [createOrder, displayType]);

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
        if (displayType === 'modal') {
          const clientSecret = stripeModalProps?.stripeProps?.clientSecret;
          const stripeKey = stripeModalProps?.stripeProps?.stripeKey;
          if (clientSecret && stripeKey) {
            stripeModalRef?.current?.open();
          }
        } else {
          const clientSecret = stripePopupProps?.stripeProps?.clientSecret;
          const stripeKey = stripePopupProps?.stripeProps?.stripeKey;
          if (clientSecret && stripeKey) {
            stripePopupRef?.current?.open();
          }
        }
      }
      onClick?.(e);
    },
    [
      executionOptions,
      managedRun,
      onClick,
      createOrder,
      handlePayCreateOrder,
      displayType,
      stripeModalProps,
      stripePopupProps,
    ]
  );

  return (
    <React.Fragment>
      <Button
        ref={stripeButtonRef}
        onClick={handleClick}
        {...others}
        loading={
          executionOptions ? managed.loading || others.loading : others.loading
        }
      >
        {children}
      </Button>
      {displayType === 'popup' && (
        <StripePopup ref={stripePopupRef} {...stripePopupProps} />
      )}
      {displayType === 'modal' && (
        <StripeModal ref={stripeModalRef} {...stripeModalProps} />
      )}
    </React.Fragment>
  );
});

StripeButton.displayName = 'StripeButton';

export default memo(StripeButton);
