import React, { useState } from 'react'
import Loader from './Loader'

const Modal = ({ originalURL, closeModal }) => {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className="Overlay">
      <div className="Modal">
        {isLoaded && (
          <button className='modal-close' onClick={closeModal}>X</button>
        )}

        {!isLoaded && <Loader/>}

        <img
          src={originalURL}
          alt=""
          onLoad={() => setIsLoaded(true)}   // Когда картинка загрузится
          onError={() => setIsLoaded(true)}  // Если ошибка, тоже показать кнопку
          style={{ display: isLoaded ? 'block' : 'none' }} // Скрываем до загрузки
        />
      </div>
    </div>
  )
}

export default Modal
