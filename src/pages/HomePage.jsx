import { useEffect, useState } from 'react'
import Searchbar from '../components/Searchbar'
import ImageGallery from '../components/ImageGallery'
import Modal from '../components/Modal'
import "../App.css"
import axios from "axios"
import Loader from '../components/Loader'
import Pagination from '../components/Pagination'

const HomePage = () => {
    const [images, setImages] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [img, setImg] = useState("");
    const [modal, setModal] = useState(false);
    const [page, setPage] = useState(1);
    const [category, setCategory] = useState("sport")
    const API = `https://pixabay.com/api/?key=28598653-ac578a657988498e7082adc71&q=${search}&image_type=photo&per_page=8&page=${page}&category${category}`



    const handleChangePage = (type) => {
      if (type == "right") {
        setPage(page + 1)
      } else if (type == "left" && page > 1) {
        setPage(page - 1)
      }
    }

    const onSubmit = (value) => {
      setSearch(value)
    }

    const fetchData = async () => {
      setLoading(true)
      const data = await axios.get(API)
      setImages(data.data.hits)
      console.log(data);
      
      setLoading(false)
    }

    useEffect(() => {
     fetchData()     
    }, [search, page])

    const handleClick = (img) => {
      setImg(img)
      setModal(true)
    }

    const closeModal = () => setModal(false)

    console.log();
    
    const styles = {
        backgroundImage: images.length > 0
      ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${images[0].largeImageURL})`
      : "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "40vh",
    transition: "background-image 0.5s ease-in-out",
    color: "#fff", // чтобы текст стал видимым на тёмном фоне

    }

    return (
      <div  className='App'>
        <Searchbar styles={styles} onSubmit={onSubmit}/> 
        {
          loading ? <Loader/> :
           images.length> 0 ?
            <>
              <ImageGallery handleClick={handleClick} images={images}/> 
              <Pagination handleChangePage={handleChangePage} currentPage={page}/>
            </>
            :
          
            <p className='no-data'>Извините, по запросу {search}, ничего не найдено</p>}  
        {modal ? <Modal originalURL={img} closeModal={closeModal}/>: ""}
        
      </div>
    )
  }

  export default HomePage