-- Create storage bucket for vehicle images
INSERT INTO storage.buckets (id, name, public)
VALUES ('vehicle-images', 'vehicle-images', true)
ON CONFLICT (id) DO NOTHING;

COMMIT;

-- Set up storage policies for vehicle images bucket
CREATE POLICY "Public read access for vehicle images"
ON storage.objects FOR SELECT
USING (bucket_id = 'vehicle-images');

COMMIT;

CREATE POLICY "Authenticated users can upload vehicle images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'vehicle-images');

COMMIT;

CREATE POLICY "Authenticated users can update vehicle images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'vehicle-images');

COMMIT;

CREATE POLICY "Authenticated users can delete vehicle images"
ON storage.objects FOR DELETE
USING (bucket_id = 'vehicle-images');

COMMIT;
