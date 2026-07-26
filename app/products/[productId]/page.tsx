export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const productId = (await params).productId;
  return <h1 className="text-3xl">Details about the product {productId}</h1>;
}
