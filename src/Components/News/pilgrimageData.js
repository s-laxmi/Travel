const pilgrimageData = [
  {
    state: "Andhra Pradesh",
    sites: ["Tirupati Balaji Temple", "Srisailam Temple"],
    description: "Tirupati Balaji Temple, dedicated to Lord Venkateswara, is one of the richest temples in the world and attracts millions of devotees annually. Srisailam Temple, located on the banks of the Krishna River, is one of the 12 Jyotirlingas and holds great significance in Shaivism. Both sites are steeped in ancient legends and architectural marvels.",
    fullDescription: "Tirupati Balaji Temple symbolizes prosperity and is believed to fulfill wishes of devotees who offer their hair as a mark of devotion. Srisailam, known for its powerful lingam, is associated with the legend of Shiva slaying a demon. Festivals like Brahmotsavam in Tirupati and Mahashivaratri in Srisailam draw huge crowds. Visitors should plan for long queues, book darshan slots in advance, and respect the dress code. The scenic surroundings offer opportunities for trekking and enjoying the natural beauty."
  },
  {
    state: "Arunachal Pradesh",
    sites: ["Tawang Monastery", "Parasuram Kund"],
    description: "Tawang Monastery, the largest monastery in India, is a center of Tibetan Buddhism and houses ancient relics. Parasuram Kund, a sacred lake, is linked to the legend of Parasuram and is a site for Hindu pilgrimage. These sites highlight the blend of Buddhist and Hindu traditions in the region.",
    fullDescription: "Tawang Monastery, founded in 1681, preserves Tibetan culture and offers stunning views of the Himalayas. Parasuram Kund is believed to have been created by Lord Parasuram and is visited for its healing waters. The Tawang Festival celebrates Tibetan New Year with mask dances. Visitors should acclimate to high altitudes, obtain permits for restricted areas, and respect local customs. The pristine landscapes provide a serene backdrop for spiritual reflection."
  },
  {
    state: "Assam",
    sites: ["Kamakhya Temple", "Umananda Temple"],
    description: "Kamakhya Temple, dedicated to Goddess Kamakhya, is a Shakti Peeth and attracts devotees during the Ambubachi Mela. Umananda Temple, on Peacock Island, is an ancient Shiva temple with scenic beauty. Both sites are integral to Assamese culture and mythology.",
    fullDescription: "Kamakhya Temple represents the yoni of Goddess Sati and is famous for its tantric rituals. Umananda, associated with Lord Shiva, offers a peaceful retreat amidst the Brahmaputra River. The Ambubachi festival involves unique rituals and draws pilgrims from afar. Visitors should be prepared for the humid climate, book accommodations early, and follow temple guidelines. The surrounding hills and rivers add to the mystical ambiance."
  },
  {
    state: "Bihar",
    sites: ["Bodh Gaya", "Nalanda"],
    description: "Bodh Gaya is where Buddha attained enlightenment and is a major Buddhist pilgrimage site. Nalanda, an ancient university, was a center of learning and houses Buddhist monasteries. These sites reflect India's rich Buddhist heritage.",
    fullDescription: "Bodh Gaya's Mahabodhi Temple marks the spot of Buddha's enlightenment under the Bodhi tree. Nalanda ruins include stupas and monasteries from the ancient university era. Festivals like Buddha Purnima attract international visitors. Visitors should explore meditation centers, respect quiet zones, and visit during cooler months. The archaeological sites offer insights into ancient Indian education and spirituality."
  },
  {
    state: "Chhattisgarh",
    sites: ["Sirpur", "Rajim"],
    description: "Sirpur is an ancient Buddhist site with temples and monasteries from the 7th-8th centuries. Rajim is home to the Chhattisgarh Temple and the confluence of rivers, a sacred Hindu site. These locations showcase the state's historical and religious diversity.",
    fullDescription: "Sirpur's Laxman Temple and other structures reflect early Indian architecture and Buddhist influence. Rajim's Kuleshwar Temple and river confluence are places for Hindu rituals. Local festivals celebrate the region's cultural heritage. Visitors can enjoy boat rides and explore nearby caves. Respect the archaeological significance and plan for guided tours to understand the history."
  },
  {
    state: "Goa",
    sites: ["Basilica of Bom Jesus", "Shantadurga Temple"],
    description: "The Basilica of Bom Jesus houses the relics of St. Francis Xavier and is a major Christian pilgrimage site. Shantadurga Temple, dedicated to the goddess, blends Hindu traditions with Goan culture. Goa offers a mix of religious influences.",
    fullDescription: "The Basilica, a UNESCO site, displays the saint's body and hosts the Feast of St. Francis Xavier. Shantadurga Temple features unique rituals and festivals. The Christmas celebrations and Hindu festivals draw diverse crowds. Visitors should experience the coastal vibe, try local cuisine, and visit during festivals for vibrant experiences. The blend of Portuguese and Indian heritage is evident in the architecture."
  },
  {
    state: "Gujarat",
    sites: ["Somnath Temple", "Dwarkadhish Temple"],
    description: "Somnath Temple, one of the 12 Jyotirlingas, was rebuilt multiple times and symbolizes resilience. Dwarkadhish Temple is Lord Krishna's abode and is a key Vaishnavite site. Both are central to Hindu pilgrimage in Gujarat.",
    fullDescription: "Somnath's legend involves destruction and reconstruction by various rulers. Dwarka is associated with Krishna's life and the Mahabharata. Festivals like Makar Sankranti and Janmashtami are celebrated grandly. Visitors can witness the Arabian Sea views, participate in aarti, and explore nearby beaches. Advance bookings for darshan are recommended due to high footfall."
  },
  {
    state: "Haryana",
    sites: ["Kurukshetra", "Pehowa"],
    description: "Kurukshetra is the battlefield of the Mahabharata and hosts the Gita Jayanti. Pehowa's Markandeshwar Temple is an ancient Shiva shrine. These sites are linked to epic Hindu stories.",
    fullDescription: "Kurukshetra's Brahma Sarovar is a sacred tank for rituals. Pehowa Temple dates back to the 6th century and has unique architecture. The Kurukshetra Festival reenacts the Mahabharata. Visitors should visit during festivals for cultural performances, respect the historical sites, and explore nearby museums. The plains offer a glimpse into ancient Indian warfare and spirituality."
  },
  {
    state: "Himachal Pradesh",
    sites: ["Manikaran", "Chintpurni"],
    description: "Manikaran, a hot spring site, has Gurudwara and Hindu temples dedicated to Shiva. Chintpurni Temple is one of the 51 Shakti Peeths. These hill stations combine Sikh and Hindu pilgrimages.",
    fullDescription: "Manikaran's springs are believed to have healing properties from a legend involving Shiva and Parvati. Chintpurni is associated with Goddess Chinnamastika. Sikh festivals and Hindu fairs are held here. Visitors can enjoy trekking, hot springs, and scenic views. Dress warmly, check weather, and respect religious practices."
  },
  {
    state: "Jammu and Kashmir",
    sites: ["Vaishno Devi", "Amarnath"],
    description: "Vaishno Devi Cave is a Hindu shrine where Goddess Vaishnavi is worshipped. Amarnath Cave houses an ice lingam and is a major Shiva pilgrimage. Both require arduous treks.",
    fullDescription: "Vaishno Devi's 13km trek leads to the cave with three pindis. Amarnath's yatra involves a 46km trek to the ice formation. Festivals like Navratri and Shravan month see massive crowds. Visitors need permits, proper gear, and health check-ups. The Himalayan beauty and spiritual aura make the journey worthwhile."
  },
  {
    state: "Jharkhand",
    sites: ["Baidyanath Temple", "Parasnath"],
    description: "Baidyanath Temple in Deoghar is one of the 12 Jyotirlingas. Parasnath is a Jain pilgrimage site with temples on a hill. Jharkhand blends Hindu and Jain traditions.",
    fullDescription: "Baidyanath is famous for its healing powers and Shravani Mela. Parasnath's 20 temples are dedicated to Jain Tirthankaras. The hilltop location offers panoramic views. Visitors should climb the 2000 steps, respect Jain principles, and visit during festivals. The tribal culture adds to the unique experience."
  },
  {
    state: "Karnataka",
    sites: ["Sringeri", "Udupi"],
    description: "Sringeri is the headquarters of the Sringeri Sharada Peetham, a major Advaita Vedanta center. Udupi is home to the Krishna Temple and the Paryaya festival. Both are key to Hindu philosophy and culture.",
    fullDescription: "Sringeri's temple was established by Adi Shankaracharya. Udupi's Krishna idol is self-manifested. The Paryaya festival involves changing temple administration. Visitors can attend discourses, enjoy South Indian cuisine, and explore nearby hills. Respect the monastic traditions and book stays in advance."
  },
  {
    state: "Kerala",
    sites: ["Sabarimala", "Guruvayur"],
    description: "Sabarimala Temple is dedicated to Lord Ayyappa and requires strict penance. Guruvayur Temple is known as Dwarka of the South and houses Krishna. Kerala temples emphasize devotion and rituals.",
    fullDescription: "Sabarimala's 41-day vratham and trek are unique. Guruvayur's elephant processions are famous. Festivals like Makaravilakku and Guruvayurappan Jayanti attract millions. Visitors should follow dress codes, avoid non-vegetarian food, and experience Kathakali. The backwaters enhance the spiritual journey."
  },
  {
    state: "Madhya Pradesh",
    sites: ["Khajuraho", "Ujjain"],
    description: "Khajuraho's temples are UNESCO sites with erotic sculptures. Ujjain is one of the seven sacred cities and hosts the Kumbh Mela. Madhya Pradesh has ancient Hindu heritage.",
    fullDescription: "Khajuraho's Chandela dynasty temples depict life and spirituality. Ujjain's Mahakaleshwar Temple is a Jyotirlinga. The Simhastha Kumbh Mela occurs every 12 years. Visitors can explore light shows, attend aarti, and visit during festivals. The blend of history and art is captivating."
  },
  {
    state: "Maharashtra",
    sites: ["Pandharpur", "Shirdi"],
    description: "Pandharpur is the home of Lord Vitthal and hosts the Wari procession. Shirdi is the abode of Sai Baba and a center of devotion. Maharashtra temples focus on bhakti.",
    fullDescription: "Pandharpur's Vithoba idol attracts saints like Tukaram. Shirdi's Sai Baba samadhi is a place of miracles. The Pandharpur Wari and Sai Baba festivals are grand. Visitors should join bhajans, respect queues, and explore nearby forts. The Marathi culture is deeply spiritual."
  },
  {
    state: "Manipur",
    sites: ["Loktak Lake Temples", "Kangla Fort"],
    description: "Loktak Lake has temples like Sendra and Keibul Lamjao. Kangla Fort is a historical site with religious significance. Manipur blends Hinduism and local traditions.",
    fullDescription: "Sendra Island's temple is dedicated to Pakhangba. Kangla was the royal capital with temples. Festivals like Lai Haraoba celebrate Manipuri culture. Visitors can take boat rides, witness dances, and respect local customs. The lake's floating islands are unique."
  },
  {
    state: "Meghalaya",
    sites: ["Nartiang Durga Temple", "Mawphlang Sacred Grove"],
    description: "Nartiang Durga Temple is a Shakti Peeth with ancient roots. Mawphlang Sacred Grove is a nature worship site. Meghalaya's sites reflect tribal and Hindu influences.",
    fullDescription: "Nartiang Temple's idol is believed to be self-manifested. The grove is protected by local communities. Festivals involve traditional rituals. Visitors should explore caves, enjoy trekking, and learn about Khasi culture. The biodiversity is stunning."
  },
  {
    state: "Mizoram",
    sites: ["Champhai", "Aizawl Churches"],
    description: "Champhai has Christian churches and natural beauty. Aizawl's churches reflect the Christian majority. Mizoram's pilgrimage is more Christian-oriented.",
    fullDescription: "Champhai's churches offer serene worship. Aizawl has the largest church in Northeast India. Christmas and Easter are major festivals. Visitors can experience tribal culture, visit waterfalls, and respect Christian practices. The hills provide scenic views."
  },
  {
    state: "Nagaland",
    sites: ["Dimapur", "Kohima"],
    description: "Dimapur has Hindu temples and Christian churches. Kohima's war cemetery honors WWII sacrifices. Nagaland's sites blend religions.",
    fullDescription: "Dimapur's temples include the Naga temple. Kohima's sites commemorate history. Hornbill Festival celebrates Naga culture. Visitors should explore tribes, enjoy festivals, and respect traditions. The mountainous terrain is adventurous."
  },
  {
    state: "Odisha",
    sites: ["Puri Jagannath", "Konark"],
    description: "Puri's Jagannath Temple is one of the Char Dham and famous for Rath Yatra. Konark's Sun Temple is a UNESCO site. Odisha temples are architecturally rich.",
    fullDescription: "Jagannath's idols are made of wood and replaced periodically. Konark's chariot-shaped temple depicts the sun god. Rath Yatra draws millions. Visitors can witness rituals, enjoy beaches, and explore carvings. The coastal location is picturesque."
  },
  {
    state: "Punjab",
    sites: ["Golden Temple", "Anandpur Sahib"],
    description: "Golden Temple in Amritsar is the holiest Sikh gurdwara. Anandpur Sahib is the birthplace of Khalsa. Punjab's sites are central to Sikhism.",
    fullDescription: "The Golden Temple's golden dome symbolizes equality. Anandpur Sahib has Takht Sri Kesgarh Sahib. Festivals like Baisakhi and Guru Nanak Jayanti are celebrated. Visitors can join langar, listen to kirtan, and explore history. The communal dining promotes unity."
  },
  {
    state: "Rajasthan",
    sites: ["Pushkar", "Nathdwara"],
    description: "Pushkar Lake is sacred and hosts the Pushkar Fair. Nathdwara's Krishna Temple has the Shrinathji idol. Rajasthan's sites are vibrant and legendary.",
    fullDescription: "Pushkar's Brahma Temple is one of few dedicated to Brahma. Nathdwara's idol is moved daily. The camel fair is unique. Visitors can bathe in the lake, attend fairs, and admire architecture. The desert setting is enchanting."
  },
  {
    state: "Sikkim",
    sites: ["Rumtek Monastery", "Pemayangtse Monastery"],
    description: "Rumtek is the seat of the Karmapa and a major Buddhist center. Pemayangtse has ancient murals. Sikkim's monasteries are Tibetan Buddhist hubs.",
    fullDescription: "Rumtek houses the Karmapa's relics. Pemayangtse's monastery is 300 years old. Losar and other festivals are observed. Visitors can meditate, enjoy views, and learn Buddhism. The Himalayan location is breathtaking."
  },
  {
    state: "Tamil Nadu",
    sites: ["Rameswaram", "Madurai Meenakshi"],
    description: "Rameswaram is one of the Char Dham and linked to Ramayana. Madurai's Meenakshi Temple is a Dravidian marvel. Tamil Nadu temples are ancient and grand.",
    fullDescription: "Rameswaram's Ramanathaswamy Temple has 22 wells. Meenakshi's thousand-pillared hall is famous. Festivals like Maha Kumbhabhishekam occur. Visitors can cross the bridge, witness rituals, and explore history. The South Indian culture is rich."
  },
  {
    state: "Telangana",
    sites: ["Yadadri", "Bhadrachalam"],
    description: "Yadadri Temple is dedicated to Lord Vishnu and is modern yet traditional. Bhadrachalam Temple is on the Godavari and houses Rama. Telangana sites are scenic.",
    fullDescription: "Yadadri's hilltop location offers views. Bhadrachalam's idol is from Valmiki. Festivals draw crowds. Visitors can trek, enjoy boat rides, and respect customs. The riverine setting is peaceful."
  },
  {
    state: "Tripura",
    sites: ["Tripura Sundari Temple", "Ujjayanta Palace"],
    description: "Tripura Sundari is a Shakti Peeth with royal history. Ujjayanta Palace has a temple. Tripura blends Hinduism and royalty.",
    fullDescription: "The temple's idol is from royal times. Ujjayanta has Durga worship. Festivals are grand. Visitors can explore palaces, enjoy lakes, and learn history. The Northeast charm is unique."
  },
  {
    state: "Uttar Pradesh",
    sites: ["Varanasi", "Mathura-Vrindavan"],
    description: "Varanasi is the spiritual capital with ghats for rituals. Mathura-Vrindavan are Krishna's birthplaces. UP has major Hindu sites.",
    fullDescription: "Varanasi's Ganges rituals are sacred. Mathura's Krishna Janmabhoomi is key. Festivals like Holi are vibrant. Visitors can boat on the Ganges, visit temples, and experience culture. The historical depth is immense."
  },
  {
    state: "Uttarakhand",
    sites: ["Kedarnath", "Badrinath"],
    description: "Kedarnath is a Char Dham site with Shiva's hump. Badrinath is Vishnu's abode. Uttarakhand's Himalayas are divine.",
    fullDescription: "Kedarnath's trek is challenging. Badrinath's temple is ancient. The Char Dham Yatra is annual. Visitors need permits, gear, and health prep. The glaciers and peaks are awe-inspiring."
  },
  {
    state: "West Bengal",
    sites: ["Dakshineswar", "Tarapith"],
    description: "Dakshineswar Kali Temple was built by Rani Rashmoni. Tarapith is a Shakti Peeth with Tara worship. Bengal's sites are devotional.",
    fullDescription: "Dakshineswar inspired Ramakrishna. Tarapith's temple is tantric. Kali Puja is major. Visitors can meditate, enjoy Ganges views, and explore culture. The artistic heritage is rich."
  }
];

export default pilgrimageData;