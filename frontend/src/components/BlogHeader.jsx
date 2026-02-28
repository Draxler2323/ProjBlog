import React from 'react'
import  IMAG1 from '../assets/image/bgaz.png'
import  IMAG2 from '../assets/image/1.jpg'
import  IMAG3 from '../assets/image/2.jpg'
function BlogHeader() {
  return (
    
    <div >
        <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
            <div className="carousel-item active" data-bs-interval="10000">
            <img src={IMAG1} style={{width:"100%",height:"600px"}} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item" data-bs-interval="2000">
            <img src={IMAG2} style={{width:"100%",height:"600px"}} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item">
            <img src={IMAG3} style={{width:"100%",height:"600px"}} className="d-block w-100" alt="..."/>
            </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
        </button>
    </div>
    </div>
  )
}

export default BlogHeader
