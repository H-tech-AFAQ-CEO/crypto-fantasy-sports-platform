-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_address TEXT UNIQUE NOT NULL,
  internal_balance DECIMAL(18, 6) NOT NULL DEFAULT 0,
  lifetime_wagered DECIMAL(18, 6) NOT NULL DEFAULT 0,
  lifetime_won DECIMAL(18, 6) NOT NULL DEFAULT 0,
  total_score INT NOT NULL DEFAULT 0,
  year_score INT NOT NULL DEFAULT 0,
  referral_code TEXT UNIQUE,
  referred_by_code TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Rounds table (weekly matches)
CREATE TABLE IF NOT EXISTS rounds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vault_id UUID NOT NULL,
  round_number INT NOT NULL,
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming', -- upcoming, live, completed
  total_entries DECIMAL(18, 6) NOT NULL DEFAULT 0,
  prize_pool DECIMAL(18, 6) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  round_id UUID NOT NULL REFERENCES rounds(id),
  match_number INT NOT NULL,
  team_a TEXT NOT NULL,
  team_b TEXT NOT NULL,
  league TEXT NOT NULL,
  scheduled_time TIMESTAMP NOT NULL,
  home_score INT,
  away_score INT,
  status TEXT NOT NULL DEFAULT 'scheduled', -- scheduled, live, completed
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE
);

-- Bets table
CREATE TABLE IF NOT EXISTS bets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  round_id UUID NOT NULL REFERENCES rounds(id),
  ticket_count INT NOT NULL DEFAULT 1,
  picks JSONB NOT NULL, -- Array of predictions: [{match_id, predicted_home, predicted_away}, ...]
  total_cost DECIMAL(18, 6) NOT NULL,
  total_points INT NOT NULL DEFAULT 0,
  total_prize DECIMAL(18, 6) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active', -- active, settled
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE
);

-- Prize credits table
CREATE TABLE IF NOT EXISTS prize_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  round_id UUID NOT NULL REFERENCES rounds(id),
  bet_id UUID NOT NULL REFERENCES bets(id),
  amount DECIMAL(18, 6) NOT NULL,
  score_tier TEXT NOT NULL, -- jackpot, tier2, tier3, tier4
  ticket_count INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE,
  FOREIGN KEY (bet_id) REFERENCES bets(id) ON DELETE CASCADE
);

-- Withdrawal requests table
CREATE TABLE IF NOT EXISTS withdrawals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  amount DECIMAL(18, 6) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, approved, rejected, completed
  transaction_hash TEXT,
  requested_at TIMESTAMP NOT NULL DEFAULT NOW(),
  processed_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Referrals table
CREATE TABLE IF NOT EXISTS referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES users(id),
  referred_id UUID NOT NULL REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending', -- pending, qualified, paid
  bonus_amount DECIMAL(18, 6) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  qualified_at TIMESTAMP,
  paid_at TIMESTAMP,
  FOREIGN KEY (referrer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (referred_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Scoring rules table
CREATE TABLE IF NOT EXISTS scoring_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vault_id UUID NOT NULL,
  exact_score INT NOT NULL DEFAULT 10,
  correct_winner INT NOT NULL DEFAULT 5,
  winner_diff_bonus INT NOT NULL DEFAULT 2,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Prize tiers table
CREATE TABLE IF NOT EXISTS prize_tiers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vault_id UUID NOT NULL,
  tier_name TEXT NOT NULL,
  min_points INT NOT NULL,
  max_points INT,
  pool_percentage DECIMAL(5, 2) NOT NULL,
  min_guaranteed DECIMAL(18, 6),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Vaults table
CREATE TABLE IF NOT EXISTS vaults (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  ticket_price DECIMAL(18, 6) NOT NULL DEFAULT 10,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create indexes for performance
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
