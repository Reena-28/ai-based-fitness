import { Flame, Footprints, Heart, Droplets, Zap } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import ActivityRing from "@/components/dashboard/ActivityRing";
import WorkoutCard from "@/components/dashboard/WorkoutCard";
import AchievementBadge from "@/components/dashboard/AchievementBadge";
import heroImage from "@/assets/hero-fitness.jpg";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative h-48 overflow-hidden">
        <img src={heroImage} alt="Fitness motivation" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs text-primary font-semibold mb-1">Good morning! 🌅</p>
          <h1 className="font-display font-bold text-xl">Ready to crush today?</h1>
          <p className="text-xs text-muted-foreground mt-1">You're 65% towards your weekly goal</p>
        </div>
      </div>

      <div className="px-4 space-y-6">
        {/* Activity Rings */}
        <section>
          <h2 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Today's Activity</h2>
          <div className="flex justify-around">
            <ActivityRing progress={72} color="hsl(168 80% 48%)" label="Move" value="420" />
            <ActivityRing progress={55} color="hsl(142 70% 50%)" label="Exercise" value="32m" />
            <ActivityRing progress={88} color="hsl(85 75% 55%)" label="Stand" value="10h" />
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-2 gap-3">
          <StatCard icon={Flame} label="Calories" value="420" subtitle="of 600 goal" variant="primary" />
          <StatCard icon={Footprints} label="Steps" value="8,432" subtitle="of 10,000 goal" />
          <StatCard icon={Heart} label="Heart Rate" value="72 bpm" subtitle="Resting" variant="energy" />
          <StatCard icon={Droplets} label="Water" value="6 cups" subtitle="of 8 goal" />
        </section>

        {/* Recommended Workouts */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider">
              <Zap className="w-4 h-4 inline mr-1 text-primary" />
              AI Recommended
            </h2>
            <span className="text-xs text-primary font-medium cursor-pointer hover:underline">See all</span>
          </div>
          <div className="space-y-3">
            <WorkoutCard title="Morning HIIT Blast" type="Full Body" duration="25 min" calories="300 cal" difficulty="Intermediate" />
            <WorkoutCard title="Core Strength Flow" type="Abs & Core" duration="15 min" calories="150 cal" difficulty="Beginner" />
            <WorkoutCard title="Power Leg Day" type="Lower Body" duration="40 min" calories="450 cal" difficulty="Advanced" />
          </div>
        </section>

        {/* Achievements */}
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
    </div>
  );
};

export default Dashboard;
