import React, { useEffect, useState } from 'react'
import { FaArrowLeft } from "react-icons/fa6";
import { useParams } from 'react-router';
import { Link } from 'react-router'

const BlogDetails = () => {
    const {id} = useParams()
    const [blog , setBlog] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res => res.json())
        .then(data => {
            setBlog(data)
        })
    },[])

    if(!blog) return <p className=' container mx-auto p-5 '>Loading....</p>
    
  return (
    <div className=' container mx-auto p-5 '>
        <h1 className='text-3xl font-bold border-b-4 border-blue-600 inline-block pb-2 mb-6 ' >Blog Details Page</h1>
        <div className='bg-white shadow-md max-w-sm rounded-md p-6'>
            <h2 className='text-2xl font-bold mb-4'>{blog?.title}</h2>
            <p className='text-normal text-gray-700 mb-4'>{blog?.body}</p>
            <Link to='/' className='flex items-center gap-2 text-blue-300'><FaArrowLeft />Go Back</Link>
        </div>
    </div>
  )
}

export default BlogDetails