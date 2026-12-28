CREATE TABLE IF NOT EXISTS event_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT INTO event_settings (key, value)
VALUES ('show_prizes_date', '2027-04-11'),
       ('show_prizes_time', '17h')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
