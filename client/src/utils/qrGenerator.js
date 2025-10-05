import QRCode from 'qrcode';

export const generateQR = async (data) => {
  try {
    return await QRCode.toDataURL(JSON.stringify(data));
  } catch (err) {
    console.error('QR generation failed:', err);
    return null;
  }
};

export const parseQR = (data) => {
  try {
    return JSON.parse(data);
  } catch (err) {
    console.error('QR parsing failed:', err);
    return null;
  }
};