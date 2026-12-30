import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { useState } from 'react';
import Button from '../ui/Button';
import { FiGitCommit } from 'react-icons/fi';

/**
 * Modal comparison slider for viewing before/after sneaker design thumbnails.
 */
export default function BeforeAfterSlider() {
  const [isActive, setIsActive] = useState(false);

  // These would be dynamically generated screenshots
  const beforeSrc = "/thumbnails/default-sneaker.png";
  const afterSrc = "/thumbnails/my-sneaker-design.png";

  return (
    <>
      <Button onClick={() => setIsActive(true)} aria-label="Compare Before and After">
        <FiGitCommit size={20} />
      </Button>
      {isActive && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setIsActive(false)}>
          <div className="w-[80vw] h-[60vh]">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src={beforeSrc} alt="Before" />}
              itemTwo={<ReactCompareSliderImage src={afterSrc} alt="After" />}
            />
          </div>
        </div>
      )}
    </>
  );
}
