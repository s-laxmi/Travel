import React, { useEffect } from 'react'
import './contact.scss'
import { FiMail, FiMapPin, FiPhoneCall, FiSend } from 'react-icons/fi'
import Aos from 'aos'
import 'aos/dist/aos.css'

const Contact = () => {
  useEffect(() => {
    Aos.init({ duration: 2000 })
  }, [])

  return (
    <section className='contact section'>
      <div className='contactContainer container'>
        <div data-aos='fade-up' className='contactTitle'>
          <small>GET IN TOUCH</small>
          <h2>Contact our pilgrimage support team</h2>
          <p>
            Reach out for help with temple details, travel planning, special rituals,
            or group bookings. We are here to make your spiritual journey smooth and memorable.
          </p>
        </div>

        <div className='contactContent grid'>
          <div data-aos='fade-right' className='contactInfo'>
            <div className='infoCard'>
              <FiMail className='icon' />
              <h4>Email Support</h4>
              <p>support@indian_temples.com</p>
            </div>

            <div className='infoCard'>
              <FiPhoneCall className='icon' />
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>

            <div className='infoCard'>
              <FiMapPin className='icon' />
              <h4>Head Office</h4>
              <p>Varanasi, Uttar Pradesh, India</p>
            </div>
          </div>

          <form data-aos='fade-left' className='contactForm'>
            <div className='inputGroup'>
              <label htmlFor='name'>Name</label>
              <input id='name' type='text' placeholder='Your name' />
            </div>
            <div className='inputGroup'>
              <label htmlFor='email'>Email</label>
              <input id='email' type='email' placeholder='Your email' />
            </div>
            <div className='inputGroup'>
              <label htmlFor='subject'>Subject</label>
              <input id='subject' type='text' placeholder='Subject for your request' />
            </div>
            <div className='inputGroup'>
              <label htmlFor='message'>Message</label>
              <textarea id='message' rows='5' placeholder='Tell us how we can help' />
            </div>
            <button type='submit' className='btn sendBtn'>
              SEND MESSAGE <FiSend className='icon' />
            </button>
          </form>
        </div>

        {/* State Helpline Numbers */}
        <div className='helplineSection'>
          <h3 data-aos='fade-up'>State Helpline Numbers for Temple Pilgrimage</h3>
          <div className='helplineGrid grid'>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Uttar Pradesh (Varanasi, Ayodhya)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-542-2206081</p>
              <p><strong>Tourism Helpline:</strong> +91-542-2413676</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Tamil Nadu (Madurai, Chidambaram)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-452-2339999</p>
              <p><strong>Tourism Helpline:</strong> +91-452-2345519</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Karnataka (Udupi, Chikmagalur)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-820-2526100</p>
              <p><strong>Tourism Helpline:</strong> +91-820-2536398</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Rajasthan (Jaipur, Pushkar)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-141-5121526</p>
              <p><strong>Tourism Helpline:</strong> +91-141-2373701</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Maharashtra (Mumbai, Nashik)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-22-23651234</p>
              <p><strong>Tourism Helpline:</strong> +91-22-2207124</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Andhra Pradesh (Tirupati, Hyderabad)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-877-2226100</p>
              <p><strong>Tourism Helpline:</strong> +91-877-2228339</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>West Bengal (Kolkata, Darjeeling)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-33-2214312</p>
              <p><strong>Tourism Helpline:</strong> +91-33-2282271</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Punjab (Amritsar, Patiala)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-183-5064100</p>
              <p><strong>Tourism Helpline:</strong> +91-183-2259062</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Himachal Pradesh (Mandi, Kangra)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-1905-222100</p>
              <p><strong>Tourism Helpline:</strong> +91-177-2658974</p>
            </div>
            <div data-aos='fade-up' className='helplineCard'>
              <h4>Uttarakhand (Haridwar, Rishikesh)</h4>
              <p><strong>Emergency:</strong> 112</p>
              <p><strong>Police:</strong> +91-1334-264100</p>
              <p><strong>Tourism Helpline:</strong> +91-1334-264250</p>
            </div>
          </div>
        </div>

        {/* Temple Security Guide */}
        <div data-aos='fade-up' className='securityGuideSection'>
          <h3>Temple Visit Security Guide</h3>
          <div className='guideContent grid'>
            <div className='guideCard'>
              <h4>📍 Before You Visit</h4>
              <ul>
                <li>Research the temple location and plan your route</li>
                <li>Check weather conditions and dress appropriately</li>
                <li>Inform someone trusted about your travel plans</li>
                <li>Keep important documents and copies safely</li>
                <li>Have emergency contacts saved on your phone</li>
                <li>Purchase travel insurance covering medical emergencies</li>
              </ul>
            </div>
            <div className='guideCard'>
              <h4>🎒 What to Carry</h4>
              <ul>
                <li>ID proof and passport photocopy</li>
                <li>Sufficient cash and cards in separate locations</li>
                <li>Prescribed medications in original packaging</li>
                <li>First aid kit with basic supplies</li>
                <li>Phone charger and portable battery</li>
                <li>Comfortable and appropriate footwear</li>
                <li>Sun protection (sunscreen, hat, umbrella)</li>
              </ul>
            </div>
            <div className='guideCard'>
              <h4>🚫 Safety Precautions</h4>
              <ul>
                <li>Avoid crowded timings, visit during off-peak hours</li>
                <li>Don't carry valuable jewelry or expensive items</li>
                <li>Keep bags and belongings close and secure</li>
                <li>Use registered transportation services</li>
                <li>Avoid accepting drinks or food from strangers</li>
                <li>Travel in groups when possible, especially at night</li>
                <li>Stay aware of your surroundings always</li>
              </ul>
            </div>
            <div className='guideCard'>
              <h4>👥 During Your Visit</h4>
              <ul>
                <li>Follow the temple's dress code and rules</li>
                <li>Remove footwear only in designated areas</li>
                <li>Be respectful to other devotees and staff</li>
                <li>Ask permission before taking photographs</li>
                <li>Stay hydrated and take regular breaks</li>
                <li>Keep contact with your travel companion</li>
                <li>Stay in well-lit, populated areas</li>
              </ul>
            </div>
            <div className='guideCard'>
              <h4>💰 Money Management</h4>
              <ul>
                <li>Use ATMs in populated areas during daytime</li>
                <li>Don't display large amounts of cash</li>
                <li>Use hotel safes for valuables and documents</li>
                <li>Keep emergency money in a separate location</li>
                <li>Inform your bank about travel plans</li>
                <li>Use credited cards for major transactions</li>
                <li>Avoid money changers outside official channels</li>
              </ul>
            </div>
            <div className='guideCard'>
              <h4>🆘 In Case of Emergency</h4>
              <ul>
                <li>Dial 112 for all emergencies (available nationwide)</li>
                <li>Contact your embassy/consulate if you're a foreigner</li>
                <li>Save local police and hospital numbers</li>
                <li>Report any theft or incident immediately</li>
                <li>Keep copies of reported documents</li>
                <li>Contact your travel insurance provider</li>
                <li>Reach out to your trusted contacts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
