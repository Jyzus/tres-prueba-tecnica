import clsx from "clsx";
import { useRef, useState } from "react";

type TImageStack = {
  img: string;
  name: string;
  description: string;
  country: string;
};

function App() {
  const imageStack: TImageStack[] = [
    {
      img: "https://devloop01.github.io/voyage-slider/images/chamonix.jpg",
      name: "Chamonix",
      description: "Let your dreams come true",
      country: "France",
    },
    {
      img: "https://devloop01.github.io/voyage-slider/images/scotland-mountains.jpg",
      name: "HIGHLANDS",
      description: "The mountains are calling",
      country: "Scotland",
    },
    {
      img: "https://devloop01.github.io/voyage-slider/images/machu-pichu.jpg",
      name: "Machu Picchu",
      description: "Maravilla del Perú",
      country: "Perú",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % imageStack.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageStack.length - 1 : prev - 1));
  };

  const prevIndex = (currentIndex - 1 + imageStack.length) % imageStack.length;
  const nextIndex = (currentIndex + 1) % imageStack.length;

  const imageSelected = imageStack[currentIndex];
  const prevImage = imageStack[prevIndex];
  const nextImage = imageStack[nextIndex];

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const rotateX = (y / height - 0.5) * -20;
    const rotateY = (x / width - 0.5) * 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="h-screen w-screen relative flex items-center justify-center">
      {/* Imagen de fondo */}
      <div className="absolute h-full w-full -z-20">
        {/* Fondo con la imagen */}
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm"
          style={{ backgroundImage: `url("${imageSelected.img}")` }}
        />

        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Card con opcioness */}
      <div className="relative h-[80%] w-[80%] flex items-center justify-center">
        {/* Card central */}
        <div
          ref={cardRef}
          className="relative h-full w-[350px] bg-red-300 transition-transform duration-200 ease-out"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={imageSelected.img}
            alt="imagen central"
            className="absolute top-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute top-1/2 -left-4 text-white">
            <p className="font-black text-4xl uppercase">
              {imageSelected.name}
            </p>
            <p className="font-bold text-2xl ml-4 uppercase my-2">
              {imageSelected.country}
            </p>
            <span className="font-medium ml-2">
              {imageSelected.description}
            </span>
          </div>
        </div>

        {/* Cards laterales */}
        <div
          className="absolute left-[20%] top-1/2 -translate-y-1/2 w-72 h-[80%] -z-10 bg-center bg-cover blur-xs"
          style={{ backgroundImage: `url("${prevImage.img}")` }}
        ></div>

        <div
          className={clsx(
            "absolute right-[20%] top-1/2 -translate-y-1/2 w-72 h-[80%] -z-10 bg-center bg-cover blur-xs"
          )}
          style={{ backgroundImage: `url("${nextImage.img}")` }}
        ></div>
      </div>

      {/* Controladores */}
      <div className="absolute top-1/2 w-full px-32 flex items-center justify-between">
        <button onClick={handleNext}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            fill="white"
            className="bi bi-chevron-compact-left"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M9.224 1.553a.5.5 0 0 1 .223.67L6.56 8l2.888 5.776a.5.5 0 1 1-.894.448l-3-6a.5.5 0 0 1 0-.448l3-6a.5.5 0 0 1 .67-.223"
            />
          </svg>
        </button>
        <button onClick={handlePrev}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            fill="white"
            className="bi bi-chevron-compact-right"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M6.776 1.553a.5.5 0 0 1 .671.223l3 6a.5.5 0 0 1 0 .448l-3 6a.5.5 0 1 1-.894-.448L9.44 8 6.553 2.224a.5.5 0 0 1 .223-.671"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;
