// Fake API service for now

const tours = [
  {
    id: "1",
    title: "Sigiriya Rock Fortress",
    price: 120,
    description: "Explore the ancient rock fortress and stunning views."
  },
  {
    id: "2",
    title: "Ella Scenic Train Ride",
    price: 90,
    description: "Enjoy one of the most beautiful train journeys in the world."
  }
];

export const getTourById = async (id) => {
  return tours.find(tour => tour.id === id);
};
