import { useEffect, useState } from "react";

function HeroSection() {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
      title: "Summer Collection",
      subtitle: "Up to 50% OFF",
      description:
        "Discover premium products at unbeatable prices. Shop the latest trends today.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",

      title: "Latest Electronics",
      subtitle: "New Arrivals",
      description:
        "Upgrade your lifestyle with our newest collection of gadgets.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",

      title: "Fashion Sale",
      subtitle: "Limited Time Offer",
      description:
        "Refresh your wardrobe with modern styles and exclusive discounts.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto Slide Every 10 Seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Manual Navigation
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative h-[550px] overflow-hidden">
     
      <img
        src={slides[currentSlide].image}
        alt={slides[currentSlide].title}
        className="absolute inset-0 h-full w-full object-cover transition-all duration-1000"
      />

    
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8">
        <div className="max-w-xl text-white">
          <p className="mb-3 text-lg uppercase tracking-widest text-indigo-300">
            {slides[currentSlide].subtitle}
          </p>

          <h1 className="mb-5 text-5xl font-extrabold leading-tight">
            {slides[currentSlide].title}
          </h1>

          <p className="mb-8 text-lg text-gray-200">
            {slides[currentSlide].description}
          </p>

          <button className="rounded-lg bg-indigo-600 px-8 py-3 font-semibold transition hover:bg-indigo-700">
            Shop Now
          </button>
        </div>
      </div>

   
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-2xl text-white backdrop-blur hover:bg-white/40"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-2xl text-white backdrop-blur hover:bg-white/40"
      >
        ❯
      </button>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 w-3 rounded-full transition ${
              currentSlide === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSection;
