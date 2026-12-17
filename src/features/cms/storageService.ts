import { validateImageFile } from '@/features/cms/validation';

export interface UploadedImageResult {
  ok: boolean;
  storagePath?: string;
  publicUrl?: string;
  errorMessage?: string;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.onload = () => {
      const result = String(reader.result ?? '');
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Validates and uploads an image to Neon PostgreSQL `media_assets` via `/api/admin/cms?resource=media`.
 */
export async function uploadProjectImage(
  file: File,
  folder: 'projects' | 'insights' = 'projects',
): Promise<UploadedImageResult> {
  const validationError = validateImageFile(file);
  if (validationError) {
    return { ok: false, errorMessage: validationError };
  }

  if (file.size > 3_500_000) {
    return {
      ok: false,
      errorMessage: 'Image must be 3.5 MB or smaller for direct database storage.',
    };
  }

  try {
    const dataBase64 = await readFileAsBase64(file);
    const response = await fetch('/api/admin/cms?resource=media', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        folder,
        fileName: file.name,
        mimeType: file.type || 'image/jpeg',
        dataBase64,
      }),
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      path?: string;
      url?: string;
      error?: string;
    };

    if (!response.ok || !payload.ok || !payload.url) {
      return {
        ok: false,
        errorMessage: payload.error ?? 'Unable to upload image.',
      };
    }

    return {
      ok: true,
      storagePath: payload.path,
      publicUrl: payload.url,
    };
  } catch (err) {
    return {
      ok: false,
      errorMessage: (err as Error).message || 'Image upload failed.',
    };
  }
}

export async function deleteStorageImage(storagePath: string | null): Promise<void> {
  if (!storagePath) return;
  await fetch(`/api/admin/cms?resource=media&id=${encodeURIComponent(storagePath)}`, {
    method: 'DELETE',
    credentials: 'include',
  }).catch(() => undefined);
}
