export interface ImageSrcSet {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
}

export interface ImageConfig {
  width: number;
  height: number;
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
}

export function generateSrcSet(
  imagePath: string,
  alt: string,
  config: ImageConfig = { width: 800, height: 600, quality: 85 }
): ImageSrcSet {
  const { width, height, quality = 85 } = config;

  // Generate responsive sizes for different breakpoints
  const sizes = [
    { width: Math.round(width * 0.5), height: Math.round(height * 0.5), descriptor: '320w' },
    { width: Math.round(width * 0.75), height: Math.round(height * 0.75), descriptor: '640w' },
    { width: width, height: height, descriptor: '768w' },
    { width: Math.round(width * 1.25), height: Math.round(height * 1.25), descriptor: '1024w' },
    { width: Math.round(width * 1.5), height: Math.round(height * 1.5), descriptor: '1280w' },
    { width: Math.round(width * 2), height: Math.round(height * 2), descriptor: '1440w' },
  ];

  // Generate srcSet with WebP primary and JPEG fallback
  const webpSrcSet = sizes
    .map(({ width: w, descriptor }) => `${imagePath}?w=${w}&q=${quality}&fm=webp ${descriptor}`)
    .join(', ');

  const jpegSrcSet = sizes
    .map(({ width: w, descriptor }) => `${imagePath}?w=${w}&q=${quality}&fm=jpeg ${descriptor}`)
    .join(', ');

  // Combine WebP and JPEG srcSets
  const combinedSrcSet = `${webpSrcSet}, ${jpegSrcSet}`;

  // Generate sizes attribute for responsive images
  const sizesAttr = '(max-width: 320px) 320px, (max-width: 640px) 640px, (max-width: 768px) 768px, (max-width: 1024px) 1024px, (max-width: 1280px) 1280px, 1440px';

  return {
    src: `${imagePath}?w=${width}&q=${quality}&fm=webp`,
    srcSet: combinedSrcSet,
    sizes: sizesAttr,
    width,
    height,
    alt,
  };
}

export function determineWebPFallback(imagePath: string): { webp: string; fallback: string } {
  const basePath = imagePath.replace(/\.(jpg|jpeg|png|webp)$/i, '');
  const extension = imagePath.match(/\.(jpg|jpeg|png|webp)$/i)?.[1]?.toLowerCase();

  let fallbackExtension = 'jpeg';
  if (extension === 'png') {
    fallbackExtension = 'png';
  } else if (extension === 'jpg' || extension === 'jpeg') {
    fallbackExtension = 'jpeg';
  }

  return {
    webp: `${basePath}.webp`,
    fallback: `${basePath}.${fallbackExtension}`,
  };
}

export function getImageDimensions(imagePath: string): Promise<{ width: number; height: number }> {
  // In a real implementation, this would use a library like sharp or probe-image-size
  // For now, return default dimensions based on common image types
  return new Promise((resolve) => {
    // Simulate async operation
    setTimeout(() => {
      // Default dimensions for different image types
      if (imagePath.includes('hero') || imagePath.includes('featured')) {
        resolve({ width: 1200, height: 800 });
      } else if (imagePath.includes('card') || imagePath.includes('thumb')) {
        resolve({ width: 400, height: 300 });
      } else if (imagePath.includes('author') || imagePath.includes('profile')) {
        resolve({ width: 200, height: 200 });
      } else {
        resolve({ width: 800, height: 600 });
      }
    }, 0);
  });
}

export function optimizeImageForSocial(imagePath: string, platform: 'facebook' | 'twitter' | 'instagram' | 'pinterest'): ImageConfig {
  const configs = {
    facebook: { width: 1200, height: 630, quality: 90 },
    twitter: { width: 1200, height: 675, quality: 90 },
    instagram: { width: 1080, height: 1080, quality: 90 },
    pinterest: { width: 1000, height: 1500, quality: 90 },
  };

  return configs[platform];
}

export function generateResponsiveImageProps(
  imagePath: string,
  alt: string,
  sizes: string = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
): ImageSrcSet {
  return generateSrcSet(imagePath, alt, { width: 800, height: 600 });
}

export function getPlaceholderImage(width: number, height: number, text?: string): string {
  // Generate a placeholder image URL (could use a service like placeholder.com or generate inline)
  const bgColor = 'f3f4f6';
  const textColor = '6b7280';
  const defaultText = `${width}x${height}`;

  return `data:image/svg+xml,%3Csvg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="100%25" height="100%25" fill="%23${bgColor}"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial, sans-serif" font-size="16" fill="%23${textColor}" text-anchor="middle" dy=".3em"%3E${text || defaultText}%3C/text%3E%3C/svg%3E`;
}

export function preloadCriticalImages(imagePaths: string[]): string[] {
  // Return link preload tags for critical images
  return imagePaths.map((path) => `<link rel="preload" as="image" href="${path}">`);
}