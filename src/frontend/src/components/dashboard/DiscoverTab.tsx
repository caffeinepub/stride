import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { WalkVibeMode } from "../../backend";
import {
  useGetActiveWalkers,
  useSetActiveWalker,
} from "../../hooks/useQueries";
import type { ActiveWalkState } from "../Dashboard";

const VIBE_INFO: Record<
  WalkVibeMode,
  { emoji: string; label: string; color: string }
> = {
  [WalkVibeMode.silentWalk]: {
    emoji: "🧘",
    label: "Silent Walk",
    color: "#6F8F7A",
  },
  [WalkVibeMode.ventWalk]: {
    emoji: "💭",
    label: "Vent Walk",
    color: "#D07A4A",
  },
  [WalkVibeMode.needAdvice]: {
    emoji: "🎯",
    label: "Need Advice",
    color: "#D9B07A",
  },
  [WalkVibeMode.dogWalkerMatch]: {
    emoji: "🐕",
    label: "Dog-Walker Match",
    color: "#2F7F6F",
  },
  [WalkVibeMode.languageExchange]: {
    emoji: "🗣️",
    label: "Language Exchange",
    color: "#4A9B8A",
  },
  [WalkVibeMode.plogging]: { emoji: "♻️", label: "Eco-Walk", color: "#8B6E4A" },
  [WalkVibeMode.accessibilityMode]: {
    emoji: "♿",
    label: "Accessibility Walk",
    color: "#7A8F9B",
  },
};

const MOCK_WALKERS = [
  {
    id: "1",
    name: "Marcus T.",
    vibe: WalkVibeMode.silentWalk,
    area: "Riverside Park",
    distance: "~0.4 km",
    rating: 4.8,
    initials: "MT",
    color: "#6F8F7A",
  },
  {
    id: "2",
    name: "Aisha K.",
    vibe: WalkVibeMode.ventWalk,
    area: "Central Square",
    distance: "~0.9 km",
    rating: 5.0,
    initials: "AK",
    color: "#D07A4A",
  },
  {
    id: "3",
    name: "Leo F.",
    vibe: WalkVibeMode.needAdvice,
    area: "University Ave",
    distance: "~1.2 km",
    rating: 4.7,
    initials: "LF",
    color: "#D9B07A",
  },
  {
    id: "4",
    name: "Sasha R.",
    vibe: WalkVibeMode.dogWalkerMatch,
    area: "Meadow Trail",
    distance: "~0.6 km",
    rating: 4.9,
    initials: "SR",
    color: "#2F7F6F",
  },
];

