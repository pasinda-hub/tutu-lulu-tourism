import TourCard from "./TourCard";

const tours = [
  {
    id: 1,
    title: "Mirissa Beach Escape",
    location: "Mirissa, Sri Lanka",
    price: 800,
    photo:
      "https://www.authenticindiatours.com/app/uploads/2022/05/Mirissa-Sri-Lanka-whale-watching-1400x550-c-default.jpg",
  },
  {
    id: 2,
    title: "Kandy Cultural Tour",
    location: "Kandy, Sri Lanka",
    price: 300,
    photo:
      "https://www.ceylonexpeditions.com/medias/destination_places/big/130/kandy-1.jpg",
  },
  {
    id: 3,
    title: "Yala Safari Adventure",
    location: "Yala, Sri Lanka",
    price: 1000,
    photo:
      "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/09/f2/0f/25.jpg",
  },
  {
    id: 4,
    title: "Ella Scenic Tour",
    location: "Ella, Sri Lanka",
    price: 700,
    photo:
      "https://duqjpivknq39s.cloudfront.net/2019/02/800x750-4.jpg",
  },
];

const TourGrid = () => {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 p-6 perspective-1000">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
};

export default TourGrid;