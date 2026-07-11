import React, { useState } from 'react'
import './packages.scss'
import { FaMapMarkerAlt, FaHotel, FaUtensils, FaShieldAlt, FaWifi } from 'react-icons/fa'
import Aos from 'aos'
import 'aos/dist/aos.css'

const Packages = () => {
  const [expandedTemple, setExpandedTemple] = useState(null)
  const [bookingTemple, setBookingTemple] = useState(null)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    people: 1,
    startDate: '',
    endDate: ''
  })

  const packagesData = [
    {
      id: 1,
      name: "Kashi Vishwanath Temple",
      state: "Uttar Pradesh",
      city: "Varanasi",
      deity: "Lord Shiva",
      expenses: {
        templeEntry: "Free",
        poojaOfferings: "100-500",
        prasad: "20-100",
        total: "120-600 per person"
      },
      stay: {
        budget: "300-500 per night",
        moderate: "700-1500 per night",
        luxury: "2000-5000+ per night",
        nearTemple: "Yes, many options within 500m"
      },
      food: {
        streetFood: "50-100",
        localRestaurant: "200-500",
        hotelFood: "500-1500",
        specialities: "Banarasi Paan, Chikhalwali, Malaiyyo"
      },
      security: {
        safetyRating: "Generally Safe",
        crowdManagement: "Moderate to Heavy crowds",
        timing: "Best to visit early morning (5-8 AM)",
        precautions: "Avoid carrying valuables, be cautious in crowded areas"
      },
      facilities: [
        "Restrooms near main entrance",
        "Cloakroom for bags",
        "Prasad shops",
        "Medical help desk",
        "Parking available",
        "Guide services",
        "ATM nearby"
      ]
    },
    {
      id: 2,
      name: "Tirupati Balaji Temple",
      state: "Andhra Pradesh",
      city: "Tirupati",
      deity: "Lord Venkateswara",
      expenses: {
        templeEntry: "Free",
        darshanOptions: "100-5000 (depends on darshan type)",
        offerings: "50-500",
        total: "150-5500 per person"
      },
      stay: {
        budget: "400-600 per night",
        moderate: "1000-2000 per night",
        luxury: "2500-6000+ per night",
        nearTemple: "Yes, accommodation available on temple premises"
      },
      food: {
        streetFood: "80-150",
        localRestaurant: "300-600",
        templeFood: "100-200",
        specialities: "Idli, Dosa, South Indian cuisine"
      },
      security: {
        safetyRating: "Very Safe",
        crowdManagement: "Well organized queues",
        timing: "Open 24 hours, best 2:30-6:00 AM",
        precautions: "Follow queue system, don't bring leather items"
      },
      facilities: [
        "Multiple queue systems",
        "Rest areas for devotees",
        "Medical help desk",
        "Accommodation at Anna Canteen",
        "Prasad counter",
        "Official shops",
        "Luggage storage"
      ]
    },
    {
      id: 3,
      name: "Somnath Temple",
      state: "Gujarat",
      city: "Somnath",
      deity: "Lord Shiva",
      expenses: {
        templeEntry: "Free",
        poojaOfferings: "200-1000",
        prasad: "50-200",
        total: "250-1200 per person"
      },
      stay: {
        budget: "500-800 per night",
        moderate: "1200-2000 per night",
        luxury: "2500-5000+ per night",
        nearTemple: "Yes, near beach area"
      },
      food: {
        streetFood: "100-200",
        localRestaurant: "400-800",
        hotelFood: "800-2000",
        specialities: "Khichdi, Dhokla, Seafood"
      },
      security: {
        safetyRating: "Safe",
        crowdManagement: "Moderate crowds",
        timing: "6:00 AM - 10:00 PM",
        precautions: "Avoid monsoon season, be careful at beach"
      },
      facilities: [
        "Beach nearby",
        "Parking available",
        "Medical facilities",
        "Prasad shops",
        "Somnath Museum",
        "Guide services",
        "Restaurant options"
      ]
    },
    {
      id: 4,
      name: "Golden Temple (Harmandir Sahib)",
      state: "Punjab",
      city: "Amritsar",
      deity: "Sikh Holy Shrine",
      expenses: {
        templeEntry: "Free",
        langar: "Free",
        offerings: "100-500",
        total: "100-500 per person (optional)"
      },
      stay: {
        budget: "300-600 per night",
        moderate: "800-1500 per night",
        luxury: "2000-4000+ per night",
        nearTemple: "Yes, budget options available"
      },
      food: {
        langar: "Free community meal",
        localDishes: "200-500",
        hotelFood: "400-1200",
        specialities: "Punjabi Cuisine, Chole Bhature"
      },
      security: {
        safetyRating: "Very Safe",
        crowdManagement: "Well organized",
        timing: "4:30 AM - 11:30 PM",
        precautions: "Remove shoes, cover head, maintain silence"
      },
      facilities: [
        "Free Langar (food)",
        "Accommodation near temple",
        "Medical facilities",
        "Cloakroom for shoes",
        "Museum",
        "Parking area",
        "Ablution facilities"
      ]
    },
    {
      id: 5,
      name: "Badrinath Temple",
      state: "Uttarakhand",
      city: "Badrinath",
      deity: "Lord Vishnu",
      expenses: {
        templeEntry: "Free",
        poojaOfferings: "200-1000",
        prasad: "50-150",
        total: "250-1150 per person"
      },
      stay: {
        budget: "800-1200 per night",
        moderate: "1500-2500 per night",
        luxury: "3000-5000+ per night",
        nearTemple: "Limited options, booking essential"
      },
      food: {
        localFood: "300-600",
        dhabas: "200-400",
        hotelFood: "600-1500",
        specialities: "Dal, Rice, simple vegetarian food"
      },
      security: {
        safetyRating: "Safe (mountain region)",
        crowdManagement: "Seasonal, best May-June, Sept-Oct",
        timing: "6:00 AM - 12:00 PM, 3:00 PM - 8:00 PM",
        precautions: "Acclimatize to altitude, warm clothing needed"
      },
      facilities: [
        "Pilgrim accommodation",
        "Medical aid centers",
        "Food stalls",
        "Helicopter services",
        "Parking",
        "Basic amenities",
        "Guide services"
      ]
    },
    {
      id: 6,
      name: "Kedarnath Temple",
      state: "Uttarakhand",
      city: "Kedarnath",
      deity: "Lord Shiva",
      expenses: {
        templeEntry: "Free",
        poojaOfferings: "200-1000",
        prasad: "50-200",
        total: "250-1200 per person"
      },
      stay: {
        budget: "600-1000 per night",
        moderate: "1200-2000 per night",
        luxury: "2500-4000+ per night",
        nearTemple: "Limited, mostly budget options"
      },
      food: {
        localFood: "250-500",
        dhabas: "150-350",
        hotelFood: "500-1200",
        specialities: "Dal, Roti, Vegetarian dishes"
      },
      security: {
        safetyRating: "Safe (high altitude)",
        crowdManagement: "Seasonal, May-June, Sept-Oct best",
        timing: "6:00 AM - 1:00 PM, 3:00 PM - 9:00 PM",
        precautions: "Trek required, physical fitness needed, altitude awareness"
      },
      facilities: [
        "Pilgrim guesthouses",
        "Medical aid",
        "Food outlets",
        "Trek guides",
        "Horse/pony rental",
        "Basic amenities",
        "Parking at base"
      ]
    }
  ]

  const toggleExpand = (id) => {
    setExpandedTemple(expandedTemple === id ? null : id)
  }

  const handleBooking = (temple) => {
    setBookingTemple(temple)
    setFormData({ name: '', email: '', phone: '', people: 1, startDate: '', endDate: '' })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmitBooking = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.phone || !formData.startDate || !formData.endDate) {
      alert('Please fill in all fields')
      return
    }
    setBookingConfirmed(true)
  }

  const handleConfirmBooking = () => {
    alert(`Thank you for booking! We'll contact you at ${formData.email} with confirmation details.`)
    setBookingTemple(null)
    setBookingConfirmed(false)
    setFormData({ name: '', email: '', phone: '', people: 1, startDate: '', endDate: '' })
  }

  const groupByState = () => {
    const grouped = {}
    packagesData.forEach(temple => {
      if (!grouped[temple.state]) {
        grouped[temple.state] = []
      }
      grouped[temple.state].push(temple)
    })
    return grouped
  }

  const stateGroups = groupByState()

  return (
    <section className='packages container section'>
      <div className='secTitle'>
        <h3 data-aos="fade-right" className='title'>
          Temple Pilgrimage Packages
        </h3>
        <p data-aos="fade-right" className='subtitle'>
          Complete expense breakdown and facilities for every temple pilgrimage
        </p>
      </div>

      <div className='packagesContainer'>
        {Object.entries(stateGroups).map(([state, temples]) => (
          <div key={state} className='stateSection' data-aos="fade-up">
            <h2 className='stateTitle'>{state}</h2>

            <div className='templesGrid'>
              {temples.map(temple => (
                <div
                  key={temple.id}
                  className={`packageCard ${expandedTemple === temple.id ? 'expanded' : ''}`}
                  onClick={() => toggleExpand(temple.id)}
                >
                  <div className='cardHeader'>
                    <div>
                      <h4 className='templeName'>{temple.name}</h4>
                      <p className='deity'><FaMapMarkerAlt className='icon' /> {temple.deity}</p>
                    </div>
                    <span className='toggleIcon'>{expandedTemple === temple.id ? '−' : '+'}</span>
                  </div>

                  {expandedTemple === temple.id && (
                    <div className='cardDetails'>
                      {/* Expenses */}
                      <div className='detailSection'>
                        <h5 className='sectionTitle'>💰 Expenses</h5>
                        <div className='detailContent'>
                          {Object.entries(temple.expenses).map(([key, value]) => (
                            <div key={key} className='detailItem'>
                              <span className='label'>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</span>
                              <span className='value'>₹{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stay */}
                      <div className='detailSection'>
                        <h5 className='sectionTitle'><FaHotel className='icon' /> Accommodation</h5>
                        <div className='detailContent'>
                          {Object.entries(temple.stay).map(([key, value]) => (
                            <div key={key} className='detailItem'>
                              <span className='label'>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</span>
                              <span className='value'>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Food */}
                      <div className='detailSection'>
                        <h5 className='sectionTitle'><FaUtensils className='icon' /> Food & Dining</h5>
                        <div className='detailContent'>
                          {Object.entries(temple.food).map(([key, value]) => (
                            <div key={key} className='detailItem'>
                              <span className='label'>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</span>
                              <span className='value'>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Security */}
                      <div className='detailSection'>
                        <h5 className='sectionTitle'><FaShieldAlt className='icon' /> Safety & Security</h5>
                        <div className='detailContent'>
                          {Object.entries(temple.security).map(([key, value]) => (
                            <div key={key} className='detailItem'>
                              <span className='label'>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</span>
                              <span className='value'>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Facilities */}
                      <div className='detailSection'>
                        <h5 className='sectionTitle'><FaWifi className='icon' /> Facilities Available</h5>
                        <div className='facilitiesList'>
                          {temple.facilities.map((facility, idx) => (
                            <span key={idx} className='facility'>✓ {facility}</span>
                          ))}
                        </div>
                      </div>

                      <button className='bookBtn' onClick={() => handleBooking(temple)}>
                        Book This Package
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Booking Form Modal */}
      {bookingTemple && !bookingConfirmed && (
        <div className='bookingModal'>
          <div className='bookingForm'>
            <button className='closeBtn' onClick={() => setBookingTemple(null)}>✕</button>
            
            {/* Temple Summary */}
            <div className='templeBookingSummary'>
              <h3>{bookingTemple.name}</h3>
              <p className='location'>📍 {bookingTemple.city}, {bookingTemple.state}</p>
              <p className='deity'>🙏 Deity: {bookingTemple.deity}</p>
              
              <div className='summaryGrid'>
                <div className='summaryItem'>
                  <span className='label'>Total Cost</span>
                  <span className='value'>₹{bookingTemple.expenses.total}</span>
                </div>
                <div className='summaryItem'>
                  <span className='label'>Safety Rating</span>
                  <span className='value'>{bookingTemple.security.safetyRating}</span>
                </div>
                <div className='summaryItem'>
                  <span className='label'>Best Timing</span>
                  <span className='value'>{bookingTemple.security.timing}</span>
                </div>
                <div className='summaryItem'>
                  <span className='label'>Accommodation</span>
                  <span className='value'>{bookingTemple.stay.nearTemple}</span>
                </div>
              </div>

              <div className='summarySection'>
                <h5>Key Facilities:</h5>
                <div className='facilitiesGrid'>
                  {bookingTemple.facilities.slice(0, 4).map((facility, idx) => (
                    <span key={idx} className='facilityTag'>✓ {facility}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className='formDivider'></div>
            
            <h4 className='formTitle'>Your Booking Details</h4>
            <form onSubmit={handleSubmitBooking}>
              <div className='formGroup'>
                <label>Full Name *</label>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder='Enter your full name'
                  required
                />
              </div>

              <div className='formGroup'>
                <label>Email Address *</label>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder='Enter your email'
                  required
                />
              </div>

              <div className='formGroup'>
                <label>Phone Number *</label>
                <input
                  type='tel'
                  name='phone'
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder='Enter your phone number'
                  required
                />
              </div>

              <div className='formGroup'>
                <label>Number of People *</label>
                <input
                  type='number'
                  name='people'
                  value={formData.people}
                  onChange={handleFormChange}
                  min='1'
                  required
                />
              </div>

              <div className='formGroup'>
                <label>Start Date *</label>
                <input
                  type='date'
                  name='startDate'
                  value={formData.startDate}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className='formGroup'>
                <label>End Date *</label>
                <input
                  type='date'
                  name='endDate'
                  value={formData.endDate}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <button type='submit' className='submitBtn'>Proceed to Confirmation</button>
            </form>
          </div>
        </div>
      )}

      {/* Booking Confirmation Page */}
      {bookingTemple && bookingConfirmed && (
        <div className='bookingModal'>
          <div className='confirmationPage'>
            <h3>✓ Booking Confirmed!</h3>
            <div className='confirmationDetails'>
              <div className='detailBox'>
                <h4>Temple</h4>
                <p>{bookingTemple.name}</p>
                <p className='location'>{bookingTemple.city}, {bookingTemple.state}</p>
              </div>

              <div className='detailBox'>
                <h4>Pilgrim Details</h4>
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
              </div>

              <div className='detailBox'>
                <h4>Trip Details</h4>
                <p><strong>Number of People:</strong> {formData.people}</p>
                <p><strong>Start Date:</strong> {new Date(formData.startDate).toLocaleDateString()}</p>
                <p><strong>End Date:</strong> {new Date(formData.endDate).toLocaleDateString()}</p>
                <p><strong>Duration:</strong> {Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))} days</p>
              </div>

              <div className='detailBox highlight'>
                <h4>Estimated Cost</h4>
                <p className='costBreakdown'>{bookingTemple.expenses.total}</p>
                <p className='note'>*Actual cost may vary based on services selected</p>
              </div>
            </div>

            <div className='confirmationMessage'>
              <p>Thank you for booking with us! We will contact you soon at <strong>{formData.email}</strong> with further details and payment information.</p>
            </div>

            <button className='confirmBtn' onClick={handleConfirmBooking}>Done</button>
          </div>
        </div>
      )}

      <div className='notesSection'>
        <h4>Important Notes:</h4>
        <ul>
          <li>Prices are approximate and may vary based on season and availability</li>
          <li>Stay prices are per room per night</li>
          <li>Food prices are per meal per person</li>
          <li>Festivals and peak seasons may have higher prices</li>
          <li>Book accommodations in advance during pilgrimage seasons</li>
          <li>Always follow temple dress codes and guidelines</li>
        </ul>
      </div>
    </section>
  )
}

export default Packages
