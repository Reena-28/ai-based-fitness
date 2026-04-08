import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { User, Target, Ruler, Weight, Calendar, ChevronRight, Bell, Shield, HelpCircle, LogOut, Edit } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

const goalLabels: Record<string, string> = {
  lose_weight: "Lose Weight",
  build_muscle: "Build Muscle",
  improve_endurance: "Improve Endurance",
  stay_flexible: "Stay Flexible",
  general_fitness: "General Fitness",
};

const Profile = () => {
  const { user, profile, signOut, updateProfile } = useAuth();
  const { toast } = useToast();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    full_name: profile?.full_name || "",
    age: profile?.age?.toString() || "",
    height_cm: profile?.height_cm?.toString() || "",
    weight_kg: profile?.weight_kg?.toString() || "",
    fitness_goal: profile?.fitness_goal || "general_fitness",
    activity_level: profile?.activity_level || "moderate",
  });

  const handleSave = async () => {
    setSaving(true);
    await updateProfile({
      full_name: form.full_name || null,
      age: parseInt(form.age) || null,
      height_cm: parseFloat(form.height_cm) || null,
      weight_kg: parseFloat(form.weight_kg) || null,
      fitness_goal: form.fitness_goal,
      activity_level: form.activity_level,
    });
    toast({ title: "Profile updated!" });
    setSaving(false);
    setEditing(false);
  };

  const bmi = profile?.height_cm && profile?.weight_kg
    ? (profile.weight_kg / ((profile.height_cm / 100) ** 2)).toFixed(1)
    : null;

  return (
    <div className="px-4 py-4 space-y-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center animate-pulse-glow">
          <User className="w-8 h-8 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h1 className="font-display font-bold text-lg">{profile?.full_name || "User"}</h1>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full gradient-primary text-primary-foreground">
              {goalLabels[profile?.fitness_goal || "general_fitness"]}
            </span>
          </div>
        </div>
        <Dialog open={editing} onOpenChange={setEditing}>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost" className="text-muted-foreground"><Edit className="w-4 h-4" /></Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border max-w-sm">
            <DialogHeader><DialogTitle className="font-display">Edit Profile</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Full Name</Label>
                <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1"><Label className="text-[10px]">Age</Label><Input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="bg-secondary border-border" /></div>
                <div className="space-y-1"><Label className="text-[10px]">Height (cm)</Label><Input type="number" value={form.height_cm} onChange={(e) => setForm({ ...form, height_cm: e.target.value })} className="bg-secondary border-border" /></div>
                <div className="space-y-1"><Label className="text-[10px]">Weight (kg)</Label><Input type="number" value={form.weight_kg} onChange={(e) => setForm({ ...form, weight_kg: e.target.value })} className="bg-secondary border-border" /></div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Goal</Label>
                <Select value={form.fitness_goal} onValueChange={(v) => setForm({ ...form, fitness_goal: v })}>
                  <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lose_weight">Lose Weight</SelectItem>
                    <SelectItem value="build_muscle">Build Muscle</SelectItem>
                    <SelectItem value="improve_endurance">Improve Endurance</SelectItem>
                    <SelectItem value="stay_flexible">Stay Flexible</SelectItem>
                    <SelectItem value="general_fitness">General Fitness</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Activity Level</Label>
                <Select value={form.activity_level} onValueChange={(v) => setForm({ ...form, activity_level: v })}>
                  <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary</SelectItem>
                    <SelectItem value="light">Lightly Active</SelectItem>
                    <SelectItem value="moderate">Moderately Active</SelectItem>
                    <SelectItem value="active">Very Active</SelectItem>
                    <SelectItem value="athlete">Athlete</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSave} className="w-full gradient-primary text-primary-foreground" disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="gradient-card rounded-xl border border-border p-3">
          <Ruler className="w-4 h-4 text-primary mb-1" />
          <p className="text-lg font-display font-bold">{profile?.height_cm ? `${profile.height_cm} cm` : "—"}</p>
          <p className="text-[10px] text-muted-foreground">Height</p>
        </div>
        <div className="gradient-card rounded-xl border border-border p-3">
          <Weight className="w-4 h-4 text-primary mb-1" />
          <p className="text-lg font-display font-bold">{profile?.weight_kg ? `${profile.weight_kg} kg` : "—"}</p>
          <p className="text-[10px] text-muted-foreground">Weight</p>
        </div>
        <div className="gradient-card rounded-xl border border-border p-3">
          <Calendar className="w-4 h-4 text-energy mb-1" />
          <p className="text-lg font-display font-bold">{profile?.age || "—"}</p>
          <p className="text-[10px] text-muted-foreground">Age</p>
        </div>
        <div className="gradient-card rounded-xl border border-border p-3">
          <Target className="w-4 h-4 text-warning mb-1" />
          <p className="text-lg font-display font-bold">{bmi || "—"}</p>
          <p className="text-[10px] text-muted-foreground">BMI</p>
        </div>
      </div>

      {/* Menu */}
      <section className="space-y-1">
        {[
          { icon: Bell, label: "Notifications" },
          { icon: Target, label: "Fitness Goals" },
          { icon: Shield, label: "Privacy & Data" },
          { icon: HelpCircle, label: "Help & Support" },
        ].map(({ icon: Icon, label }) => (
          <button key={label} className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary transition-colors">
            <div className="flex items-center gap-3"><Icon className="w-4 h-4 text-muted-foreground" /><span className="text-sm">{label}</span></div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        ))}
      </section>

      <button onClick={signOut} className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium">
        <LogOut className="w-4 h-4" /> Sign Out
      </button>
    </div>
  );
};

export default Profile;
