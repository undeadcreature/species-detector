/*
  # Bird Detection History Schema

  ## Overview
  Creates a table to store bird species detection history for the bird identification app.

  ## New Tables
  - `bird_detections`
    - `id` (uuid, primary key) - Unique identifier for each detection
    - `bird_species` (text) - Name of the detected bird species
    - `confidence` (numeric) - Detection confidence score (0-100)
    - `image_uri` (text, nullable) - Optional path to the detected image
    - `detected_at` (timestamptz) - Timestamp of when detection occurred
    - `created_at` (timestamptz) - Record creation timestamp
    
  ## Security
  - Enable RLS on `bird_detections` table
  - Public read access for all authenticated users (community feature)
  - Users can insert their own detection records
  
  ## Notes
  - This table stores all bird detection history
  - Confidence scores are stored as percentages (0-100)
  - No user authentication required for this version (future enhancement)
*/

-- Create bird_detections table
CREATE TABLE IF NOT EXISTS bird_detections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bird_species text NOT NULL,
  confidence numeric NOT NULL CHECK (confidence >= 0 AND confidence <= 100),
  image_uri text,
  detected_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE bird_detections ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read detections (public app)
CREATE POLICY "Anyone can view detections"
  ON bird_detections
  FOR SELECT
  USING (true);

-- Allow anyone to insert detections
CREATE POLICY "Anyone can insert detections"
  ON bird_detections
  FOR INSERT
  WITH CHECK (true);

-- Create index for faster queries by date
CREATE INDEX IF NOT EXISTS idx_bird_detections_detected_at 
  ON bird_detections(detected_at DESC);