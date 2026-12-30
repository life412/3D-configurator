import ScreenshotButton from './ScreenshotButton';
import QRCodeShare from './QRCodeShare';
import BeforeAfterSlider from './BeforeAfterSlider';
import Controls from './Controls';
import Button from '../ui/Button';
import { useSneakerStore } from '../../hooks/useSneakerStore';
import { FiSave, FiRefreshCcw } from 'react-icons/fi';

/**
 * Floating bottom action bar for resetting, saving, screenshotting, sharing, and comparing designs.
 */
export default function BottomToolbar() {
  const { resetToDefaults, saveDesign } = useSneakerStore();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-2 glass rounded-2xl shadow-2xl p-3 z-30">
      <Controls />
      <Button onClick={resetToDefaults} aria-label="Reset Camera">
        <FiRefreshCcw size={20} />
      </Button>
      <Button onClick={() => saveDesign('My Design')} aria-label="Save Design">
        <FiSave size={20} />
      </Button>
      <ScreenshotButton />
      <QRCodeShare />
      <BeforeAfterSlider />
    </div>
  );
}
