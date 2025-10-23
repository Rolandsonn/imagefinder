import React, { useRef, useState } from 'react'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";

const CATEGORIES = ["backgrounds",
"fashion",
"nature",
"science",
"education",
"feelings",
"health",
"people",
"religion",
"places",
"animals",
"industry",
"computer",
"food",
"sports",
"transportation",
"travel",
"buildings",
"business",
"music"
]

const SelectCategory = ({onSubmit}) => {
  const refList = useRef()
  const handleLeft = () => {
    refList.current.scrollBy({ left: -200, behavior: "smooth" });
    console.log( refList.current.scrollLeft  );
    
  }
  const handleRight = () => {
    refList.current.scrollBy({ left: 200, behavior: "smooth" });
  }

  const handleClick = (event) => {
    if (event.target !== event.currentTarget) {
      onSubmit(event.target.textContent)
    }
  }

  return (
    <div className='select-category'>
    <button onClick={handleLeft} className='btn'>
        <MdKeyboardArrowLeft size={30} color='#fff'/>
      </button>
 
      <ul onClick={handleClick} ref={refList} className='category-list'>
          {CATEGORIES.map((el) => <button key={el}>{el}</button>)}
      </ul>
      <button onClick={handleRight} className='btn'>
        <MdKeyboardArrowRight size={30} color='#fff'/>
      </button>
    </div>
  )
}

export default SelectCategory