import React, { useEffect, useState } from 'react'
import './about.scss'
import { FiBarChart2, FiUsers, FiGlobe, FiHeart, FiMapPin, FiAward } from 'react-icons/fi'
import Aos from 'aos'
import 'aos/dist/aos.css'

const About = () => {
  const [animatedStats, setAnimatedStats] = useState({
    visitors: 0,
    connected: 0,
    helped: 0,
    temples: 0,
    states: 0,
    years: 0
  })

  useEffect(() => {
    Aos.init({ duration: 2000 })
    
    // Animate counters
    const timers = {
      visitors: setInterval(() => {
        setAnimatedStats(prev => ({
          ...prev,
          visitors: prev.visitors < 487250 ? prev.visitors + 2500 : 487250
        }))
      }, 20),
      connected: setInterval(() => {
        setAnimatedStats(prev => ({
          ...prev,
          connected: prev.connected < 156840 ? prev.connected + 1000 : 156840
        }))
      }, 20),
      helped: setInterval(() => {
        setAnimatedStats(prev => ({
          ...prev,
          helped: prev.helped < 48756 ? prev.helped + 300 : 48756
        }))
      }, 20),
      temples: setInterval(() => {
        setAnimatedStats(prev => ({
          ...prev,
          temples: prev.temples < 520 ? prev.temples + 5 : 520
        }))
      }, 20),
      states: setInterval(() => {
        setAnimatedStats(prev => ({
          ...prev,
          states: prev.states < 28 ? prev.states + 1 : 28
        }))
      }, 20),
      years: setInterval(() => {
        setAnimatedStats(prev => ({
          ...prev,
          years: prev.years < 16 ? prev.years + 1 : 16
        }))
      }, 50)
    }

    return () => {
      clearInterval(timers.visitors)
      clearInterval(timers.connected)
      clearInterval(timers.helped)
      clearInterval(timers.temples)
      clearInterval(timers.states)
      clearInterval(timers.years)
    }
  }, [])

  const engagementData = [
    { label: 'Total Website Visitors', value: animatedStats.visitors.toLocaleString(), icon: FiGlobe, color: '#2051d4' },
    { label: 'Active Members Connected', value: animatedStats.connected.toLocaleString(), icon: FiUsers, color: '#667eea' },
    { label: 'Pilgrims Helped', value: animatedStats.helped.toLocaleString(), icon: FiHeart, color: '#764ba2' },
    { label: 'Temples Covered', value: animatedStats.temples, icon: FiMapPin, color: '#f09433' },
    { label: 'States Served', value: animatedStats.states, icon: FiBarChart2, color: '#55198b' },
    { label: 'Years of Service', value: animatedStats.years, icon: FiAward, color: '#ff6b6b' }
  ]

  const monthlyStats = [
    { month: 'Jan 2024', visitors: 45200, members: 18500, helped: 4200 },
    { month: 'Feb 2024', visitors: 52300, members: 22100, helped: 4800 },
    { month: 'Mar 2024', visitors: 68900, members: 31200, helped: 6200 },
    { month: 'Apr 2024', visitors: 75400, members: 38900, helped: 7100 },
    { month: 'May 2024', visitors: 89200, members: 45600, helped: 8300 },
    { month: 'Jun 2024', visitors: 98500, members: 52100, helped: 9200 },
  ]

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Delhi',
      text: 'This website helped me plan my Varanasi pilgrimage perfectly. The safety guidelines and temple information were incredibly helpful!',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      text: 'Connected with over 500 members in our pilgrimage group. The community is very supportive and knowledgeable.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      location: 'Bangalore',
      text: 'Visited 15 temples this year thanks to the detailed guides on this platform. Highly recommended!',
      rating: 5
    },
    {
      name: 'Deepa Gupta',
      location: 'Kolkata',
      text: 'The helpline numbers and emergency support were lifesavers during my trek. Very professional service!',
      rating: 5
    },
    {
      name: 'Sanjay Verma',
      location: 'Pune',
      text: 'Amazing resource for spiritual seekers. The temple FAQs answered all my questions about rituals and protocols.',
      rating: 5
    },
    {
      name: 'Anjali Nair',
      location: 'Chennai',
      text: 'Found my pilgrimage group through this website. Best decision ever! The community is like family.',
      rating: 5
    }
  ]

  return (
    <section className='about section'>
      {/* Hero Section */}
      <div className='aboutHero'>
        <div className='container'>
          <div data-aos='fade-up' className='heroContent'>
            <h1>About Our Pilgrimage Community</h1>
            <p>
              Connecting millions of devotees with sacred temples across India. 
              We're building the largest spiritual pilgrimage network in the country.
            </p>
          </div>
        </div>
      </div>

      {/* Main Statistics Section */}
      <div className='mainStatsSection section'>
        <div className='container'>
          <div data-aos='fade-up' className='sectionHeader'>
            <h2>By The Numbers - Real Impact</h2>
            <p>Our growing community and the lives we touch every day</p>
          </div>

          <div className='statsGrid'>
            {engagementData.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} data-aos='fade-up' className='statBox' style={{ borderLeftColor: stat.color }}>
                  <div className='statIcon' style={{ color: stat.color }}>
                    <Icon />
                  </div>
                  <h3 style={{ color: stat.color }}>{stat.value}+</h3>
                  <p>{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Growth Chart Section */}
      <div className='growthSection section'>
        <div className='container'>
          <div data-aos='fade-up' className='sectionHeader'>
            <h2>Our Growth Journey (2024)</h2>
            <p>Steady increase in visitors, members, and people we help</p>
          </div>

          <div className='chartContainer'>
            <table className='growthTable'>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Website Visitors</th>
                  <th>New Members</th>
                  <th>Pilgrims Helped</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody>
                {monthlyStats.map((stat, index) => {
                  const growth = index === 0 ? '0%' : `+${Math.round(((stat.visitors - monthlyStats[index - 1].visitors) / monthlyStats[index - 1].visitors) * 100)}%`
                  return (
                    <tr key={index} data-aos='fade-up'>
                      <td><strong>{stat.month}</strong></td>
                      <td>{stat.visitors.toLocaleString()}</td>
                      <td>{stat.members.toLocaleString()}</td>
                      <td>{stat.helped.toLocaleString()}</td>
                      <td className='growth'><span className='badge'>{growth}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Key Milestones */}
      <div className='milestonesSection section'>
        <div className='container'>
          <div data-aos='fade-up' className='sectionHeader'>
            <h2>Key Milestones Achieved</h2>
            <p>Our journey of growth and impact</p>
          </div>

          <div className='timelineContainer'>
            <div data-aos='fade-up' className='timelineItem'>
              <div className='timelineMarker'>📅</div>
              <div className='timelineContent'>
                <h4>January 2024</h4>
                <p>Launched with 45,200 visitors and started connecting pilgrims online</p>
              </div>
            </div>

            <div data-aos='fade-up' className='timelineItem'>
              <div className='timelineMarker'>🎯</div>
              <div className='timelineContent'>
                <h4>March 2024</h4>
                <p>Crossed 60,000+ visitors mark and 30,000+ active members joined</p>
              </div>
            </div>

            <div data-aos='fade-up' className='timelineItem'>
              <div className='timelineMarker'>🚀</div>
              <div className='timelineContent'>
                <h4>May 2024</h4>
                <p>Reached 89,000+ monthly visitors and helped 8,300+ pilgrims</p>
              </div>
            </div>

            <div data-aos='fade-up' className='timelineItem'>
              <div className='timelineMarker'>⭐</div>
              <div className='timelineContent'>
                <h4>June 2024</h4>
                <p>Became the largest pilgrimage community with 98,500+ visitors and 52,100+ members</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Demographics */}
      <div className='demographicsSection section'>
        <div className='container'>
          <div data-aos='fade-up' className='sectionHeader'>
            <h2>Our Community Demographics</h2>
            <p>Understanding our diverse pilgrim base</p>
          </div>

          <div className='demographicsGrid'>
            <div data-aos='fade-right' className='demoCard'>
              <h4>Age Groups</h4>
              <div className='demoBar'>
                <div className='bar' style={{ height: '40%' }}><span>18-25: 25%</span></div>
                <div className='bar' style={{ height: '60%' }}><span>25-40: 35%</span></div>
                <div className='bar' style={{ height: '80%' }}><span>40-60: 28%</span></div>
                <div className='bar' style={{ height: '50%' }}><span>60+: 12%</span></div>
              </div>
            </div>

            <div data-aos='fade-up' className='demoCard'>
              <h4>Travel Types</h4>
              <div className='demoStats'>
                <p>🚌 Group Tours: 38%</p>
                <p>👨‍👩‍👧‍👦 Family Trips: 31%</p>
                <p>🧘 Solo Pilgrims: 19%</p>
                <p>💼 Corporate Groups: 12%</p>
              </div>
            </div>

            <div data-aos='fade-left' className='demoCard'>
              <h4>Popular States</h4>
              <div className='demoStats'>
                <p>🏛️ Uttar Pradesh: 22%</p>
                <p>🌸 Tamil Nadu: 18%</p>
                <p>🏞️ Karnataka: 15%</p>
                <p>🎪 Maharashtra: 12%</p>
                <p>📍 Others: 33%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className='testimonialSection section'>
        <div className='container'>
          <div data-aos='fade-up' className='sectionHeader'>
            <h2>Success Stories from Our Community</h2>
            <p>Real experiences from pilgrims who've found value in our platform</p>
          </div>

          <div className='testimonialGrid'>
            {testimonials.map((testimonial, index) => (
              <div key={index} data-aos='fade-up' className='testimonialCard'>
                <div className='rating'>
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className='testimonialText'>"{testimonial.text}"</p>
                <div className='testimonialAuthor'>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Impact Statement */}
      <div className='impactSection section'>
        <div className='container'>
          <div className='impactContent'>
            <div data-aos='fade-right' className='impactText'>
              <h2>Our Mission & Impact</h2>
              <p>
                We believe every pilgrim deserves a safe, enriching, and meaningful spiritual journey. 
                Our platform has helped nearly 50,000 pilgrims find their path to sacred temples across India.
              </p>
              <h3>What Makes Us Different</h3>
              <ul>
                <li>✨ <strong>Verified Information:</strong> All temple details and guidelines are verified by local authorities</li>
                <li>🛡️ <strong>Safety First:</strong> Comprehensive security measures and 24/7 emergency support</li>
                <li>👥 <strong>Community Driven:</strong> Real testimonials and experiences from verified pilgrims</li>
                <li>📊 <strong>Data Transparency:</strong> We share all our statistics openly with our community</li>
                <li>🌍 <strong>Nationwide Coverage:</strong> Connected with temples across 28 states and union territories</li>
              </ul>
            </div>

            <div data-aos='fade-left' className='impactStats'>
              <div className='impactBox'>
                <h4>156,840</h4>
                <p>Active Community Members</p>
              </div>
              <div className='impactBox'>
                <h4>487,250</h4>
                <p>Total Website Visitors</p>
              </div>
              <div className='impactBox'>
                <h4>48,756</h4>
                <p>Pilgrims Directly Helped</p>
              </div>
              <div className='impactBox'>
                <h4>4.9/5</h4>
                <p>Average User Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className='ctaSection'>
        <div className='container'>
          <div data-aos='fade-up' className='ctaContent'>
            <h2>Join Our Growing Community</h2>
            <p>Be part of 150,000+ pilgrims connecting, learning, and growing spiritually together</p>
            <button className='btn ctaBtn'>Join Now & Start Your Journey</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
