-- Create function to add lifetime won
CREATE OR REPLACE FUNCTION add_lifetime_won(
  user_id UUID,
  amount DECIMAL(18, 6)
)
RETURNS DECIMAL(18, 6) AS $$
BEGIN
  UPDATE users
  SET lifetime_won = lifetime_won + amount,
      updated_at = NOW()
  WHERE id = user_id;
  
  RETURN (SELECT lifetime_won FROM users WHERE id = user_id);
END;
$$ LANGUAGE plpgsql;

-- Create function to add total score
CREATE OR REPLACE FUNCTION add_total_score(
  user_id UUID,
  points INT
)
RETURNS INT AS $$
BEGIN
  UPDATE users
  SET total_score = total_score + points,
      year_score = year_score + points,
      updated_at = NOW()
  WHERE id = user_id
  AND EXTRACT(YEAR FROM NOW()) = EXTRACT(YEAR FROM updated_at);
  
  RETURN (SELECT total_score FROM users WHERE id = user_id);
END;
$$ LANGUAGE plpgsql;

-- Create function to calculate year score reset
CREATE OR REPLACE FUNCTION reset_year_score_if_needed()
RETURNS TRIGGER AS $$
BEGIN
  IF EXTRACT(YEAR FROM NOW()) > EXTRACT(YEAR FROM NEW.updated_at) THEN
    NEW.year_score := 0;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for year score reset
CREATE TRIGGER reset_year_score_trigger
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION reset_year_score_if_needed();
