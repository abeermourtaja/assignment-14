import React from 'react'
import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <div>
      <div className="footer py-4 mt-3 border-bottom">
        <div className="container">
          <div className="row g-1">
            <div style={{width:"23%"}} className="col-3 ">
              <div className="d-flex gap-2 align-items-center">
                <div style={{backgroundColor:"#fd6f00"}} className="avatar rounded-3 d-flex justify-content-center align-items-center">ع</div>
                <h4 style={{fontSize:"20px"}} className='fw-bold'>عدسة</h4>
              </div>
              <p className='py-2' style={{color:"#737373",fontSize:"14px"}}>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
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
                <a style={{backgroundColor:"#262626",width: "40px",height: "40px"}} className='rounded-3 d-flex justify-content-center align-items-center'>
                  <i className="fa-brands fa-youtube"></i>
                </a>
            </div>
            </div>
            <div style={{ width: "25%" }} className="text-end">
            <h4 className="fs-6 fw-bold py-2">استكشف</h4>
            <ul className="d-flex flex-column p-0 m-0 list-unstyled">
              <li className='py-2'><Link style={{fontSize:"14px"}}  href="">الرئيسية</Link></li>
              <li className='py-2'><Link style={{fontSize:"14px"}}  href="">المدونة</Link></li>
              <li className='py-2'><Link style={{fontSize:"14px"}}  href="">من نحن</Link></li>
            </ul>
            </div>
            <div style={{ width: "25%" }} className="text-end">
              <h4 className="fs-6 fw-bold py-2">التصنيفات</h4>
              <ul className="d-flex flex-column p-0 m-0 list-unstyled">
                <li className='py-2'><Link style={{fontSize:"14px"}}  href="">إضاءة</Link></li>
                <li className='py-2'><Link style={{fontSize:"14px"}}  href="">بورتريه</Link></li>
                <li className='py-2'><Link style={{fontSize:"14px"}}  href="">مناظر طبيعية </Link></li>
                <li className='py-2'><Link style={{fontSize:"14px"}}  href="">تقنيات </Link></li>
              </ul>
            </div>
            <div style={{ width: "22%" }} className="text-end">
              <h4 className="fs-6 fw-bold py-2">ابقى على اطلاع</h4>
              <p className='py-2'>اشترك للحصول على أحدث المقالات والتحديثات.</p>
              <input style={{backgroundColor:"#161616"}} type="text" className='form-control py-2' placeholder='ادخل بريدك الالكتروني'/>
              <button style={{backgroundColor:"#f56b13" ,border:"none"}} className='btn btn-primary w-100 mt-3'>اشترك</button>
            </div>

        </div>
        </div>
      </div>
      <div className="container my-3">
        <div style={{fontSize:"14px",color:"#525252"}} className="d-flex justify-content-between">
        <p>© 2026 عدسة. صنع بكل  جميع الحقوق محفوظة.</p>
        <div className="d-flex gap-3">
          <a href="">سياسة الخصوصية</a>
          <a href="">شروط الخدمة</a>
        </div>
      </div>
      </div>
    </div>
  )
}
