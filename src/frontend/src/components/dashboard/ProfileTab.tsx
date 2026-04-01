import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { WalkVibeMode } from "../../backend";
import { useGetMyProfile, useSaveProfile } from "../../hooks/useQueries";

const VIBE_OPTIONS = [
  { vibe: WalkVibeMode.silentWalk, label: "Silent Walk", emoji: "🧘" },
  { vibe: WalkVibeMode.ventWalk, label: "Vent Walk", emoji: "💭" },
  { vibe: WalkVibeMode.needAdvice, label: "Need Advice", emoji: "🎯" },
  { vibe: WalkVibeMode.dogWalkerMatch, label: "Dog Walker", emoji: "🐕" },
  {
    vibe: WalkVibeMode.languageExchange,
    label: "Language Exchange",
    emoji: "🗣️",
  },
  { vibe: WalkVibeMode.plogging, label: "Eco-Walk", emoji: "♻️" },
];

export default function ProfileTab({
  principal,
}: { principal: string | undefined }) {
  const { data: profile, isLoading } = useGetMyProfile();
  const save = useSaveProfile();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bio, setBio] = useState("");
  const [interests, setInterests] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [selectedVibes, setSelectedVibes] = useState<WalkVibeMode[]>([]);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setAge(profile.age.toString());
      setBio(profile.bio);
      setInterests(profile.interests.join(", "));
      setEmergencyContact(profile.emergencyContact);
      setSelectedVibes(profile.walkingVibes);
    }
  }, [profile]);

  const handleSave = async () => {
    try {
      await save.mutateAsync({
        name: name || "Walker",
        age: BigInt(Number.parseInt(age) || 25),
        bio,
        interests: interests
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        emergencyContact,
        walkingVibes: selectedVibes,
        behavioralRating: profile?.behavioralRating ?? 5.0,
        totalWalks: profile?.totalWalks ?? BigInt(0),
        totalWalkDistance: profile?.totalWalkDistance ?? 0,
        isPremium: profile?.isPremium ?? false,
        isVerified: profile?.isVerified ?? false,
        profilePhoto: profile?.profilePhoto,
        gatedDomain: profile?.gatedDomain,
      });
      toast.success("Profile saved!");
    } catch {
      toast.error("Could not save profile — please try again.");
    }
  };

  const toggleVibe = (vibe: WalkVibeMode) => {
    setSelectedVibes((prev) =>
      prev.includes(vibe) ? prev.filter((v) => v !== vibe) : [...prev, vibe],
    );
  };

  if (isLoading) {
    return (
      <div
        className="flex justify-center py-16"
        data-ocid="profile.loading_state"
      >
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Card className="bg-white rounded-2xl shadow-card border-border overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-[#1F3B2D] to-[#2F7F6F]" />
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#1F3B2D] flex items-center justify-center text-white text-2xl font-bold">
              {(name || "W").slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg text-[#1F3B2D]">
                  {name || "Your Name"}
                </h3>
                {profile?.isVerified && (
                  <Badge className="text-[10px] py-0 px-2 bg-[#2F7F6F]/15 text-[#2F7F6F] border-0">
                    ✓ Verified
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground text-xs mt-0.5">
                {principal?.slice(0, 16)}...
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-sm font-medium text-[#D07A4A]">
                  ⭐ {profile?.behavioralRating?.toFixed(1) ?? "5.0"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {profile?.totalWalks?.toString() ?? "0"} walks
                </span>
                <span className="text-xs text-muted-foreground">
                  {profile?.totalWalkDistance?.toFixed(1) ?? "0.0"} km
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white rounded-2xl shadow-card border-border">
        <CardContent className="p-5 space-y-4">
          <h3 className="font-serif font-bold text-[#1F3B2D]">Edit Profile</h3>
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-name"
              className="text-xs text-muted-foreground"
            >
              Display Name
            </Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-xl"
              data-ocid="profile.name.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-age"
              className="text-xs text-muted-foreground"
            >
              Age
            </Label>
            <Input
              id="profile-age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="25"
              type="number"
              className="rounded-xl"
              data-ocid="profile.age.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-bio"
              className="text-xs text-muted-foreground"
            >
              Bio
            </Label>
            <Textarea
              id="profile-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell others about yourself..."
              className="rounded-xl resize-none"
              rows={3}
              data-ocid="profile.bio.textarea"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-interests"
              className="text-xs text-muted-foreground"
            >
              Interests (comma-separated)
            </Label>
            <Input
              id="profile-interests"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="hiking, coffee, photography..."
              className="rounded-xl"
              data-ocid="profile.interests.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-emergency"
              className="text-xs text-muted-foreground"
            >
              Emergency Contact
            </Label>
            <Input
              id="profile-emergency"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              placeholder="+1 555 000 0000"
              className="rounded-xl"
              data-ocid="profile.emergency_contact.input"
            />
          </div>
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground font-medium">
              Preferred Vibes
            </p>
            <div className="grid grid-cols-2 gap-2">
              {VIBE_OPTIONS.map(({ vibe, label, emoji }) => (
                <div
                  key={vibe}
                  className="flex items-center gap-2 p-2 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={`vibe-${vibe}`}
                    checked={selectedVibes.includes(vibe)}
                    onCheckedChange={() => toggleVibe(vibe)}
                    data-ocid={`profile.vibe.${vibe}.checkbox`}
                  />
                  <Label
                    htmlFor={`vibe-${vibe}`}
                    className="text-xs cursor-pointer"
                  >
                    {emoji} {label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          <Button
            onClick={handleSave}
            disabled={save.isPending}
            className="w-full rounded-xl bg-[#1F3B2D] hover:bg-[#244232] text-white font-medium"
            data-ocid="profile.save.button"
          >
            {save.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Profile"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
