import React, { useEffect, useRef, useState } from 'react';
import { PixProps } from './interface';
import { usePaymentQr } from '../hooks/usePaymentQr';
import cs from '../utils/classNames';
import { getPrefixCls } from '../utils/getPrefixCls';
import { IconCheck, IconCopy } from '../icons';

const prefix = getPrefixCls('pix-qrcode');
const PixEnhanced = ({
  pixCode,
  tipText = '请使用银行App扫码支付',
  showCopyButton = true,
  className,
  style,
  qrProps = {},
  showCode = false,
  copyText,
  copiedText,
  confirmText,
  onConfirm,
  onCopy,
  onCopyError,
  actionClassNames = {},
  actionStyles = {},
}: PixProps) => {
  const { imageUrl, loading, failed } = usePaymentQr(pixCode, false, qrProps);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  const copy = async () => {
    let succeeded = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(pixCode);
        succeeded = true;
      }
    } catch {
      /* 继续尝试兼容复制方式。 */
    }
    if (!succeeded) {
      const textarea = document.createElement('textarea');
      textarea.value = pixCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      try {
        textarea.select();
        succeeded = document.execCommand('copy');
      } catch {
        succeeded = false;
      } finally {
        textarea.remove();
      }
    }
    if (!mounted.current) return;
    if (!succeeded) {
      onCopyError?.();
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
    onCopy?.();
  };
  if (loading) return <>{qrProps.loadingContent ?? null}</>;
  if (failed) return <>{qrProps.errorContent ?? null}</>;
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
          alt="PIX支付二维码"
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
      {showCode ? (
        <code
          className={cs(`${prefix}__code`, actionClassNames.code)}
          style={actionStyles.code}
        >
          {pixCode}
        </code>
      ) : null}
      {tipText ? (
        <span className={cs(`${prefix}__tip`, names.tip)} style={styles.tip}>
          {tipText}
        </span>
      ) : null}
      {showCopyButton ? (
        <div className={`${prefix}__code-section`}>
          <button
            type="button"
            className={cs(
              `${prefix}__copy-btn`,
              { [`${prefix}__copy-btn--copied`]: copied },
              actionClassNames.copy
            )}
            style={actionStyles.copy}
            onClick={copy}
          >
            {copied ? (
              <IconCheck className={`${prefix}__copy-icon`} />
            ) : (
              <IconCopy className={`${prefix}__copy-icon`} />
            )}
            <span>
              {copied
                ? (copiedText ?? '已复制')
                : (copyText ?? '复制 PIX Code')}
            </span>
          </button>
        </div>
      ) : null}
      {confirmText !== undefined ? (
        <button
          type="button"
          className={cs(`${prefix}__confirm-btn`, actionClassNames.confirm)}
          style={actionStyles.confirm}
          onClick={onConfirm}
        >
          {confirmText}
        </button>
      ) : null}
    </div>
  );
};
export default React.memo(PixEnhanced);
