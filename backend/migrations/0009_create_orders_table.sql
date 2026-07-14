CREATE TABLE orders (
    id SERIAL PRIMARY KEY,

    client_name VARCHAR(100) NOT NULL,
    client_secondname VARCHAR(100) NOT NULL,
    client_phone VARCHAR(30) NOT NULL,

    print_type VARCHAR(10) NOT NULL CHECK (print_type IN ('bw', 'color')),

    paper_format VARCHAR(5) NOT NULL CHECK (paper_format IN ('A5', 'A4', 'A3')),

    copies INTEGER NOT NULL CHECK (copies > 0),

    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,

    comment TEXT,

    status VARCHAR(20) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'ready', 'picked_up')),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);