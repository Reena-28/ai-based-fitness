import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, Flame, Play } from "lucide-react";

interface WorkoutVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workout: {
    title: string;
    type?: string;
    category?: string;
    duration: string;
    calories: string;
    difficulty: string;
    exercises?: number;
  } | null;
}

// Map workout types/categories to free YouTube workout videos
const videoMap: Record<string, { id: string; channel: string }> = {
  "Fat Burn HIIT": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Cardio Blast": { id: "VHyGqsPOUHs", channel: "JEFIT" },
  "Jump Rope Challenge": { id: "hQsY660dOdY", channel: "Jump Rope Dudes" },
  "Upper Body Power": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Leg Day Strength": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Core Destroyer": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "5K Training Run": { id: "lJXqsiYzmSA", channel: "MadFit" },
  "Cycling Intervals": { id: "onZ2KBXQ1Gc", channel: "Global Cycling Network" },
  "Swim Endurance": { id: "gh5V1cCZNpE", channel: "Skills NT" },
  "Morning Yoga": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Deep Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Pilates Core": { id: "K56Z12XNQ5c", channel: "MadFit" },
  "Morning HIIT Blast": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Core Strength Flow": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Power Leg Day": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Full Body Burn": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Upper Body Strength": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Core Crusher": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Yoga Flow": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Tabata Express": { id: "aUYGfjYFoiw", channel: "Heather Robertson" },
  "Leg Day Power": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Stretch & Recover": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
};

// Fallback by category/type
const categoryFallback: Record<string, string> = {
  hiit: "ml6cT4AZdqI",
  cardio: "VHyGqsPOUHs",
  strength: "gey73xiS8F4",
  flexibility: "g_tea8ZNkHo",
  "Full Body": "ml6cT4AZdqI",
  "Chest & Arms": "gey73xiS8F4",
  "Lower Body": "RjexvOAsVtI",
  "Abs & Core": "AnYl6Nk9QCo",
  Running: "lJXqsiYzmSA",
  Yoga: "g_tea8ZNkHo",
  Pilates: "K56Z12XNQ5c",
  Flexibility: "g_tea8ZNkHo",
  Cardio: "VHyGqsPOUHs",
  Swimming: "gh5V1cCZNpE",
};

const difficultyColors: Record<string, string> = {
  Beginner: "text-energy bg-energy/10",
  Intermediate: "text-primary bg-primary/10",
  Advanced: "text-destructive bg-destructive/10",
};

const WorkoutVideoDialog = ({ open, onOpenChange, workout }: WorkoutVideoDialogProps) => {
  if (!workout) return null;

  const mapped = videoMap[workout.title];
  const videoId = mapped?.id
    || categoryFallback[workout.category || ""]
    || categoryFallback[workout.type || ""]
    || "ml6cT4AZdqI";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden bg-card border-border">
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={workout.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        <div className="p-4 space-y-2">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="font-display text-lg">{workout.title}</DialogTitle>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${difficultyColors[workout.difficulty] || ""}`}>
                {workout.difficulty}
              </span>
            </div>
          </DialogHeader>
          <p className="text-xs text-muted-foreground capitalize">
            {workout.type || workout.category}
            {workout.exercises ? ` • ${workout.exercises} exercises` : ""}
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{workout.duration}</span>
            <span className="flex items-center gap-1"><Flame className="w-3 h-3" />{workout.calories}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WorkoutVideoDialog;
