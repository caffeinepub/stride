import Text "mo:core/Text";
import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Iter "mo:core/Iter";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Types
  type MeetingHubType = {
    #cafe;
    #library;
    #park;
    #transit;
  };

  type WalkVibeMode = {
    #silentWalk;
    #ventWalk;
    #needAdvice;
    #dogWalkerMatch;
    #languageExchange;
    #plogging;
    #accessibilityMode;
  };

  type RequestStatus = {
    #pending;
    #accepted;
    #rejected;
    #completed;
    #cancelled;
  };

  public type UserProfile = {
    name : Text;
    age : Nat;
    bio : Text;
    interests : [Text];
    walkingVibes : [WalkVibeMode];
    behavioralRating : Float;
    isVerified : Bool;
    isPremium : Bool;
    emergencyContact : Text;
    gatedDomain : ?Text;
    profilePhoto : ?Text;
    totalWalkDistance : Float;
    totalWalks : Nat;
  };

  type ActiveWalker = {
    userId : Principal;
    vibe : WalkVibeMode;
    area : Text;
    radius : Nat;
    timestamp : Time.Time;
  };

  type WalkRequest = {
    sender : Principal;
    receiver : Principal;
    message : Text;
    meetingHub : Nat;
    status : RequestStatus;
    timestamp : Time.Time;
  };

  public type MeetingHub = {
    name : Text;
    description : Text;
    address : Text;
    hubType : MeetingHubType;
  };

  type ChatMessage = {
    sender : Principal;
    content : Text;
    timestamp : Time.Time;
  };

  type WalkSession = {
    user1 : Principal;
    user2 : Principal;
    startTime : Time.Time;
    meetingHub : Nat;
    vibe : WalkVibeMode;
    chaperoneCheckIn : Bool;
    distanceWalked : Float;
    icebreakers : [Text];
  };

  type Rating = {
    rater : Principal;
    ratee : Principal;
    stars : Nat;
    comment : ?Text;
    timestamp : Time.Time;
  };

  type Achievement = {
    userId : Principal;
    totalDistance : Float;
    totalWalks : Nat;
    streak : Nat;
  };

  // Compare functions
  module UserProfile {
    public func compare(profile1 : UserProfile, profile2 : UserProfile) : Order.Order {
      Text.compare(profile1.name, profile2.name);
    };
  };

  module MeetingHub {
    public func compare(hub1 : MeetingHub, hub2 : MeetingHub) : Order.Order {
      Text.compare(hub1.name, hub2.name);
    };
  };

  module WalkRequest {
    public func compare(request1 : WalkRequest, request2 : WalkRequest) : Order.Order {
      Int.compare(request1.timestamp, request2.timestamp);
    };
  };

  // Mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Storage
  let userProfiles = Map.empty<Principal, UserProfile>();
  let activeWalkers = Map.empty<Principal, ActiveWalker>();
  let walkRequests = Map.empty<Nat, WalkRequest>();

  var nextRequestId = 0;

  // Predefined Meeting Hubs
  let meetingHubs = Map.empty<Nat, MeetingHub>();
  var nextHubId = 0;

  public shared ({ caller }) func createMeetingHub(hub : MeetingHub) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create meeting hubs");
    };
    meetingHubs.add(nextHubId, hub);
    nextHubId += 1;
  };

  public query ({ caller }) func getAllMeetingHubs() : async [MeetingHub] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view meeting hubs");
    };
    meetingHubs.values().toArray().sort();
  };

  // User Profile Management
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view profiles");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile unless you are an admin");
    };
    userProfiles.get(user);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  // Active Walker Status
  public shared ({ caller }) func setActiveWalker(vibe : WalkVibeMode, area : Text, radius : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set active status");
    };
    let walker : ActiveWalker = {
      userId = caller;
      vibe;
      area;
      radius;
      timestamp = Time.now();
    };
    activeWalkers.add(caller, walker);
  };

  public query ({ caller }) func getActiveWalkers() : async [ActiveWalker] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view active walkers");
    };
    activeWalkers.values().toArray();
  };

  // Walk Requests
  public shared ({ caller }) func sendWalkRequest(receiver : Principal, message : Text, meetingHub : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send walk requests");
    };
    let request : WalkRequest = {
      sender = caller;
      receiver;
      message;
      meetingHub;
      status = #pending;
      timestamp = Time.now();
    };
    walkRequests.add(nextRequestId, request);
    nextRequestId += 1;
  };

  public shared ({ caller }) func updateWalkRequestStatus(requestId : Nat, status : RequestStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update walk request status");
    };
    switch (walkRequests.get(requestId)) {
      case (null) { Runtime.trap("Request not found") };
      case (?request) {
        if (caller != request.receiver and caller != request.sender) {
          Runtime.trap("Unauthorized: Only the sender or receiver can update this request");
        };
        let updatedRequest : WalkRequest = {
          sender = request.sender;
          receiver = request.receiver;
          message = request.message;
          meetingHub = request.meetingHub;
          status;
          timestamp = request.timestamp;
        };
        walkRequests.add(requestId, updatedRequest);
      };
    };
  };

  public query ({ caller }) func getWalkRequestsForUser(user : Principal) : async [WalkRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view walk requests");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own walk requests unless you are an admin");
    };
    walkRequests.values().toArray().filter(
      func(request) {
        request.sender == user or request.receiver == user
      }
    );
  };
};
