
import React, { useEffect, useState } from 'react'
import {  useParams } from 'react-router-dom'

import axios from 'axios'
import Sidebar from '../../components/blog/Sidebar'
import Navbar from '../../components/Navbar'
import Side from '../../components/Side'
import Footer from '../../components/Footer'
import moment from 'moment'
export default function Detail() {
    const { id } = useParams()
    const [values, setValues] = useState({
        id: '',
        titre: '',
        image: '',
        contenu: ''
    })
    useEffect(() => {
        axios.get("http://localhost:8080/poste/" + id)
            .then(res => {
                setValues(
                    {
                        ...values,

                        id: res.data[0].id,
                        titre: res.data[0].titre,
                        image: res.data[0].image,
                        contenu: res.data[0].contenu
                    }
                )
                console.log(res.data)
            })
            .catch(err => console.error(err))

    }, []);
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

                 
                        <div>

                            <h2>{values.titre}</h2>
                            <h5> Published,{moment(values.date_poste).format('DD MM YYYY hh:mm:ss')}</h5>

                            <img className="fakeimage" style={{ width: '500px', height: '420px' }} src={`http://localhost:8080/images/${values.image}`} alt="" srcset="" />

                            <p>{values.contenu}
                            </p>
                        </div>

               
               
            </div>
        </div>

        <Footer/>
    </div>
</>
  )
}

 
