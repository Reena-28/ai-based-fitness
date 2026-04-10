import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, Flame } from "lucide-react";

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

// Comprehensive map of workout titles to free YouTube workout videos
export const videoMap: Record<string, { id: string; channel: string; duration?: string; calories?: string; difficulty?: string }> = {
  // HIIT
  "Fat Burn HIIT": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "30 min", calories: "400 cal", difficulty: "Intermediate" },
  "Morning HIIT Blast": { id: "TkaYafQ9oDY", channel: "growingannanas", duration: "25 min", calories: "300 cal", difficulty: "Intermediate" },
  "Full Body Burn": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "30 min", calories: "350 cal", difficulty: "Intermediate" },
  "Tabata Express": { id: "aUYGfjYFoiw", channel: "Heather Robertson", duration: "20 min", calories: "400 cal", difficulty: "Advanced" },
  "HIIT Cardio": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "25 min", calories: "350 cal", difficulty: "Intermediate" },
  "Burpee Challenge": { id: "TU8QYVW0gDU", channel: "JEFIT", duration: "15 min", calories: "250 cal", difficulty: "Advanced" },

  // Cardio
  "Cardio Blast": { id: "VHyGqsPOUHs", channel: "JEFIT", duration: "25 min", calories: "350 cal", difficulty: "Beginner" },
  "Jump Rope Challenge": { id: "hQsY660dOdY", channel: "Jump Rope Dudes", duration: "15 min", calories: "200 cal", difficulty: "Beginner" },
  "Cycling Intervals": { id: "onZ2KBXQ1Gc", channel: "Global Cycling Network", duration: "40 min", calories: "420 cal", difficulty: "Advanced" },
  "5K Training Run": { id: "lJXqsiYzmSA", channel: "MadFit", duration: "35 min", calories: "380 cal", difficulty: "Intermediate" },
  "Swim Endurance": { id: "gh5V1cCZNpE", channel: "Skills NT", duration: "30 min", calories: "300 cal", difficulty: "Beginner" },
  "Dance Cardio": { id: "ZWk19OVon2k", channel: "growingannanas", duration: "20 min", calories: "280 cal", difficulty: "Beginner" },
  "Boxing Cardio": { id: "sM9NdT6NG5Y", channel: "JEFIT", duration: "25 min", calories: "320 cal", difficulty: "Intermediate" },
  "Stair Climber": { id: "VHyGqsPOUHs", channel: "JEFIT", duration: "20 min", calories: "260 cal", difficulty: "Beginner" },

  // Strength - Upper Body
  "Upper Body Power": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "45 min", calories: "350 cal", difficulty: "Advanced" },
  "Upper Body Strength": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "45 min", calories: "280 cal", difficulty: "Advanced" },
  "Push Up Challenge": { id: "IODxDxX7oi4", channel: "JEFIT", duration: "15 min", calories: "150 cal", difficulty: "Intermediate" },
  "Shoulder Workout": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "30 min", calories: "220 cal", difficulty: "Intermediate" },
  "Arm Workout": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "25 min", calories: "200 cal", difficulty: "Intermediate" },
  "Chest Workout": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "30 min", calories: "250 cal", difficulty: "Intermediate" },
  "Back Workout": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "30 min", calories: "240 cal", difficulty: "Intermediate" },
  "Bicep Curls": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "15 min", calories: "120 cal", difficulty: "Beginner" },
  "Tricep Dips": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "10 min", calories: "100 cal", difficulty: "Beginner" },
  "Pull Ups": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "15 min", calories: "130 cal", difficulty: "Advanced" },

  // Strength - Lower Body
  "Leg Day Strength": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "40 min", calories: "400 cal", difficulty: "Intermediate" },
  "Power Leg Day": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "40 min", calories: "450 cal", difficulty: "Advanced" },
  "Leg Day Power": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "40 min", calories: "380 cal", difficulty: "Advanced" },
  "Squat Challenge": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "20 min", calories: "200 cal", difficulty: "Intermediate" },
  "Glute Workout": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "25 min", calories: "220 cal", difficulty: "Intermediate" },
  "Calf Raises": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "10 min", calories: "80 cal", difficulty: "Beginner" },
  "Lunges": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "15 min", calories: "150 cal", difficulty: "Beginner" },
  "Deadlift Form": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "20 min", calories: "200 cal", difficulty: "Intermediate" },

  // Core
  "Core Destroyer": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "20 min", calories: "200 cal", difficulty: "Intermediate" },
  "Core Strength Flow": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "15 min", calories: "150 cal", difficulty: "Beginner" },
  "Core Crusher": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "15 min", calories: "150 cal", difficulty: "Intermediate" },
  "Abs Workout": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "10 min", calories: "100 cal", difficulty: "Beginner" },
  "Plank Challenge": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "10 min", calories: "80 cal", difficulty: "Intermediate" },
  "Six Pack Abs": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "15 min", calories: "120 cal", difficulty: "Advanced" },
  "Ab Crunches": { id: "AnYl6Nk9QCo", channel: "Pamela Reif", duration: "10 min", calories: "80 cal", difficulty: "Beginner" },

  // Flexibility & Yoga
  "Morning Yoga": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "30 min", calories: "120 cal", difficulty: "Beginner" },
  "Deep Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "25 min", calories: "80 cal", difficulty: "Beginner" },
  "Yoga Flow": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "30 min", calories: "120 cal", difficulty: "Beginner" },
  "Stretch & Recover": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "25 min", calories: "80 cal", difficulty: "Beginner" },
  "Pilates Core": { id: "K56Z12XNQ5c", channel: "MadFit", duration: "35 min", calories: "180 cal", difficulty: "Intermediate" },
  "Sun Salutation": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "20 min", calories: "100 cal", difficulty: "Beginner" },
  "Power Yoga": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "40 min", calories: "200 cal", difficulty: "Intermediate" },
  "Hip Opener Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "15 min", calories: "60 cal", difficulty: "Beginner" },
  "Hamstring Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "10 min", calories: "50 cal", difficulty: "Beginner" },
  "Full Body Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "20 min", calories: "70 cal", difficulty: "Beginner" },
  "Meditation": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "15 min", calories: "30 cal", difficulty: "Beginner" },
  "Breathing Exercises": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "10 min", calories: "20 cal", difficulty: "Beginner" },

  // Full Body
  "Full Body Workout": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "35 min", calories: "380 cal", difficulty: "Intermediate" },
  "Total Body Toning": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "30 min", calories: "320 cal", difficulty: "Intermediate" },
  "Bodyweight Workout": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "25 min", calories: "280 cal", difficulty: "Beginner" },
  "Circuit Training": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "30 min", calories: "350 cal", difficulty: "Intermediate" },

  // Sport-specific
  "Mountain Climbers": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "10 min", calories: "120 cal", difficulty: "Intermediate" },
  "Jumping Jacks": { id: "VHyGqsPOUHs", channel: "JEFIT", duration: "10 min", calories: "100 cal", difficulty: "Beginner" },
  "Burpees": { id: "TU8QYVW0gDU", channel: "JEFIT", duration: "10 min", calories: "130 cal", difficulty: "Advanced" },
  "Wall Sit": { id: "RjexvOAsVtI", channel: "JEFIT", duration: "5 min", calories: "40 cal", difficulty: "Beginner" },
  "Kettlebell Swing": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "15 min", calories: "180 cal", difficulty: "Intermediate" },
  "Battle Ropes": { id: "ml6cT4AZdqI", channel: "JEFIT", duration: "15 min", calories: "200 cal", difficulty: "Advanced" },
  "Resistance Band": { id: "gey73xiS8F4", channel: "Heather Robertson", duration: "20 min", calories: "180 cal", difficulty: "Beginner" },
  "Foam Rolling": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "15 min", calories: "40 cal", difficulty: "Beginner" },
  "Cool Down": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene", duration: "10 min", calories: "30 cal", difficulty: "Beginner" },
  "Warm Up": { id: "VHyGqsPOUHs", channel: "JEFIT", duration: "10 min", calories: "60 cal", difficulty: "Beginner" },
};

// All known exercise names for detection in AI messages
export const exerciseNames = Object.keys(videoMap);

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
      <DialogContent className="max-w-lg p-0 overflow-hidden bg-card border-border animate-scale-in">
        <div className="aspect-video w-full animate-fade-in">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={workout.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        <div className="p-4 space-y-2 animate-fade-in" style={{ animationDelay: "0.15s" }}>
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
