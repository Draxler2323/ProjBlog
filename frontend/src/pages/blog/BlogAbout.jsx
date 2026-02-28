
import React, { useEffect, useState } from 'react'
 

import axios from 'axios'
import Sidebar from '../../components/blog/Sidebar'
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Side from '../../components/Side';
export default function BlogAbout() {
    const [values, setValues] = useState({
        id: '',
        mission: '',
        vision: '',
        logo: '',
        slogan: '',
        histoireu: ''
    })
 
    useEffect(() => {
        axios.get("http://localhost:8080/about/blog/about")
            .then(res => {
                setValues(
                    {
                        ...values,

                        id: res.data[0].id,
                        mission: res.data[0].mission,
                        vision: res.data[0].vision,
                        histoire: res.data[0].histoire,
                        logo: res.data[0].logo,
                        slogan: res.data[0].slogan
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
    
                            {/* mission: res.data[0].mission,
                        vision: res.data[0].vision,
                        histoire: res.data[0].histoire,
                        logo: res.data[0].logo,
                        slogan: res.data[0].slogan */}
    
                                <img className="fakeimage" style={{ width: '500px', height: '420px' }} src={`http://localhost:8080/images/${values.logo}`} alt="" srcset="" />
    
                                <p>
                                    <h4 style={{textAlign:"center"}}><b>Mission</b></h4>
                                    {values.mission}
                                </p>
                                <p>
                                    <h4 style={{textAlign:"center"}}><b>Vision</b></h4>
                                    {values.vision}
                                </p>
                                <p>
                                    <h4 style={{textAlign:"center"}}><b>Historique</b></h4>
                                    {values.histoire}
                                </p>
                                <p style={{textAlign:"center"}}>
                                    <h4 ><b>Slogan</b></h4>
                                   <em>
                                   {values.slogan}
                                       </em> 
                                </p>
                            </div>
    
                   
                   
                </div>
            </div>
    
            <Footer/>
        </div>
    </>
      )
    }
