const heroImages = ["batman.png", "superhero.jpg", "superhero2.jpg"];

const selectRandomHeroImage = () => {
  const randomHeroImageIndex = Math.floor(Math.random() * heroImages.length);

  return heroImages[randomHeroImageIndex];
};

export default selectRandomHeroImage;
