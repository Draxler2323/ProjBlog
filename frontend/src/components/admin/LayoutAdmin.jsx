import React from 'react'
import HeaderAdmin from '../../components/admin/HeaderAdmin'
import FooterAdmin from '../../components/admin/FooterAdmin'
import {Outlet} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
function LayoutAdmin() {
    return (
        <> 
        <HeaderAdmin/>
        <div className="container-fluid">
            <Outlet/>
        </div>
         <FooterAdmin/>   
        </>
    )
}

export default LayoutAdmin
