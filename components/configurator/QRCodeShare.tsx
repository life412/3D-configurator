import { QRCodeCanvas } from 'qrcode.react';
import { useSneakerStore } from '../../hooks/useSneakerStore';
import { FiShare2 } from 'react-icons/fi';
import Button from '../../components/ui/Button';
import { useState } from 'react';
import Card from '../../components/ui/Card';

/**
 * Generates a shareable URL-encoded QR code modal for the active 3D configuration.
 */
export default function QRCodeShare() {
  const { colors, materials, size } = useSneakerStore();
  const [showQR, setShowQR] = useState(false);

  const generateURL = () => {
    const config = { colors, materials, size };
    const encoded = btoa(JSON.stringify(config));
    return `${window.location.origin}?config=${encoded}`;
  };

  return (
    <>
      <Button onClick={() => setShowQR(true)} aria-label="Share Design">
        <FiShare2 size={20} />
      </Button>
      {showQR && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowQR(false)}>
          <Card className="flex flex-col items-center gap-4">
            <h3 className="text-lg font-bold">Scan to share this design</h3>
            <QRCodeCanvas value={generateURL()} size={256} />
            <Button onClick={() => navigator.clipboard.writeText(generateURL())}>Copy Link</Button>
          </Card>
        </div>
      )}
    </>
  );
}
