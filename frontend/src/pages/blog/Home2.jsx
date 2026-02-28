import axios from 'axios'
import React, { useEffect, useState } from 'react'
 
import { Link } from 'react-router-dom'
import '../css/styles2.css'
import moment from 'moment'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Side from '../../components/Side'
import Paginate from '../../components/blog/Paginate'
import Header from '../../components/blog/BlogHeader'
import BlogHeader from '../../components/BlogHeader'
import 'bootstrap/dist/js/bootstrap.bundle'
function Home2() {
    const [data, setData] = useState([]) 
    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    useEffect(() => {
        axios.get(`http://localhost:8080/poste?page=${page}&limit=4`)
            .then(response => {
                setData(response.data.data)
                setTotalPage(response.data.totalPages)
                console.log(response.data)
            })
    }, [page])

    
    
    return (
        <>
            <div className="section">

                <div className="navbar">
                   <Navbar/>
                   
                </div>
                {/* <header> */}
                    <BlogHeader/>
                {/* </header> */}
                <div className="container">
                    <div className="side">
                        <Side/>
                    </div>
                    <div className="main">

                        {
                            data.map((poste, index) => (
                                <div key={index}>

                                    <h2>{poste.titre}</h2>
                                    <h5> Published,{moment(poste.date_poste).format('DD MM YYYY hh:mm:ss')}</h5>

                                    <img className="img-thumbnail" style={{ width: '500px', height: '300px' }} src={`http://localhost:8080/images/${poste.image}`} alt="" srcset="" />

                                    <p>{poste.contenu.substring(0, 290) + ' ...'}  <Link   to={`/singles/${poste.id}`}>Voir plus</Link>
                                    </p>
                                </div>

                            ))
                        }
                         <div className="mt-3 mb-4">
                        <Paginate 
                        currentPage={page}
                        totalPages={totalPage}
                        onPageChange={(newPage)=>setPage(newPage)}
                        />
                        </div>
                       
                    </div>
                </div>

                <Footer/>
            </div>
        </>
    )
}

export default Home2

