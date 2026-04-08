interface AchievementBadgeProps {
  emoji: string;
  title: string;
  unlocked: boolean;
}

const AchievementBadge = ({ emoji, title, unlocked }: AchievementBadgeProps) => (
  <div className={`flex flex-col items-center gap-1.5 ${unlocked ? "" : "opacity-30"}`}>
    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
      unlocked ? "gradient-primary animate-pulse-glow" : "bg-muted"
    }`}>
      {emoji}
    </div>
    <span className="text-[10px] text-muted-foreground font-medium text-center leading-tight">{title}</span>
  </div>
);

export default AchievementBadge;
