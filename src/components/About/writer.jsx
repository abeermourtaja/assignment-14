import React from 'react'

export default function Writer({project}) {
    let author=project.author;
  return (
        <div className="col-4">
            <div className="writer border-custom rounded-3 d-flex flex-column gap-2 justify-content-center align-items-center p-3 ">
                <img className='rounded-circle avatar-lg border-custom' src={author.avatar} alt="" />
                <div>
                    <h5 className='fw-bold' style={{fontSize:"18px"}}>{author.name}</h5>
                    <p style={{color:"#ff6900"}}>{author.role}</p>
                    <div className="d-flex gap-2 my-3">
                        <a style={{backgroundColor:"#262626",width: "40px",height: "40px"}} className='rounded-3 d-flex justify-content-center align-items-center' >
                        <i className="fa-brands fa-x-twitter"></i>
                        </a>
                        <a style={{backgroundColor:"#262626",width: "40px", height: "40px"}} className='rounded-3 d-flex justify-content-center align-items-center'>
                        <i className="fa-brands fa-github"></i>
                        </a>
                        <a style={{backgroundColor:"#262626",width: "40px",height: "40px"}} className='rounded-3 d-flex justify-content-center align-items-center'>
                        <i className="fa-brands fa-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
    
        </div>

  )
}
