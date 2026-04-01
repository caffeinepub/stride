import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import type { WalkVibeMode } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import AchievementsTab from "./dashboard/AchievementsTab";
import ActiveWalkTab from "./dashboard/ActiveWalkTab";
import DiscoverTab from "./dashboard/DiscoverTab";
import MyWalksTab from "./dashboard/MyWalksTab";
import ProfileTab from "./dashboard/ProfileTab";

export interface ActiveWalkState {
  vibe: WalkVibeMode;
  partnerName: string;
  meetingHub: string;
}

export default function Dashboard({ onBack }: { onBack: () => void }) {
  const { identity, clear } = useInternetIdentity();
  const [activeTab, setActiveTab] = useState("discover");
  const [activeWalk, setActiveWalk] = useState<ActiveWalkState | null>(null);

  const principal = identity?.getPrincipal().toString();

  const handleLogout = () => {
    clear();
    onBack();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-[#1F3B2D] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="text-white/70 hover:text-white mr-1"
            data-ocid="dashboard.back.button"
          >
            ←
          </button>
          <span className="text-xl">👟</span>
          <span className="font-serif font-bold text-lg">Stride</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/50 hidden sm:block truncate max-w-[120px]">
            {principal?.slice(0, 12)}...
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleLogout}
            className="text-white/70 hover:text-white hover:bg-white/10 text-xs px-3"
            data-ocid="dashboard.logout.button"
          >
            Sign out
          </Button>
        </div>
      </header>

      <main className="max-w-[500px] mx-auto px-4 pb-20">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList
            className="grid w-full mt-4 mb-6 rounded-2xl bg-white shadow-card border border-border"
            style={{
              gridTemplateColumns: activeWalk
                ? "repeat(5, 1fr)"
                : "repeat(4, 1fr)",
            }}
            data-ocid="dashboard.tabs.tab"
          >
            <TabsTrigger
              value="discover"
              className="text-xs rounded-xl"
              data-ocid="discover.tab"
            >
              🔍 Discover
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="text-xs rounded-xl"
              data-ocid="profile.tab"
            >
              👤 Profile
            </TabsTrigger>
            <TabsTrigger
              value="walks"
              className="text-xs rounded-xl"
              data-ocid="walks.tab"
            >
              🚶 Walks
            </TabsTrigger>
            {activeWalk && (
              <TabsTrigger
                value="active"
                className="text-xs rounded-xl text-[#2F7F6F] font-bold"
                data-ocid="active_walk.tab"
              >
                🟢 Active
              </TabsTrigger>
            )}
            <TabsTrigger
              value="achievements"
              className="text-xs rounded-xl"
              data-ocid="achievements.tab"
            >
              🏆 Awards
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover">
            <DiscoverTab
              principal={principal}
              onStartWalk={(walk) => {
                setActiveWalk(walk);
                setActiveTab("active");
              }}
            />
          </TabsContent>
          <TabsContent value="profile">
            <ProfileTab principal={principal} />
          </TabsContent>
          <TabsContent value="walks">
            <MyWalksTab principal={principal} />
          </TabsContent>
          {activeWalk && (
            <TabsContent value="active">
              <ActiveWalkTab
                walk={activeWalk}
                onEndWalk={() => {
                  setActiveWalk(null);
                  setActiveTab("discover");
                }}
              />
            </TabsContent>
          )}
          <TabsContent value="achievements">
            <AchievementsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
