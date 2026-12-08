import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {


    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
    
        formData.append("access_key", "f925016a-f817-49fe-96a9-a2e6333391d4");
    
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);
    
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: json
        }).then((res) => res.json());
    
        if (res.success) {
          alert("Thank you! Your message has been sent.");
          event.target.reset();
        } else {
          alert("Sorry, the message did not send. Please email me instead.");
        }
      };
    

    return (
        <div id='contact' className='contact'>
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>
                        Need a website, an update to your current site, or help with research work? Send me a message here or reach me by email or phone, and I'll get back to you.
                    </p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="" />
                            <p>marktyson799@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="" />
                            <p>0752 953 591</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="" />
                            <p>Kampala, Uganda</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} className="contact-right">
                    <label htmlFor="name">Your Name:</label>
                   <input id="name" type="text" placeholder='Enter your name' name='name' required/>
                   <label htmlFor="email">Your Email:</label>
                   <input id="email" type="email" placeholder='Enter your email' name='email' required/>
                   <label htmlFor="message">Write your message here:</label>
                   <textarea id="message" required name="message" rows='8' placeholder='Enter your message'></textarea>
                   <button className="contact-submit" type='submit'>Submit Now</button>


                </form>
            </div>
        </div>
    )
}

export default Contact