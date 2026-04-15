import QRCode from 'qrcode';

export const generateQRCodeDataURL = async (tableUrl) => {
  try {
    return await QRCode.toDataURL(tableUrl);
  } catch (err) {
    throw new Error('Failed to generate QR code');
  }
};