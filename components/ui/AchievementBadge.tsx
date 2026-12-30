import { useAchievements } from '../../hooks/useAchievements';
import { FiAward } from 'react-icons/fi';
import Card from '../ui/Card';

export default function AchievementBadge() {
  const achievements = useAchievements();
  const unlocked = achievements.filter(a => a.unlocked);

  return (
    <Card className="w-full">
      <h3 className="font-bold mb-2 flex items-center gap-2"><FiAward size={20} /> Achievements</h3>
      <div className="flex flex-wrap gap-2">
        {unlocked.map(ach => (
          <div key={ach.id} className="flex items-center gap-2 p-2 bg-primary/20 rounded-lg" title={ach.description}>
            <span className="text-2xl">{ach.icon}</span>
            <span className="font-semibold">{ach.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
