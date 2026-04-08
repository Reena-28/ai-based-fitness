import { Clock, Flame } from "lucide-react";

interface WorkoutCardProps {
  title: string;
  type: string;
  duration: string;
  calories: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image?: string;
}

const difficultyColors = {
  Beginner: "text-energy bg-energy/10",
  Intermediate: "text-primary bg-primary/10",
  Advanced: "text-destructive bg-destructive/10",
};

const WorkoutCard = ({ title, type, duration, calories, difficulty }: WorkoutCardProps) => (
  <div className="gradient-card rounded-xl border border-border p-4 hover:border-primary/30 transition-all duration-300 cursor-pointer group">
    <div className="flex justify-between items-start mb-3">
      <div>
        <h3 className="font-display font-semibold text-sm group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-xs text-muted-foreground">{type}</p>
      </div>
      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${difficultyColors[difficulty]}`}>
        {difficulty}
      </span>
    </div>
    <div className="flex gap-4 text-xs text-muted-foreground">
      <span className="flex items-center gap-1">
        <Clock className="w-3 h-3" /> {duration}
      </span>
      <span className="flex items-center gap-1">
        <Flame className="w-3 h-3" /> {calories}
      </span>
    </div>
  </div>
);

export default WorkoutCard;
