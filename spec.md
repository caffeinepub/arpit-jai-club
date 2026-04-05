# ARPIT JAI CLUB

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Landing/unlock page with key input field
- Big/Small prediction page (unlocked via key)
- Admin panel (password: CODEXARPIT)
- Key generation system (3 days, 7 days, 1 month durations)
- 1-minute cooldown per user per prediction
- Randomly generated access keys from admin panel
- Register button linking to https://www.jaiclub03.com/#/register?invitationCode=34115571835 labeled "REGISTER AND DEPOSIT 200rs TO GET KEY"
- Telegram button linking to https://t.me/arpitsingh9950 with pre-filled message "I AM ALREADY REGISTERED AND DEPOSIT GIVE ME MY KEY FAST 😋"
- Credits section at bottom showing "Adarsh"
- 3D/premium visual design with dark theme

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)
- Store generated keys with expiry (3 days / 7 days / 1 month)
- Admin authentication with hardcoded password "CODEXARPIT"
- Key validation endpoint: check if key is valid and not expired
- Prediction endpoint: returns random Big/Small, enforces 1-minute cooldown per session
- Key generation: admin can generate random alphanumeric keys with chosen duration
- Store used prediction timestamps per key session

### Frontend
- **Unlock Page**: Key input + validate button. Below: Register button + Telegram button. Credits at bottom.
- **Prediction Page**: Show current prediction (Big/Small), predict button with 1-min cooldown timer, visual 3D-style animated result display
- **Admin Panel**: Password gate (CODEXARPIT), key generation UI (choose duration: 3d/7d/1m), display generated keys list with expiry
- Premium dark 3D design with glowing effects, animated backgrounds, glassmorphism
