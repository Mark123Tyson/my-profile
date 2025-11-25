import React from 'react';
import './Footer.css';
import footer_logo from '../../assets/footer_logo.svg';
import user_icon from '../../assets/user_icon.svg';

const Footer = () => {
    return (
        <div className='footer'>
            <div className="footer-top">
                <div className="footer-top-left">
                    <img src={footer_logo} alt="" />
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil labore corporis animi quibusdam aliquam dolores obcaecati fuga suscipit quia error explicabo iusto, dolorem aut, eligendi illo! Assumenda, aspernatur. Itaque, repellat!</p>
                </div>
                <div className="footer-top-right">
                    <div className="footer-email-input">
                        <img src={user_icon} alt="" />
                        <input type="email" placeholder='Enter your email' />
                    </div>
                    <div className="footer-subscribe">Subscribe</div>
                </div>
            </div>
            <hr />
            <div className="footer-bottom">
                <p className="footer-bottom-left">
                    2025 Mark Tyson. All rights reserved.
                </p>
                <div className="footer-bottom-right">
                    <p>Terms of services</p>
                    <p>Privacy Policy</p>
                    <p>Connect with Me</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;