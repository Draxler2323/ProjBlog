import axios from 'axios'
import React, { useEffect, useState } from 'react'
 
import { Link, useParams } from 'react-router-dom'
import '../css/styles2.css'
import moment from 'moment'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Side from '../../components/Side'
function Categorie() {
    const [data, setData] = useState([]) 
    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    const {id}=useParams();
    useEffect(() => {
        axios.get(`http://localhost:8080/poste/postcategorie/${id}`)
            .then(response => {
                setData(response.data)
                
                console.log(response.data)
            })
    },[])

    
    
    return (
        <>
            <div className="section">

                <div className="navbar">
                   <Navbar/>
                   
                </div>
                <header>
                    <h1>AzedPro</h1>
                </header>
                <div className="container">
                    <div className="side">
                        <Side/>
                    </div>
                    <div className="main">

                        {
                            data.map((poste, index) => (
                                <div key={index}>

                                    <h2>{poste.titre},categorie:{poste.cat_nom}</h2>
                                    <h5> Published,{moment(poste.date_poste).format('DD MM YYYY hh:mm:ss')}</h5>

                                    <img className="fakeimage" style={{ width: '500px', height: '420px' }} src={`http://localhost:8080/images/${poste.image}`} alt="" srcset="" />

                                    <p>{poste.contenu.substring(0, 290) + ' ...'}  <Link   to={`/singles/${poste.id}`}>Voir plus</Link>
                                    </p>
                                </div>

                            ))
                        }

                       
                    </div>
                </div>

                <Footer/>
            </div>
        </>
    )
}

export default Categorie
