CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
);

INSERT INTO items (title) VALUES
  ('การบ้านวิชาศิลปะ'),
  ('การบ้านวิชาดนตรี'),
  ('การบ้านวิชาเกษตรกรรม');
