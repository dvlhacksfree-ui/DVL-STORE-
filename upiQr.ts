import jsQR from 'jsqr';

export interface DecodedUpiInfo {
  rawUri: string;
  pa: string;
  pn: string;
}

export async function decodeUpiFromImage(imageUrl: string): Promise<DecodedUpiInfo | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const maxDim = 600;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth',
        });
        if (!code || !code.data) {
          resolve(null);
          return;
        }
        const raw = code.data.trim();
        if (raw.toLowerCase().startsWith('upi://')) {
          const queryPart = raw.split('?')[1] || '';
          const params = new URLSearchParams(queryPart);
          const pa = params.get('pa') || '';
          const pn = params.get('pn') || 'Devil Store';
          resolve({ rawUri: raw, pa, pn });
          return;
        }
        resolve(null);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });
}

export function buildUpiLinks(params: {
  pa: string;
  pn?: string;
  amount: number;
  note: string;
}) {
  const search = new URLSearchParams({
    pa: params.pa,
    pn: params.pn || 'Devil Store',
    am: String(params.amount),
    cu: 'INR',
    tn: params.note,
  });
  const qs = search.toString();

  return {
    upi: `upi://pay?${qs}`,
    gpay: `tez://upi/pay?${qs}`,
    phonepe: `phonepe://pay?${qs}`,
    paytm: `paytmmp://pay?${qs}`,
  };
}

export async function downloadQrImage(imageUrl: string, filename = 'devil-store-upi-qr.png') {
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
