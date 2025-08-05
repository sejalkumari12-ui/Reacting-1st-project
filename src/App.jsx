  import React, { useState } from 'react';
  import Card from './components/Card';
  import Navbar from './components/Navbar';
  
  function App() {
    const data=[
      {image:"https://i.pinimg.com/736x/3f/05/31/3f0531e27c84bce4567dd281facb08e1.jpg" , name:"Krishnashtakam" , artist:"Rohan Ajani", added:false},
      {image:"https://i.pinimg.com/736x/c7/0c/24/c70c242e24b9341347da3c8ef731c6d6.jpg" , name:"Shivashtakam" , artist:"Shankaracharya", added:false},
      {image:"https://i.pinimg.com/736x/57/f0/d0/57f0d00dda664817c61c12ee29bc3fa8.jpg" , name:"Hanuman Chalisa" , artist:"Tulshidas", added:false},
      
    ];

    const[songData ,setSongData]=useState(data);
    const handleClick = (index)=>{
    setSongData((prev)=>{
     return prev.map((item,itemindex)=>{
      if(itemindex===index) return{...item , added: !item.added};
      return item;

      })
    })

    }

    return (
      <div>
        <div className='w-full h-screen bg-zinc-300  '>
             <Navbar data={songData} />
             <div className='px-20 flex flex-wrap gap-20 mt-10'>
                {songData.map((obj,index)=>(
                  <Card data={obj} handleClick={handleClick} index={index} key={index}/>
                ))}
                  
             </div>
           
  

         </div>
           </div>
    )
  }
  
  export default App
  