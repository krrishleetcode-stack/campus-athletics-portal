# KHELOTSAV – Annual Sports Fest 🏆

A website for KHELOTSAV, our annual college sports fest, where batches 2K24, 2K25 and 2K26 compete across 17 events.

## Features

- 3D scroll-to-walk athletics track
- Animated stadium spotlights and speed streaks
- Sections for Overview, Events, Schedule, Standings and Passes
- Online registration saved to Supabase
- Entry pass with a random pass ID and QR code
- One registration per roll number for each event

## Built With

HTML, CSS, vanilla JavaScript, Supabase, qrcode-generator, Google Fonts and Netlify

## Project Structure

```
├── khelo.html    # Main page and site logic
├── style.css     # Main styling
├── live-bg.css   # Background styling
├── live-bg.js    # Background animation
├── _redirects    # Opens khelo.html at the main link
└── README.md
```

## Run Locally

Clone the repository and open `khelo.html` in a browser. An internet connection is needed for fonts, QR codes and registration.

## Database Setup

Run this in the Supabase SQL Editor for a new project:

```sql
create table registrations (
  pass_id    text not null,
  name       text not null check (char_length(name) <= 80),
  roll       text not null check (char_length(roll) <= 30),
  batch      text not null check (batch in ('2K24','2K25','2K26')),
  event      text not null check (char_length(event) <= 40),
  created_at timestamptz not null default now(),
  primary key (pass_id, event),
  unique (roll, event)
);

alter table registrations enable row level security;
grant insert on registrations to anon;
create policy "Anyone can register"
  on registrations for insert to anon with check (true);
```

Set `SUPABASE_URL` and `SUPABASE_KEY` in `khelo.html`. Use only the publishable key.

## Deployment

Connect the repository to Netlify, leave the build command empty and set the publish directory to `.`.

The `_redirects` file contains:

```
/    /index.html    200
```

## Current Limitations

- Each registration covers one event.
- Roll numbers are not checked against college records.
- There is no organiser page to verify passes.
