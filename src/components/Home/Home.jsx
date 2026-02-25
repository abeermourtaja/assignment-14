import React from 'react'
import { Link } from 'react-router-dom'
import BlogCard from '../Blog/Blog-card'
import projects from '../../data/data.json'
import BlogList from '../Blog/Blog-list';
export default function Home() {
  let post=projects.posts;
  let categories=projects.categories;
  return (
    <div >
      <div className="containerS ms-auto text-center mt-5">
        <div className="info-badge">
          <div className="circle"></div>
          <div className="circle"></div>
          <span>مرحباً بك في عدسة</span>
        </div>
        <h1 style={{fontSize:"72px"}} className='fw-bold'>اكتشف <span style={{color:"#fa9f1e"}}>فن</span> التصوير الفوتوغرافي</h1>
        <p style={{fontSize:"24px",color:"#989898"}}>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <div className="d-flex gap-2 mb-5 mt-5 ">
          <Link to="/blog" className="btnLink  py-3  fw-semibold rounded-pill">
          <span>استكشف المقالات</span>
          <i className="fa-solid fa-arrow-left" />

        </Link>
        <Link to="/about" style={{backgroundColor:"transparent",border:"#333333 2px solid"}} className="btnLink  py-3  fw-semibold rounded-pill">
          <i className="fa-solid fa-circle-info" />
          <span>اعرف المزيد </span>
        </Link>
        </div>
        <div className="blogs-info d-flex gap-3">
          <div className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-newspaper " />
            <span className='fw-bold fs-2'>+50</span>
            <p>مقالة</p>
          </div>
          <div className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-users " />
            <span className='fw-bold fs-2'>+10ألف</span>
            <p>قارئ</p>
          </div>
          <div className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-folder-open " />
            <span className='fw-bold fs-2'>4</span>
            <p>تصنيفات</p>
          </div>
          <div className="blog-info d-flex flex-column g-2 align-items-center">
            <i style={{color: '#f85100',fontSize:"24px"}} className="fa-solid fa-pen-nib " />
            <span className='fw-bold fs-2'>6</span>
            <p>كاتب</p>
          </div>
        </div>
      </div>
      <div className="spacified-blogs mt-5 pt-3">
        <div className="container ">
          <div className="info-badge">
            <div className="circle"></div>
            <div className="circle"></div>
            <span style={{color:"#F97316"}}>مميز</span>
          </div>
          <div className="title">مقالات مختارة</div>
          <div className="d-flex justify-content-between">
            <p className="description">محتوى منتقى لبدء رحلة تعلمك</p>
            <div className="btnLink">
              <Link className='Link' to="/blog" style={{fontSize:"16px"}}>عرض الكل</Link>
              <i className="fa-solid fa-angle-left" />
            </div>
          </div>
        </div>
      </div>
      <div className="blog pt-5">
        <div className="container  ">
          <BlogList project={post[2]}></BlogList>
          <BlogList project={post[3]}></BlogList>
          <BlogList project={post[4]}></BlogList>
          
        </div>
      </div>
      <div style={{backgroundColor:"#111111"}} className="discover-blogs text-center pb-5">
        <div className="container d-flex flex-column pt-5">
           <div className="d-flex justify-content-center">
            <div className="info-badge">
            <div className="circle"></div>
            <div className="circle"></div>
            <span >التصنيفات</span>
          </div>
           </div>
          <h2 style={{fontSize:'60px'}} className='fw-bold'>استكشف حسب الموضوع</h2>
          <p className="description">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
          <div className="row g-3 mt-4">
            {categories.map((category)=>
              <Link className='col-3' to={`/blog?category=${category.name}`}>
                  <div className="category p-3">
                    <div className='icon p-2'>
                      <i style={{color:"#fe6900"}} className='fa-solid fa-gear'></i>
                    </div>
                    <h5>{category.name}</h5>
                    <p style={{color:"#737373"}}>{category.count} مقالة</p>
                  </div>
              </Link>
            )}
            
          </div>
        </div>
      </div>
      <div className="new-blogs pt-4 mt-4">
        <div className="container">
          <div className="info-badge">
            <div className="rounded-circle"></div>
            <div className="rounded-circle"></div>
            <span style={{color:"#F97316"}}>الاحدث</span>
          </div>
          <div className="title">أحدث المقالات </div>
          <div className="d-flex justify-content-between pb-4">
            <p className="description">محتوى جديد طازج من المطبعة</p>
            <div className="btnLink">
              <Link className='Link' to="/blog" style={{fontSize:"16px"}}>عرض جميع المقالات </Link>
              <i className="fa-solid fa-angle-left" />
            </div>
          </div>
          <div className="row g-3">
            <BlogCard project={post[3]} ></BlogCard>
            <BlogCard project={post[4]} ></BlogCard>
            <BlogCard project={post[5]} ></BlogCard>
            
          </div>
        </div>
      </div>
      <div style={{borderBottom:"2px solid #262626"}} className="subscribe pb-5 mb-3">
        <div style={{width:"65%"}} className="containerS ">
          <div className="subscribe-card  rounded-4 text-center">
            <div className="d-flex justify-content-center align-items-center">
              <div style={{backgroundColor:"#fe5d00",width:"60px",height:"60px"}} className='d-flex justify-content-center align-items-center rounded-4 mb-4'>
                <i  style={{fontSize:"20px" }}  className="fa-regular fa-envelope "></i>
              </div>
            </div>
            <h4 style={{fontSize:"36px"}} className='fw-bold'>اشترك في <span style={{color:"#fbb522"}}>نشرتنا الإخبارية</span></h4>
            <p style={{fontSize:"20px" ,color:"#a1a1a1"}}>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
            <div className="d-flex gap-2 align-items-center  pt-4">
              <input style={{height:"40px",width:"70%",backgroundColor:"#0a0a0a",border:"#262626"}} className='form-control rounded-3 p-4' type="text" placeholder='أدخل بريدك الاكتروني' />
              <button style={{backgroundColor:"#f64c00",height:"40px",border:"none",width:"25%"}} className='btn btn-primary fw-bold p-4 d-flex justify-content-center align-items-center'>اشترك الآن</button>
            </div>
            <div className='d-flex gap-3 pt-3 align-items-center'>
              <div>
                  <img className="avatar-sm rounded-circle " src="src/assets/image_2.jpg" alt="" />
                  <img className="avatar-sm rounded-circle " src="src/assets/image_2.jpg" alt="" />
                  <img className="avatar-sm rounded-circle " src="src/assets/image_2.jpg" alt="" />
              </div>
                <div style={{fontSize:"14px",color:"#737373",width:"75%"}} className="d-flex justify-content-around">
                  <p>انضم لـ +10,000 مصور</p>
                  <p>بدون إزعاج</p>
                  <p>إلغاء الاشتراك في أي وقت</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
