import React from 'react'
import {Link} from 'react-router-dom'
function Nav() {
    return (
        <div>
            <nav>
                <Link to="/admin">Dashboard</Link> | {"  "}
                <Link to="/admin/listcat">Liste Categorie</Link> | {"  "}
                <Link to="/admin/listeposts">Liste Posts</Link>
            </nav>
        </div>
    )
}

export default Nav
