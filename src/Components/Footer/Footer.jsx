import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <div className='footer'>
            <div className="footer-top">
                <div className="footer-top-left">
                    <p className="footer-logo">MARK<span className="logo-dot">.</span>TYSON</p>
                    <p>Research assistant, web developer and Computer Science student in Kampala, Uganda.</p>
                </div>
            </div>
            <hr />
            <div className="footer-bottom">
                <p className="footer-bottom-left">
                    © {new Date().getFullYear()} Mark Tyson Wambette. All rights reserved.
                </p>
                <div className="footer-bottom-right">
                    <a href="https://github.com/Mark123Tyson" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="mailto:marktyson799@gmail.com">Email</a>
                    <a href="#contact">Connect with Me</a>
                </div>
            </div>
        </div>
    );
};

export default Footer;
