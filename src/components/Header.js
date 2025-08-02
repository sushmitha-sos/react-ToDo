import React from 'react'
import { NavLink } from "react-router-dom";

function Header() {
    return (
        <div>

            <nav className="navbar navbar-expand-lg bg-body-tertiary" style={{ backgrounColor: '#e3f2fd' }}>
                <div className="container-fluid">
                    <a className="navbar-brand h1" href="#" style={{ fontSize: '30px', fontFamily: 'cursive' }}><i className="fa fa-check" aria-hidden="true"></i>To Do</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav" style={{ fontSize: '30px' }}>

                            <a className="nav-link" href="#" style={{ marginLeft: '40px', color: 'black', fontFamily: 'cursive' }}>Tasks</a>

                        </div>
                    </div>
                </div>
            </nav >
        </div >
    )
}

export default Header
