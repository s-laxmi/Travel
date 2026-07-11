import React,{useEffect} from 'react'
import './footer.scss'
import video2 from '../../Assets/video2.mp4'
import { FiSend } from "react-icons/fi"
import { MdTravelExplore } from "react-icons/md"
import { FaXTwitter } from "react-icons/fa6"
import { AiFillYoutube } from "react-icons/ai"
import { AiFillInstagram } from "react-icons/ai"
import { FaTripadvisor } from "react-icons/fa"
import { FiChevronRight } from "react-icons/fi"

import Aos from 'aos'
import 'aos/dist/aos.css'

const Footer = () => {
 //Lets create a react hook to add a scroll animation...

  useEffect(()=>{
    Aos.init({duration:2000})
  },[])



  return (
   <section className='footer'>
    <div className='videoDiv'>
    <video src={video2} loop autoplay muted type="video/mp4"></video>
    </div>

    <div className="secContent container">
      <div className="contactDiv flex">
        <div data-aos="fade-up" className="text">
          <small>KEEP IN TOUCH</small>
          <h2>Start your pilgrimage journey with us.</h2>
        </div>

        <div className="inputDiv flex">
          <input data-aos="fade-up" type="text" placeholder='Enter Email Address'/>
          <button data-aos="fade-up" className='btn flex' type='submit'>
            SEND <FiSend  className='icon'/>
          </button>
        </div>
      </div>

      <div className="footerCard flex">
        <div className="footerIntro flex">
          <div className="logoDiv">
            <a href="#" className='logo flex'>
              <MdTravelExplore className='icon'/>
              Indian_Temples.
              
            </a>
          </div>
          <div data-aos="fade-up" className="footerParagraph">
            Discover the spiritual heritage of India by exploring temples,
            traditions, and pilgrimage routes. 
            Our platform provides trusted information to help you plan a peaceful and memorable spiritual journey.
          </div>
          <div data-aos="fade-up" className="footerSocials flex">
            <FaXTwitter className='icon'/>
            <AiFillYoutube className='icon'/>
             <AiFillInstagram className='icon'/>
             <FaTripadvisor className='icon'/>
          </div>
        </div>
      
        <div className="footerLink grid">
           {/* Group One */}
           <div data-aos="fade-up" data-aos-duration="3000" className="linkGroup">
            <span className="groupTitle">
                OUR AGENCY 
            </span>
            <li className="footerList flex">
              <FiChevronRight className='icon' />
              Services
            </li>

             <li className="footerList flex">
              <FiChevronRight className='icon' />
             Insurance
            </li>

            <li className="footerList flex">
              <FiChevronRight className='icon' />
              Agency
            </li>

            <li className="footerList flex">
              <FiChevronRight className='icon' />
            Tourism
            </li>

            
            <li className="footerList flex">
              <FiChevronRight className='icon' />
            Payment
            </li>
           </div>

             {/* Group Two */}
           <div data-aos="fade-up" data-aos-duration="4000" className="linkGroup">
            <span className="groupTitle">
                PARTNERS 
            </span>
            <li className="footerList flex">
              <FiChevronRight className='icon' />
              Bookings
            </li>

             <li className="footerList flex">
              <FiChevronRight className='icon' />
             Rentcars
            </li>

            <li className="footerList flex">
              <FiChevronRight className='icon' />
              HostelWorld
            </li>

            <li className="footerList flex">
              <FiChevronRight className='icon' />
            Trivago
            </li>

            
            <li className="footerList flex">
              <FiChevronRight className='icon' />
            TripAdvisor
            </li>
           </div>
             {/* Group Three */}
           <div  data-aos="fade-up" data-aos-duration="5000" className="linkGroup">
            <span className="groupTitle">
              LAST MINUTE
            </span>
            <li className="footerList flex">
              <FiChevronRight className='icon' />
              Kashi Vishwanath Temple
            </li> 

             <li className="footerList flex">
              <FiChevronRight className='icon' />
             Mahabodhi Temple
            </li>

            <li className="footerList flex">
              <FiChevronRight className='icon' />
             Baidyanath Dham
            </li>

            <li className="footerList flex">
              <FiChevronRight className='icon' />
            Mahavir Mandir
            </li>

            
            <li className="footerList flex">
              <FiChevronRight className='icon' />
            Vindhyavasini Devi Temple
            </li>
           </div>
        </div>
         
         <div  className="footerDiv flex">
          <small> BEST PILGRIM WEBSITE</small>
          <hr/>
          <small> COPYRIGHT ©️ 2026</small>
         </div>

      </div>
    </div>
   </section>
  )
}

export default Footer
