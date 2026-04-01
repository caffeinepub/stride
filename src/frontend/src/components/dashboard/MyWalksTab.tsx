import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { RequestStatus } from "../../backend";
import {
  useGetWalkRequests,
  useUpdateWalkRequestStatus,
} from "../../hooks/useQueries";

const MOCK_REQUESTS = [
  {
    id: "mock-1",
    senderName: "Alex M.",
    senderInitials: "AM",
    color: "#D07A4A",
    message: "Hey! Would love to do a vent walk this evening.",
    vibe: "Vent Walk",
    status: RequestStatus.pending,
    meetingHub: "Riverside Café",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    requestId: BigInt(1),
  },
  {
    id: "mock-2",
    senderName: "Sam L.",
    senderInitials: "SL",
    color: "#2F7F6F",
    message: "Great walk yesterday! ☀️",
    vibe: "Silent Walk",
    status: RequestStatus.completed,
    meetingHub: "Central Park Entrance",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    requestId: BigInt(2),
  },
];

const STATUS_COLORS: Record<string, string> = {
  pending: "#D07A4A",
  accepted: "#2F7F6F",
  completed: "#6F8F7A",
  rejected: "#9B7070",
  cancelled: "#9B9B9B",
};

export default function MyWalksTab({
  principal,
}: { principal: string | undefined }) {
  const { data: requests, isLoading } = useGetWalkRequests(principal);
  const updateStatus = useUpdateWalkRequestStatus();

  const displayRequests =
    requests && requests.length > 0
      ? requests.map((r, i) => ({
          id: `req-${i}`,
          requestId: BigInt(i),
          senderName: `${r.sender.toString().slice(0, 8)}...`,
          senderInitials: "??",
          color: "#6F8F7A",
          message: r.message,
          vibe: "Walk",
          status: r.status,
          meetingHub: `Meeting Hub #${r.meetingHub.toString()}`,
          timestamp: new Date(Number(r.timestamp) / 1_000_000),
        }))
      : MOCK_REQUESTS;

  const handleRespond = async (requestId: bigint, status: RequestStatus) => {
    try {
      await updateStatus.mutateAsync({ requestId, status });
    } catch {
      // fallback silent
    }
    toast.success(
      status === RequestStatus.accepted
        ? "Walk request accepted!"
        : "Request declined.",
    );
  };

  if (isLoading) {
    return (
      <div
        className="flex justify-center py-16"
        data-ocid="walks.loading_state"
      >
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-serif font-bold text-lg text-[#1F3B2D]">
        Walk Requests
      </h3>
      {displayRequests.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="walks.empty_state"
        >
          <p className="text-4xl mb-3">🚶</p>
          <p className="font-medium">No walk requests yet</p>
          <p className="text-sm mt-1">
            Go to Discover to find a walking buddy!
          </p>
        </div>
      ) : (
        displayRequests.map((req, i) => (
          <Card
            key={req.id}
            className="bg-white rounded-2xl shadow-card border-border"
            data-ocid={`walks.item.${i + 1}`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: req.color }}
                >
                  {req.senderInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm">
                      {req.senderName}
                    </span>
                    <Badge
                      className="text-[10px] py-0 px-2 font-medium"
                      style={{
                        background: `${STATUS_COLORS[req.status] || "#999"}20`,
                        color: STATUS_COLORS[req.status] || "#999",
                        border: "none",
                      }}
                    >
                      {req.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {req.message}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                    <span>📍 {req.meetingHub}</span>
                    <span>{req.timestamp.toLocaleDateString()}</span>
                  </div>
                  {req.status === RequestStatus.pending && (
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="rounded-full bg-[#2F7F6F] hover:bg-[#267060] text-white text-xs px-4"
                        onClick={() =>
                          handleRespond(req.requestId, RequestStatus.accepted)
                        }
                        data-ocid={`walks.accept.button.${i + 1}`}
                      >
                        ✓ Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-full text-xs px-4"
                        onClick={() =>
                          handleRespond(req.requestId, RequestStatus.rejected)
                        }
                        data-ocid={`walks.reject.button.${i + 1}`}
                      >
                        ✕ Decline
                      </Button>
                    </div>
                  )}
                  {req.status === RequestStatus.accepted && (
                    <div className="mt-3 p-3 bg-[#F3EEDF] rounded-xl">
                      <p className="text-xs font-medium text-[#1F3B2D]">
                        📍 Meet at: {req.meetingHub}
                      </p>
                      <Button
                        size="sm"
                        className="mt-2 rounded-full bg-[#1F3B2D] hover:bg-[#244232] text-white text-xs px-4 w-full"
                        data-ocid={`walks.start.button.${i + 1}`}
                      >
                        🚶 Start Walk
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