export default function DiscoverTab({
  onStartWalk,
}: {
  principal: string | undefined;
  onStartWalk: (walk: ActiveWalkState) => void;
}) {
  const [isActive, setIsActive] = useState(false);
  const [selectedVibe, setSelectedVibe] = useState<WalkVibeMode | null>(null);
  const [vibeDialogOpen, setVibeDialogOpen] = useState(false);
  const { data: activeWalkers } = useGetActiveWalkers();
  const setActiveMutation = useSetActiveWalker();

  const walkers =
    activeWalkers && activeWalkers.length > 0
      ? activeWalkers.map((w) => ({
          id: w.userId.toString(),
          name: `${w.userId.toString().slice(0, 8)}...`,
          vibe: w.vibe,
          area: w.area,
          distance: "~nearby",
          rating: 4.5,
          initials: "??",
          color: VIBE_INFO[w.vibe]?.color || "#6F8F7A",
        }))
      : MOCK_WALKERS;

  const handleGoActive = async (vibe: WalkVibeMode) => {
    setSelectedVibe(vibe);
    setVibeDialogOpen(false);
    try {
      await setActiveMutation.mutateAsync({
        vibe,
        area: "My Location",
        radius: BigInt(2),
      });
    } catch {
      // ignore
    }
    setIsActive(true);
    toast.success(`You're now active with ${VIBE_INFO[vibe].label}!`);
  };

  return (
    <div className="space-y-5">
      <Card className="border-border shadow-card bg-white rounded-2xl overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-[#1F3B2D] to-[#2F7F6F]" />
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#1F3B2D]">
                Go Active
              </h3>
              <p className="text-muted-foreground text-xs">
                {isActive && selectedVibe
                  ? `Active: ${VIBE_INFO[selectedVibe].label}`
                  : "Let nearby walkers find you"}
              </p>
            </div>
            <div
              className={`w-3 h-3 rounded-full ${isActive ? "bg-green-500" : "bg-gray-300"}`}
            />
          </div>
          <div className="relative h-36 flex items-center justify-center mb-4 rounded-xl bg-gradient-to-br from-[#e8f5f0] to-[#d4ede5]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="radar-ring-1 w-28 h-28 rounded-full border border-[#2F7F6F]/40 absolute" />
              <div className="radar-ring-2 w-20 h-20 rounded-full border border-[#2F7F6F]/50 absolute" />
            </div>
            <div className="w-4 h-4 rounded-full bg-[#1F3B2D] border-2 border-white shadow-md z-10" />
            {walkers.slice(0, 4).map((w, i) => {
              const angles = [45, 135, 225, 315];
              const r = 40 + (i % 2) * 15;
              const angle = (angles[i] * Math.PI) / 180;
              const x = Math.cos(angle) * r;
              const y = Math.sin(angle) * r;
              return (
                <div
                  key={w.id}
                  className="absolute w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm"
                  style={{
                    background: w.color,
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                >
                  {w.initials.slice(0, 1)}
                </div>
              );
            })}
          </div>
          <Dialog open={vibeDialogOpen} onOpenChange={setVibeDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="w-full rounded-xl bg-[#1F3B2D] hover:bg-[#244232] text-white font-medium"
                data-ocid="discover.go_active.button"
              >
                {isActive ? "Change Vibe" : "🚶 Go Active"}
              </Button>
            </DialogTrigger>
            <DialogContent
              className="rounded-2xl max-w-sm"
              data-ocid="vibe_select.dialog"
            >
              <DialogHeader>
                <DialogTitle className="font-serif text-[#1F3B2D]">
                  Choose Your Vibe
                </DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {Object.values(WalkVibeMode).map((vibe) => (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => handleGoActive(vibe)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-border hover:border-[#2F7F6F] hover:bg-[#F3EEDF] transition-all"
                    style={{
                      borderColor:
                        selectedVibe === vibe
                          ? VIBE_INFO[vibe].color
                          : undefined,
                    }}
                    data-ocid={`vibe.${vibe}.button`}
                  >
                    <span className="text-2xl">{VIBE_INFO[vibe].emoji}</span>
                    <span className="text-xs font-medium text-center leading-tight">
                      {VIBE_INFO[vibe].label}
                    </span>
                  </button>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <div>
        <h3 className="font-serif font-bold text-lg text-[#1F3B2D] mb-3">
          Nearby Walkers
        </h3>
        <AnimatePresence>
          {walkers.map((walker, i) => (
            <motion.div
              key={walker.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              data-ocid={`walker.item.${i + 1}`}
            >
              <Card className="mb-3 shadow-card border-border rounded-2xl bg-white">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                      style={{ background: walker.color }}
                    >
                      {walker.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-foreground">
                          {walker.name}
                        </span>
                        <span className="text-yellow-500 text-xs">
                          ⭐ {walker.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge
                          className="text-[10px] py-0 px-2 font-medium"
                          style={{
                            background: `${walker.color}20`,
                            color: walker.color,
                            border: "none",
                          }}
                        >
                          {VIBE_INFO[walker.vibe]?.emoji}{" "}
                          {VIBE_INFO[walker.vibe]?.label}
                        </Badge>
                        <span className="text-muted-foreground text-xs">
                          {walker.area}
                        </span>
                      </div>
                      <span className="text-muted-foreground text-xs">
                        {walker.distance}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      className="rounded-full bg-[#2F7F6F] hover:bg-[#267060] text-white text-xs px-3 flex-shrink-0"
                      onClick={() =>
                        onStartWalk({
                          vibe: walker.vibe,
                          partnerName: walker.name,
                          meetingHub: "Central Square Cafe",
                        })
                      }
                      data-ocid={`walker.request.button.${i + 1}`}
                    >
                      Request
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
