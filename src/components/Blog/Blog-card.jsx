import React from 'react'
import posts from '../../data/data.json'
import { Link } from 'react-router-dom'
export default function BlogCard({project}) {
  return (
  <Link to={`/blog/${project.slug}`} className="col-4 ">
    <div style={{height:"450px"}} className="new-blog d-flex flex-column rounded-4 position-relative">
      <div className="position-absolute info">{project.category}</div>
      <img className='rounded-top-4 col-12 overflow-hidden' src={project.image} alt="" />
        <div className='pt-4 p-3'>
          <div className="d-flex flex-grow-1 flex-column">
            <div style={{fontSize:"14px",color:"#737373"}} className="d-flex gap-2">
              <span>{project.readTime}</span>
              <span>{project.date}</span>
            </div>
            <h4 className='fw-bold pb-3' style={{fontSize:"20px"}}>{project.title}</h4>
            <p style={{color:"#a1a1a1"}}>{project.excerpt}</p>
            <hr style={{color:"#262626"}} />
          </div>
          <div className="d-flex justify-content-between mt-auto">
            <div className='d-flex gap-2'>
              <div className="avatar">
                <img className="avatar rounded-circle " src={project.author.avatar} alt="" />
              </div>
              <div className="d-flex flex-column gap-1 ">
                  <span style={{fontSize:"14px"}}>{project.author.name}</span>
                  <span style={{fontSize:"12px",color:"#737373"}}>{project.author.role}</span>
                </div>
            </div>
            <div className='rounded-circle justify-content-center align-content-center p-3' style={{backgroundColor:'#2e1e14' ,color:"#f85100"}}>
              <i  className='fa-solid fa-angle-left'></i>
            </div>
        </div>
      </div>
    </div>
  </Link>
  )
}
