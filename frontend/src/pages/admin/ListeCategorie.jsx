import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
 
export default function ListeCategorie() {
const [data, setData] = useState([])
useEffect(() => {
    axios.get("http://localhost:8080/categorie")
     .then(response=>{
         setData(response.data)
         console.log(response.data)
     })
}, [])

    return (
         
            <div className="row justify-content-center mt-3">
                <div className="col-md-6">
                    <Link to="/admin/categ" className="btn btn-primary">Creer une categorie</Link>
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Categorie</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                data.map((cat,index)=>(
                                    <tr key={index}>
                                    <td>
                                        {cat.id}
                                    </td>
                                    <td>
                                    {cat.cat_nom}
                                    </td>
                                    <td>
                                        <Link className="btn btn-success">Edit</Link>
                                    </td>
                                </tr>
                                ))
                            }
                           
                        </tbody>

                    </table>
                </div>
            </div>
            
       
    )
}
