import React,{useEffect} from 'react'
import './main.scss'
//let me import the images so we don't have this error on the browser.
import up_vimg1 from '../../Assets/up_vimg1.jpg'
import tirupati from '../../Assets/tirupati.jpg'
import G_img1 from '../../Assets/G_img1.jpg'
import o_img1 from '../../Assets/o_img1.jpg'
import Tn_img1 from '../../Assets/Tn_img1.jpg'
import Ut_img1 from '../../Assets/Ut_img1.webp'
//let me import the images so we don't have this error on the browser.
import { HiOutlineLocationMarker } from "react-icons/hi"
import { FaRegBookmark, FaBookmark, FaShareAlt } from 'react-icons/fa'
import { LuClipboardCheck } from "react-icons/lu"
//let me paste the array named data

import Aos from 'aos'
import 'aos/dist/aos.css'

const Data = [
{
  id: 1,
  name: "Kashi Vishwanath Temple",
  state: "Uttar Pradesh",
  city: "Varanasi",
  deity: "Lord Shiva",
  deityInfo: "Kashi Vishwanath is worshipped as the radiant Jyotirlinga of Lord Shiva, the destroyer and transformer. The temple is believed to grant moksha to devotees who visit.",
  history: "One of the most famous Hindu temples dedicated to Lord Shiva. It is located on the banks of the Ganga river and is considered one of the twelve Jyotirlingas. The present temple was built by Maharani Ahilyabai Holkar in the late 18th century.",
  videoUrl: "https://www.youtube.com/watch?v=jYv6k7bz0Q0",
  rituals: "Daily rituals include Mangala Aarti at dawn, Ratri Aarti, and special offerings of water from the Ganga. Priests perform Rudrabhishekam and Shodashopachara pooja.",
  darshanTimings: "3:00 AM – 11:00 PM",
  price: 1500,
  availableMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  poojaSchedule: [
    "Mangala Aarti: 3:00 AM",
    "Bhog Aarti: 6:30 AM",
    "Rajbhog Aarti: 12:00 PM",
    "Sandhya Aarti: 7:30 PM",
    "Shayana Aarti: 10:30 PM"
  ],
  festivals: [
    { name: "Mahashivratri", month: "February/March", description: "All-night worship with special abhishekam and processions." },
    { name: "Dev Deepawali", month: "November", description: "The ghats are lit with lamps and the temple sees huge crowds for evening aartis." },
    { name: "Shravan Month", month: "July/August", description: "Thousands of pilgrims visit the temple during the sacred month of Shravan." }
  ],
  dressCode: "Traditional Indian attire is preferred. Men should wear dhoti or kurta-pajama; women should wear saree, salwar kameez, or churidar.",
  visitorGuidelines: "Mobile phones and cameras are banned. Remove footwear before entering the temple complex. Maintain silence in the inner sanctum.",
  rules: [
    "No smoking, eating, or drinking inside the complex.",
    "Do not carry heavy bags; use designated cloakrooms.",
    "Follow queue instructions for darshan and aarti." 
  ],
  nearbyFacilities: ["Restrooms near the main entrance", "Cloakroom for darshan bags", "Prasad shops and eateries on Vishwanath Gali", "Local guide services available"],
  image: up_vimg1
},

{
  id: 2,
  name: "Tirupati Balaji Temple",
  state: "Andhra Pradesh",
  city: "Tirupati",
  deity: "Lord Venkateswara",
  deityInfo: "Lord Venkateswara is an incarnation of Vishnu who is worshipped as the protector of the age. He is known as Srinivasa and is believed to bless devotees with prosperity and peace.",
  history: "One of the richest and most visited temples in the world. Dedicated to Lord Vishnu in the form of Venkateswara, the temple dates back more than a thousand years.",
  videoUrl: "https://www.youtube.com/watch?v=3R6Zbd4oNIM",
  rituals: "Daily rituals include Suprabhatam at dawn, Thomala Seva, Archana, and Sahasra Namarchana. Utsava services are performed every day.",
  darshanTimings: "2:30 AM – 11:00 PM",
  price: 2200,
  availableMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  poojaSchedule: [
    "Suprabhatam: 2:30 AM",
    "Tomala Seva: 7:30 AM",
    "Archana: 11:00 AM",
    "Ekanta Seva: 10:00 PM"
  ],
  festivals: [
    { name: "Brahmotsavam", month: "September/October", description: "A nine-day festival featuring processions and chariot rides." },
    { name: "Vaikuntha Ekadashi", month: "December/January", description: "The inner temple is opened for devotees through the Vaikuntha Dwaram." }
  ],
  dressCode: "Men should wear dhoti and angavastram. Women should wear saree, half-saree, or churidar. Western wear is not permitted inside the sanctum.",
  visitorGuidelines: "Advance darshan booking is recommended. Follow the special queue systems for free, special, and VIP darshan.",
  rules: [
    "Do not bring leather items into the temple." ,
    "Food items are not allowed in the queue areas.",
    "Respect the temple timings and maintain decorum." 
  ],
  nearbyFacilities: ["Accommodation options at Anna Canteen", "Rest areas for devotees", "Medical help desk", "Prasad counter and official shops"],
  image: tirupati
},

{
  id: 3,
  name: "Somnath Temple",
  state: "Gujarat",
  city: "Somnath",
  deity: "Lord Shiva",
  deityInfo: "Somnath is worshipped as the first Jyotirlinga, where Shiva is believed to have appeared as a radiant column of light. The temple represents spiritual victory after repeated destruction and reconstruction.",
  history: "Somnath is the first among the twelve Jyotirlinga shrines of Lord Shiva and has been reconstructed several times in history. The present structure was rebuilt after India’s independence.",
  videoUrl: "https://www.youtube.com/watch?v=1uYPmN8qG2Q",
  rituals: "Pujas are offered with milk, sandalwood, and flowers. The main ritual is the early morning Abhishekam followed by Aarti to the Jyotirlinga.",
  darshanTimings: "6:00 AM – 10:00 PM",
  price: 1800,
  availableMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  poojaSchedule: [
    "Mangala Aarti: 6:30 AM",
    "Raj Bhog: 11:00 AM",
    "Sandhya Aarti: 7:00 PM",
    "Shayana Aarti: 9:30 PM"
  ],
  festivals: [
    { name: "Mahashivratri", month: "February/March", description: "Grand worship with devotees from across India." },
    { name: "Kartika Purnima", month: "November", description: "Lighting of lamps and special prayers by the seaside." }
  ],
  dressCode: "Wear modest traditional clothing. Remove footwear before entering the temple.",
  visitorGuidelines: "Maintain silence in the sanctum and respect the coastal environment. Photography is not allowed inside the temple.",
  rules: [
    "Follow the queuing system for darshan.",
    "Do not carry large bags into the inner complex.",
    "Avoid plastic and litter on the temple grounds." 
  ],
  nearbyFacilities: ["Tourist information center", "Souvenir shops", "Restrooms and drinking water", "Beach area for evening visits"],
  image:G_img1
},

{
  id: 4,
  name: "Jagannath Temple",
  state: "Odisha",
  city: "Puri",
  deity: "Lord Jagannath",
  deityInfo: "Lord Jagannath is a form of Vishnu worshipped along with his siblings Balabhadra and Subhadra. The temple is famous for emphasizing equality and public access.",
  history: "A major pilgrimage site famous for the annual Rath Yatra festival. The temple was built in the 12th century by King Anantavarman Chodaganga Deva.",
  videoUrl: "https://www.youtube.com/watch?v=MBF2CnOGnm8",
  rituals: "Daily rituals include Abakasha seva, Sakala Dhupa, Madhyanna Dhupa, and Sandhya Dhupa with offerings of cooked food prepared in the temple kitchen.",
  darshanTimings: "5:00 AM – 11:00 PM",
  price: 2000,
  availableMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  poojaSchedule: [
    "Sakala Dhupa: 6:30 AM",
    "Madhyanna Dhupa: 11:30 AM",
    "Sandhya Dhupa: 7:00 PM"
  ],
  festivals: [
    { name: "Rath Yatra", month: "June/July", description: "The triad deities are placed on chariots and pulled through the streets." },
    { name: "Snana Yatra", month: "June", description: "The deities are bathed with 108 pots of water." }
  ],
  dressCode: "Men should wear dhoti and women should wear traditional saree or salwar kameez. Only Hindus may enter the inner temple.",
  visitorGuidelines: "Follow the special rules for non-Hindu visitors and maintain decorum during festivals.",
  rules: [
    "Do not enter with leather or non-vegetarian items.",
    "Respect the queue while waiting for darshan.",
    "Listen to temple officials for entry restrictions." 
  ],
  nearbyFacilities: ["Annadan service canteen", "Rest shelters", "Official prasadam counters", "Pilgrim help desk"],
  image: o_img1
},

{
  id: 5,
  name: "Meenakshi Amman Temple",
  state: "Tamil Nadu",
  city: "Madurai",
  deity: "Goddess Meenakshi",
  deityInfo: "Goddess Meenakshi is a form of Parvati worshipped as the divine consort of Lord Sundareswarar (Shiva). The temple celebrates feminine power and devotion.",
  history: "A historic temple dedicated to Goddess Parvati. Known for its magnificent Dravidian architecture, it was expanded by the Nayak rulers in the 17th century.",
  videoUrl: "https://www.youtube.com/watch?v=ZvhNh4uzl8Q",
  rituals: "Daily worship includes Alankaram, Ucchi Kala Pooja, and Deepa Aradanai. The shrine follows strict puja protocols with floral decoration and incense.",
  darshanTimings: "5:00 AM – 12:30 PM, 4:00 PM – 10:00 PM",
  price: 2100,
  availableMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  poojaSchedule: [
    "Kalasandhi Pooja: 6:00 AM",
    "Uchikala Pooja: 12:00 PM",
    "Sayaraksha Pooja: 6:00 PM",
    "Ardhajama Pooja: 9:00 PM"
  ],
  festivals: [
    { name: "Meenakshi Tirukalyanam", month: "April", description: "The divine marriage of Meenakshi and Sundareswarar is celebrated with grandeur." },
    { name: "Navratri", month: "September/October", description: "Nine days of special rituals and cultural programs." }
  ],
  dressCode: "Traditional South Indian attire is required. Men should wear dhoti; women should wear saree, half-saree, or salwar kameez.",
  visitorGuidelines: "Remove footwear before entering. Cameras may be restricted in some mandapams.",
  rules: [
    "Follow queue directions inside the prakaram.",
    "Do not disturb ongoing poojas.",
    "Use the designated waiting areas for pilgrim groups." 
  ],
  nearbyFacilities: ["Temple-run guest houses", "Annadanam hall", "Souvenir shops", "Medical clinic"],
  image:Tn_img1
},

{
  id: 6,
  name: "Kedarnath Temple",
  state: "Uttarakhand",
  city: "Kedarnath",
  deity: "Lord Shiva",
  deityInfo: "Kedarnath is one of the Char Dham sites and one of the twelve Jyotirlingas. The temple is famed for its remote Himalayan location and spiritual austerity.",
  history: "Located in the Himalayas, Kedarnath is one of the Char Dham pilgrimage sites. The temple was rebuilt after the 2013 floods and continues to attract thousands of devotees.",
  videoUrl: "https://www.youtube.com/watch?v=HAvJzcI5obM",
  rituals: "Rituals include Ganesh Puja, Rudrabhishekam, and Abhishekam with sacred water from the Chorabari Glacier.",
  darshanTimings: "4:00 AM – 9:00 PM (Seasonal)",
  price: 2800,
  availableMonths: ["May","June","July","August","September","October"],
  poojaSchedule: [
    "Mangala Pooja: 5:00 AM",
    "Shree Aarti: 7:30 AM",
    "Madhyahan Aarti: 12:00 PM",
    "Sandhya Aarti: 6:30 PM"
  ],
  festivals: [
    { name: "Badri-Kedar Festival", month: "May/June", description: "A celebration of the temple reopening and the pilgrimage season." },
    { name: "Maha Shivratri", month: "February/March", description: "Special Shiva pujas at the high-altitude shrine." }
  ],
  dressCode: "Dress warmly in layers due to cold weather. Traditional modest clothing is recommended for the temple area.",
  visitorGuidelines: "The temple is open only during the summer months; plan according to the seasonal schedule. Carry necessary permits for the trek.",
  rules: [
    "Follow mountain safety advice for the route.",
    "Carry limited luggage and avoid plastic waste.",
    "Respect the local environment and wildlife." 
  ],
  nearbyFacilities: ["Pilgrim accommodation at Gaurikund and Sonprayag", "Medical aid centers", "Food stalls along the trek", "Helicopter services from Phata and Guptkashi"],
  image: Ut_img1
}

]


