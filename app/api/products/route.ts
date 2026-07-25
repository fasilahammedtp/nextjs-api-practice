import { NextResponse } from "next/server";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
  },
  {
    id: 2,
    name: "Mouse",
    price: 800,
  },
];

export async function GET() {
  return NextResponse.json(products);
}