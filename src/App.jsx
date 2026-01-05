import { AlignLeft, AlignRight, Bell, Mail, Settings } from "lucide-react";
import React, { use, useEffect, useState } from "react";
import { useMediaQuery } from 'react-responsive'

const App = ()=>{

  const [size,setSize] = useState(280)
  const isTabletOrMobile = useMediaQuery({ query: '(max-width: 1224px)' })

  const handleOpen = () =>{
    setSize(size === 0 ? 280:0)
  }

  useEffect(()=>{
   if(isTabletOrMobile)
   {
    setSize(0)
   }else{
    setSize(280)
   }
  },[isTabletOrMobile])

return(
  <div>
    <aside 
    className="z-[1000] fixed top-0 left-0 h-full bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-600"
    style={{
      width:size,
      transition:'0.3s'
    }}>

    </aside>

    <section 
    className=""
    style={{
      marginLeft:isTabletOrMobile ? 0:size,
      transition:'0.3s'
    }}
    >
    <nav className="sticky top-0 left-0 bg-rose-400 w-full p-4 flex items-center justify-between">
      <button className="hover:bg-rose-500 p-2 rounded" onClick={handleOpen}>
        <AlignLeft className="text-white"/>
      </button>
      
      <div className="flex items-center gap-3">
       <button className="hover:bg-rose-500 p-2 rounded">
        <Bell className="text-white"/>
      </button>

       <button className="hover:bg-rose-500 p-2 rounded">
        <Settings className="text-white"/>
      </button>

       <button className="hover:bg-rose-500 p-2 rounded">
        <Mail className="text-white"/>
      </button>

{
  size > 0 &&  

  <button className="hover:bg-rose-500 p-2 rounded lg:hidden block" onClick={handleOpen}>
        <AlignRight className="text-white"/>
      </button>
}

      
      </div>
    </nav>
    <div className="p-8">
    <h1 className="text-3xl font-bold">My Admin Layout</h1>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae sapiente perspiciatis suscipit corrupti accusamus repellat hic ducimus aliquid. Quas nostrum deleniti possimus quam natus at vel autem fugiat eveniet amet.</p>
      <div className="h-[3000px]">

      </div>
    </div>
    </section>
  </div>
)
}

export default App