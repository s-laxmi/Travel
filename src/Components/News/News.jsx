import React, { useEffect, useState } from 'react'
import './news.scss'
import Aos from 'aos'
import 'aos/dist/aos.css'
import pilgrimageData from './pilgrimageData'

const News = () => {
  useEffect(() => {
    Aos.init({ duration: 2000 })
  }, [])

  const [expandedArticles, setExpandedArticles] = useState({})
  const [visibleCount, setVisibleCount] = useState(9)

  const toggleReadMore = (id) => {
    setExpandedArticles(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const articles = pilgrimageData.map((item, index) => ({
    id: index + 1,
    title: `Pilgrimage Sites in ${item.state}`,
    date: 'April 22, 2026',
    description: item.description,
    fullDescription: `Major sites: ${item.sites.join(', ')}. ${item.fullDescription}`
  }))

  const visibleArticles = articles.slice(0, visibleCount)

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 9, articles.length))
  }

  return (
    <section className='news section'>
      <div className='newsContainer container'>
        <div className='newsHeader' data-aos='fade-up'>
          <small>NEWS & UPDATES</small>
          <h2>Latest temple travel news and pilgrimage stories</h2>
          <p>
            Keep up with important announcements, new temple openings, festival schedules,
            and practical guidance for your next spiritual journey.
          </p>
        </div>

        <div className='newsGrid'>
          {visibleArticles.map(article => (
            <article key={article.id} className='newsCard' data-aos='fade-up'>
              <div className='newsMeta'>
                <span className='newsDate'>{article.date}</span>
              </div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              {expandedArticles[article.id] && (
                <p className='fullDescription'>{article.fullDescription}</p>
              )}
              <button className='btn readMore' onClick={() => toggleReadMore(article.id)}>
                {expandedArticles[article.id] ? 'Read Less' : 'Read More'}
              </button>
            </article>
          ))}
        </div>
        {visibleCount < articles.length && (
          <div className='loadMoreContainer'>
            <button className='btn loadMoreBtn' onClick={loadMore}>
              Load More Articles
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default News
