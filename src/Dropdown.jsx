// import React from 'react'

import { useState } from "react";

const Dropdown = () => {
    const categories=["All","Pudding","Desserts","Drinks"];
    const [open,setOpen]=useState(false);
    const [frst,setFrst]=useState("categories");
    const handle=(n)=>{
        setFrst(n);
        setOpen(false)
    }
  return (
    <div className='bg-pink-100 min-h-screen'>
      <div className='bg-white rounded-2xl flex flex-col items-center justify-center'>
           <button onClick={()=>setOpen(!open)}>{frst}</button> 
           {open&&(
            <div className='flex  flex-col gap-3 p-4'>
            {categories.map((n)=>(
                <button onClick={handle} className='bg-gray-200'>{n}</button>
            ))}
         </div>
           )}
      </div>
    </div>
  )
}

export default Dropdown