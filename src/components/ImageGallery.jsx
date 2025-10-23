import React from 'react'
import ImageGalleryItem from './ImageGalleryItem'

const ImageGallery = ({images, handleClick}) => {
  console.log(images);
  
  return (
    <ul className='ImageGallery'>
      {images.map((el) => <ImageGalleryItem key={el.id} {...el} handleClick={handleClick}/>)}
    </ul>
  )
}

export default ImageGallery