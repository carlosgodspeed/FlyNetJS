export const flights: {
  id: number;
  image: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  price: string;
  airline: string;
  type: "nacional" | "internacional";
  direct: boolean;
}[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800",
    origin: "São Paulo (GRU)",
    destination: "Rio de Janeiro (GIG)",
    departureDate: "15/02",
    returnDate: "20/02",
    price: "R$ 389",
    airline: "LATAM",
    type: "nacional",
    direct: true,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800",
    origin: "São Paulo (GRU)",
    destination: "Miami (MIA)",
    departureDate: "10/03",
    returnDate: "20/03",
    price: "R$ 2.890",
    airline: "American Airlines",
    type: "internacional",
    direct: false,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800",
    origin: "Rio de Janeiro (GIG)",
    destination: "Salvador (SSA)",
    departureDate: "05/02",
    returnDate: "10/02",
    price: "R$ 449",
    airline: "GOL",
    type: "nacional",
    direct: true,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    origin: "São Paulo (GRU)",
    destination: "Lisboa (LIS)",
    departureDate: "20/04",
    returnDate: "05/05",
    price: "R$ 3.290",
    airline: "TAP Portugal",
    type: "internacional",
    direct: true,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?w=800",
    origin: "Brasília (BSB)",
    destination: "Recife (REC)",
    departureDate: "12/02",
    returnDate: "16/02",
    price: "R$ 520",
    airline: "Azul",
    type: "nacional",
    direct: true,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800",
    origin: "São Paulo (GRU)",
    destination: "Orlando (MCO)",
    departureDate: "01/07",
    returnDate: "15/07",
    price: "R$ 3.590",
    airline: "United Airlines",
    type: "internacional",
    direct: false,
  },
];
