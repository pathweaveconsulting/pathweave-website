CREATE TABLE IF NOT EXISTS contact_clicks (
  day TEXT NOT NULL,
  section TEXT NOT NULL,
  channel TEXT NOT NULL,
  clicks INTEGER NOT NULL CHECK (clicks > 0),
  PRIMARY KEY (day, section, channel)
);
