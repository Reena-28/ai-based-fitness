import { useState } from "react";
import { Flame, Footprints, Heart, Droplets, Zap } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import ActivityRing from "@/components/dashboard/ActivityRing";
import WorkoutCard from "@/components/dashboard/WorkoutCard";
import AchievementBadge from "@/components/dashboard/AchievementBadge";
import WorkoutVideoDialog from "@/components/dashboard/WorkoutVideoDialog";
import heroImage from "@/assets/hero-fitness.jpg";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const goalWorkouts: Record<string, Array<{ title: string; type: string; duration: string; calories: string; difficulty: "Beginner" | "Intermediate" | "Advanced" }>> = {
  lose_weight: [
    { title: "Fat Burn HIIT", type: "Full Body", duration: "30 min", calories: "400 cal", difficulty: "Intermediate" },
    { title: "Cardio Blast", type: "Cardio", duration: "25 min", calories: "350 cal", difficulty: "Beginner" },
    { title: "Jump Rope Challenge", type: "Cardio", duration: "15 min", calories: "200 cal", difficulty: "Beginner" },
  ],
  build_muscle: [
    { title: "Upper Body Power", type: "Chest & Arms", duration: "45 min", calories: "350 cal", difficulty: "Advanced" },
    { title: "Leg Day Strength", type: "Lower Body", duration: "40 min", calories: "400 cal", difficulty: "Intermediate" },
    { title: "Core Destroyer", type: "Abs & Core", duration: "20 min", calories: "200 cal", difficulty: "Intermediate" },
  ],
  improve_endurance: [
    { title: "5K Training Run", type: "Running", duration: "35 min", calories: "380 cal", difficulty: "Intermediate" },
    { title: "Cycling Intervals", type: "Cardio", duration: "40 min", calories: "420 cal", difficulty: "Advanced" },
    { title: "Swim Endurance", type: "Swimming", duration: "30 min", calories: "300 cal", difficulty: "Beginner" },
  ],
  stay_flexible: [
    { title: "Morning Yoga", type: "Yoga", duration: "30 min", calories: "120 cal", difficulty: "Beginner" },
    { title: "Deep Stretch", type: "Flexibility", duration: "25 min", calories: "80 cal", difficulty: "Beginner" },
    { title: "Pilates Core", type: "Pilates", duration: "35 min", calories: "180 cal", difficulty: "Intermediate" },
  ],
  general_fitness: [
    { title: "Morning HIIT Blast", type: "Full Body", duration: "25 min", calories: "300 cal", difficulty: "Intermediate" },
    { title: "Core Strength Flow", type: "Abs & Core", duration: "15 min", calories: "150 cal", difficulty: "Beginner" },
    { title: "Power Leg Day", type: "Lower Body", duration: "40 min", calories: "450 cal", difficulty: "Advanced" },
  ],
};

const Dashboard = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const firstName = profile?.full_name?.split(" ")[0] || "there";
  const goal = profile?.fitness_goal || "general_fitness";
  const workouts = goalWorkouts[goal] || goalWorkouts.general_fitness;
  const [selectedWorkout, setSelectedWorkout] = useState<typeof workouts[0] | null>(null);

  // Personalized calorie goal based on profile
  const calorieGoal = profile?.weight_kg
    ? Math.round(profile.weight_kg * (goal === "lose_weight" ? 6 : goal === "build_muscle" ? 9 : 7.5))
    : 600;

  const stepGoal = profile?.activity_level === "athlete" ? 15000
    : profile?.activity_level === "active" ? 12000
    : profile?.activity_level === "moderate" ? 10000
    : 8000;

  return (
    <div className="space-y-6">
      <div className="relative h-48 overflow-hidden">
        <img src={heroImage} alt="Fitness motivation" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs text-primary font-semibold mb-1">Good morning, {firstName}! 🌅</p>
          <h1 className="font-display font-bold text-xl">Ready to crush today?</h1>
          {!profile?.age && (
            <button onClick={() => navigate("/onboarding")} className="text-xs text-primary underline mt-1">
              Complete your profile for personalized plans →
            </button>
          )}
        </div>
      </div>

      <div className="px-4 space-y-6">
        <section>
          <h2 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Today's Activity</h2>
          <div className="flex justify-around">
            <ActivityRing progress={72} color="hsl(168 80% 48%)" label="Move" value="420" />
            <ActivityRing progress={55} color="hsl(142 70% 50%)" label="Exercise" value="32m" />
            <ActivityRing progress={88} color="hsl(85 75% 55%)" label="Stand" value="10h" />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3">
          <StatCard icon={Flame} label="Calories" value="420" subtitle={`of ${calorieGoal} goal`} variant="primary" />
          <StatCard icon={Footprints} label="Steps" value="8,432" subtitle={`of ${stepGoal.toLocaleString()} goal`} />
          <StatCard icon={Heart} label="Heart Rate" value="72 bpm" subtitle="Resting" variant="energy" />
          <StatCard icon={Droplets} label="Water" value="6 cups" subtitle="of 8 goal" />
        </section>

        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider">
              <Zap className="w-4 h-4 inline mr-1 text-primary" />
              AI Recommended for You
            </h2>
          </div>
          <div className="space-y-3">
            {workouts.map((w, i) => (
              <div key={i} onClick={() => setSelectedWorkout(w)}>
                <WorkoutCard {...w} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Achievements</h2>
          <div className="flex justify-around">
            <AchievementBadge emoji="🔥" title="7-Day Streak" unlocked />
            <AchievementBadge emoji="💪" title="100 Workouts" unlocked />
            <AchievementBadge emoji="🏃" title="Marathon" unlocked={false} />
            <AchievementBadge emoji="⭐" title="Consistency" unlocked={false} />
            <AchievementBadge emoji="🏆" title="Champion" unlocked={false} />
          </div>
        </section>
      </div>

      <WorkoutVideoDialog
        open={!!selectedWorkout}
        onOpenChange={(open) => !open && setSelectedWorkout(null)}
        workout={selectedWorkout}
      />
    </div>
  );
};

export default Dashboard;
