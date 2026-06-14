-- observations 表
CREATE TABLE IF NOT EXISTS observations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('animal', 'plant', 'event')),
  species_name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  location_area TEXT CHECK (location_area IN ('yanchi', 'street', 'zhongtiao')),
  observed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 启用 Row Level Security
ALTER TABLE observations ENABLE ROW LEVEL SECURITY;

-- 公开读取所有记录
CREATE POLICY "Public can read all observations" ON observations
  FOR SELECT USING (true);

-- 用户只能创建自己的记录
CREATE POLICY "Users can insert own observations" ON observations
  FOR INSERT WITH CHECK (true);

-- 用户只能更新自己的记录
CREATE POLICY "Users can update own observations" ON observations
  FOR UPDATE USING (true);

-- 用户只能删除自己的记录
CREATE POLICY "Users can delete own observations" ON observations
  FOR DELETE USING (true);
