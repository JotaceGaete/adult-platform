INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'creator-media',
  'creator-media',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "creator_media_public_read" ON storage.objects;
DROP POLICY IF EXISTS "creator_media_auth_insert_own_folder" ON storage.objects;
DROP POLICY IF EXISTS "creator_media_auth_update_own_folder" ON storage.objects;
DROP POLICY IF EXISTS "creator_media_auth_delete_own_folder" ON storage.objects;

CREATE POLICY "creator_media_public_read"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'creator-media');

CREATE POLICY "creator_media_auth_insert_own_folder"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'creator-media'
  AND (storage.foldername(name))[1] = 'creators'
  AND (storage.foldername(name))[2] = auth.uid()::text
);

CREATE POLICY "creator_media_auth_update_own_folder"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'creator-media'
  AND (storage.foldername(name))[1] = 'creators'
  AND (storage.foldername(name))[2] = auth.uid()::text
)
WITH CHECK (
  bucket_id = 'creator-media'
  AND (storage.foldername(name))[1] = 'creators'
  AND (storage.foldername(name))[2] = auth.uid()::text
);

CREATE POLICY "creator_media_auth_delete_own_folder"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'creator-media'
  AND (storage.foldername(name))[1] = 'creators'
  AND (storage.foldername(name))[2] = auth.uid()::text
);
