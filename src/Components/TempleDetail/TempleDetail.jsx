import React from 'react'
import './templeDetail.scss'
import { AiOutlineArrowLeft } from 'react-icons/ai'
import { FaRegBookmark, FaBookmark, FaShareAlt } from 'react-icons/fa'

const TempleDetail = ({ temple, onBack, isSaved = false, onSave, onShare }) => {
  if (!temple) return null

  return (
    <section className='templeDetail section'>
      <div className='detailContainer container'>
        <div className='detailTop flex'>
          {temple.videoUrl && (
            <a href={temple.videoUrl} target='_blank' rel='noreferrer' className='btn videoBtn'>
              Watch Temple Video
            </a>
          )}
        </div>

        <div className='detailHeader'>
          <div className='detailTitleGroup'>
            <h2 className='detailTitle'>{temple.name}</h2>
            <p className='detailSubtitle'>A complete travel guide for rituals, darshan, festivals, dress code and visitor facilities.</p>
          </div>
          <div className='detailBadges flex'>
            <span className='badge'>{temple.city}</span>
            <span className='badge'>{temple.state}</span>
            <span className='badge'>{temple.deity}</span>
          </div>
        </div>

        <div className='detailImage'>
          <img src={temple.image} alt={temple.name} />
        </div>

        <div className='detailInfo'>
          <div className='infoGrid'>
            <div className='infoCard'>
              <h5>Deity</h5>
              <p>{temple.deity}</p>
            </div>
            <div className='infoCard'>
              <h5>Darshan</h5>
              <p>{temple.darshanTimings}</p>
            </div>
            <div className='infoCard'>
              <h5>Rituals</h5>
              <p>{temple.rituals}</p>
            </div>
            <div className='infoCard'>
              <h5>Dress Code</h5>
              <p>{temple.dressCode}</p>
            </div>
          </div>

          <div className='detailBlock'>
            <h4>Temple History</h4>
            <p>{temple.history}</p>
          </div>

          <div className='detailBlock twoColumn'>
            <div>
              <h4>Daily Pooja Schedule</h4>
              <ul>
                {temple.poojaSchedule.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Festival Calendar</h4>
              <ul>
                {temple.festivals.map((festival, index) => (
                  <li key={index}>
                    <strong>{festival.name}</strong> ({festival.month}) - {festival.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className='detailBlock'>
            <h4>Visitor Guidelines</h4>
            <p>{temple.visitorGuidelines}</p>
          </div>

          <div className='detailBlock twoColumn'>
            <div>
              <h4>Rules & Conduct</h4>
              <ul>
                {temple.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Nearby Facilities</h4>
              <ul>
                {temple.nearbyFacilities.map((facility, index) => (
                  <li key={index}>{facility}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className='detailFooter flex'>
          <div className='detailActions flex'>
            <button className='btn small' onClick={() => onSave && onSave(temple.id)}>
              {isSaved ? <FaBookmark className='icon'/> : <FaRegBookmark className='icon'/>}
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button className='btn small shareBtn' onClick={() => onShare && onShare(temple)}>
              <FaShareAlt className='icon'/> Share
            </button>
          </div>
          <button className='btn backBtn' onClick={onBack}>
            <AiOutlineArrowLeft className='backIcon' /> BACK TO TEMPLE LIST
          </button>
        </div>
      </div>
    </section>
  )
}

export default TempleDetail
