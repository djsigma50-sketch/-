import React from 'react'
import './Header.css'

const Header = () => {
    return (
        <>
            <div className="header">
                <div className="container">
                    <div className="header__wrapper">
                        <img src="/logo.svg" alt="" />
                        <ul>
                            <a href="#home">Home</a>
                            <a href="#epizode">Episodes</a>
                            <a href="#about">About</a>
                            <a href="#contact">Contact</a>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
