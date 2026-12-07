import { Link } from "react-router-dom";

const TourCard = ({ tour }) => {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl group transition-transform duration-500 hover:scale-105 hover:shadow-3xl perspective-1000">

      {/* Neon Animated Border */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-400/70 animate-pulse pointer-events-none"></div>

      {/* Image Container */}
      <div className="aspect-[4/3] w-full overflow-hidden relative">
        <img
          src={tour.photo}
          alt={tour.title}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />

        {/* Moving Neon Streak */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute h-1 w-full bg-gradient-to-r from-transparent via-blue-400/60 to-transparent animate-neon-streak top-1/4"></div>
          <div className="absolute h-1 w-full bg-gradient-to-r from-transparent via-pink-400/60 to-transparent animate-neon-streak animation-delay-200 top-1/2"></div>
          <div className="absolute h-1 w-full bg-gradient-to-r from-transparent via-purple-400/60 to-transparent animate-neon-streak animation-delay-400 top-3/4"></div>
        </div>

        {/* Top Title Overlay */}
        <div className="absolute top-0 left-0 w-full p-4 bg-black/40 backdrop-blur-sm text-white rounded-b-xl">
          <h3 className="text-xl font-bold tracking-wide drop-shadow-lg">
            {tour.title}
          </h3>
          <p className="text-sm text-blue-400 font-semibold">{tour.location}</p>
        </div>

        {/* Bottom Description + Price + Button */}
        <div className="absolute bottom-0 left-0 w-full p-5 bg-black/50 backdrop-blur-md text-white rounded-t-xl">
          <p className="text-sm text-gray-200 line-clamp-3 drop-shadow-md">
            Embark on an unforgettable journey exploring <span className="text-blue-400 font-semibold">{tour.location}</span>. Adventure, culture, and breathtaking views await!
          </p>

          <div className="flex items-center justify-between mt-4">
            <span className="text-xl font-semibold text-yellow-400 drop-shadow-md">
              ${tour.price}
            </span>

            <Link
              to={`/tours/${tour.id}`}
              className="px-5 py-2 bg-blue-500 rounded-full text-sm font-medium uppercase tracking-wide shadow-lg hover:scale-110 hover:shadow-blue-400/50 transition-all duration-500 animate-pulse"
            >
              Explore
            </Link>
          </div>
        </div>
      </div>

      {/* Neon Streak Animation CSS */}
      <style>
        {`
          @keyframes neon-streak {
            0% { transform: translateX(-100%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateX(100%); opacity: 0; }
          }
          .animate-neon-streak {
            animation: neon-streak 3s linear infinite;
          }
          .animation-delay-200 { animation-delay: 0.2s; }
          .animation-delay-400 { animation-delay: 0.4s; }
        `}
      </style>
    </div>
  );
};

export default TourCard;