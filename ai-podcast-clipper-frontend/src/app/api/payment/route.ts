import { NextResponse } from "next/server";
import { Paddle, Environment } from "@paddle/paddle-node-sdk";

const paddle = new Paddle(process.env.PADDLE_SECRET_TOKEN!, {
  environment: Environment.sandbox,
});

const PRICE_IDS = {
  small: "pri_01jzbr17dn9sh8ah54arxgj5xv",
  medium: "pri_01jzbr2bemvf2map5c43q3xnvt",
  large: "pri_01jzbr32razkvx6ebjh8gzj5bf",
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const priceId = searchParams.get("priceId") as keyof typeof PRICE_IDS;

  if (!priceId || !PRICE_IDS[priceId]) {
    return NextResponse.json({ error: "Invalid priceId" }, { status: 400 });
  }

  const txn = await paddle.transactions.create({
    items: [
      {
        quantity: 1,
        price: {
          product: {
            products: PRICE_IDS[priceId],
          },
        },
      },
    ],
  });

  return NextResponse.json({ txn: txn.id });
}
