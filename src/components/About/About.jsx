import React from 'react'
import { Link } from 'react-router-dom'
import Writer from './writer'
import projects from '../../data/data.json';
export default function About() {
  let site=projects.siteInfo;
  let posts=projects.posts;
  return (
    <div>
      <div className="header border-bottom">
        <div style={{width:"55%",paddingTop:"100px"}} className="container ms-auto text-center mt-5 ">
        <div className="d-flex justify-content-center">
          <div className="info-badge">
            <div className="circle"></div>
            <div className="circle"></div>
            <span>من نحن </span>
          </div>
        </div>
        <h1 style={{fontSize:"60px"}} className='fw-bold'>مهمتنا هي <span style={{color:"#fa9f1e"}}>الإعلام والإلهام</span> </h1>
        <p className='my-3' style={{fontSize:"20px",color:"#989898"}}>{site.description}</p>
        <div className="blogs-info d-flex gap-3 align-items-center justify-content-center my-5">
          <div style={{width:"210px"}} className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-users " />
            <span className='fw-bold fs-2'>+2مليون</span>
            <p>قارئ شهرياً</p>
          </div>
          <div style={{width:"210px"}} className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-newspaper " />
            <span className='fw-bold fs-2'>+500</span>
            <p className='text-nowrap'>مقالة منشور</p>
          </div>
          <div style={{width:"210px"}} className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-pen-nib " />
            <span className='fw-bold fs-2'>+50</span>
            <p> كاتب خبير</p>
          </div>
          <div style={{width:"210px"}} className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-folder-open " />
            <span className='fw-bold fs-2'>+15</span>
            <p>تصنيف</p>
          </div>

        </div>
      </div>
      </div>
      <div style={{backgroundColor:"#111111"}} className="values border-bottom py-5">
        <div style={{width:"70%"}} className="container text-center">
          <h4 className='fw-bold' style={{fontSize:"36px"}}>قيمنا</h4>
          <p style={{fontSize:"18px",color:"#a1a1a1"}}>المبادئ التي توجه كل ما نقوم بإنشائه</p>
        
          <div className="blogs-info d-flex  gap-3 align-items-center justify-content-center my-5">
            <div style={{height:"150px"}}  className="blog-info d-flex flex-grow-1 flex-column g-2 align-items-center justify-content-center p-3">
              <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-bullseye " />
              <span style={{fontSize:"18px"}} className='fw-bold py-2'>الجودة أولاً</span>
              <p className=' text-light text-nowrap'>محتوى مدروس ومكتوب بخبرة </p>
            </div>
            <div style={{height:"150px"}}  className="blog-info d-flex flex-grow-1 flex-column g-2 align-items-center justify-content-center">
              <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-bolt " />
              <span style={{fontSize:"18px"}} className='fw-bold py-2'>تركيز عملي</span>
              <p className=' text-light text-nowrap'>أمثلة واقعية يمكنك تطبيقها اليوم</p>
            </div>
            <div style={{height:"150px"}} className="blog-info d-flex flex-grow-1 flex-column g-2 align-items-center justify-content-center">
              <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-handshake " />
              <span style={{fontSize:"18px"}} className='fw-bold py-2'>المجتمع</span>
              <p className=' text-light text-nowrap'> تعلم مع آلاف المصورين</p>
            </div>
            <div style={{height:"150px"}} className="blog-info d-flex flex-grow-1 flex-column g-2 align-items-center justify-content-center">
              <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-rotate " />
              <span style={{fontSize:"18px"}} className='fw-bold py-2'>دائماً محدث</span>
              <p className=' text-light text-nowrap'>أحدث الاتجاهات وأفضل الممارسات</p>
            </div>
          </div>
        </div>
      </div>
      <div  className="our-team border-bottom py-5">
        <div style={{width:"70%"}} className="container text-center">
          <div className="d-flex justify-content-center">
          <div className="info-badge">
            <div className="circle"></div>
            <div className="circle"></div>
            <span>فريقنا</span>
          </div>
        </div>
          <h4 className='fw-bold text-center' style={{fontSize:"36px"}}>تعرف على كتابنا</h4>
          <p style={{fontSize:"18px",color:"#a1a1a1"}}>فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
          <div className="row g-3 pt-5">
              {posts.map((post)=>{
                return <Writer project={post} ></Writer>
              })}
          </div>
        </div>
      </div>
      <div style={{backgroundColor:"#ff6300"}} className="have-questions py-5">
        <div className="container text-center d-flex flex-column gap-3 justify-content-center align-items-center">
          <h4 className='fw-bold fs-2'>لديك أسئلة؟ دعنا نتحدث!</h4>
          <p>نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p>
          <div className="d-flex gap-2 mb-5 mt-5 ">
              <Link  to="/about" className="btnLink bg-black  py-3  fw-semibold rounded-3">
                <i className="fa-regular fa-envelope"></i>              <span>تواصل معنا</span>    
              </Link>
              <Link to="/blog" style={{backgroundColor:"transparent",border:"white 1px solid"}} className="btnLink  py-3  fw-semibold rounded-3">
                <i className="fa-solid fa-circle-info" />
                <span>تصفح المقالات </span>
              </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
