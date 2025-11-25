import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img1 from '../../assets/profile_img1.jpg'

const About = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About Me</h1>
                <img src={theme_pattern} alt="" />
            </div>

            <div className="about-sections">
                <div className="about-left">
                    <img src={profile_img1} alt="" className='image' />
                </div>

                <div className="about-right">
                <div className="about-para">
    <p>I’m a frontend developer with 3 years of experience, building responsive, user-friendly interfaces using HTML, CSS, JavaScript, and React. I’ve worked on e-commerce sites and dashboards.</p>
    <p>I’m passionate about clean design, smooth UX, and staying up-to-date with modern trends to craft high-quality, engaging web experiences.</p>
</div>


                    <div className="about-skills">
                        <div className="about-skill">

                            <p>HTML & CSS</p>
                            <hr style={{ width: "50%" }} />
                        </div>
                        <div className="about-skill">
                            <p>REACT JS</p>
                            <hr style={{ width: "40%" }} />
                        </div>
                        <div className="about-skill">
                            <p>JAVASCRIPT</p>
                            <hr style={{ width: "45%" }} />
                        </div>
                        <div className="about-skill">
                            <p>NEXT JS</p>
                            <hr style={{ width: "50%" }} />
                        </div>
                        <div className="about-skill">
                            <p>NODE & EXPRESS</p>
                            <hr style={{ width: "40%" }} />
                        </div>
                        <div className="about-skill">
                            
                            <p>PYTHON</p>
                            <hr style={{ width: "30%" }} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>3+</h1>
                    <p>YEARS OF EXPERIENCE</p>
                </div>
                <hr />

                <div className="about-achievement">
                    <h1>5+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
                <hr />

                <div className="about-achievement">
                    <h1>15+</h1>
                    <p>HAPPY CLIENTS</p>
                </div>
            </div>

        </div>
    )
}

export default About