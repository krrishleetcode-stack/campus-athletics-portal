# KHELOTSAV – Annual Sports Fest 🏆

A website for KHELOTSAV, our annual college sports fest, where batches 2K24, 2K25, and 2K26 compete across 17 events. Scrolling walks you down a 3D athletics track.

## Features

- 3D scroll-to-walk experience with a stadium backdrop
- Sections for Overview, Events, Schedule, Standings and Passes
- Online registration saved to a Supabase database
- Entry pass with a random pass ID and a scannable QR code
- One registration per roll number for each event

## Built With

- HTML, CSS, and vanilla JavaScript
- Supabase (database)
- qrcode-generator 1.4.4 (from cdnjs)
- Google Fonts
- Netlify (hosting)

## Project Structure

```
├── index.html   # Page content and JavaScript
├── style.css    # Styling
└── README.md
```

## Run Locally

1. Clone this repository.
2. Open `index.html` in a browser.

An internet connection is needed for fonts, QR codes, and registration.

## Database Setup

Run this in the Supabase SQL Editor:

```sql
create table registrations (
  pass_id    text primary key,
  name       text not null check (char_length(name) <= 80),
  roll       text not null check (char_length(roll) <= 30),
  batch      text not null check (batch in ('2K24','2K25','2K26')),
  event      text not null check (char_length(event) <= 40),
  created_at timestamptz not null default now(),
  unique (roll, event)
);

alter table registrations enable row level security;
grant insert on registrations to anon;
create policy "Anyone can register"
  on registrations for insert to anon with check (true);
```

Then set `SUPABASE_URL` and `SUPABASE_KEY` in `index.html`. Use only the publishable key, never the secret key.

## Deployment

Connect the repository to Netlify, leave the build command empty, and set the publish directory to `.`.

## Current Limitations

- Roll numbers are not checked against college records.
- There is no organiser page to verify passes at the gate.
- Athlete illustrations need `sprinter.png`, `batter.png`, `relay.png` and `footballer.png` beside `index.html`.
