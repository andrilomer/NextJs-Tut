export default async function Docs({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const arrOfSlugs = (await params).slug;
  if(!arrOfSlugs)return <h1>Docs Homepage</h1>
  return (
    <div>
      <ol>
      {arrOfSlugs.map((slug) => {
        return <li key={slug}>{slug}</li>;
      })}
      </ol>
    </div>
  );
}
