# QA Report — SmartFit MVP v1.2
## First half — Profile + Workout

| ID | Test case | Expected | Actual | Status |
|---|---|---|---|---|
| TC-01 | Profile: valid age/weight/height | Saved ✓ | Saved ✓ | Pass |
| TC-02 | Profile: invalid age (5) | Validation error | Error shown | Pass |
| TC-03 | Generate plan for goal=muscle | Plan with sets/reps | Plan shown | Pass |
| TC-04 | Mark as completed | Session logged | Logged | Pass |

## Second half — Dashboard + Progress

| ID | Test case | Expected | Actual | Status |
|---|---|---|---|---|
| TC-05 | Add steps 8000 | Steps = 8,000 | 8,000 | Pass |
| TC-06 | Progress tab 7-day chart | 7 bars | 7 bars | Pass |
| TC-07 | Reload page → data persists | Data saved | Saved | Pass |
| TC-08 | Progress tab shows stats | Total, avg, min, sessions | Shown | Pass |
<img width="500" height="400" alt="Screenshot 2026-12-17 204206" src="https://github.com/user-attachments/assets/de21c118-e44a-42bf-bb34-2b06e76879f1" />
<img width="500" height="400" alt="Screenshot 2026-12-17 204230" src="https://github.com/user-attachments/assets/32beb075-1eab-4502-8946-385df47cd2ce" />
<img width="500" height="500" alt="Screenshot 2026-12-17 204135" src="https://github.com/user-attachments/assets/8921ff46-0c88-4bd7-8e9a-572ab58ab339" />
<img width="500" height="400" alt="Screenshot 2026-12-17 204152" src="https://github.com/user-attachments/assets/02c2e310-55c7-4d17-ae10-050020de3081" />
