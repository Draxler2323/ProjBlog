import React from 'react'
interface Props{
    currentPage:number;
    totalPages:number;
    onPageChange:(page:number)=>void
}
export default function Paginate({currentPage,totalPages,onPageChange}:Props) {
    const pageNumbers=[]
    for (let i =1; i <=totalPages; i++) {
        pageNumbers.push(i);
        
    }
    return (
        <>
        <div className="flex">
            <button 
            className="px-3" 
            disabled={currentPage===1}
            onClick={()=>onPageChange(currentPage-1)}
            >Prev</button>
            {
                pageNumbers.map(num=>(
                    <button className="px-3" 
                    key={num}
                    onClick={()=>onPageChange(num)}
                    >{num}</button>
                ))
            }
            <button 
            className="px-3" 
            disabled={currentPage===totalPages}
            onClick={()=>onPageChange(currentPage+1)}
            >Next</button>
        </div>
            
        </>
    )
}
