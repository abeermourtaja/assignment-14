import React, { useEffect, useState } from 'react'
import BlogCard from './Blog-card'
import projects from '../../data/data.json'
import BlogList from './Blog-list';
import { useLocation } from 'react-router-dom';
export default function Blog() {
  let posts=projects.posts;
  let [view,setView]=useState("grid");
  let [postList,setChangePost]=useState(posts);
  let [category,setCategory]=useState("جميع المقالات");
  let [search,setSearch]=useState('');
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const categoryFromUrl = queryParams.get("category");
    useEffect(() => {
      if (categoryFromUrl) {
        findCategory(categoryFromUrl);
      }
}, [categoryFromUrl]);
  console.log(projects) 
  function findCategory(name){
    postList=[]
    for(let i=0;i<posts.length;i++){
      if(posts[i].category===name || name=="جميع المقالات"){
        postList.push(posts[i])
        setCategory(name)
      }
    }
    setChangePost(postList)

  }
  function searchBlogs(value){
    postList=[];
    for(let i=0;i<posts.length;i++){
      if(posts[i].title.toLowerCase().includes(search.toLowerCase()) && (posts[i].category==category || category=='جميع المقالات')){
        postList.push(posts[i]);

      }
    }
    setChangePost(postList)

  }
  return (
    <div> 
      <div style={{paddingTop:"150px",}} className="header text-center">
        <div className='d-flex justify-content-center align-items-center'>
          <div style={{color:"#f97316"}} className="info-badge ">
          <div className="circle"></div>
          <i className='fa-regular fa-newspaper'></i>
          <span >مدونتنا</span>
        </div>
      </div>
        <h1 className='fw-bold' style={{fontSize:"60px"}}>استكشف <span style={{color:"#fbb121"}}>مقالاتنا</span></h1>
        <p className='pb-5' style={{color:"#a1a1a1", fontSize:"20px"}}>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
      </div>
      <div style={{borderBottom:"1px solid #737373"}} className="search mt-5 pb-4">
        <div className="container-lg container-fluid">
          <div className="search-input d-flex justify-content-between">
            <input style={{height:"40px",width:"20%",backgroundColor:"#161616",border:"#737373"}} type="text" className='form-control' placeholder='ابحث في المقالات ...' value={search} onChange={(e)=>{searchBlogs(e.target.value);
               setSearch(e.target.value)}} />
            <div className="category-btn d-flex gap-2">
              <button onClick={()=>findCategory('جميع المقالات')} style={{backgroundColor:"#161616",color:"#a1a1a1",border:"none",}} className={`btn btn-primary rounded-3 fs-6 ${category=='جميع المقالات'?'active':''}`}>جميع المقالات</button>
              <button onClick={()=>findCategory('إضاءة')}  style={{backgroundColor:"#161616",color:"#a1a1a1", border:"none",}} className={`btn btn-primary rounded-3 fs-6 ${category=='إضاءة'?'active':''}`}>اضاءة </button>
              <button onClick={()=>findCategory('بورتريه')}  style={{backgroundColor:"#161616",color:"#a1a1a1", border:"none",}} className={`btn btn-primary rounded-3 fs-6 ${category=='بورتريه'?'active':''}`}>بورتريه </button>
              <button onClick={()=>findCategory('مناظر طبيعية')} style={{backgroundColor:"#161616",color:"#a1a1a1", border:"none",}} className={`btn btn-primary rounded-3 fs-6 ${category=='مناظر طبيعية'?'active':''}`}>مناظر طبيعية </button>
              <button onClick={()=>findCategory('تقنيات')} style={{backgroundColor:"#161616",color:"#a1a1a1", border:"none",}} className={`btn btn-primary rounded-3 fs-6 ${category=='تقنيات'?'active':''}`}>تقنيات </button>
              <button onClick={()=>findCategory('معدات')} style={{backgroundColor:"#161616",color:"#a1a1a1", border:"none",}} className={`btn btn-primary rounded-3 fs-6 ${category=='معدات'?'active':''}`}>معدات </button>
            </div>
          </div>
        </div>
      </div>
       <div style={{borderBottom:"1px solid #737373"}}  className="all-blogs my-4">
          <div className="container">
            <div className="d-flex justify-content-between">
            <p>عرض {postList.length} مقالات</p>
              <div style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #737373"}} className="menu rounded-2 ">
                <button className={`btn ${view === "grid"?'active':''}`} style={{backgroundColor:"#161616",color:"#a1a1a1"}} onClick={() => setView("grid")} >
                  <i className='fa-solid fa-table-cells-large'></i>
                </button>
                <button  className={`btn ${view === "list"?'active':''}`} style={{backgroundColor:"#161616",color:"#a1a1a1"}} onClick={()=>setView("list")}>
                  <i className='fa-solid fa-bars'></i>
                </button>
              </div>
            </div>
            <div className="row g-3 my-3">
              {view === "grid"? postList.map((post)=>{
                return <BlogCard project={post} key={post.id}></BlogCard>;
              }):postList.map((post)=>{
                return <BlogList project={post} key={post.id}></BlogList>;
              })}
                
               
              </div>
              <div className="controls d-flex justify-content-center my-3">
                <div className="d-flex gap-2">
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'><i className='fa-solid fa-angle-right'></i></button>
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'>1</button>
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'>2</button>
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'>3</button>
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'>4</button>
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'>5</button>
                  <button style={{backgroundColor:"#161616",color:"#a1a1a1",border:"1px solid #262626 "}}  className='btn btn-primary rounded-3 py-2 px-3'><i className='fa-solid fa-angle-left'></i></button>

                </div>
              </div>
              <p className='my-4 text-center'>صفحة 5 من 5</p>
          </div>
      </div>
    </div>
  )
}
