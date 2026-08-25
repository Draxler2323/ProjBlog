import React, { createRef, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
 
function PostsAdm() {
    const [formData, setFormData] = useState({
        cat_id: '', 
        titre: '', 
        contenu: '', 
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
        axios.get("http://localhost:8080/categorie")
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
        axios.post("http://localhost:8080/poste/add",formData, {
            headers:{
                "Content-Type": "multipart/form-data", // Set content type for FormData
            },
        }).then(response=>{
           alert(response.data.message)
            console.log(response.data.message)
            setFormData({
                titre:"",
                contenu:"",
                cat_id:"",
                image:"",
            });
        }).catch((error)=>{
            console.log("Error in post data" + error.message);
        });
         
        navigate("/admin/listeposts")
    }
    
    return (
  
            <div className="row  justify-content-center mt-3">
                <div className="col-md-6 shadow">
                    <form>
                      
                        <div className="form-group mb-4">
                            <label htmlFor="cat_id">Poste Cat</label>
                            <select name="cat_id"  className="form-control"
                            onChange={handelChange} >
                            <option value="">Selectionnez</option>
                            {
                                rowData.map((item,index)=>(
                                    <option key={index} value={item.id}>{item.cat_nom}</option>
                                        
                                ))
                            }

                        </select>

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="titre">Poste titre</label>
                           
                            <input  className="form-control"
                                name="titre"
                                value={formData.titre}
                                onChange={handelChange} />

                           

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="contenu">Poste contenu</label>
                           
                            <textarea  className="form-control"
                                name="contenu"
                                value={formData.contenu}
                                onChange={handelChange}
                                cols="30" 
                                rows="10">

                            </textarea>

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

export default PostsAdm

