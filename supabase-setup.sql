-- =============================================
-- SUPABASE SETUP FOR WEEK 12 - Real-time Chat
-- =============================================

-- 1. Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  content TEXT NOT NULL,
  sender TEXT NOT NULL
);

-- 2. Enable Row Level Security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 3. Create policy for public access (insert and select)
CREATE POLICY "Allow public inserts" ON messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public selects" ON messages
  FOR SELECT USING (true);

-- =============================================
-- ENABLE REAL-TIME SUBSCRIPTION
-- =============================================
-- Supabase automatically enables realtime for new tables,
-- but make sure the replication is enabled for the messages table.
-- This can be done through the Supabase Dashboard:
-- 1. Database → Replication
-- 2. Find the "messages" table and ensure it's enabled
-- Or run this SQL:
REPLICA IDENTITY ALL;
ALTER PUBLICATION supabase_realtime ADD TABLE messages;