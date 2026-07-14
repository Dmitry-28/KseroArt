INSERT INTO settings (set_name, value)
VALUES ('announcement', ' ')
ON CONFLICT (set_name) DO NOTHING;