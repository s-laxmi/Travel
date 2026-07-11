import React, { useState } from 'react'
import './reviews.scss'
import { FaStar, FaUser } from 'react-icons/fa'
import Aos from 'aos'
import 'aos/dist/aos.css'

const Reviews = () => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      rating: 5,
      reviewType: "website",
      title: "Excellent Platform",
      description: "Amazing website for finding temples and planning pilgrimages. Very user-friendly and informative!",
      date: "2024-04-20",
      temple: ""
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 5,
      reviewType: "temple",
      title: "Kashi Vishwanath Experience",
      description: "Visiting Kashi Vishwanath was spiritual and peaceful. The timings and guidelines provided were very helpful.",
      date: "2024-04-18",
      temple: "Kashi Vishwanath Temple"
    },
    {
      id: 3,
      name: "Amit Patel",
      rating: 4,
      reviewType: "comparison",
      title: "Tirupati vs Somnath",
      description: "Both are amazing temples. Tirupati is more crowded but has better facilities. Somnath is more serene and peaceful.",
      date: "2024-04-15",
      temple: "Tirupati Balaji Temple, Somnath Temple"
    }
  ])

  const [formData, setFormData] = useState({
    name: '',
    reviewType: 'website',
    temple: '',
    title: '',
    description: '',
    rating: 5
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmitReview = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.title || !formData.description) {
      alert('Please fill in all required fields!')
      return
    }

    if (formData.reviewType === 'temple' && !formData.temple) {
      alert('Please select a temple for your review!')
      return
    }

    const newReview = {
      id: reviews.length + 1,
      ...formData,
      date: new Date().toISOString().split('T')[0]
    }

    setReviews([newReview, ...reviews])
    setFormData({
      name: '',
      reviewType: 'website',
      temple: '',
      title: '',
      description: '',
      rating: 5
    })
    alert('Thank you for your review!')
  }

  const temples = [
    "Kashi Vishwanath Temple",
    "Tirupati Balaji Temple",
    "Somnath Temple",
    "Golden Temple",
    "Badrinath Temple",
    "Kedarnath Temple"
  ]

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar key={i} className={i < rating ? 'star filled' : 'star empty'} />
    ))
  }

  return (
    <section className='reviews container section'>
      <div className='secTitle'>
        <h3 data-aos="fade-right" className='title'>
          User Reviews & Recommendations
        </h3>
        <p data-aos="fade-right" className='subtitle'>
          Share your experience or help others choose the best temple
        </p>
      </div>

      <div className='reviewsContainer grid'>
        {/* Review Form */}
        <div data-aos="fade-up" className='reviewForm'>
          <h4>Share Your Review</h4>
          <form onSubmit={handleSubmitReview}>
            <div className='formGroup'>
              <label>Your Name *</label>
              <input
                type='text'
                name='name'
                value={formData.name}
                onChange={handleInputChange}
                placeholder='Enter your name'
                required
              />
            </div>

            <div className='formGroup'>
              <label>Review Type *</label>
              <select
                name='reviewType'
                value={formData.reviewType}
                onChange={handleInputChange}
                required
              >
                <option value='website'>Website Review</option>
                <option value='temple'>Temple Review</option>
                <option value='comparison'>Temple Comparison & Advice</option>
              </select>
            </div>

            {formData.reviewType === 'temple' && (
              <div className='formGroup'>
                <label>Select Temple *</label>
                <select
                  name='temple'
                  value={formData.temple}
                  onChange={handleInputChange}
                  required
                >
                  <option value=''>Choose a temple...</option>
                  {temples.map((temple, idx) => (
                    <option key={idx} value={temple}>{temple}</option>
                  ))}
                </select>
              </div>
            )}

            <div className='formGroup'>
              <label>Rating *</label>
              <div className='ratingInput'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type='button'
                    className={`starBtn ${formData.rating >= star ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
            </div>

            <div className='formGroup'>
              <label>Title *</label>
              <input
                type='text'
                name='title'
                value={formData.title}
                onChange={handleInputChange}
                placeholder='e.g., Amazing Experience, Best Temple...'
                required
              />
            </div>

            <div className='formGroup'>
              <label>Your Review *</label>
              <textarea
                name='description'
                value={formData.description}
                onChange={handleInputChange}
                placeholder='Share your experience, recommendations, or advice...'
                rows='6'
                required
              ></textarea>
            </div>

            <button type='submit' className='btn submitBtn'>
              Submit Review
            </button>
          </form>
        </div>

        {/* Reviews Display */}
        <div className='reviewsList'>
          <h4>All Reviews ({reviews.length})</h4>
          <div className='reviewsGrid'>
            {reviews.map((review) => (
              <div key={review.id} data-aos="fade-up" className='reviewCard'>
                <div className='reviewHeader'>
                  <div className='userInfo'>
                    <div className='userIcon'>
                      <FaUser />
                    </div>
                    <div>
                      <h5>{review.name}</h5>
                      <p className='reviewDate'>{review.date}</p>
                    </div>
                  </div>
                  <div className='ratingStars'>
                    {renderStars(review.rating)}
                  </div>
                </div>

                <div className='reviewBadge'>
                  {review.reviewType === 'website' && <span className='badge website'>Website Review</span>}
                  {review.reviewType === 'temple' && <span className='badge temple'>Temple Review</span>}
                  {review.reviewType === 'comparison' && <span className='badge comparison'>Comparison & Advice</span>}
                </div>

                {review.temple && (
                  <p className='templeInfo'><strong>Temple:</strong> {review.temple}</p>
                )}

                <h5 className='reviewTitle'>{review.title}</h5>
                <p className='reviewDescription'>{review.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
