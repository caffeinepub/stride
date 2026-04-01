import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { WalkVibeMode } from "../../backend";
import type { ActiveWalkState } from "../Dashboard";

const VIBE_INFO: Record<WalkVibeMode, { emoji: string; label: string }> = {
  [WalkVibeMode.silentWalk]: { emoji: "🧘", label: "Silent Walk" },
  [WalkVibeMode.ventWalk]: { emoji: "💭", label: "Vent Walk" },
  [WalkVibeMode.needAdvice]: { emoji: "🎯", label: "Need Advice" },
  [WalkVibeMode.dogWalkerMatch]: { emoji: "🐕", label: "Dog Walker Match" },
  [WalkVibeMode.languageExchange]: { emoji: "🗣️", label: "Language Exchange" },
  [WalkVibeMode.plogging]: { emoji: "♻️", label: "Eco-Walk" },
  [WalkVibeMode.accessibilityMode]: {
    emoji: "♿",
    label: "Accessibility Walk",
  },
};

const ICEBREAKERS = [
  "If you could walk anywhere in the world right now, where would it be?",
  "What's one thing that's been on your mind lately?",
  "What's the best meal you've had this week?",
  "If your life were a playlist, what song would be playing right now?",
  "What's something small that made you smile today?",
  "What hobby would you pick up if you had more time?",
];

const CHAPERONE_INTERVAL = 20 * 60;

export default function ActiveWalkTab({
  walk,
  onEndWalk,
}: { walk: ActiveWalkState; onEndWalk: () => void }) {
  const [chaperoneTimer, setChaperoneTimer] = useState(CHAPERONE_INTERVAL);
  const [allGoodCount, setAllGoodCount] = useState(0);
  const [icebreaker] = useState(
    () => ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)],
  );
  const [walkDuration, setWalkDuration] = useState(0);
  const [alertSent, setAlertSent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setChaperoneTimer((prev) => {
        if (prev <= 1) {
          if (!alertSent) {
            setAlertSent(true);
            toast.error(
              "⚠️ Safety check missed! Your emergency contact has been notified.",
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [alertSent]);

  useEffect(() => {
    const interval = setInterval(() => setWalkDuration((d) => d + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAllGood = useCallback(() => {
    setChaperoneTimer(CHAPERONE_INTERVAL);
    setAlertSent(false);
    setAllGoodCount((c) => c + 1);
    toast.success("✓ All good! Stay safe out there.");
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const chaperoneProgress = (chaperoneTimer / CHAPERONE_INTERVAL) * 100;
  const isWarning = chaperoneTimer < 120;
  const vibe = VIBE_INFO[walk.vibe];

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="bg-[#1F3B2D] text-white rounded-2xl border-0 shadow-md overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-medium text-white/70">
                  Walk in progress
                </span>
              </div>
              <span className="font-mono text-sm text-white/70">
                {formatTime(walkDuration)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{vibe.emoji}</span>
              <div>
                <h3 className="font-serif font-bold text-xl">{vibe.label}</h3>
                <p className="text-white/60 text-sm">with {walk.partnerName}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-white/60 text-xs">
              <span>📍</span>
              <span>Started at {walk.meetingHub}</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Card
        className={`rounded-2xl border-2 shadow-card bg-white ${isWarning ? "border-red-300" : "border-border"}`}
      >
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="font-serif font-bold text-[#1F3B2D]">
                🛡️ Virtual Chaperone
              </h4>
              <p className="text-xs text-muted-foreground">
                Next check-in in {formatTime(chaperoneTimer)}
              </p>
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              {allGoodCount} ✓
            </span>
          </div>
          <Progress value={chaperoneProgress} className="h-2 mb-4" />
          <AnimatePresence>
            {isWarning && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-red-500 text-xs font-medium mb-3"
              >
                ⚠️ Check-in soon! Tap the button below to confirm you're safe.
              </motion.p>
            )}
          </AnimatePresence>
          <Button
            onClick={handleAllGood}
            className="w-full rounded-xl bg-[#2F7F6F] hover:bg-[#267060] text-white font-medium chaperone-pulse"
            data-ocid="active_walk.all_good.button"
          >
            ✓ All Good
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-2xl bg-[#F3EEDF] border-border shadow-card">
        <CardContent className="p-5">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            🎲 Icebreaker Question
          </h4>
          <p className="font-serif text-lg text-[#1F3B2D] leading-snug">
            “{icebreaker}”
          </p>
        </CardContent>
      </Card>

      <Button
        variant="outline"
        className="w-full rounded-xl border-destructive text-destructive hover:bg-destructive/5"
        onClick={() => {
          toast.success("Walk ended! Great job! 🎉");
          onEndWalk();
        }}
        data-ocid="active_walk.end_walk.button"
      >
        End Walk
      </Button>
    </div>
  );
}
