import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='pt-5 text-center'>
      <h1 style={{fontWeight:"900",fontSize:"180px"}}>404</h1>
      <h4>عفواً! الصفحة غير موجودة</h4>
      <p>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.</p>
      <div className="d-flex gap-2 mb-5 mt-5 justify-content-center">
          <Link to="/" className="btnLink  py-3  fw-semibold rounded-pill">
          <span>الذهاب للرئيسية</span>
          <i className="fa-solid fa-arrow-left" />
        </Link>
        <Link to="/blog" style={{backgroundColor:"transparent",border:"#333333 2px solid"}} className="btnLink  py-3  fw-semibold rounded-pill">
          <i className="fa-solid fa-circle-info" />
          <span>تصفح المقالات </span>
        </Link>
        </div>
    </div>
  )
}
