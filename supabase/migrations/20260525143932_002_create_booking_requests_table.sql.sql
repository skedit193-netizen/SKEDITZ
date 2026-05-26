/*
  # Create booking requests table

  1. New Tables
    - `booking_requests`
      - `id` (uuid, primary key)
      - `name` (text, customer name)
      - `email` (text, customer email)
      - `phone` (text, WhatsApp number)
      - `plan_id` (text, selected plan: basic/pro/premium)
      - `project_type` (text, type of video project)
      - `project_details` (text, project description)
      - `deadline` (date, expected deadline)
      - `status` (text, booking status: pending/accepted/rejected/completed)
      - `created_at` (timestamp)
  
  2. Security
    - Enable RLS on `booking_requests` table
    - Add policy for anyone to insert (for booking form submissions)
    - Add policy for authenticated admin to read/update
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  plan_id text NOT NULL CHECK (plan_id IN ('basic', 'pro', 'premium')),
  project_type text,
  project_details text,
  deadline date,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'completed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert booking requests (for the public booking form)
CREATE POLICY "Anyone can submit booking requests"
  ON booking_requests FOR INSERT
  WITH CHECK (true);

-- Allow authenticated users (admin) to read and update booking requests
CREATE POLICY "Authenticated users can read booking requests"
  ON booking_requests FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update booking requests"
  ON booking_requests FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_booking_requests_status ON booking_requests(status);
CREATE INDEX IF NOT EXISTS idx_booking_requests_created_at ON booking_requests(created_at DESC);
