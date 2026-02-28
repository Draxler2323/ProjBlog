import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function UserLogin() {
    const navigate = useNavigate()
    const [FormData, setFormData] = useState({
        email: "",
        passwd: ""
    })
    const handleChange = (e) => {
        setFormData({ ...FormData, [e.target.name]: [e.target.value] })
    }
    const submitHandler = (e) => {
        e.preventDefault()
        try {
            axios.post("http://localhost:8080/auth/login", FormData)
                .then((response) => {
                    if (response.status === 200) {
                        navigate("AdminHome")
                        console.log(response.data.message)
                    }

                })
        } catch (error) {
            console.log(error)

        }
    }
    return (
        <>
          
              
                    <div className="row justify-content-center">
                        <div className="col-md-4 mt-4 shadow">
                            <form onSubmit={submitHandler}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email</label>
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
                                    <button type="submit" className="btn btn-primary">Login</button>
                                </div>

                            </form>
                        </div>
                    </div>
              
             
        </>
    )
}

export default UserLogin
