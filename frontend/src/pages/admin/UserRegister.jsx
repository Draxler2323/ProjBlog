import React, { useState } from 'react'
import axios from 'axios'

function UserRegister() {
    const [FormData, setFormData] = useState({
        nom:"",
        email:"",
        passwd:""
    })
    const handleChange=(e)=>{
        setFormData({...FormData,[e.target.name]:[e.target.value]})
    }
    const submitHandler=(e)=>{
        e.preventDefault()
         try{
             axios.post("http://localhost:8080/auth/creer",FormData)
             .then(response=>console.log(response.data.message))
         } catch (error){
             console.log(error)

         }
    }
    return (
        <>
            <div>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-4 mt-4 shadow">
                       <form onSubmit={submitHandler}>
                         <div className="mb-3">
                             <label htmlFor="" className="form-label">Nom</label>
                             <input type="text" 
                             name="nom"
                             value={FormData.nom} 
                             onChange={handleChange}
                             className="form-control" />
                         </div>
                         <div className="mb-3">
                             <label htmlFor="email" className="form-label">Email address</label>
                             <input type="email" 
                             name="email"
                             value={FormData.email} 
                             onChange={handleChange} 
                             className="form-control" />
                         </div>
                         <div className="mb-3">
                             <label htmlFor="password" className="form-label">Password</label>
                             <input type="password" 
                             name="passwd"
                             value={FormData.passwd} 
                             onChange={handleChange} 
                             className="form-control" />
                         </div>
                         <div className="mb-3">
                             <button type="submit" className="btn btn-primary">Creer</button>
                         </div>
                         
                       </form> 
                    </div>
                </div>
            </div>
            </div> 
        </>
    )
}

export default UserRegister
