import React, { useEffect, useState } from 'react'
import { data } from 'react-router'
import BlogCard from '../components/BlogCard'

const Blogs = () => {
    const [blog , setBlog] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
            setBlog(data)
        })
    },[])
    

  return (
    <div className='container mx-auto'>
        <h1 className=' text-3xl font-bold border-l-4 border-blue-600 pl-4 ' >All Blogs Posts</h1>
        <div className='grid sm:grid-cols-2 md:grid-cols-4 gap-6 pt-10'>
            {blog.map((item)=> (
                <BlogCard key={item.id} blog={item}/>
            ))}
        </div>
    </div>
  )
}

export default Blogs