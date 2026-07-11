import React, { useEffect, useState } from 'react'
import './home.scss'
import video from '../../Assets/video.mp4'
import { GrLocation } from "react-icons/gr"
import { HiFilter } from "react-icons/hi"
import { FaFacebookF } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaTripadvisor } from "react-icons/fa"
import { BsListTask } from "react-icons/bs"
import { TbApps } from "react-icons/tb"

import Aos from 'aos'
import 'aos/dist/aos.css'

const Home = ({ filters, onFilterChange }) => {
  const [destination, setDestination] = useState(filters.destination || '')
  const [date, setDate] = useState(filters.date || '')
  const [price, setPrice] = useState(filters.maxPrice || 5000)

  useEffect(() => {
    Aos.init({ duration: 2000 })
  }, [])

  useEffect(() => {
    setDestination(filters.destination || '')
    setDate(filters.date || '')
    setPrice(filters.maxPrice || 5000)
  }, [filters])

  const applyFilters = () => {
    if (onFilterChange) {
      onFilterChange({ destination, date, maxPrice: price })
    }
  }

  return (
   <section className='home'>
    <div className="overlay"></div>
      <video src={video} muted autoPlay loop type="video/mp4"></video>
   
   <div className="homeContent container">
    <div className="textDiv">
      <span data-aos="fade-up"
       className="smallText">
       Browse temples by state, city or name
      </span>

      <h1 data-aos="fade-up"
      className="homeTitle">
        Search your Pilgrim
      </h1>

      <p className="homeSubtitle" data-aos="fade-up">
        Find temple details, pilgrimage information, and use provided guidelines to plan your visit.
      </p>

    </div>

    <div data-aos="fade-up" className="cardDiv grid">
       <div className="destinationInput">
        <label htmlFor="city">Search your destination:</label>
        <div className="input flex">
          <input
            type="text"
            placeholder='Search by state, city or temple name'
            value={destination}
            onChange={e => setDestination(e.target.value)}
          />
          <GrLocation className='icon' />
        </div>
       </div>
        <div className="dateInput">
        <label htmlFor="city">Select your date:</label>
        <div className="input flex">
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>
       </div>

        <div className="priceInput">
        <div className="label_total flex">
          <label htmlFor="price">Max price:</label>
          <h3 className="total">rs{price}</h3>
        </div>
        <div className="input flex">
          <input
            type="range"
            max="5000"
            min="1000"
            value={price}
            onChange={e => setPrice(Number(e.target.value))}
          />
        </div>
        </div>
         <button type="button" className="searchOptions flex" onClick={applyFilters}>
          <HiFilter className='icon'/>
          <span>APPLY FILTERS</span>
         </button>

       </div>

       <div data-aos="fade-up"
        className="homeFooterIcons flex">
        <div className="rightIcons">
         <FaFacebookF className='icon'/>
         <FaInstagram className='icon'/>
         <FaTripadvisor className='icon'/>
        </div>

         <div className="leftIcons">
          <BsListTask className='icon'/>
           <TbApps className='icon'/>
        </div>
       </div>
    </div>
   


   </section>
  )
}

export default Home
