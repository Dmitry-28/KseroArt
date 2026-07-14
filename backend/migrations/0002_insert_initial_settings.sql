INSERT INTO settings (set_name, value) VALUES 
('phone', '52 521 46 65'),
('address', 'pl. Józefa Weyssenhoffa 7'),
('email', 'biuro@kseroart.bydgoszcz.pl'),
('working_hours', 'pn-pt 8:30-16:30 / sb 9:00-12:00'),
('password_for_admin', '123456')
ON CONFLICT (set_name) DO NOTHING;