import { User, Target, Ruler, Weight, Calendar, ChevronRight, Bell, Shield, HelpCircle, LogOut } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const profileData = {
  name: "Alex Johnson",
  age: 28,
  height: "5'10\"",
  weight: "165 lbs",
  goal: "Build Muscle",
  joinDate: "Jan 2025",
  workoutsCompleted: 142,
  totalCalories: "52,400",
  level: 12,
  xp: 72,
};

const menuItems = [
  { icon: Bell, label: "Notifications", value: "On" },
  { icon: Target, label: "Fitness Goals", value: "Build Muscle" },
  { icon: Shield, label: "Privacy & Data", value: "" },
  { icon: HelpCircle, label: "Help & Support", value: "" },
];

const Profile = () => (
  <div className="px-4 py-4 space-y-6">
    {/* Profile Header */}
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center animate-pulse-glow">
        <User className="w-8 h-8 text-primary-foreground" />
      </div>
      <div>
        <h1 className="font-display font-bold text-lg">{profileData.name}</h1>
        <p className="text-xs text-muted-foreground">Member since {profileData.joinDate}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full gradient-primary text-primary-foreground">
            Level {profileData.level}
          </span>
          <div className="flex-1 max-w-[100px]">
            <Progress value={profileData.xp} className="h-1.5" />
          </div>
          <span className="text-[10px] text-muted-foreground">{profileData.xp}%</span>
        </div>
      </div>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-2 gap-3">
      {[
        { icon: Ruler, label: "Height", value: profileData.height },
        { icon: Weight, label: "Weight", value: profileData.weight },
        { icon: Calendar, label: "Workouts", value: String(profileData.workoutsCompleted) },
        { icon: Target, label: "Total Calories", value: profileData.totalCalories },
      ].map(({ icon: Icon, label, value }) => (
        <div key={label} className="gradient-card rounded-xl border border-border p-3">
          <Icon className="w-4 h-4 text-primary mb-1" />
          <p className="text-lg font-display font-bold">{value}</p>
          <p className="text-[10px] text-muted-foreground">{label}</p>
        </div>
      ))}
    </div>

    {/* Weekly Goal Progress */}
    <section className="gradient-card rounded-xl border border-border p-4">
      <h3 className="font-display font-semibold text-sm mb-3">Weekly Goals</h3>
      <div className="space-y-3">
        {[
          { label: "Workouts", current: 4, target: 5, color: "bg-primary" },
          { label: "Calories", current: 3200, target: 4000, color: "bg-energy" },
          { label: "Steps", current: 42000, target: 70000, color: "bg-warning" },
        ].map((g) => (
          <div key={g.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted-foreground">{g.label}</span>
              <span className="font-medium">{g.current.toLocaleString()} / {g.target.toLocaleString()}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${g.color} transition-all duration-700`}
                style={{ width: `${Math.min((g.current / g.target) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Menu Items */}
    <section className="space-y-1">
      {menuItems.map(({ icon: Icon, label, value }) => (
        <button
          key={label}
          className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary transition-colors"
        >
          <div className="flex items-center gap-3">
            <Icon className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{label}</span>
          </div>
          <div className="flex items-center gap-1">
            {value && <span className="text-xs text-muted-foreground">{value}</span>}
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </button>
      ))}
    </section>

    {/* Logout */}
    <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium">
      <LogOut className="w-4 h-4" />
      Sign Out
    </button>
  </div>
);

export default Profile;
