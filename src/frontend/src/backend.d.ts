import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface WalkRequest {
    status: RequestStatus;
    meetingHub: bigint;
    sender: Principal;
    message: string;
    timestamp: Time;
    receiver: Principal;
}
export interface ActiveWalker {
    area: string;
    userId: Principal;
    vibe: WalkVibeMode;
    timestamp: Time;
    radius: bigint;
}
export interface MeetingHub {
    name: string;
    hubType: MeetingHubType;
    description: string;
    address: string;
}
export interface UserProfile {
    age: bigint;
    bio: string;
    totalWalkDistance: number;
    behavioralRating: number;
    interests: Array<string>;
    isPremium: boolean;
    name: string;
    profilePhoto?: string;
    emergencyContact: string;
    gatedDomain?: string;
    isVerified: boolean;
    totalWalks: bigint;
    walkingVibes: Array<WalkVibeMode>;
}
export enum MeetingHubType {
    library = "library",
    cafe = "cafe",
    park = "park",
    transit = "transit"
}
export enum RequestStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    rejected = "rejected",
    accepted = "accepted"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum WalkVibeMode {
    languageExchange = "languageExchange",
    accessibilityMode = "accessibilityMode",
    silentWalk = "silentWalk",
    plogging = "plogging",
    needAdvice = "needAdvice",
    ventWalk = "ventWalk",
    dogWalkerMatch = "dogWalkerMatch"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createMeetingHub(hub: MeetingHub): Promise<void>;
    getActiveWalkers(): Promise<Array<ActiveWalker>>;
    getAllMeetingHubs(): Promise<Array<MeetingHub>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWalkRequestsForUser(user: Principal): Promise<Array<WalkRequest>>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendWalkRequest(receiver: Principal, message: string, meetingHub: bigint): Promise<void>;
    setActiveWalker(vibe: WalkVibeMode, area: string, radius: bigint): Promise<void>;
    updateWalkRequestStatus(requestId: bigint, status: RequestStatus): Promise<void>;
}
