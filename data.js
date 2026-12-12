const PRODUCTS = [
  {
    "slug": "basic-card-pack",
    "name": "Basic Card Pack",
    "description": "A Basic pack from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Pack",
    "unlock_level": 1,
    "license_fee": 0,
    "order_sizes_text": "32 units at Lv. 1 (free). 64 units at Lv. 2 ($50).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 1,
        "cost": 0
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 2,
        "cost": 50
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "rare-card-pack",
    "name": "Rare Card Pack",
    "description": "A Rare pack from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Pack",
    "unlock_level": 5,
    "license_fee": 300,
    "order_sizes_text": "32 units at Lv. 5 ($300). 64 units at Lv. 8 ($500).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 5,
        "cost": 300
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 8,
        "cost": 500
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "epic-card-pack",
    "name": "Epic Card Pack",
    "description": "An Epic pack from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Pack",
    "unlock_level": 12,
    "license_fee": 800,
    "order_sizes_text": "32 units at Lv. 12 ($800). 64 units at Lv. 15 ($900).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 12,
        "cost": 800
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 15,
        "cost": 900
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "legendary-card-pack",
    "name": "Legendary Card Pack",
    "description": "A Legendary pack from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Pack",
    "unlock_level": 20,
    "license_fee": 2000,
    "order_sizes_text": "32 units at Lv. 20 ($2,000). 64 units at Lv. 26 ($2,500).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 20,
        "cost": 2000
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 26,
        "cost": 2500
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "basic-card-box",
    "name": "Basic Card Box",
    "description": "A sealed Basic card box from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Box",
    "unlock_level": 3,
    "license_fee": 150,
    "order_sizes_text": "4 boxes at Lv. 3 ($150). 8 boxes at Lv. 4 ($200).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 3,
        "cost": 150
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 4,
        "cost": 200
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "rare-card-box",
    "name": "Rare Card Box",
    "description": "A sealed Rare card box from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Box",
    "unlock_level": 9,
    "license_fee": 500,
    "order_sizes_text": "4 boxes at Lv. 9 ($500). 8 boxes at Lv. 12 ($650).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 9,
        "cost": 500
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 12,
        "cost": 650
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "epic-card-box",
    "name": "Epic Card Box",
    "description": "A sealed Epic card box from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Box",
    "unlock_level": 16,
    "license_fee": 1200,
    "order_sizes_text": "4 boxes at Lv. 16 ($1,200). 8 boxes at Lv. 19 ($1,500).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 16,
        "cost": 1200
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 19,
        "cost": 1500
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "legendary-card-box",
    "name": "Legendary Card Box",
    "description": "A sealed Legendary card box from the Tetramon Base set.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Card Box",
    "unlock_level": 23,
    "license_fee": 3000,
    "order_sizes_text": "4 boxes at Lv. 23 ($3,000). 8 boxes at Lv. 30 ($3,500).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 23,
        "cost": 3000
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 30,
        "cost": 3500
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "fire-battle-deck",
    "name": "Fire Battle Deck",
    "description": "A Fire-themed battle deck sold as shop stock.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Battle Deck",
    "unlock_level": 9,
    "license_fee": 1000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "earth-battle-deck",
    "name": "Earth Battle Deck",
    "description": "An Earth-themed battle deck sold as shop stock.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Battle Deck",
    "unlock_level": 14,
    "license_fee": 1000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "water-battle-deck",
    "name": "Water Battle Deck",
    "description": "A Water-themed battle deck sold as shop stock.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Battle Deck",
    "unlock_level": 17,
    "license_fee": 1000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "wind-battle-deck",
    "name": "Wind Battle Deck",
    "description": "A Wind-themed battle deck sold as shop stock.",
    "category": "Card Pack",
    "set": "Tetramon Base",
    "product_type": "Battle Deck",
    "unlock_level": 22,
    "license_fee": 1000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "basic-destiny-pack",
    "name": "Basic Destiny Pack",
    "description": "A Basic pack from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Pack",
    "unlock_level": 25,
    "license_fee": 3000,
    "order_sizes_text": "32 units at Lv. 25 ($3,000). 64 units at Lv. 29 ($3,500).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 25,
        "cost": 3000
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 29,
        "cost": 3500
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "rare-destiny-pack",
    "name": "Rare Destiny Pack",
    "description": "A Rare pack from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Pack",
    "unlock_level": 30,
    "license_fee": 4500,
    "order_sizes_text": "32 units at Lv. 30 ($4,500). 64 units at Lv. 35 ($5,000).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 30,
        "cost": 4500
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 35,
        "cost": 5000
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "epic-destiny-pack",
    "name": "Epic Destiny Pack",
    "description": "An Epic pack from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Pack",
    "unlock_level": 40,
    "license_fee": 5500,
    "order_sizes_text": "32 units at Lv. 40 ($5,500). 64 units at Lv. 48 ($6,000).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 40,
        "cost": 5500
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 48,
        "cost": 6000
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "legendary-destiny-pack",
    "name": "Legendary Destiny Pack",
    "description": "A Legendary pack from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Pack",
    "unlock_level": 50,
    "license_fee": 7500,
    "order_sizes_text": "32 units at Lv. 50 ($7,500). 64 units at Lv. 65 ($8,000).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 50,
        "cost": 7500
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 65,
        "cost": 8000
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "basic-destiny-box",
    "name": "Basic Destiny Box",
    "description": "A sealed Basic card box from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Box",
    "unlock_level": 27,
    "license_fee": 4000,
    "order_sizes_text": "4 boxes at Lv. 27 ($4,000). 8 boxes at Lv. 31 ($4,500).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 27,
        "cost": 4000
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 31,
        "cost": 4500
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "rare-destiny-box",
    "name": "Rare Destiny Box",
    "description": "A sealed Rare card box from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Box",
    "unlock_level": 32,
    "license_fee": 5500,
    "order_sizes_text": "4 boxes at Lv. 32 ($5,500). 8 boxes at Lv. 37 ($6,000).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 32,
        "cost": 5500
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 37,
        "cost": 6000
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "epic-destiny-box",
    "name": "Epic Destiny Box",
    "description": "A sealed Epic card box from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Box",
    "unlock_level": 45,
    "license_fee": 6500,
    "order_sizes_text": "4 boxes at Lv. 45 ($6,500). 8 boxes at Lv. 55 ($7,000).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 45,
        "cost": 6500
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 55,
        "cost": 7000
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "legendary-destiny-box",
    "name": "Legendary Destiny Box",
    "description": "A sealed Legendary card box from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Card Box",
    "unlock_level": 60,
    "license_fee": 9000,
    "order_sizes_text": "4 boxes at Lv. 60 ($9,000). 8 boxes at Lv. 70 ($10,000).",
    "order_sizes": [
      {
        "quantity": 4,
        "unit": "boxes",
        "level": 60,
        "cost": 9000
      },
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 70,
        "cost": 10000
      }
    ],
    "rack_and_shelf": 4,
    "wide_shelf": 8
  },
  {
    "slug": "fire-destiny-deck",
    "name": "Fire Destiny Deck",
    "description": "A Fire-themed battle deck from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Battle Deck",
    "unlock_level": 33,
    "license_fee": 5000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "earth-destiny-deck",
    "name": "Earth Destiny Deck",
    "description": "An Earth-themed battle deck from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Battle Deck",
    "unlock_level": 45,
    "license_fee": 5000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "water-destiny-deck",
    "name": "Water Destiny Deck",
    "description": "A Water-themed battle deck from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Battle Deck",
    "unlock_level": 39,
    "license_fee": 5000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "wind-destiny-deck",
    "name": "Wind Destiny Deck",
    "description": "A Wind-themed battle deck from the Destiny set.",
    "category": "Card Pack",
    "set": "Destiny",
    "product_type": "Battle Deck",
    "unlock_level": 50,
    "license_fee": 5000,
    "order_sizes_text": "18 decks.",
    "order_sizes": null,
    "rack_and_shelf": 9,
    "wide_shelf": 15
  },
  {
    "slug": "ascension-card-pack",
    "name": "Ascension Card Pack",
    "description": "A booster pack from the Ascension set.",
    "category": "Card Pack",
    "set": "Ascension",
    "product_type": "Card Pack",
    "unlock_level": 70,
    "license_fee": 10000,
    "order_sizes_text": "32 units at Lv. 70 ($10,000). 64 units at Lv. 85 ($12,000).",
    "order_sizes": [
      {
        "quantity": 32,
        "unit": "units",
        "level": 70,
        "cost": 10000
      },
      {
        "quantity": 64,
        "unit": "units",
        "level": 85,
        "cost": 12000
      }
    ],
    "rack_and_shelf": 32,
    "wide_shelf": 64
  },
  {
    "slug": "card-sleeves-clear",
    "name": "Card Sleeves (Clear)",
    "description": "Clear sleeves for covering and protecting cards.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 2,
    "license_fee": 50,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "card-sleeves-tetramon",
    "name": "Card Sleeves (Tetramon)",
    "description": "Card sleeves with a Tetramon design.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 10,
    "license_fee": 500,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "penny-sleeves",
    "name": "Penny Sleeves",
    "description": "Thin sleeves for storing individual cards.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 10,
    "license_fee": 800,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "card-sleeves-fire",
    "name": "Card Sleeves (Fire)",
    "description": "Fire-themed sleeves for card storage.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 14,
    "license_fee": 800,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "card-sleeves-earth",
    "name": "Card Sleeves (Earth)",
    "description": "Earth-themed sleeves for card storage.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 20,
    "license_fee": 800,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "card-sleeves-water",
    "name": "Card Sleeves (Water)",
    "description": "Water-themed sleeves for card storage.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 25,
    "license_fee": 800,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "card-sleeves-wind",
    "name": "Card Sleeves (Wind)",
    "description": "Wind-themed sleeves for card storage.",
    "category": "Card Accessory",
    "set": "Card Sleeves",
    "product_type": "Card Sleeves",
    "unlock_level": 30,
    "license_fee": 800,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "magnetic-holder",
    "name": "Magnetic Holder",
    "description": "A magnetic case for protecting a card.",
    "category": "Card Accessory",
    "set": "Card Protection",
    "product_type": "Card Protection",
    "unlock_level": 19,
    "license_fee": 2000,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "toploader",
    "name": "Toploader",
    "description": "A rigid plastic sleeve for protecting a card.",
    "category": "Card Accessory",
    "set": "Card Protection",
    "product_type": "Card Protection",
    "unlock_level": 23,
    "license_fee": 2500,
    "order_sizes_text": "32 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "card-preserver",
    "name": "Card Preserver",
    "description": "A semi-rigid holder for protecting a card.",
    "category": "Card Accessory",
    "set": "Card Protection",
    "product_type": "Card Protection",
    "unlock_level": 28,
    "license_fee": 2500,
    "order_sizes_text": "40 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 40
  },
  {
    "slug": "pocket-pages",
    "name": "Pocket Pages",
    "description": "Binder pages with pockets for organizing cards.",
    "category": "Card Accessory",
    "set": "Card Protection",
    "product_type": "Card Protection",
    "unlock_level": 39,
    "license_fee": 5000,
    "order_sizes_text": "8 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "card-holder",
    "name": "Card Holder",
    "description": "A semi-rigid holder for storing and protecting a card.",
    "category": "Card Accessory",
    "set": "Card Protection",
    "product_type": "Card Protection",
    "unlock_level": 44,
    "license_fee": 5000,
    "order_sizes_text": "8 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "deck-box-green",
    "name": "Deck Box Green",
    "description": "A green deck box for storing cards.",
    "category": "Card Accessory",
    "set": "Deck Boxes",
    "product_type": "Deck Boxes",
    "unlock_level": 5,
    "license_fee": 100,
    "order_sizes_text": "8 boxes at Lv. 5 ($100). 16 boxes at Lv. 8 ($200).",
    "order_sizes": [
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 5,
        "cost": 100
      },
      {
        "quantity": 16,
        "unit": "boxes",
        "level": 8,
        "cost": 200
      }
    ],
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "deck-box-red",
    "name": "Deck Box Red",
    "description": "A red deck box for storing cards.",
    "category": "Card Accessory",
    "set": "Deck Boxes",
    "product_type": "Deck Boxes",
    "unlock_level": 5,
    "license_fee": 100,
    "order_sizes_text": "8 boxes at Lv. 5 ($100). 16 boxes at Lv. 8 ($200).",
    "order_sizes": [
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 5,
        "cost": 100
      },
      {
        "quantity": 16,
        "unit": "boxes",
        "level": 8,
        "cost": 200
      }
    ],
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "deck-box-blue",
    "name": "Deck Box Blue",
    "description": "A blue deck box for storing cards.",
    "category": "Card Accessory",
    "set": "Deck Boxes",
    "product_type": "Deck Boxes",
    "unlock_level": 6,
    "license_fee": 100,
    "order_sizes_text": "8 boxes at Lv. 6 ($100). 16 boxes at Lv. 8 ($200).",
    "order_sizes": [
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 6,
        "cost": 100
      },
      {
        "quantity": 16,
        "unit": "boxes",
        "level": 8,
        "cost": 200
      }
    ],
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "deck-box-yellow",
    "name": "Deck Box Yellow",
    "description": "A yellow deck box for storing cards.",
    "category": "Card Accessory",
    "set": "Deck Boxes",
    "product_type": "Deck Boxes",
    "unlock_level": 6,
    "license_fee": 100,
    "order_sizes_text": "8 boxes at Lv. 6 ($100). 16 boxes at Lv. 8 ($200).",
    "order_sizes": [
      {
        "quantity": 8,
        "unit": "boxes",
        "level": 6,
        "cost": 100
      },
      {
        "quantity": 16,
        "unit": "boxes",
        "level": 8,
        "cost": 200
      }
    ],
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "tower-deckbox",
    "name": "Tower Deckbox",
    "description": "A tall deck box for storing cards.",
    "category": "Card Accessory",
    "set": "Deck Boxes",
    "product_type": "Deck Boxes",
    "unlock_level": 14,
    "license_fee": 1500,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "playmat-drilceros",
    "name": "Playmat (Drilceros)",
    "description": "A Drilceros-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 7,
    "license_fee": 500,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-clamigo",
    "name": "Playmat (Clamigo)",
    "description": "A Clamigo-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 13,
    "license_fee": 1000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-lunight",
    "name": "Playmat (Lunight)",
    "description": "A Lunight-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 16,
    "license_fee": 1500,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-wispo",
    "name": "Playmat (Wispo)",
    "description": "A Wispo-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 16,
    "license_fee": 2000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-kyrone",
    "name": "Playmat (Kyrone)",
    "description": "A Kyrone-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 19,
    "license_fee": 1500,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-duel",
    "name": "Playmat (Duel)",
    "description": "A mat designed for Tetramon duels.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 21,
    "license_fee": 2000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-dracunix-lv-26",
    "name": "Playmat (Dracunix)",
    "description": "A Dracunix playmat showing the character against a warm orange and red background.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 26,
    "license_fee": 2000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-gray",
    "name": "Playmat Gray",
    "description": "A gray Ultra PRO playmat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 31,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-green",
    "name": "Playmat Green",
    "description": "A green Ultra PRO playmat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 32,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-purple",
    "name": "Playmat Purple",
    "description": "A purple Ultra PRO playmat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 33,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-yellow",
    "name": "Playmat Yellow",
    "description": "A yellow Ultra PRO playmat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 34,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-the-four-dragons",
    "name": "Playmat (The Four Dragons)",
    "description": "A Four Dragons-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 35,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-drakon",
    "name": "Playmat (Drakon)",
    "description": "A Drakon-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 36,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-gigatronx-evo",
    "name": "Playmat (GigatronX Evo)",
    "description": "A GigatronX Evo-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 38,
    "license_fee": 3000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-fire",
    "name": "Playmat (Fire)",
    "description": "A Fire-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 43,
    "license_fee": 5000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-earth",
    "name": "Playmat (Earth)",
    "description": "An Earth-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 47,
    "license_fee": 5000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-water",
    "name": "Playmat (Water)",
    "description": "A Water-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 52,
    "license_fee": 5000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-wind",
    "name": "Playmat (Wind)",
    "description": "A Wind-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 55,
    "license_fee": 5000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-tetramon",
    "name": "Playmat (Tetramon)",
    "description": "A Tetramon-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 60,
    "license_fee": 7500,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-dracunix-lv-63",
    "name": "Playmat (Dracunix)",
    "description": "A Dracunix playmat with a dark purple close-up and a glowing ring around the character.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 63,
    "license_fee": 10000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-gigatronx",
    "name": "Playmat (GigatronX)",
    "description": "A GigatronX-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 68,
    "license_fee": 12000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-katengu-black",
    "name": "Playmat (Katengu Black)",
    "description": "A black Katengu-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 74,
    "license_fee": 15000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "playmat-katengu-white",
    "name": "Playmat (Katengu White)",
    "description": "A white Katengu-themed mat for tabletop card play.",
    "category": "Card Accessory",
    "set": "Playmats",
    "product_type": "Playmats",
    "unlock_level": 77,
    "license_fee": 15000,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 32
  },
  {
    "slug": "d20-dice-blue",
    "name": "D20 Dice Blue",
    "description": "A blue twenty-sided die for tabletop play.",
    "category": "Card Accessory",
    "set": "Dice",
    "product_type": "Dice",
    "unlock_level": 3,
    "license_fee": 50,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "d20-dice-red",
    "name": "D20 Dice Red",
    "description": "A red twenty-sided die for tabletop play.",
    "category": "Card Accessory",
    "set": "Dice",
    "product_type": "Dice",
    "unlock_level": 3,
    "license_fee": 50,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "d20-dice-black",
    "name": "D20 Dice Black",
    "description": "A black twenty-sided die for tabletop play.",
    "category": "Card Accessory",
    "set": "Dice",
    "product_type": "Dice",
    "unlock_level": 4,
    "license_fee": 50,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "d20-dice-white",
    "name": "D20 Dice White",
    "description": "A white twenty-sided die for tabletop play.",
    "category": "Card Accessory",
    "set": "Dice",
    "product_type": "Dice",
    "unlock_level": 4,
    "license_fee": 50,
    "order_sizes_text": "16 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "collection-book",
    "name": "Collection Book",
    "description": "A book for tracking collected cards.",
    "category": "Card Accessory",
    "set": "Binders & Albums",
    "product_type": "Binders & Albums",
    "unlock_level": 11,
    "license_fee": 1000,
    "order_sizes_text": "4 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "collectors-album",
    "name": "Collectors Album",
    "description": "An album for organizing collected cards.",
    "category": "Card Accessory",
    "set": "Binders & Albums",
    "product_type": "Binders & Albums",
    "unlock_level": 49,
    "license_fee": 8000,
    "order_sizes_text": "4 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "premium-collection-book",
    "name": "Premium Collection Book",
    "description": "A premium book for tracking collected cards.",
    "category": "Card Accessory",
    "set": "Binders & Albums",
    "product_type": "Binders & Albums",
    "unlock_level": 50,
    "license_fee": 10000,
    "order_sizes_text": "4 units.",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": null
  },
  {
    "slug": "pigni-plushie",
    "name": "Pigni Plushie",
    "description": "A plushie of Pigni, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 6,
    "license_fee": 500,
    "order_sizes_text": "12 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 12
  },
  {
    "slug": "nanomite-plushie",
    "name": "Nanomite Plushie",
    "description": "A plushie of Nanomite, an Earth Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 8,
    "license_fee": 700,
    "order_sizes_text": "16 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 16
  },
  {
    "slug": "minstar-plushie",
    "name": "Minstar Plushie",
    "description": "A plushie of Minstar, a Water Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 10,
    "license_fee": 900,
    "order_sizes_text": "24 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 24
  },
  {
    "slug": "nocti-plushie",
    "name": "Nocti Plushie",
    "description": "A plushie of Nocti, a Wind Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 12,
    "license_fee": 1200,
    "order_sizes_text": "6 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 6
  },
  {
    "slug": "toonz-plushie",
    "name": "ToonZ Plushie",
    "description": "A ToonZ plushie sold as a shop collectible.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 12,
    "license_fee": 1200,
    "order_sizes_text": "6 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 12
  },
  {
    "slug": "bonfiox-plushie",
    "name": "Bonfiox Plushie",
    "description": "A plushie of Bonfiox, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 28,
    "license_fee": 3500,
    "order_sizes_text": "8 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "blazoar-plushie",
    "name": "Blazoar Plushie",
    "description": "A plushie of Blazoar, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 55,
    "license_fee": 10000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 4
  },
  {
    "slug": "kingstar-plushie",
    "name": "Kingstar Plushie",
    "description": "A plushie of Kingstar, a Water Tetramon.",
    "category": "Figure/Plushie",
    "set": "Plushies",
    "product_type": "Plushie",
    "unlock_level": 65,
    "license_fee": 5000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 4
  },
  {
    "slug": "burpig-figurine",
    "name": "Burpig Figurine",
    "description": "A figurine of Burpig, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 15,
    "license_fee": 2500,
    "order_sizes_text": "12 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 12
  },
  {
    "slug": "decimite-figurine",
    "name": "Decimite Figurine",
    "description": "A figurine of Decimite, an Earth Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 18,
    "license_fee": 2500,
    "order_sizes_text": "8 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "trickstar-figurine",
    "name": "Trickstar Figurine",
    "description": "A figurine of Trickstar, a Water Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 20,
    "license_fee": 2500,
    "order_sizes_text": "12 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 12
  },
  {
    "slug": "lunight-figurine",
    "name": "Lunight Figurine",
    "description": "A figurine of Lunight, a Wind Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 24,
    "license_fee": 2500,
    "order_sizes_text": "8 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "inferhog-figurine",
    "name": "Inferhog Figurine",
    "description": "A figurine of Inferhog, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 30,
    "license_fee": 5000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 4
  },
  {
    "slug": "meganite-figurine",
    "name": "Meganite Figurine",
    "description": "A figurine of Meganite, an Earth Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 34,
    "license_fee": 5000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 4
  },
  {
    "slug": "princestar-figurine",
    "name": "Princestar Figurine",
    "description": "A figurine of Princestar, a Water Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 42,
    "license_fee": 5000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 4
  },
  {
    "slug": "vampicant-figurine",
    "name": "Vampicant Figurine",
    "description": "A figurine of Vampicant, a Wind Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 50,
    "license_fee": 5000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 4
  },
  {
    "slug": "dracunix-figurine",
    "name": "Dracunix Figurine",
    "description": "A figurine of Dracunix, a Wind Tetramon.",
    "category": "Figure/Plushie",
    "set": "Figurines",
    "product_type": "Figurine",
    "unlock_level": 75,
    "license_fee": 15000,
    "order_sizes_text": "1 unit",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 2
  },
  {
    "slug": "drilceros-action-figure",
    "name": "Drilceros Action Figure",
    "description": "An action figure of Drilceros, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Action Figures",
    "product_type": "Action Figure",
    "unlock_level": 80,
    "license_fee": 20000,
    "order_sizes_text": "4 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 8
  },
  {
    "slug": "giganite-statue",
    "name": "Giganite Statue",
    "description": "A large shop showpiece depicting Giganite, an Earth Tetramon.",
    "category": "Figure/Plushie",
    "set": "Statues",
    "product_type": "Statue",
    "unlock_level": 70,
    "license_fee": 15000,
    "order_sizes_text": "2 units",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 2
  },
  {
    "slug": "evo-blazoar-statue",
    "name": "EVO Blazoar Statue",
    "description": "A large shop showpiece depicting EVO Blazoar, a Fire Tetramon.",
    "category": "Figure/Plushie",
    "set": "Statues",
    "product_type": "Statue",
    "unlock_level": 80,
    "license_fee": 20000,
    "order_sizes_text": "1 unit",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 2
  },
  {
    "slug": "evo-kingstar-statue",
    "name": "EVO Kingstar Statue",
    "description": "A large shop showpiece depicting EVO Kingstar, a Water Tetramon.",
    "category": "Figure/Plushie",
    "set": "Statues",
    "product_type": "Statue",
    "unlock_level": 80,
    "license_fee": 20000,
    "order_sizes_text": "1 unit",
    "order_sizes": null,
    "rack_and_shelf": null,
    "wide_shelf": 2
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = PRODUCTS;
}
