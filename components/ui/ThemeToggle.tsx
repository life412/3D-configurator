import { useState, useEffect } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import Button from '../../components/ui/Button';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <Button onClick={() => setIsDark(!isDark)} aria-label="Toggle Theme">
      {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
    </Button>
  );
}
