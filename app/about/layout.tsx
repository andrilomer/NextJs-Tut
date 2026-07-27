export const metadata={
  title:"bsd things"
}


export default function AboutPageLayout({children}:{children:React.ReactNode}){
  return (
    <>
    <h1 className="text-3xl bg-blue-400">About Page Layout</h1>
    {children}
    </>
  )
}