# Stride

## Current State
New project. Empty backend and frontend scaffolding only.

## Requested Changes (Diff)

### Add
- Full MVP walking buddy social app based on PRD
- User profile system: name, age, bio, interests, behavioral rating, verified badge
- Intent/Vibe mode selection: Silent Walk, Vent Walk, Need Advice, Dog-Walker Match, Language Exchange, Plogging, Accessibility Mode
- Live radar map view showing nearby active users (simulated with mock data) with 1–5km radius filter
- Match flow: Send/Accept/Reject walk requests
- Vibe Check: 3-message pre-walk chat before finalizing
- Meeting Hub concept: show a safe public meetup location instead of precise location
- Ephemeral chat (messages shown but noted as auto-deleting after walk)
- Virtual Chaperone: periodic check-in prompt during active walk
- Safety features display: emergency contact setup, gated community toggle
- Gamification: milestones, destination roulette, audio icebreaker questions
- Premium vs Free tier UI (3 matches/day for free, unlimited for premium)
- Local business partner discounts display

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Backend: user profiles, vibe modes, walk requests/matching, chat messages, meeting hubs, milestones
2. Frontend: onboarding/profile setup, radar map view, vibe selection, user cards, match/request flow, vibe check chat, active walk screen with chaperone, profile page, gamification
3. Use authorization component for user login
