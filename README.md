# KHELOTSAV – Annual Sports Fest 🏆

A responsive website for KHELOTSAV, our annual college sports fest, where batches 2K24, 2K25, and 2K26 compete across 17 events.

## Features

- Event list with filters for Team, Individual and Relay events
- Athlete entry pass form that creates a printable pass with a pass ID
- Scannable QR code containing the pass ID, name, roll number, batch and event
- Batch leaderboard for medals and points
- Schedule section (dates yet to be announced)
- Animated live background
- Mobile-friendly navigation
- Reduced-motion support for the background animation

## Events

| Category | Events |
|---|---|
| Team | Football, Cricket, Volleyball, Table Tennis, Chess, Basketball |
| Individual | 100m, 200m, 400m, 800m, 1500m, Long Jump, Javelin, Discus, Shot Put |
| Relay | 4x100m Relay, 4x400m Relay |

## Built With

- HTML, CSS and vanilla JavaScript
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (loaded from cdnjs)
- Google Fonts: Anton, Syne, Space Grotesk

## Project Structure

```
├── khelotsav_annual_sports_fest.html   # Page content and JavaScript
├── style.css                           # Styling and animations
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Keep the HTML and CSS files in the same folder.
3. Open `khelotsav_annual_sports_fest.html` in a browser.

No installation or build step is needed. An internet connection is required to load the QR library and fonts.

## Current Limitations

- This is a front-end-only project, so registrations are not saved.
- The QR code holds the pass details, but passes cannot be verified as genuine.
- Pass IDs are long random codes, so repeats are extremely unlikely, but they are not checked against a database.
- Leaderboard scores are updated by editing the HTML.
