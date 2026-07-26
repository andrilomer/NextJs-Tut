"use client"

import { usePathname } from "next/navigation"

export default function NotFound(){
  const pathName=usePathname()
  const productId=pathName.split("/")[2]
  const reviewId=pathName.split("/")[4]
  return (
    <div>
      <h1>The page is not found</h1>
      <h2>The review for the reviewid {reviewId}  for the productid {productId} greater than 1000 is not present </h2>
    </div>
  )
}

//Not Found component does not accept props 
// For getting the path we need to use pathname hook and make it a client component using direactive "use client"