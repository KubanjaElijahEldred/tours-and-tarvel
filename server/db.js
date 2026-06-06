import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
let db

export function getDB() {
  if (!db) {
    db = new Database(path.join(__dirname, 'travelgo.db'))
    db.pragma('journal_mode = WAL')
    db.pragma('foreign_keys = ON')
  }
  return db
}

export function initDB() {
  const db = getDB()

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clerk_id TEXT UNIQUE,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      password TEXT,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS destinations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      rating REAL DEFAULT 4.5,
      category TEXT DEFAULT 'Beach',
      duration INTEGER DEFAULT 3,
      nights INTEGER DEFAULT 2,
      color1 TEXT DEFAULT '#1a936f',
      color2 TEXT DEFAULT '#114b36',
      image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      destination_id INTEGER NOT NULL,
      destination TEXT,
      date TEXT NOT NULL,
      guests INTEGER DEFAULT 1,
      notes TEXT,
      amount REAL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (destination_id) REFERENCES destinations(id)
    );

    CREATE TABLE IF NOT EXISTS tours (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      days INTEGER DEFAULT 3,
      rating REAL DEFAULT 4.5,
      color1 TEXT DEFAULT '#0077b6',
      color2 TEXT DEFAULT '#023e8a',
      image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category TEXT DEFAULT 'Gear',
      stock INTEGER DEFAULT 10,
      image TEXT,
      color1 TEXT DEFAULT '#667eea',
      color2 TEXT DEFAULT '#764ba2',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER DEFAULT 1,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_id INTEGER NOT NULL,
      receiver_id INTEGER NOT NULL,
      text TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (sender_id) REFERENCES users(id),
      FOREIGN KEY (receiver_id) REFERENCES users(id)
    );
  `)

  // Seed data
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count
  if (userCount === 0) {
    seedData(db)
  }
}

function seedData(db) {
  const hash = bcrypt.hashSync('password123', 10)

  // Users
  db.prepare('INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)').run('Admin User', 'admin@travelgo.com', '+254700000000', hash, 'admin')
  db.prepare('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)').run('Alice Kamau', 'alice@example.com', '+254711111111', hash)
  db.prepare('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)').run('Bob Ochieng', 'bob@example.com', '+254722222222', hash)
  db.prepare('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)').run('Grace Mwangi', 'grace@example.com', '+254733333333', hash)

  // Destinations
  db.prepare('INSERT INTO destinations (name, location, description, price, rating, category, duration, nights, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Maasai Mara', 'Narok, Kenya', 'Experience the Great Migration and Big Five in the world-famous Maasai Mara National Reserve.', 299, 4.8, 'Safari', 3, 2, '#1a936f', '#114b36', '/images/maasai-mara.jpg')
  db.prepare('INSERT INTO destinations (name, location, description, price, rating, category, duration, nights, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Diani Beach', 'Coast, Kenya', 'White sandy beaches, crystal clear waters, and luxury resorts on the Kenyan coast.', 199, 4.9, 'Beach', 5, 4, '#0077b6', '#023e8a', '/images/diani-beach.jpg')
  db.prepare('INSERT INTO destinations (name, location, description, price, rating, category, duration, nights, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Mt. Kilimanjaro', 'Tanzania', 'Climb Africa\'s highest peak with experienced guides and porters.', 449, 4.7, 'Mountain', 7, 6, '#e63946', '#6b2026', '/images/kilimanjaro.jpg')
  db.prepare('INSERT INTO destinations (name, location, description, price, rating, category, duration, nights, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Lake Nakuru', 'Nakuru, Kenya', 'Famous for flamingos, rhinos, and breathtaking lake views.', 159, 4.6, 'Safari', 2, 1, '#e07c24', '#b45309', '/images/lake.jpg')
  db.prepare('INSERT INTO destinations (name, location, description, price, rating, category, duration, nights, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Zanzibar', 'Tanzania', 'Exotic island paradise with rich history, spice tours, and stunning beaches.', 349, 4.9, 'Beach', 6, 5, '#00b4d8', '#0077b6', '/images/beach.jpg')
  db.prepare('INSERT INTO destinations (name, location, description, price, rating, category, duration, nights, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Nairobi National Park', 'Nairobi, Kenya', 'Wildlife safari just minutes from the city center.', 129, 4.5, 'Safari', 1, 0, '#2d6a4f', '#1b4332', '/images/safari.jpg')

  // Tours
  db.prepare('INSERT INTO tours (name, location, description, price, days, rating, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Kenya Safari Express', 'Nairobi to Maasai Mara', 'Quick 3-day safari covering Nairobi, Maasai Mara, and Lake Nakuru.', 599, 3, 4.7, '#1a936f', '#114b36', '/images/safari.jpg')
  db.prepare('INSERT INTO tours (name, location, description, price, days, rating, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Coastal Beach Retreat', 'Mombasa & Diani', 'Relax and unwind at Kenya\'s finest coastal resorts.', 799, 7, 4.9, '#0077b6', '#023e8a', '/images/beach.jpg')
  db.prepare('INSERT INTO tours (name, location, description, price, days, rating, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Tanzania Adventure', 'Arusha to Zanzibar', 'Epic journey through Serengeti, Ngorongoro, and Zanzibar.', 1499, 10, 4.8, '#e63946', '#6b2026', '/images/kilimanjaro.jpg')
  db.prepare('INSERT INTO tours (name, location, description, price, days, rating, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run('Rift Valley Explorer', 'Great Rift Valley', 'Explore the stunning lakes and landscapes of the Rift Valley.', 399, 4, 4.6, '#e07c24', '#b45309', '/images/mountain.jpg')

  // Products
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Safari Hat', 'Premium wide-brim safari hat for sun protection.', 29.99, 'Gear', 50, '#667eea', '#764ba2', '/images/safari.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Travel Backpack', 'Durable 40L travel backpack with waterproof cover.', 79.99, 'Gear', 30, '#28a745', '#1e7e34', '/images/mountain.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Maasai Beaded Bracelet', 'Handmade authentic Maasai beadwork bracelet.', 14.99, 'Souvenirs', 100, '#FF6B35', '#e55a2b', '/images/maasai-mara.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Kenya Coffee Gift Pack', 'Premium Kenyan coffee beans from the highlands.', 24.99, 'Souvenirs', 40, '#6f42c1', '#553098', '/images/lake.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Travel Journal', 'Hardcover travel journal with map cover.', 12.99, 'Accessories', 80, '#17a2b8', '#138496', '/images/beach.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Binoculars', 'Compact 10x42 binoculars for wildlife viewing.', 89.99, 'Gear', 25, '#dc3545', '#c82333', '/images/kilimanjaro.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('East Africa Guide Book', 'Comprehensive travel guide for East Africa.', 19.99, 'Books', 60, '#fd7e14', '#e96b02', '/images/diani-beach.jpg')
  db.prepare('INSERT INTO products (name, description, price, category, stock, color1, color2, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run('Kikoy Beach Towel', 'Colorful traditional Kikoy woven beach towel.', 34.99, 'Clothing', 45, '#e83e8c', '#d63384', '/images/beach.jpg')

  // Sample bookings
  db.prepare('INSERT INTO bookings (user_id, destination_id, destination, date, guests, amount, status) VALUES (?, ?, ?, ?, ?, ?, ?)').run(2, 2, 'Diani Beach', '2026-06-22', 2, 398, 'pending')
  db.prepare('INSERT INTO bookings (user_id, destination_id, destination, date, guests, amount, status) VALUES (?, ?, ?, ?, ?, ?, ?)').run(2, 1, 'Maasai Mara', '2026-07-15', 4, 1196, 'confirmed')
  db.prepare('INSERT INTO bookings (user_id, destination_id, destination, date, guests, amount, status) VALUES (?, ?, ?, ?, ?, ?, ?)').run(3, 3, 'Mt. Kilimanjaro', '2026-08-01', 1, 449, 'confirmed')

  // Sample messages
  db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(2, 1, 'Hi! I have a question about my booking.')
  db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(1, 2, 'Sure, how can I help you?')
  db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(2, 1, 'Can I change the date for my Maasai Mara trip?')
  db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(1, 2, 'Yes, I can help with that. Let me check availability.')
  db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(2, 3, 'Hi Grace, how was your Kilimanjaro trip?')
  db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(3, 2, 'It was amazing! Highly recommend it.')
}
