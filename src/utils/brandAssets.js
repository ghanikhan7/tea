const assetModules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
});

function findAsset(patterns) {
  const entries = Object.entries(assetModules);
  for (const pattern of patterns) {
    const match = entries.find(([filePath]) => {
      const fileName = filePath.split('/').pop().toLowerCase();
      return pattern.test(fileName);
    });
    if (match) {
      return match[1];
    }
  }
  return null;
}

export const brandLogo = findAsset([
  /^t-tonic-logo\./,
  /^brand-logo\./,
  /^logo\./,
]);

export const productFront = findAsset([
  /^t-tonic-100g-front\./,
  /^t-tonic-100g\./,
  /^t-tonic-chai-masala.*\./,
  /^chai-masala-100g\./,
  /^product-100g\./,
]);

export const productBack = findAsset([
  /^t-tonic-100g-back\./,
]);

export const productLifestyleHyderabad = findAsset([
  /^t-tonic-hyderabad-charminar\./,
]);

export const productPackaging = productFront;

export const productGallery = [
  productFront
    ? {
        id: 'front',
        label: 'Front Pack',
        src: productFront,
        alt: 'T Tonic Chai Masala 100g front packaging pouch',
        fit: 'contain',
      }
    : null,
  productBack
    ? {
        id: 'back',
        label: 'Back & Blend',
        src: productBack,
        alt: 'T Tonic Chai Masala 100g back pack with ingredients and nutrition details',
        fit: 'contain',
      }
    : null,
  productLifestyleHyderabad
    ? {
        id: 'hyderabad',
        label: 'Hyderabad Heritage',
        src: productLifestyleHyderabad,
        alt: 'T Tonic Chai Masala 100g pouch held in front of Charminar in Hyderabad',
        fit: 'cover',
      }
    : null,
].filter(Boolean);

const fallbackExperience = findAsset([/^lifestyle-experience-pour\./]);

export const lifestyleImages = {
  hero: findAsset([/^lifestyle-hero-chai\./]) || fallbackExperience,
  story: productLifestyleHyderabad || findAsset([/^lifestyle-story-ritual\./]) || fallbackExperience,
  experience: fallbackExperience,
};
