import html2canvas from 'html2canvas';
import { Camera } from 'lucide-react';
import Button from '../ui/Button';
import { useSneakerStore } from '../../hooks/useSneakerStore';

/**
 * Captures the 3D configurator canvas as a PNG download and unlocks the screenshot achievement.
 */
export default function ScreenshotButton() {
  const { unlockAchievement } = useSneakerStore();

  const takeScreenshot = () => {
    const canvas3D = document.querySelector('.r3f-canvas') as HTMLElement;
    if (canvas3D) {
      html2canvas(canvas3D).then(canvas => {
        const link = document.createElement('a');
        link.download = `my-sneaker-design-${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
        unlockAchievement('screenshot-pro');
      });
    }
  };

  return (
    <Button onClick={takeScreenshot} aria-label="Take Screenshot">
      <Camera size={20} />
    </Button>
  );
}
