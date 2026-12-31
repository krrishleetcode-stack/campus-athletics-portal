# KHELOTSAV – Annual Sports Day 🏆

A website for KHELOTSAV, our annual college sports fest, where batches 2K24, 2K25 and 2K26 compete across 17 events.

## Features

- 3D scroll-to-walk athletics track
- Animated stadium spotlights and speed streaks
- Sections for Overview, Events, Schedule, Standings and Passes
- Register for multiple events at once
- One entry pass and QR code listing all selected events
- No duplicate roll number in the same event
- Registrations saved to Supabase

## Events

| Category | Events |
|---|---|
| Team | Football, Cricket, Volleyball, Table Tennis, Chess, Basketball |
| Individual | 100m, 200m, 400m, 800m, 1500m, Long Jump, Javelin, Discus, Shot Put |
| Relay | 4x100m Relay, 4x400m Relay |

## Built With

HTML, CSS, vanilla JavaScript, Supabase, qrcode-generator, Google Fonts and Netlify

## Project Structure

```
├── index.html            # Main page and site logic
├── style.css             # Main styling
├── live-bg.css           # Background styling
├── live-bg.js            # Background animation
├── registration-qr.png   # QR code linking to the site
├── _redirects            # Opens index.html at the main link
└── README.md
```

## Run Locally

Clone the repository and open `index.html` in a browser. An internet connection is needed for fonts, QR codes and registration.

## Database Setup

For a new Supabase project, run this in the SQL Editor:

```sql
create table registrations (
  pass_id    text not null,
  name       text not null check (char_length(name) <= 80),
  roll       text not null check (char_length(roll) <= 30),
  batch      text not null check (batch in ('2K24','2K25','2K26')),
  event      text not null check (char_length(event) <= 40),
  created_at timestamptz not null default now(),
  primary key (pass_id, event)
);

create unique index one_entry_per_event
on registrations (upper(regexp_replace(roll, '[^a-zA-Z0-9]', '', 'g')), event);

alter table registrations enable row level security;
grant insert on registrations to anon;
create policy "Anyone can register"
  on registrations for insert to anon with check (true);
```

Set `SUPABASE_URL` and `SUPABASE_KEY` in `index.html`. Use only the publishable key, never the secret key.

## Deployment

Connect the repository to Netlify, leave the build command empty and set the publish directory to `.`.

The `_redirects` file contains:

```
/    /index.html    200
```

## Current Limitations

- Roll numbers are not checked against college records.
- There is no organiser page to verify passes at the gate.
