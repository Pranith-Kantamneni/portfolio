import { motion } from "framer-motion";
import { Trophy, ShieldCheck } from "lucide-react";
import { achievements } from "../data";
import { CountUp } from "./CountUp";

type Stat = {
  label: string;
  value: string;
  count?: number;
  suffix?: string;
};

const achievementMeta: {
  icon: typeof Trophy;
  iconBg: string;
  badge: string;
  stats: Stat[];
}[] = [
  {
    icon: Trophy,
    iconBg: "bg-sand/10 text-sand border-sand/30",
    badge: "International award",
    stats: [
      { label: "Participants", value: "29,000+", count: 29000, suffix: "+" },
      { label: "Countries", value: "31 global", count: 31, suffix: " global" },
      { label: "Standing", value: "2nd place" },
    ],
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-accent/10 text-accent border-accent/30",
    badge: "Campus leadership",
    stats: [
      { label: "Fest scale", value: "3,000+", count: 3000, suffix: "+" },
      { label: "Role", value: "Discipline & ops" },
      { label: "Institution", value: "VIT Chennai" },
    ],
  },
];

const Achievements = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {achievements.map((achievement, index) => {
        const meta = achievementMeta[index % achievementMeta.length];
        const Icon = meta.icon;

        return (
          <motion.div
            key={achievement.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: index * 0.12 }}
            whileHover={{ y: -5 }}
            className="surface-card group flex flex-col justify-between p-5 transition-colors duration-300 hover:border-foreground/20 sm:p-9"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${meta.iconBg} transition-transform duration-300 group-hover:scale-105`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                  {meta.badge}
                </span>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sand">
                {achievement.event}
              </span>
              <h4 className="mt-2 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                {achievement.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-foreground/55">
                {achievement.description}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 border-t border-foreground/10 pt-5">
              {meta.stats.map((stat) => (
                <div key={stat.label} className="min-w-[5rem] flex-1">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-foreground/30">
                    {stat.label}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-foreground/80 sm:text-xs">
                    {stat.count !== undefined ? (
                      <CountUp to={stat.count} suffix={stat.suffix} />
                    ) : (
                      stat.value
                    )}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Achievements;
