INSERT INTO prices (name, data) VALUES 
('print', '{
    "bw": {
      "regular": {
        "A5": 0.25,
        "A4": { "up_to_5": 0.50, "from_6": 0.25 },
        "A3": { "up_to_10": 1.00, "from_11": 0.60 }
      },
      "student": {
        "A5": 0.15,
        "A4": 0.20,
        "A3": 0.40
      }
    },
    "color": {
      "regular": {
        "A5": { "low": 0.60, "medium": 0.80, "high": 1.00 },
        "A4": { "low": 0.90, "medium": 1.70, "high": 2.50 },
        "A3": { "low": 2.00, "medium": 4.00, "high": 6.00 }
      }
    }
}'),
('scan', '{
    "A5": 0.50,
    "A4": 0.50,
    "A3": 1.00
}'),
('lamination', '{
    "A6": 2.00,
    "A5": 2.50,
    "A4": 3.50,
    "A3": 7.00
}'),
('binding', '{
    "plastic": [
      { "max": 15, "price": 4.00 }, { "max": 25, "price": 4.50 }, { "max": 50, "price": 5.00 },
      { "max": 100, "price": 5.50 }, { "max": 200, "price": 8.00 }, { "max": 250, "price": 9.50 },
      { "max": 400, "price": 15.00 }
    ],
    "wire": [
      { "max": 15, "price": 5.50 }, { "max": 40, "price": 6.50 }, { "max": 55, "price": 7.50 },
      { "max": 65, "price": 8.50 }, { "max": 80, "price": 9.50 }, { "max": 100, "price": 10.50 },
      { "max": 120, "price": 12.00 }
    ],
    "spiral": [
      { "max": 30, "price": 5.50 }, { "max": 50, "price": 6.50 }, { "max": 70, "price": 7.50 },
      { "max": 90, "price": 8.50 }, { "max": 110, "price": 9.50 }, { "max": 130, "price": 10.00 },
      { "max": 160, "price": 12.00 }, { "max": 200, "price": 13.00 }, { "max": 240, "price": 14.00 },
      { "max": 280, "price": 16.00 }
    ],
    "thermo": [
      { "max": 50, "price": 10.00 }, { "max": 100, "price": 12.00 }, { "max": null, "price": 15.00 }
    ],
    "hardcover": [
      { "max": 100, "price": 15.00 }, { "max": 120, "price": 22.00 }, { "max": 145, "price": 30.00 },
      { "max": 300, "price": 35.00 }
    ],
    "softcover": 15.00
}'),
('other', '{
    "open_own": 8.00,
    "open_other": 15.00
}');
