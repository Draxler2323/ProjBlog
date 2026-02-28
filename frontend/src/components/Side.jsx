
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import IMAGE from '../assets/image/bgaz.png'

const Side = () => { 
    const [datacat, setDatacat] = useState([])
    const navigate=useNavigate();
    useEffect(() => {
        axios.get("http://localhost:8080/categorie")
         .then(response=>{
             setDatacat(response.data)
             console.log(response.data)
         })
    }, [])
    
  return (
    <div>
      <h2>About Me</h2>
                        <h5>Photo of Me:</h5>
                        <div className="img-thumbnail">
                            <img src={IMAGE} style={{ width: "100%" }} alt="" srcset="" />
                        </div>
                        <p>Some text about me in culpa qui officia deserunt.mollit anim..</p>
                        <h3>Categories</h3>
                        <ul>
                            {
                                 datacat.map((cat,index)=>(

                                     <li >
                                         <Link onClick={()=>navigate(`category/${cat.id}`)}>{cat.cat_nom}</Link>
                                    </li>
                                 ))
                            }

                             
                        </ul>
    </div>
  )
}

export default Side
