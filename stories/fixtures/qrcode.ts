import QRCode from 'qrcode';

const makeStoryQrcode = async (value: string) => {
  if (value === 'mock-qr-error') throw new Error('模拟二维码生成失败');
  if (value.startsWith('mock-qr-slow'))
    await new Promise((resolve) => setTimeout(resolve, 700));
  return QRCode.toDataURL(value);
};

export default makeStoryQrcode;
