import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import styles from "./Navbar.module.css";
export default function Navbar() {
  return (
    <div >
        <nav className={`navbar navbar-expand-lg bg-body-tertiary fixed-top ${styles.navbar}`}>
            <div className="container-lg container-fluid">
                <div className='d-flex align-items-center'>
                    <img style={{width:"50px"}} src="src/assets/logo.png" className='h-100' alt="" />
                    <div>
                        <h4>عدسة</h4>
                        <p style={{fontSize:"12px",color:"#d47308"}}>عالم التصوير الفوتوغرافي</p>
                    </div>
                </div>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse " id="navbarNav">
                    <ul className={"navbar-nav me-auto "+styles.border}>
                        <li className="nav-item">
                            <NavLink className={`nav-link ${styles.navItem}`} aria-current="page" to="/">الرئيسية</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={`nav-link ${styles.navItem}`} to="/blog">المدونة</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={`nav-link ${styles.navItem}`} to="/about">من نحن</NavLink>
                        </li>
                        
                    </ul>
                    <div className='me-auto d-flex gap-3 '>
                        <button className='btn btn-link '>
                            <i style={{color:"#737373"}} className="fa-solid fa-magnifying-glass"></i>
                        </button>
                        <div className='btn btn-primary py-3  fw-semibold rounded-pill btnLink'> 
                            <Link className='Link' to="/blog">ابدأ القراءة</Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}
