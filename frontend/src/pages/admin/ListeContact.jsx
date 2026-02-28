import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Paginate from '../../components/blog/Paginate'
 
export default function ListeContact() {
const [data, setData] = useState([])
const [page, setPage] = useState(1)
const [totalPage, setTotalPage] = useState(1)
useEffect(() => {
    axios.get(`http://localhost:8080/contact?page=${page}&limit=5`)
     .then(response=>{
         setData(response.data.data)
         setTotalPage(response.data.totalPages)
         console.log(response.data)
     })
}, [page])

    return (
        
            <div className="row justify-content-center mt-3">
                <div className="col-md-6">
                    <Link to="/admin/contact" className="btn btn-primary">Creer Contact</Link>
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Email</th>
                                <th>Telephone</th>
                                <th>Adresse</th>
                                <th>Lien</th>
                                <th>Image</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                data.map((contact,index)=>(
                                    <tr key={index}>
                                    <td>
                                        {contact.id}
                                    </td>
                                    <td>
                                    {contact.email}
                                    </td>
                                    <td>
                                    { contact.telephone}
                                    </td>
                                    <td>
                                    { contact.adresse}
                                    </td>
                                    <td>
                                    { contact.lien}
                                    </td>
                                    <td>
                                        <img
                                         src={`http://localhost:8080/images/${contact.image}`}
                                         alt="pic"
                                         length="100px"
                                         width="100px"
                                        />
                                    </td>
                                    <td>
                                        <Link className="btn btn-success">Edit</Link>
                                    </td>
                                </tr>
                                ))
                            }
                           
                        </tbody>

                    </table>
                    <div className="mt-3 mb-4">
                        <Paginate 
                        currentPage={page}
                        totalPages={totalPage}
                        onPageChange={(newPage)=>setPage(newPage)}
                        />
                        </div>
                </div>
            </div>
            
      
    )
}

