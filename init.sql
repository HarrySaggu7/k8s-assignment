CREATE TABLE sample_data (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  value VARCHAR(100)
);

INSERT INTO sample_data (name, value) VALUES 
('Rohit Sharma', 'Opener'),
('Virat Kohli', 'Batsman'),
('Jasprit Bumrah', 'Bowler'),
('Ravindra Jadeja', 'All-rounder'),
('MS Dhoni', 'Wicketkeeper'),
('Yuvraj Singh', 'Batsman'),
('Harbhajan Singh', 'Bowler'),
('Suresh Raina', 'Batsman'),
('Kedar Jadhav', 'All-rounder'),
('Hardik Pandya', 'All-rounder');