const Main = ({ onSelect, filters, savedTemples = [], onSave, onShare }) => {
     //Lets create  a react hook to add a scroll
   useEffect(()=>{
      Aos.init({duration:2000})
    },[])
  
  const getDirections = (temple) => {
    const destination = encodeURIComponent(`${temple.name}, ${temple.city}, ${temple.state}, India`);
    const url = `https://www.google.com/maps/dir/My+Location/${destination}`;
    window.open(url, '_blank');
  }
  
  const { destination = '', date = '', maxPrice = 5000 } = filters || {}
  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ]
  const filterMonth = date ? monthNames[Number(date.split('-')[1]) - 1] || '' : ''

  const filteredData = Data.filter(temple => {
    const searchString = `${temple.name} ${temple.city} ${temple.state} ${temple.deity}`.toLowerCase()
    const matchesDestination = destination.trim() ? searchString.includes(destination.toLowerCase()) : true
    const matchesPrice = typeof maxPrice === 'number' ? temple.price <= maxPrice : true
    const matchesDate = filterMonth
      ? temple.availableMonths.some(month => month.toLowerCase() === filterMonth.toLowerCase())
      : true
    return matchesDestination && matchesPrice && matchesDate
  })

  return (
   <section className='main container section'>
    <div className='secTitle'>
      <h3 data-aos="fade-right" className='title'>
       For a large number of devotees
      </h3>
    </div>

    <div className="secContent grid">
      {
        filteredData.length > 0 ? filteredData.map((temple)=>{
          const {id,name,state,city,deity,history,darshanTimings,festivals,visitorGuidelines,image} = temple
          return(
            <div key={id} 
            data-aos="fade-up"
            className='singleDestination'>
              
              <div className='imageDiv'>
                <img src={image} alt={name}/>
              </div>

              <div className='cardInfo'>
                <h4 className='name'>{name}</h4>
                <button className='continent flex directionsBtn' onClick={() => getDirections(temple)}>
                  <HiOutlineLocationMarker className='icon'/>
                  <span className='city'>{city}</span>
                </button>
                <div className='fees flex'>
                  <div className="grade">
                    <span>{deity}</span>
                  </div>
                
                  
                  <div className='darshanTimings'>
                    <h5>Darshan Timing:- {darshanTimings}</h5>
                  </div>
                  </div>
                  <div className='desc'>
                    <p>{history}</p>
                  </div>

                  <div className='cardActions flex'>
                    <button className='btn small' onClick={() => onSave && onSave(id)}>
                      {savedTemples.includes(id) ? <FaBookmark className='icon'/> : <FaRegBookmark className='icon'/>}
                      {savedTemples.includes(id) ? 'Saved' : 'Save'}
                    </button>
                    <button className='btn small shareBtn' onClick={() => onShare && onShare(temple)}>
                      <FaShareAlt className='icon'/> Share
                    </button>
                  </div>
                    
                    <button className='btn flex' onClick={() => onSelect(temple)}>
                      DETAILS <LuClipboardCheck className='icon'/>
                    </button>
            </div>
            </div>
          )
        }) : (
        <div className='noResults'>
          <h4>No temples match your filter criteria.</h4>
          <p>Try changing your destination, date, or max price.</p>
        </div>
      )
      }

    </div>
   </section>
  )
}

export default Main
