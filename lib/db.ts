import Database from "better-sqlite3"
import path from "path"
import fs from "fs"

// Get database path
const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "database.db")

// Ensure data directory exists
const dataDir = path.dirname(dbPath)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

// Create database connection
let db: Database.Database | null = null

export function getDatabase(): Database.Database {
  if (!db) {
    db = new Database(dbPath)
    db.pragma("journal_mode = WAL") // Enable WAL mode for better concurrency
    db.pragma("foreign_keys = ON") // Enable foreign key constraints
  }
  return db
}

// Initialize database schema
export function initializeDatabase() {
  const db = getDatabase()
  
  // Read and execute schema
  const schemaPath = path.join(process.cwd(), "scripts", "schema.sqlite.sql")
  if (fs.existsSync(schemaPath)) {
    const schema = fs.readFileSync(schemaPath, "utf-8")
    db.exec(schema)
  } else {
    // Create schema inline if file doesn't exist
    createSchema(db)
  }
}

function createSchema(db: Database.Database) {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      wallet_address TEXT UNIQUE NOT NULL,
      internal_balance REAL NOT NULL DEFAULT 0,
      lifetime_wagered REAL NOT NULL DEFAULT 0,
      lifetime_won REAL NOT NULL DEFAULT 0,
      total_score INTEGER NOT NULL DEFAULT 0,
      year_score INTEGER NOT NULL DEFAULT 0,
      referral_code TEXT UNIQUE,
      referred_by_code TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Rounds table
  db.exec(`
    CREATE TABLE IF NOT EXISTS rounds (
      id TEXT PRIMARY KEY,
      vault_id TEXT NOT NULL,
      round_number INTEGER NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'upcoming',
      total_entries REAL NOT NULL DEFAULT 0,
      prize_pool REAL NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Matches table
  db.exec(`
    CREATE TABLE IF NOT EXISTS matches (
      id TEXT PRIMARY KEY,
      round_id TEXT NOT NULL,
      match_number INTEGER NOT NULL,
      team_a TEXT NOT NULL,
      team_b TEXT NOT NULL,
      league TEXT NOT NULL,
      scheduled_time TEXT NOT NULL,
      home_score INTEGER,
      away_score INTEGER,
      status TEXT NOT NULL DEFAULT 'scheduled',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE
    )
  `)

  // Bets table
  db.exec(`
    CREATE TABLE IF NOT EXISTS bets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      round_id TEXT NOT NULL,
      ticket_count INTEGER NOT NULL DEFAULT 1,
      picks TEXT NOT NULL,
      total_cost REAL NOT NULL,
      total_points INTEGER NOT NULL DEFAULT 0,
      total_prize REAL NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE
    )
  `)

  // Prize credits table
  db.exec(`
    CREATE TABLE IF NOT EXISTS prize_credits (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      round_id TEXT NOT NULL,
      bet_id TEXT NOT NULL,
      amount REAL NOT NULL,
      score_tier TEXT NOT NULL,
      ticket_count INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE,
      FOREIGN KEY (bet_id) REFERENCES bets(id) ON DELETE CASCADE
    )
  `)

  // Withdrawals table
  db.exec(`
    CREATE TABLE IF NOT EXISTS withdrawals (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      transaction_hash TEXT,
      requested_at TEXT NOT NULL DEFAULT (datetime('now')),
      processed_at TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `)

  // Referrals table
  db.exec(`
    CREATE TABLE IF NOT EXISTS referrals (
      id TEXT PRIMARY KEY,
      referrer_id TEXT NOT NULL,
      referred_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      bonus_amount REAL NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      qualified_at TEXT,
      paid_at TEXT,
      FOREIGN KEY (referrer_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (referred_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `)

  // Scoring rules table
  db.exec(`
    CREATE TABLE IF NOT EXISTS scoring_rules (
      id TEXT PRIMARY KEY,
      vault_id TEXT NOT NULL,
      exact_score INTEGER NOT NULL DEFAULT 10,
      correct_winner INTEGER NOT NULL DEFAULT 5,
      winner_diff_bonus INTEGER NOT NULL DEFAULT 2,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Prize tiers table
  db.exec(`
    CREATE TABLE IF NOT EXISTS prize_tiers (
      id TEXT PRIMARY KEY,
      vault_id TEXT NOT NULL,
      tier_name TEXT NOT NULL,
      min_points INTEGER NOT NULL,
      max_points INTEGER,
      pool_percentage REAL NOT NULL,
      min_guaranteed REAL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Vaults table
  db.exec(`
    CREATE TABLE IF NOT EXISTS vaults (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      ticket_price REAL NOT NULL DEFAULT 10,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  // Create indexes
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_wallet ON users(wallet_address);
    CREATE INDEX IF NOT EXISTS idx_users_referral_code ON users(referral_code);
    CREATE INDEX IF NOT EXISTS idx_bets_user_id ON bets(user_id);
    CREATE INDEX IF NOT EXISTS idx_bets_round_id ON bets(round_id);
    CREATE INDEX IF NOT EXISTS idx_rounds_vault_id ON rounds(vault_id);
    CREATE INDEX IF NOT EXISTS idx_matches_round_id ON matches(round_id);
    CREATE INDEX IF NOT EXISTS idx_prize_credits_user_id ON prize_credits(user_id);
    CREATE INDEX IF NOT EXISTS idx_prize_credits_round_id ON prize_credits(round_id);
    CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id ON withdrawals(user_id);
    CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_id);
    CREATE INDEX IF NOT EXISTS idx_referrals_referred_id ON referrals(referred_id);
  `)
}

// Initialize on import
if (typeof window === "undefined") {
  initializeDatabase()
}
