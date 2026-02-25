import React from 'react'
import projects from '../../data/data.json';
import { Link } from 'react-router-dom';
export default function BlogList({project}) {
    let posts=projects.posts;
  return (
    <Link to={`/blog/${project.slug}`} className="row mb-4 ">
        <div className="col-6 ">
            <img className=' overflow-hidden rounded-end-5' src={project.image} alt="" />
        </div>
        <div style={{backgroundColor:"#161616"}} className="col-6 p-5 rounded-start-5 d-flex flex-column justify-content-between">
            <div>
            <div className="d-flex gap-2 align-items-center">
                <div style={{color:'#ff6900'}} className="info-badge fw-semibold">اضاءة</div>
                <p style={{color:"#737373"}}>{project.readTime}</p>
            </div>
            <h4 className='fw-bold mb-3' style={{fontSize:'30px' }}>{project.title}</h4>
            <p style={{color:'#a0a0a0'}}>{project.excerpt}</p>
            </div>
            <div className="d-flex justify-content-between">
            <div className='d-flex gap-2'>
                <div className="avatar">
                <img className="avatar circle " src="src/assets/image_2.jpg" alt="" />
                </div>
                <div className="d-flex flex-column gap-1">
                    <span style={{fontSize:"14px"}}> {project.author.name}</span>
                    <span style={{fontSize:"12px",color:"#737373"}}>{project.author.role}  </span>
                </div>
            </div>
            <div className='align-items-center d-flex gap-2' style={{color:"#f85100"}}>
                <span>اقرأ المقال</span>
                <i  className='fa-solid fa-arrow-left'></i>
            </div>
            </div>
        </div>
    </Link>
  )
}
