
import image from '../assets/images.jpeg';

const Hero = () => {
  return (
    <div className="w-full px-4 py-8 flex justify-center items-center">
      <img
        src={image}
        alt="Hero Image"
        className="w-full max-w-6xl h-[250px] md:h-[400px] object-cover rounded-2xl shadow-lg"
      />
    </div>
  );
};

export default Hero;
