import React from 'react'
import { Link, Outlet } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';


export default function Navbar() {
    var em = localStorage.getItem('emailid')
    var utype = localStorage.getItem("usertype")
    function logout() {
        localStorage.removeItem('emailid')
        window.location = "/"
    }
    function alogout() {
        localStorage.removeItem('aemailid')
        localStorage.removeItem("usertype")
        window.location = "/"
    }
    if (em == null && utype == null) {
        return (
            <div style={{ backgroundColor: "#5a2a0c" }}>
                <nav className="navbar navbar-expand-lg navbar">
                    <div className="container-fluid">
                        <Link className="navbar-brand text-white" to="/">GLOBAL FLAVOURS</Link>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link className="nav-link active text-white" to="/">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/aboutus">About Us</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <Link
                                        className="nav-link dropdown-toggle text-white"
                                        to="#"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        Menu
                                    </Link>
                                    <ul className="dropdown-menu" style={{ backgroundColor: "wheat" }}>
                                        <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Veg">Veg</Link></li>
                                        <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Nonveg">Non-Veg</Link></li>
                                        <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Dessert">Dessert</Link></li>
                                        <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Drinks">Drinks</Link></li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/register">Register</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/contact">Contact Us</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/feed">Feedback</Link>
                                </li>
                            </ul>
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/login">User Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/alogin">Admin Login</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
                <Outlet />
            </div>

        )
    } else {

        if (utype == null) {
            return (
                <div style={{ backgroundColor: "#5a2a0c" }}>
                    <nav className="navbar navbar-expand-lg navbar">
                        <div className="container-fluid">
                            <Link className="navbar-brand text-white" to="/">GLOBAL FLAVOURS</Link>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon" />
                            </button>
                            <div className="collapse navbar-collapse" id="navbarNav">
                                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li className="nav-item">
                                        <Link className="nav-link active text-white" to="/">Home</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/aboutus">About Us</Link>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <Link
                                            className="nav-link dropdown-toggle text-white"
                                            to="#"
                                            role="button"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                        >
                                            Menu
                                        </Link>
                                        <ul className="dropdown-menu" style={{ backgroundColor: "wheat" }}>
                                            <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Veg">Veg</Link></li>
                                            <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Nonveg">Non-Veg</Link></li>
                                            <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Dessert">Dessert</Link></li>
                                            <li><Link className="dropdown-item" style={{ color: "#5a2a0c" }} to="/Drinks">Drinks</Link></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/contact">Contact Us</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/feedback">Feedback</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/ohistory">Order History</Link>
                                    </li>
                                </ul>
                                <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/vcart"><FontAwesomeIcon icon={faCartShopping} /></Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" onClick={() => logout()}><FontAwesomeIcon icon={faArrowRightFromBracket} /></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <Outlet />
                </div>

            )
        }
        else {
            return (
                <div style={{ backgroundColor: "#5a2a0c" }}>
                    <nav className="navbar navbar-expand-lg navbar">
                        <div className="container-fluid">
                            <Link className="navbar-brand text-white" to="/">GLOBAL FLAVOURS</Link>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon" />
                            </button>
                            <div className="collapse navbar-collapse" id="navbarNav">

                                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li className="nav-item">
                                        <Link className="nav-link text-white active" to="/">Home</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/additem">Add Item</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" to="/vieworder">View Orders</Link>
                                    </li>
                                     <li className="nav-item">
                                        <Link className="nav-link text-white" to="/charts">Reports</Link>
                                    </li>
                                </ul>
                                <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                                    <li className="nav-item">
                                        <Link className="nav-link text-white" onClick={() => alogout()}><FontAwesomeIcon icon={faArrowRightFromBracket} /></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <Outlet />
                </div>
            )

        }
    }
}
