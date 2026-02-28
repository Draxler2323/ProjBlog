import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Paginate from '../../components/blog/Paginate';
import Sidebar from '../../components/blog/Sidebar';
import '../css/stylepublic.css';

export default function Home() {

    const [data, setData] = useState([])
    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    useEffect(() => {
        axios.get(`http://localhost:8080/poste?page=${page}&limit=4`)
         .then(response=>{
             setData(response.data.data)
             setTotalPage(response.data.totalPages)
             console.log(response.data)
         })
    }, [page])
    return (
        <>
        
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-8 content">
                     
                        {
                            data.map((poste, index) => (
                                <div key={index} className="card mt-4 mb-3">
                                    <div className="card-header">
                                        <h3>{poste.titre}</h3>
                                       
                                    </div>
                                    <div className="card-body">
                                    <img style={{width:'140px',height:'120px'}} className="rounded img-thumbnail float-start"  src={`http://localhost:8080/images/${poste.image}`} alt="..."/>
                                    { poste.contenu.substring(0,290) + ' ...'}
                                    <Link   to={`/single/${poste.id}`}>Voir plus</Link>
                                    
                                    </div>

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
            </div>
        </>
    )
}
