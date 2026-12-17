import { getSupabaseClient } from '@/lib/supabase/client';
import { validateImageFile } from './validation';

const STORAGE_BUCKET = 'sakric-media';

export interface UploadedImageResult {
  ok: boolean;
  publicUrl?: string;
  storagePath?: string;
  errorMessage?: string;
}

/**
 * Uploads a validated architectural image to Supabase Storage (`sakric-media` bucket)
 * under an organized folder prefix and returns its public URL + object path.
 */
export async function uploadProjectImage(
  file: File,
  folder = 'projects',
): Promise<UploadedImageResult> {
  const validationError = validateImageFile(file);
  if (validationError) {
    return { ok: false, errorMessage: validationError };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorMessage: 'Supabase is not configured.' };
  }

  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'webp';
  const safeBase = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 40);
  const objectPath = `${folder}/${Date.now()}-${safeBase}.${ext}`;

  const { error: uploadError } = await client.storage
    .from(STORAGE_BUCKET)
    .upload(objectPath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    return { ok: false, errorMessage: uploadError.message };
  }

  const { data } = client.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
  return {
    ok: true,
    publicUrl: data.publicUrl,
    storagePath: objectPath,
  };
}

/**
 * Removes an image object from Supabase Storage when replacing or deleting a project.
 */
export async function deleteStorageImage(storagePath: string | null | undefined): Promise<void> {
  if (!storagePath) return;
  const client = getSupabaseClient();
  if (!client) return;

  await client.storage.from(STORAGE_BUCKET).remove([storagePath]);
}
