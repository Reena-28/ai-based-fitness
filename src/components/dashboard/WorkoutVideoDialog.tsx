import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, Flame, ExternalLink, Search, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  "Fat Burn HIIT": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Morning HIIT Blast": { id: "TkaYafQ9oDY", channel: "growingannanas" },
  "Full Body Burn": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Tabata Express": { id: "aUYGfjYFoiw", channel: "Heather Robertson" },
  "HIIT Cardio": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Burpee Challenge": { id: "TU8QYVW0gDU", channel: "JEFIT" },

  // Cardio
  "Cardio Blast": { id: "VHyGqsPOUHs", channel: "JEFIT" },
  "Jump Rope Challenge": { id: "hQsY660dOdY", channel: "Jump Rope Dudes" },
  "Cycling Intervals": { id: "onZ2KBXQ1Gc", channel: "Global Cycling Network" },
  "5K Training Run": { id: "lJXqsiYzmSA", channel: "MadFit" },
  "Swim Endurance": { id: "gh5V1cCZNpE", channel: "Skills NT" },
  "Dance Cardio": { id: "ZWk19OVon2k", channel: "growingannanas" },
  "Boxing Cardio": { id: "sM9NdT6NG5Y", channel: "JEFIT" },
  "Stair Climber": { id: "VHyGqsPOUHs", channel: "JEFIT" },

  // Strength - Upper Body
  "Upper Body Power": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Upper Body Strength": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Push Up Challenge": { id: "IODxDxX7oi4", channel: "JEFIT" },
  "Shoulder Workout": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Arm Workout": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Chest Workout": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Back Workout": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Bicep Curls": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Tricep Dips": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Pull Ups": { id: "gey73xiS8F4", channel: "Heather Robertson" },

  // Strength - Lower Body
  "Leg Day Strength": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Power Leg Day": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Leg Day Power": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Squat Challenge": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Glute Workout": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Calf Raises": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Lunges": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Deadlift Form": { id: "RjexvOAsVtI", channel: "JEFIT" },

  // Core
  "Core Destroyer": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Core Strength Flow": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Core Crusher": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Abs Workout": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Plank Challenge": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Six Pack Abs": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },
  "Ab Crunches": { id: "AnYl6Nk9QCo", channel: "Pamela Reif" },

  // Flexibility & Yoga
  "Morning Yoga": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Deep Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Yoga Flow": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Stretch & Recover": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Pilates Core": { id: "K56Z12XNQ5c", channel: "MadFit" },
  "Sun Salutation": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Power Yoga": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Hip Opener Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Hamstring Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Full Body Stretch": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Meditation": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Breathing Exercises": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },

  // Full Body
  "Full Body Workout": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Total Body Toning": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Bodyweight Workout": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Circuit Training": { id: "ml6cT4AZdqI", channel: "JEFIT" },

  // Sport-specific
  "Mountain Climbers": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Jumping Jacks": { id: "VHyGqsPOUHs", channel: "JEFIT" },
  "Burpees": { id: "TU8QYVW0gDU", channel: "JEFIT" },
  "Wall Sit": { id: "RjexvOAsVtI", channel: "JEFIT" },
  "Kettlebell Swing": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Battle Ropes": { id: "ml6cT4AZdqI", channel: "JEFIT" },
  "Resistance Band": { id: "gey73xiS8F4", channel: "Heather Robertson" },
  "Foam Rolling": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Cool Down": { id: "g_tea8ZNkHo", channel: "Yoga With Adriene" },
  "Warm Up": { id: "VHyGqsPOUHs", channel: "JEFIT" },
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

// Exercise guide data with instructions and muscle groups (fallback when video unavailable)
const exerciseGuides: Record<string, { muscles: string; steps: string[]; tips: string[] }> = {
  hiit: {
    muscles: "Full Body • Cardiovascular",
    steps: ["Start with a dynamic warm-up", "Perform high-intensity intervals for 20-40 seconds", "Rest for 10-20 seconds between intervals", "Repeat for the designated rounds", "End with a cool-down stretch"],
    tips: ["Keep your core engaged throughout", "Maintain proper form over speed", "Stay hydrated between sets"],
  },
  cardio: {
    muscles: "Heart • Lungs • Legs",
    steps: ["Begin with a 5-minute warm-up", "Gradually increase intensity", "Maintain steady breathing rhythm", "Keep a consistent pace", "Cool down for 3-5 minutes"],
    tips: ["Monitor your heart rate", "Breathe through your nose when possible", "Wear supportive footwear"],
  },
  strength: {
    muscles: "Chest • Back • Arms • Shoulders",
    steps: ["Warm up the target muscle group", "Start with lighter weight for activation", "Perform exercises with controlled movement", "Focus on full range of motion", "Rest 60-90 seconds between sets"],
    tips: ["Don't sacrifice form for heavier weight", "Breathe out during the effort phase", "Track your progress over time"],
  },
  lower: {
    muscles: "Quads • Hamstrings • Glutes • Calves",
    steps: ["Start with bodyweight squats to warm up", "Keep knees aligned with toes", "Engage your core for stability", "Lower with control, push through heels", "Stretch after completing all sets"],
    tips: ["Keep your back straight", "Don't let knees cave inward", "Use a mirror to check form"],
  },
  core: {
    muscles: "Abs • Obliques • Lower Back",
    steps: ["Engage your core before each movement", "Maintain a neutral spine", "Control the movement — no momentum", "Breathe steadily throughout", "Hold positions for recommended duration"],
    tips: ["Quality over quantity", "Don't pull on your neck during crunches", "Include anti-rotation exercises"],
  },
  flexibility: {
    muscles: "Full Body • Joints • Connective Tissue",
    steps: ["Begin with gentle movements to warm up", "Hold each stretch for 15-30 seconds", "Breathe deeply into each stretch", "Never bounce — use static holds", "Gradually increase range of motion"],
    tips: ["Stretch after workouts when muscles are warm", "Listen to your body — don't force it", "Consistency is more important than intensity"],
  },
};

