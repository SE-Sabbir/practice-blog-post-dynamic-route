import React from 'react'
import { Link } from 'react-router'
import { FaArrowRight } from "react-icons/fa6";


const BlogCard = ({blog}) => {
  return (
    <div className='bg-white shadow-md p-8 rounded-md cursor-pointer hover:translate-y-3 transition-all duration-3s '>
        <h2 className='text-xl font-semibold pb-5'>{blog.title}</h2>
        <p className='text-sm font-normal text-gray-400 pb-5 '>{blog.body}</p>
        <Link to={`/blogs/${blog.id}`} className='flex items-center jus gap-2 text-blue-300 '>Read More <FaArrowRight /></Link>

    </div>
  )
}

export default BlogCard