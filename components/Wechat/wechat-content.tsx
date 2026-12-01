import React from 'react';
import { WechatProps } from './interface';
import { usePaymentQr } from '../hooks/usePaymentQr';
import cs from '../utils/classNames';
import { getPrefixCls } from '../utils/getPrefixCls';

const WechatContent = ({
  wechatUrl,
  wechatType = 'qrcode',
  tipText = '请使用微信APP扫码支付',
  className,
  style,
  qrProps = {},
}: WechatProps) => {
  const { imageUrl, loading, failed } = usePaymentQr(
    wechatUrl,
    wechatType === 'image',
    qrProps
  );
  if (loading) return <>{qrProps.loadingContent ?? null}</>;
  if (failed) return <>{qrProps.errorContent ?? null}</>;
  const prefix = getPrefixCls('wechat-qrcode');
  const { classNames: names = {}, styles = {} } = qrProps;
  return (
    <div
      className={cs(prefix, className, names.root)}
      style={{ ...style, ...styles.root }}
    >
      <div
        className={cs(`${prefix}__container`, names.container)}
        style={{
          position: 'relative',
          width: qrProps.size,
          height: qrProps.size,
          ...styles.container,
        }}
      >
        <img
          className={cs(`${prefix}__image`, names.image)}
          style={styles.image}
          src={imageUrl}
          alt="微信支付二维码"
        />
        {qrProps.overlay !== undefined ? (
          <div
            className={names.overlay}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              ...styles.overlay,
            }}
          >
            {qrProps.overlay}
          </div>
        ) : null}
      </div>
      {tipText ? (
        <span className={cs(`${prefix}__tip`, names.tip)} style={styles.tip}>
          {tipText}
        </span>
      ) : null}
    </div>
  );
};
export default React.memo(WechatContent);
