import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subtitle?: string;
  variant?: "default" | "primary" | "energy";
}

const variantStyles = {
  default: "gradient-card border-border",
  primary: "gradient-card border-primary/30 glow",
  energy: "gradient-card border-energy/30",
};

const iconVariants = {
  default: "text-muted-foreground",
  primary: "text-primary",
  energy: "text-energy",
};

const StatCard = ({ icon: Icon, label, value, subtitle, variant = "default" }: StatCardProps) => (
  <div className={`rounded-xl border p-4 ${variantStyles[variant]} animate-slide-up`}>
    <div className="flex items-center gap-2 mb-2">
      <Icon className={`w-4 h-4 ${iconVariants[variant]}`} />
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
    </div>
    <p className="text-2xl font-display font-bold">{value}</p>
    {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
  </div>
);

export default StatCard;
