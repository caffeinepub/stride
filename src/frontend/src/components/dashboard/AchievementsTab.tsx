import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";

const ACHIEVEMENTS = [
  {
    emoji: "👟",
    title: "First Steps",
    description: "Complete your first walk",
    unlocked: true,
    progress: 100,
    target: 1,
    current: 1,
  },
  {
    emoji: "🦸",
    title: "Social Butterfly",
    description: "Walk with 10 different people",
    unlocked: false,
    progress: 20,
    target: 10,
    current: 2,
  },
  {
    emoji: "🏃",
    title: "Marathon Mind",
    description: "Walk a total of 42 km",
    unlocked: false,
    progress: 14,
    target: 42,
    current: 5.8,
  },
  {
    emoji: "🌱",
    title: "Eco Warrior",
    description: "Complete 5 Plogging walks",
    unlocked: false,
    progress: 40,
    target: 5,
    current: 2,
  },
  {
    emoji: "🛡️",
    title: "Safety First",
    description: "Complete 10 chaperone check-ins",
    unlocked: false,
    progress: 30,
    target: 10,
    current: 3,
  },
  {
    emoji: "🌅",
    title: "Early Riser",
    description: "Complete a walk before 8am",
    unlocked: true,
    progress: 100,
    target: 1,
    current: 1,
  },
];

export default function AchievementsTab() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Walks", value: 3, emoji: "🚶" },
          { label: "Km Walked", value: "5.8", emoji: "🗺️" },
          { label: "Day Streak", value: 2, emoji: "🔥" },
        ].map((stat) => (
          <Card
            key={stat.label}
            className="bg-white rounded-2xl shadow-card border-border"
          >
            <CardContent className="p-4 text-center">
              <div className="text-2xl mb-1">{stat.emoji}</div>
              <div className="font-serif font-bold text-xl text-[#1F3B2D]">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <h3 className="font-serif font-bold text-lg text-[#1F3B2D]">Badges</h3>
      <div className="space-y-3">
        {ACHIEVEMENTS.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            data-ocid={`achievements.item.${i + 1}`}
          >
            <Card
              className={`rounded-2xl border-border shadow-card ${a.unlocked ? "bg-white" : "bg-white/60"}`}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 ${a.unlocked ? "bg-[#1F3B2D]" : "bg-muted"}`}
                  >
                    {a.unlocked ? a.emoji : "🔒"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-foreground">
                        {a.title}
                      </span>
                      {a.unlocked ? (
                        <Badge className="text-[10px] py-0 px-2 bg-[#2F7F6F]/15 text-[#2F7F6F] border-0">
                          Unlocked
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {a.current}/{a.target}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {a.description}
                    </p>
                    {!a.unlocked && (
                      <Progress value={a.progress} className="mt-2 h-1.5" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
