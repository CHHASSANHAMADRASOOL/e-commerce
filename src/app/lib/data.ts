export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Headphones",
    price: 199,
    image: "https://i5.walmartimages.com/asr/ad78c0bb-180b-4df3-9a1f-dbad547a818d_1.5ee3a5db8e981ed584153d5d9562005e.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 299,
    image: "https://m.media-amazon.com/images/I/610tI1TIfTL.jpg"
  }
];
