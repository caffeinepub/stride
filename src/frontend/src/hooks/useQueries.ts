import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { RequestStatus, UserProfile, WalkVibeMode } from "../backend";
import { useActor } from "./useActor";

export function useGetMyProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("No actor");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myProfile"] }),
  });
}

export function useGetActiveWalkers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["activeWalkers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveWalkers();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useSetActiveWalker() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      vibe,
      area,
      radius,
    }: { vibe: WalkVibeMode; area: string; radius: bigint }) => {
      if (!actor) throw new Error("No actor");
      return actor.setActiveWalker(vibe, area, radius);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["activeWalkers"] }),
  });
}

export function useGetMeetingHubs() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["meetingHubs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMeetingHubs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWalkRequests(principal: string | undefined) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["walkRequests", principal],
    queryFn: async () => {
      if (!actor || !principal) return [];
      const { Principal } = await import("@icp-sdk/core/principal");
      return actor.getWalkRequestsForUser(Principal.fromText(principal));
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}

export function useSendWalkRequest() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      receiver,
      message,
      meetingHub,
    }: { receiver: string; message: string; meetingHub: bigint }) => {
      if (!actor) throw new Error("No actor");
      const { Principal } = await import("@icp-sdk/core/principal");
      return actor.sendWalkRequest(
        Principal.fromText(receiver),
        message,
        meetingHub,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["walkRequests"] }),
  });
}

export function useUpdateWalkRequestStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      status,
    }: { requestId: bigint; status: RequestStatus }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateWalkRequestStatus(requestId, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["walkRequests"] }),
  });
}