function getGuideCategory(workout: { title: string; type?: string; category?: string }): string {
  const t = (workout.title + " " + (workout.type || "") + " " + (workout.category || "")).toLowerCase();
  if (t.includes("hiit") || t.includes("tabata") || t.includes("burpee")) return "hiit";
  if (t.includes("cardio") || t.includes("jump") || t.includes("run") || t.includes("cycling") || t.includes("swim") || t.includes("dance") || t.includes("boxing") || t.includes("stair")) return "cardio";
  if (t.includes("leg") || t.includes("squat") || t.includes("glute") || t.includes("calf") || t.includes("lunge") || t.includes("deadlift") || t.includes("lower")) return "lower";
  if (t.includes("core") || t.includes("abs") || t.includes("plank") || t.includes("crunch") || t.includes("six pack")) return "core";
  if (t.includes("yoga") || t.includes("stretch") || t.includes("pilates") || t.includes("meditation") || t.includes("breathing") || t.includes("foam") || t.includes("flexibility") || t.includes("cool down") || t.includes("hip opener") || t.includes("hamstring")) return "flexibility";
  if (t.includes("upper") || t.includes("push") || t.includes("shoulder") || t.includes("arm") || t.includes("chest") || t.includes("back") || t.includes("bicep") || t.includes("tricep") || t.includes("pull") || t.includes("kettlebell") || t.includes("resistance") || t.includes("battle")) return "strength";
  return "hiit";
}

const difficultyColors: Record<string, string> = {
  Beginner: "text-energy bg-energy/10",
  Intermediate: "text-primary bg-primary/10",
  Advanced: "text-destructive bg-destructive/10",
};

const WorkoutVideoDialog = ({ open, onOpenChange, workout }: WorkoutVideoDialogProps) => {
  const [videoError, setVideoError] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  if (!workout) return null;

  const mapped = videoMap[workout.title];
  const videoId = mapped?.id
    || categoryFallback[workout.category || ""]
    || categoryFallback[workout.type || ""]
    || null;

  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(workout.title + " workout tutorial")}`;
  const guideCategory = getGuideCategory(workout);
  const guide = exerciseGuides[guideCategory];

  // Use YouTube search embed as primary fallback
  const useSearchEmbed = !videoId || videoError;

  const handleOpenChange = (val: boolean) => {
    if (!val) {
      setVideoError(false);
      setIframeKey((k) => k + 1);
    }
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden bg-card border-border animate-scale-in max-h-[90vh] overflow-y-auto">
        {!useSearchEmbed ? (
          <div className="aspect-video w-full animate-fade-in relative">
            <iframe
              key={iframeKey}
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={workout.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              onError={() => setVideoError(true)}
            />
          </div>
        ) : (
          /* Fallback: Exercise guide with instructions */
          <div className="animate-fade-in">
            {/* Visual exercise header */}
            <div className="aspect-video w-full bg-gradient-to-br from-primary/20 via-accent/10 to-energy/20 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 left-4 w-20 h-20 rounded-full border-4 border-primary/30 animate-pulse" />
                <div className="absolute bottom-8 right-8 w-16 h-16 rounded-full border-4 border-energy/30 animate-pulse" style={{ animationDelay: "0.5s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-accent/20" />
              </div>
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center animate-scale-in">
                <Dumbbell className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-display font-bold text-foreground">{workout.title}</h3>
              <p className="text-xs text-muted-foreground">{guide.muscles}</p>
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 mt-1"
                onClick={() => window.open(youtubeSearchUrl, "_blank")}
              >
                <Search className="w-3.5 h-3.5" />
                Find Video on YouTube
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>

            {/* Step-by-step guide */}
            <div className="p-4 space-y-3">
              <h4 className="text-sm font-semibold text-foreground">How to perform</h4>
              <ol className="space-y-2">
                {guide.steps.map((step, i) => (
                  <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>

              <h4 className="text-sm font-semibold text-foreground pt-1">Pro Tips</h4>
              <ul className="space-y-1.5">
                {guide.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                    <span className="text-energy">✦</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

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
          {!useSearchEmbed && (
            <Button
              size="sm"
              variant="ghost"
              className="text-xs gap-1 text-muted-foreground hover:text-foreground mt-1"
              onClick={() => setVideoError(true)}
            >
              Video not working? View exercise guide
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WorkoutVideoDialog;
