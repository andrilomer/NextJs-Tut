"use client"

import { useState } from "react"

export default function Counter(){
  const [count,setCount]=useState(0)


  return (
    <>
    <h1>{count}</h1>
    <button onClick={() => setCount(count + 1)} className="bg-red-400 border-amber-300 rounded-3xl" >Increment</button>
    </>
  )
}