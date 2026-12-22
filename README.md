# Creators.app — Login & Bookings (PurpleMerit Assignment)

A React (Vite) recreation of the PurpleMerit Full Stack Developer assignment Figma design:
the complete **login / sign-up flow** and the **creator Bookings dashboard**, built as a
single-page app with client-side state routing. AI tools were used, as explicitly allowed
in the assignment brief.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Demo credentials & flows

| Flow | How to try it |
| --- | --- |
| Existing user login | Email `aanya@example.com` → any password of 8+ characters → straight to Bookings dashboard |
| Wrong password state | Same email → password shorter than 8 characters |
| New account | Any other valid email → create a strong password (8+ chars, letters + numbers + symbol) |
| Phone + OTP | "Use Mobile Number" → any 10-digit number → OTP **`482916`** (wrong code shows the error state; resend countdown included) |
| Profile setup | Username `aanya` shows the "taken" error with suggestion chips; photo upload with crop/zoom modal, 5MB limit |
| Forgot password | From the password screen → reset → check-your-inbox screen |
| Website builder | After profile setup: live browser preview, colour swatches (Purple/Charcoal/Orange/Red), fonts (Geist/Figtree/DM Sans/Urbanist), Home/Exclusive tabs, subscription tiers |
| Bookings | Accept/decline requests (decline modal with reasons, rebook toggle, refund note, undo toast), request detail side panel, next-call join states (before / 10-min waiting room / live — use "Demo: simulate time"), notifications, floating booking-link pill |
| Availability | Weekly hours editor (add/remove/edit slots, in-use times greyed out), copy-hours popover, unavailable days, booking rules, barter toggle, save + unsaved-changes guard |

## Tech

- React 18 + Vite 5, plain CSS (no UI framework), Google Fonts (Inter/Figtree/DM Sans/Urbanist)
- No backend — all state is client-side, matching the design's interactive states

## Structure

```
src/
  App.jsx          stage routing: auth → website → dashboard
  Auth.jsx         login/sign-up, OTP, profile, reset flows
  Website.jsx      "Here's your website" preview + customiser
  Dashboard.jsx    sidebar, bookings, requests, decline/details, join states
  Availability.jsx weekly hours, unavailable days, booking rules
  styles.css       design tokens (#F6F7F6 panels, #EDF2EC sage, #5B2EE5 violet…)
```

Built by Mehdi Alam for the PurpleMerit Full Stack Developer assignment.
