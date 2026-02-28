import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Paginate from '../../components/blog/Paginate'
 
export default function ListeAbout() {
const [data, setData] = useState([])
const [page, setPage] = useState(1)
const [totalPage, setTotalPage] = useState(1)
useEffect(() => {
    axios.get(`http://localhost:8080/about?page=${page}&limit=5`)
     .then(response=>{
         setData(response.data.data)
         setTotalPage(response.data.totalPages)
         console.log(response.data)
     })
}, [page])

    return (
        
            <div className="row justify-content-center mt-3">
                <div className="col-md-6">
                    <Link to="/admin/about" className="btn btn-primary">Creer about</Link>
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Mission</th>
                                <th>Vision</th>
                                <th>Slogan</th>
                                <th>Histoire</th>
                                <th>Logo</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                data.map((about,index)=>(
                                    <tr key={index}>
                                    <td>
                                        {about.id}
                                    </td>
                                    <td>
                                    {about.mission.substring(0,40) + ' ...'}
                                    </td>
                                    <td>
                                    { about.vision.substring(0,40) + ' ...'}
                                    </td>
                                    <td>
                                    { about.slogan}
                                    </td>
                                    <td>
                                    { about.histoire.substring(0,40) + ' ...'}
                                    </td>
                                    <td>
                                        <img
                                         src={`http://localhost:8080/images/${about.logo}`}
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

