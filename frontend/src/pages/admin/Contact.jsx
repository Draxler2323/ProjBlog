import React, { createRef, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
 
function Contact() {
    const [formData, setFormData] = useState({
        id: "", 
        email: "", 
        telephone: "", 
        adresse: "",
        lien: "",
        image: ""
    })
    const [rowData, setRowData]=useState([])
    // const handelChange = (e) => {
    //     setFormData({
    //         ...formData,
    //         [e.target.name]: e.target.value
    //     })

    // }
    const handelChange = (e) => {
        const {value, name}= e.target;
        setFormData({...formData, [name]: value })

    };
    //input file : permet d'attacher une image
    const handelFileChange = (e) => {
        const file = e.target.files[0];
        console.log(file);
        setFormData({...formData, image: file });

    }; 
    useEffect(() => {
        axios.get("http://localhost:8080/contact")
         .then(response=>{
            setRowData(response.data)
             console.log(response.data)
         })
    }, [])
    const navigate=useNavigate()
    // const submithandle=(e)=>{
    //     e.preventDefault()
    //     axios.post("http://localhost:8080/poste/add",formData)
    //     .then(response=>{
    //        alert(response.data.message)
    //         console.log(response.data.message)
    //     })
         
    //     navigate("/admin/listeposts")
    // }
    const submithandle=(e)=>{
        e.preventDefault();
        axios.post("http://localhost:8080/contact/add",formData, {
            headers:{
                "Content-Type": "multipart/form-data", // Set content type for FormData
            },
        }).then(response=>{
           alert(response.data.message)
            console.log(response.data.message)
            setFormData({
              email: "", 
              telephone: "", 
              adresse: "",
              lien: "",
              image: "",
            });
        }).catch((error)=>{
            console.log("Error in post data" + error.message);
        });
         
        navigate("/admin/listcontact")
    }
    
    return (
  
            <div className="row  justify-content-center mt-3">
                <div className="col-md-6 shadow">
                    <form>
                      
                        <div className="form-group mb-4">
                            <label htmlFor="email">Email</label>
                            <input  className="form-control"
                                name="email"
                                value={formData.email}
                                onChange={handelChange} />

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="telephone">Telephone</label>
                           
                            <input  className="form-control"
                                name="telephone"
                                value={formData.telephone}
                                onChange={handelChange} />

                           

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="adresse">Adresse</label>
                            <input  className="form-control"
                                name="adresse"
                                value={formData.adresse}
                                onChange={handelChange} />

                             

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="lien">Lien</label>
                            <input  className="form-control"
                                name="lien"
                                value={formData.lien}
                                onChange={handelChange} />
 
                        </div>
                        <div className="form-group mb-4">
                            <input type="file" name="image" onChange={handelFileChange}/>
                        </div>
                        <br/>
                        <br/>
                        <div className="form-group mb-3">
                            <button className="btn btn-primary" onClick={submithandle}>Creer</button>
                        </div>
                    </form>


                </div>
            </div>
         
    )
}

export default Contact

