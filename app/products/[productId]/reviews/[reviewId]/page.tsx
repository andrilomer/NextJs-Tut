import { notFound } from "next/navigation";

export default async function ProductReview({
  params,
}: {
  params: Promise<{ reviewId: string; productId: string }>;
}) {

  const reviewId = (await params).reviewId;
  const productId = (await params).productId;
  if(parseInt(reviewId)>1000)notFound()
  return (
    <h1 className="text-3xl">
      Review {reviewId} of product-{productId}{" "}
    </h1>
  );
}
