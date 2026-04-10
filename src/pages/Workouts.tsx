import { useState } from "react";
import { Search, Filter, Clock, Flame, Dumbbell, Heart, Footprints, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import WorkoutVideoDialog from "@/components/dashboard/WorkoutVideoDialog";

const categories = [
  { id: "all", label: "All", icon: Zap },
  { id: "strength", label: "Strength", icon: Dumbbell },
  { id: "cardio", label: "Cardio", icon: Heart },
  { id: "hiit", label: "HIIT", icon: Flame },
  { id: "flexibility", label: "Flexibility", icon: Footprints },
];

const workouts = [
  { id: 1, title: "Full Body Burn", category: "hiit", duration: "30 min", calories: "350 cal", difficulty: "Intermediate", exercises: 12 },
  { id: 2, title: "Upper Body Strength", category: "strength", duration: "45 min", calories: "280 cal", difficulty: "Advanced", exercises: 8 },
  { id: 3, title: "Cardio Blast", category: "cardio", duration: "20 min", calories: "250 cal", difficulty: "Beginner", exercises: 6 },
  { id: 4, title: "Core Crusher", category: "strength", duration: "15 min", calories: "150 cal", difficulty: "Intermediate", exercises: 10 },
  { id: 5, title: "Yoga Flow", category: "flexibility", duration: "30 min", calories: "120 cal", difficulty: "Beginner", exercises: 15 },
  { id: 6, title: "Tabata Express", category: "hiit", duration: "20 min", calories: "400 cal", difficulty: "Advanced", exercises: 8 },
  { id: 7, title: "Leg Day Power", category: "strength", duration: "40 min", calories: "380 cal", difficulty: "Advanced", exercises: 10 },
  { id: 8, title: "Stretch & Recover", category: "flexibility", duration: "25 min", calories: "80 cal", difficulty: "Beginner", exercises: 12 },
];

const diffColors: Record<string, string> = {
  Beginner: "text-energy bg-energy/10",
  Intermediate: "text-primary bg-primary/10",
  Advanced: "text-destructive bg-destructive/10",
};

const Workouts = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedWorkout, setSelectedWorkout] = useState<typeof workouts[0] | null>(null);

  const filtered = workouts.filter(
    (w) =>
      (activeCategory === "all" || w.category === activeCategory) &&
      w.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-4 py-4 space-y-5">
      <div>
        <h1 className="font-display font-bold text-xl mb-1">Workouts</h1>
        <p className="text-xs text-muted-foreground">AI-powered plans tailored for you</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search workouts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-secondary border-border"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveCategory(id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === id
                ? "gradient-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Workout List */}
      <div className="space-y-3">
        {filtered.map((w, i) => (
          <div
            key={w.id}
            onClick={() => setSelectedWorkout(w)}
            className="gradient-card rounded-xl border border-border p-4 hover:border-primary/30 transition-all cursor-pointer animate-slide-up"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-display font-semibold text-sm">{w.title}</h3>
                <p className="text-xs text-muted-foreground capitalize">{w.category} • {w.exercises} exercises</p>
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${diffColors[w.difficulty]}`}>
                {w.difficulty}
              </span>
            </div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{w.duration}</span>
              <span className="flex items-center gap-1"><Flame className="w-3 h-3" />{w.calories}</span>
            </div>
          </div>
        ))}
      </div>

      <WorkoutVideoDialog
        open={!!selectedWorkout}
        onOpenChange={(open) => !open && setSelectedWorkout(null)}
        workout={selectedWorkout}
      />
    </div>
  );
};

export default Workouts;
