/*
  # Initial Authentication Schema

  1. Tables
    - profiles
      - id (uuid, references auth.users)
      - role (text, enum: client, admin, superadmin)
      - created_at (timestamp)
      - last_login (timestamp)
      - is_active (boolean)
      - email (text)
    
    - admin_activity
      - id (uuid)
      - admin_id (uuid, references profiles)
      - action (text)
      - details (jsonb)
      - ip_address (text)
      - location (text)
      - created_at (timestamp)
    
    - client_activity
      - id (uuid)
      - client_id (uuid, references profiles)
      - action (text)
      - ip_address (text)
      - location (text)
      - device_info (jsonb)
      - created_at (timestamp)
    
    - projects
      - id (uuid)
      - client_id (uuid, references profiles)
      - title (text)
      - description (text)
      - status (text)
      - created_at (timestamp)
      - updated_at (timestamp)
    
    - settings
      - id (uuid)
      - key (text)
      - value (jsonb)
      - updated_at (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated access
*/

-- Create custom types
CREATE TYPE user_role AS ENUM ('client', 'admin', 'superadmin');
CREATE TYPE project_status AS ENUM ('pending', 'in_progress', 'delivered');

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'client',
  created_at timestamptz DEFAULT now(),
  last_login timestamptz,
  is_active boolean DEFAULT true,
  email text NOT NULL
);

-- Create admin_activity table
CREATE TABLE IF NOT EXISTS admin_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid REFERENCES profiles ON DELETE CASCADE,
  action text NOT NULL,
  details jsonb DEFAULT '{}',
  ip_address text,
  location text,
  created_at timestamptz DEFAULT now()
);

-- Create client_activity table
CREATE TABLE IF NOT EXISTS client_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES profiles ON DELETE CASCADE,
  action text NOT NULL,
  ip_address text,
  location text,
  device_info jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES profiles ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  status project_status DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Admins can read all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'superadmin'));

CREATE POLICY "Clients can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Admin activity policies
CREATE POLICY "Admins can read all admin activity"
  ON admin_activity FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'superadmin'));

CREATE POLICY "Admins can insert own activity"
  ON admin_activity FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.jwt() ->> 'role' IN ('admin', 'superadmin')
    AND admin_id = auth.uid()
  );

-- Client activity policies
CREATE POLICY "Admins can read all client activity"
  ON client_activity FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'superadmin'));

CREATE POLICY "Clients can read own activity"
  ON client_activity FOR SELECT
  TO authenticated
  USING (client_id = auth.uid());

CREATE POLICY "Clients can insert own activity"
  ON client_activity FOR INSERT
  TO authenticated
  WITH CHECK (client_id = auth.uid());

-- Projects policies
CREATE POLICY "Admins can read all projects"
  ON projects FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'superadmin'));

CREATE POLICY "Clients can read own projects"
  ON projects FOR SELECT
  TO authenticated
  USING (client_id = auth.uid());

CREATE POLICY "Admins can insert and update projects"
  ON projects FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'superadmin'));

-- Settings policies
CREATE POLICY "Only superadmin can manage settings"
  ON settings FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'superadmin');

CREATE POLICY "Authenticated users can read settings"
  ON settings FOR SELECT
  TO authenticated
  USING (true);

-- Insert superadmin
INSERT INTO auth.users (
  email,
  encrypted_password,
  email_confirmed_at,
  role
) VALUES (
  'superadmin@mywebsite.com',
  crypt('S+0+O+H+9+O+M=M%&@', gen_salt('bf')),
  now(),
  'superadmin'
) ON CONFLICT (email) DO NOTHING;

-- Insert initial settings
INSERT INTO settings (key, value) VALUES
  ('welcome_message', '"Welcome to the Client Portal"'),
  ('email_notifications', '{"client_login": true, "project_submission": true}'),
  ('admin_notifications', '{"new_client": true, "login_attempts": true}')
ON CONFLICT (key) DO NOTHING;