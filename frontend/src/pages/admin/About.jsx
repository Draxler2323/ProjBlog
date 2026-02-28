import React, { createRef, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
 
function About() {
    const [formData, setFormData] = useState({
        id: '', 
        mission: '', 
        vision: '', 
        slogan: "",
        histoire: "",
        logo: ""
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
        axios.get("http://localhost:8080/about")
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
        axios.post("http://localhost:8080/about/add",formData, {
            headers:{
                "Content-Type": "multipart/form-data", // Set content type for FormData
            },
        }).then(response=>{
           alert(response.data.message)
            console.log(response.data.message)
            setFormData({
              mission: '', 
              vision: '', 
              slogan: "",
              histoire: "",
              logo: "",
            });
        }).catch((error)=>{
            console.log("Error in post data" + error.message);
        });
         
        navigate("/admin/listabout")
    }
    
    return (
  
            <div className="row  justify-content-center mt-3">
                <div className="col-md-6 shadow">
                    <form>
                      
                        <div className="form-group mb-4">
                            <label htmlFor="mission">Mission</label>
                            <textarea  className="form-control"
                                name="mission"
                                value={formData.mission}
                                onChange={handelChange}
                                cols="20" 
                                rows="10">

                            </textarea>


                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="vision">Vision</label>
                           <textarea  className="form-control"
                                name="vision"
                                value={formData.vision}
                                onChange={handelChange}
                                cols="20" 
                                rows="10">

                            </textarea>
                             
                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="slogan">Slogan</label>
                            <input  className="form-control"
                                name="slogan"
                                value={formData.slogan}
                                onChange={handelChange} />
                            

                        </div>
                        <div className="form-group mb-4">
                            <label htmlFor="histoire">Histoire</label>
                           <textarea  className="form-control"
                                name="histoire"
                                value={formData.histoire}
                                onChange={handelChange}
                                cols="20" 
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

export default About


