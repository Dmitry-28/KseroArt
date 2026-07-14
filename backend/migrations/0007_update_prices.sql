UPDATE prices
SET data = '{
  "bw": {
    "regular": {
      "A5": [
        { "max": null, "price": 0.25 }
      ],
      "A4": [
        { "max": 5, "price": 0.50 },
        { "max": null, "price": 0.25 }
      ],
      "A3": [
        { "max": 10, "price": 1.00 },
        { "max": null, "price": 0.60 }
      ]
    },
    "student": {
      "A5": [
        { "max": null, "price": 0.15 }
      ],
      "A4": [
        { "max": null, "price": 0.20 }
      ],
      "A3": [
        { "max": null, "price": 0.40 }
      ]
    }
  },
  "color": {
    "regular": {
      "A5": {
        "low": 0.60,
        "medium": 0.80,
        "high": 1.00
      },
      "A4": {
        "low": 0.90,
        "medium": 1.70,
        "high": 2.50
      },
      "A3": {
        "low": 2.00,
        "medium": 4.00,
        "high": 6.00
      }
    }
  }
}'::jsonb
WHERE name = 'print';