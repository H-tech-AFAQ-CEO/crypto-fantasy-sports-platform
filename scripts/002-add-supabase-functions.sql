-- Create helper function to add balance
CREATE OR REPLACE FUNCTION add_balance(
  user_id UUID,
  amount DECIMAL(18, 6)
)
RETURNS DECIMAL(18, 6) AS $$
BEGIN
  UPDATE users
  SET internal_balance = internal_balance + amount,
      updated_at = NOW()
  WHERE id = user_id;
  
  RETURN (SELECT internal_balance FROM users WHERE id = user_id);
END;
$$ LANGUAGE plpgsql;

-- Create helper function to generate referral code
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TEXT AS $$
DECLARE
  code TEXT;
  unique_code BOOLEAN;
BEGIN
  LOOP
    code := UPPER(SUBSTRING(MD5(RANDOM()::TEXT || CLOCK_TIMESTAMP()::TEXT), 1, 10));
    unique_code := NOT EXISTS(SELECT 1 FROM users WHERE referral_code = code);
    EXIT WHEN unique_code;
  END LOOP;
  RETURN code;
END;
$$ LANGUAGE plpgsql;

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE rounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE prize_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can read their own data" ON users
  FOR SELECT USING (auth.uid()::text = wallet_address);

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid()::text = wallet_address);

-- RLS Policies for bets (public read for transparency, private write)
CREATE POLICY "Bets are publicly readable" ON bets
  FOR SELECT USING (true);

CREATE POLICY "Users can only create bets for themselves" ON bets
  FOR INSERT WITH CHECK (user_id = auth.uid());

-- RLS Policies for prize credits (public read)
CREATE POLICY "Prize credits are publicly readable" ON prize_credits
  FOR SELECT USING (true);

-- RLS Policies for withdrawals (user read own, public read masked)
CREATE POLICY "Withdrawals are publicly readable" ON withdrawals
  FOR SELECT USING (true);

CREATE POLICY "Users can create withdrawal requests" ON withdrawals
  FOR INSERT WITH CHECK (user_id = auth.uid());
