import React from 'react'
import './nav.scss';
import DateTime from './DateTime';
const Nav = () => {
  return (
    <nav>
        <div className="left">
            <div className='apple-icon'>
                <img src="./nav-links/apple.svg" alt="" />
            </div>

            <div className="nav-item">
                <p>Poojan Khandhala</p>
            </div>

            <div className="nav-item">
                <p>Files</p>
            </div>
            
            <div className='nav-item'>
                <p>Window</p>
            </div>

            <div className="nav-item">
                <p>Terminal</p>
            </div>
        </div>
        <div className='right'>
            <div className="nav-icon">
                <img src="/nav-links/wifi.svg" alt="" />
            </div>
            <div className="nav-item">
                <DateTime/>
            </div>


        </div>
    </nav>
  )
}

export default Nav