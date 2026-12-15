/** Longest side, in pixels, of the copy of the photo kept with the cart line. */
const THUMBNAIL_SIDE = 480;

/**
 * §REQ:CRRL-CRNC-PRSN-BCS-020 Small JPEG copy of the photo (data URL) to show on the cart line and keep in the browser storage:
 * the original file, up to 10 MB, would not fit. Returns undefined when the browser cannot read the image.
 */
export async function photoThumbnail(file: Blob): Promise<string | undefined> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, THUMBNAIL_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL('image/jpeg', 0.8);
  } catch {
    return undefined;
  }
}
