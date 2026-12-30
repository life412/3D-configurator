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
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 glass rounded-2xl shadow-xl px-3 py-2 z-30">
      <Controls />
      <div className="h-5 w-px bg-slate-300/60 dark:bg-slate-700/60 mx-0.5" />
      <Button
        onClick={resetToDefaults}
        aria-label="Reset Design"
        title="Reset Design"
      >
        <FiRefreshCcw size={18} />
      </Button>
      <Button
        onClick={() => saveDesign('My Design')}
        aria-label="Save Design"
        title="Save Design"
      >
        <FiSave size={18} />
      </Button>
      <ScreenshotButton />
      <QRCodeShare />
      <BeforeAfterSlider />
    </div>
  );
}
