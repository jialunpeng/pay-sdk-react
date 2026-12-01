import React, { memo, useState, useEffect, useRef } from 'react';
import FullScreenLoading from '../FullScreenLoading';
import { AlipayProps } from './interface';
import { getPrefixCls } from '../utils/getPrefixCls';
import cs from '../utils/classNames';
const classPrefix = getPrefixCls('alipay-qr-iframe');

const AlipayQrIframe: React.FC<AlipayProps> = ({
  formHtml,
  tipText = '请使用支付宝APP扫码支付',
  wrapperClassName = '',
  wrapperStyle = {},
  iframeClassName = '',
  iframeStyle = {},
  classNames = {},
  styles = {},
  loadingContent,
  onFrameLoad,
  onFrameError,
}) => {
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const customLoading = loadingContent !== undefined;
  useEffect(() => {
    if (customLoading) setLoading(true);
  }, [formHtml, customLoading]);
  useEffect(() => {
    const node = iframeRef.current;
    if (!node || !onFrameError) return;
    const failed = () => {
      setLoading(false);
      onFrameError();
    };
    node.addEventListener('error', failed);
    return () => node.removeEventListener('error', failed);
  }, [onFrameError]);

  return (
    <FullScreenLoading
      loading={loading && loadingContent === undefined}
      type={'spin-dots'}
      text={null}
      fullscreen={false}
    >
      <div
        className={cs(classPrefix, wrapperClassName, classNames.root)}
        style={{ position: 'relative', ...wrapperStyle, ...styles.root }}
      >
        {loading && loadingContent !== undefined ? loadingContent : null}
        <iframe
          ref={iframeRef}
          srcDoc={formHtml}
          className={cs(
            `${classPrefix}__iframe`,
            iframeClassName,
            classNames.iframe
          )}
          style={{
            width: 210,
            height: 210,
            border: 'none',
            ...iframeStyle,
            ...styles.iframe,
          }}
          title="alipay-qrcode"
          scrolling="no"
          onLoad={() => {
            setLoading(false);
            onFrameLoad?.();
          }}
        />
        {!!tipText && (
          <span
            className={cs(`${classPrefix}__tip`, classNames.tip)}
            style={styles.tip}
          >
            {tipText}
          </span>
        )}
      </div>
    </FullScreenLoading>
  );
};

export default memo(AlipayQrIframe);
