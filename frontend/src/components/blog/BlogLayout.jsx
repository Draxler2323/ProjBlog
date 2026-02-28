import React from 'react'
import BlogFooter from '../../components/blog/BlogFooter'
import BlogHeader from '../../components/blog/BlogHeader'
import { Outlet} from 'react-router-dom';
export default function Layout() {
    return (
        <>
            <BlogHeader/>
                <div className="main">
                     <Outlet/>
                </div>
            <BlogFooter/>
        </>
    )
}
