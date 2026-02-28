
import React, { useEffect, useState } from 'react'
import {  useParams } from 'react-router-dom'

import axios from 'axios'
import Sidebar from '../../components/blog/Sidebar'
export default function Single() {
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
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-8 content">
                      
                                <div className="card mt-4">
                                    <div className="card-header">
                                       <h3>{values.titre}</h3>
                                       <img style={{width:'300px'}} src={`http://localhost:8080/images/${values.image}`} alt="..."/>
                                    </div>
                                    <div className="card-body">
                                    { values.contenu}
                                   
                                    
                                    </div>

                                </div>
                         




                    </div>
                    <Sidebar/>

                </div>
            </div>
        </>
    )
}
