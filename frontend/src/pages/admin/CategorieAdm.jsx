import React, { createRef, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function CategorieAdm() {
    const [formData, setFormData] = useState({
        catnom: '', 
    })
    const handelChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }
    const navigate=useNavigate()
    const submithandle=(e)=>{
        e.preventDefault()
        axios.post("http://localhost:8080/categorie/add",formData)
        .then(response=>{
           alert(response.data.message)
            console.log(response.data.message)
        })
         
        navigate("/admin/listcat")
    }
    
    return (
 
            <div className="row  justify-content-center mt-3">
                <div className="col-md-6 shadow">
                    <form>
                        <div className="form-group mb-4">
                            <label htmlFor="catnom">Categorie Nom</label>
                            <input 
                                type="text" 
                                className="form-control"
                                name="catnom"
                               value={formData.catnom}
                               onChange={handelChange}

                            />

                        </div>
                        <div className="form-group mb-3">
                            <button className="btn btn-primary" onClick={submithandle}>Creer</button>
                        </div>
                    </form>


                </div>
            </div>
  
    )
}

export default CategorieAdm
