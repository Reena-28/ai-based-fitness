import { useState } from "react";
import { TrendingUp, Calendar, Target, Award } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const weeklyData = [
  { day: "Mon", calories: 420, steps: 8200, minutes: 35 },
  { day: "Tue", calories: 380, steps: 6800, minutes: 25 },
  { day: "Wed", calories: 510, steps: 9500, minutes: 45 },
  { day: "Thu", calories: 350, steps: 7100, minutes: 20 },
  { day: "Fri", calories: 600, steps: 11200, minutes: 55 },
  { day: "Sat", calories: 450, steps: 8900, minutes: 40 },
  { day: "Sun", calories: 320, steps: 5400, minutes: 15 },
];

const monthlyWorkouts = [
  { week: "W1", workouts: 4 },
  { week: "W2", workouts: 5 },
  { week: "W3", workouts: 3 },
  { week: "W4", workouts: 6 },
];

const tabs = ["Week", "Month", "Year"];

const Progress = () => {
  const [activeTab, setActiveTab] = useState("Week");

  return (
    <div className="px-4 py-4 space-y-6">
      <div>
        <h1 className="font-display font-bold text-xl mb-1">Progress</h1>
        <p className="text-xs text-muted-foreground">Track your fitness journey</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-secondary rounded-lg p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 text-xs font-medium py-2 rounded-md transition-all ${
              activeTab === t ? "gradient-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="gradient-card rounded-xl border border-border p-3 text-center">
          <TrendingUp className="w-4 h-4 text-primary mx-auto mb-1" />
          <p className="text-lg font-display font-bold">3,030</p>
          <p className="text-[10px] text-muted-foreground">Avg Calories</p>
        </div>
        <div className="gradient-card rounded-xl border border-border p-3 text-center">
          <Calendar className="w-4 h-4 text-energy mx-auto mb-1" />
          <p className="text-lg font-display font-bold">5</p>
          <p className="text-[10px] text-muted-foreground">Workouts</p>
        </div>
        <div className="gradient-card rounded-xl border border-border p-3 text-center">
          <Target className="w-4 h-4 text-warning mx-auto mb-1" />
          <p className="text-lg font-display font-bold">72%</p>
          <p className="text-[10px] text-muted-foreground">Goals Met</p>
        </div>
      </div>

      {/* Calories Chart */}
      <section className="gradient-card rounded-xl border border-border p-4">
        <h3 className="font-display font-semibold text-sm mb-4">Calories Burned</h3>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(168 80% 48%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(168 80% 48%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(200 12% 20%)" />
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(200 10% 55%)" }} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "hsl(200 10% 55%)" }} axisLine={false} />
            <Tooltip contentStyle={{ background: "hsl(200 18% 12%)", border: "1px solid hsl(200 12% 20%)", borderRadius: 8, fontSize: 12 }} />
            <Area type="monotone" dataKey="calories" stroke="hsl(168 80% 48%)" fill="url(#calGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </section>

      {/* Workouts Chart */}
      <section className="gradient-card rounded-xl border border-border p-4">
        <h3 className="font-display font-semibold text-sm mb-4">Monthly Workouts</h3>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={monthlyWorkouts}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(200 12% 20%)" />
            <XAxis dataKey="week" tick={{ fontSize: 10, fill: "hsl(200 10% 55%)" }} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "hsl(200 10% 55%)" }} axisLine={false} />
            <Bar dataKey="workouts" fill="hsl(142 70% 50%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Personal Bests */}
      <section>
        <h2 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Personal Bests</h2>
        <div className="space-y-2">
          {[
            { label: "Longest Workout", value: "65 min", icon: "⏱️" },
            { label: "Most Calories", value: "650 cal", icon: "🔥" },
            { label: "Most Steps", value: "15,200", icon: "👟" },
            { label: "Longest Streak", value: "14 days", icon: "🏆" },
          ].map((pb) => (
            <div key={pb.label} className="flex items-center justify-between gradient-card rounded-lg border border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span>{pb.icon}</span>
                <span className="text-sm">{pb.label}</span>
              </div>
              <span className="font-display font-bold text-sm text-primary">{pb.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Progress;
