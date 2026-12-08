export function getOptimizedPhotoUrl(url: string, width = 400): string {
  if (!url) return '';
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_fill,g_face/`);
  }
  return url;
}