-- Seed users
INSERT INTO users (id, full_name, email, role) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Admin User', 'admin@evopack.co.za', 'admin'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Michael Chen', 'michael@evopack.co.za', 'sales'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Jessica Williams', 'jessica@evopack.co.za', 'sales'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Ricardo Santos', 'ricardo@evopack.co.za', 'sales')
ON CONFLICT (email) DO NOTHING;

-- Seed vehicles
INSERT INTO vehicles (id, brand, model, year, price, mileage, fuel_type, transmission, drive_type, body_style, exterior_color, interior_color, engine, power, seats, doors, condition, service_history, previous_owners, warranty, availability_status, image) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', 'BMW', '1 Series', 2021, 450000, 48000, 'Petrol', 'Automatic', 'RWD', 'Hatchback', 'Sapphire Black', 'Black Leather', '2.0L Turbo', '135kW', 5, 5, 'Excellent', 'Full BMW Service History', 1, '12 months', 'Available', '/assets/vehicles/bmw-1-series-black.jpg'),
  ('650e8400-e29b-41d4-a716-446655440002', 'BMW', 'M4 Competition', 2023, 2150000, 4500, 'Petrol', 'Automatic', 'RWD', 'Coupe', 'Brooklyn Grey Metallic', 'Merino Leather', '3.0L Twin-Turbo I6', '375kW', 4, 2, 'As New', 'Full BMW Service History', 0, '24 months', 'Available', '/assets/vehicles/bmw-m4-grey.jpg'),
  ('650e8400-e29b-41d4-a716-446655440003', 'Ferrari', 'SF90 Stradale', 2023, 14500000, 850, 'Hybrid', 'Automatic', 'AWD', 'Coupe', 'Rosso Corsa', 'Black Alcantara', '4.0L V8 + Electric', '735kW', 2, 2, 'As New', 'Full Ferrari Service History', 0, '36 months', 'Available', '/assets/vehicles/ferrari-sf90-red.avif'),
  ('650e8400-e29b-41d4-a716-446655440004', 'BMW', 'M4', 2024, 2350000, 1200, 'Petrol', 'Automatic', 'RWD', 'Coupe', 'Isle of Man Green', 'Cognac Leather', '3.0L Twin-Turbo I6', '375kW', 4, 2, 'As New', 'Full BMW Service History', 0, '24 months', 'Available', NULL),
  ('650e8400-e29b-41d4-a716-446655440005', 'BMW', 'X5', 2020, 1100000, 75000, 'Diesel', 'Automatic', 'AWD', 'SUV', 'Carbon Black', 'Vernasca Leather', '3.0L Diesel', '195kW', 7, 5, 'Very Good', 'Full Service History', 2, '6 months', 'Available', NULL)
ON CONFLICT (id) DO NOTHING;

-- Seed leads
INSERT INTO leads (id, lead_type, source, full_name, email, phone, additional_info, status, assigned_sales_id, vehicle_id, created_at) VALUES
  ('750e8400-e29b-41d4-a716-446655440001', 'private_viewing', 'vehicle_page', 'John Smith', 'john@example.com', '+27 82 123 4567', 'Interested in M4, prefer weekend viewing', 'new', '550e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440002', '2026-01-14T10:30:00Z'),
  ('750e8400-e29b-41d4-a716-446655440002', 'consultation', 'hero_cta', 'Sarah Johnson', 'sarah@example.com', '+27 83 234 5678', 'Looking for high-performance vehicle, budget flexible', 'in_discussion', '550e8400-e29b-41d4-a716-446655440003', '650e8400-e29b-41d4-a716-446655440003', '2026-01-13T14:20:00Z'),
  ('750e8400-e29b-41d4-a716-446655440003', 'private_viewing', 'vehicle_page', 'David Brown', 'david@example.com', '+27 84 345 6789', 'First-time buyer, need guidance', 'new', '550e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440001', '2026-01-14T09:15:00Z'),
  ('750e8400-e29b-41d4-a716-446655440004', 'finance_estimator', 'finance_page', 'Emma Wilson', 'emma@example.com', '+27 81 456 7890', 'Need financing options for X5', 'closed', '550e8400-e29b-41d4-a716-446655440004', '650e8400-e29b-41d4-a716-446655440005', '2026-01-12T16:45:00Z'),
  ('750e8400-e29b-41d4-a716-446655440005', 'private_viewing', 'vehicle_page', 'Michael Davis', 'michael@example.com', '+27 82 567 8901', 'Comparing M4 models', 'in_discussion', '550e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440004', '2026-01-13T11:30:00Z'),
  ('750e8400-e29b-41d4-a716-446655440006', 'lifestyle_interest', 'lifestyle_page', 'Lisa Anderson', 'lisa@example.com', '+27 83 678 9012', 'Interested in track day experiences', 'new', '550e8400-e29b-41d4-a716-446655440003', NULL, '2026-01-14T13:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- Seed finance requests
INSERT INTO finance_requests (id, lead_id, vehicle_price, deposit, term_months, estimated_monthly_payment) VALUES
  ('850e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440004', 1100000, 200000, 60, 18500),
  ('850e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440002', 14500000, 5000000, 72, 165000)
ON CONFLICT (id) DO NOTHING;
