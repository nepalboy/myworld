export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
  icon: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: 'Traversing With Time',
    description:
      'Personal travel stories and trekking guides from Nepal, Tanzania, and beyond. Read about my Everest Base Camp trek in the Himalayas, climbing Mount Kilimanjaro, high-altitude hiking tips, and cultural experiences from concerts to mountain villages across continents.',
    tags: ['Travel', 'Nepal', 'Himalayas', 'Trekking'],
    url: 'https://nepalboy.github.io/Travelnew/#/',
    icon: '🌍',
    image:
      'https://lh7-rt.googleusercontent.com/docsz/AD_4nXcOdgrNratZDgXqn6MfCsMopcCNVsJOISnfijo7MV1IMK6OFXACj32egHGEjj9xZbeKN0soMPUliFG9n47Q733WHO-55ARytS0rJ7HiHwyo50QkUXVrVanNl90Uxp81FyG8KK3LbA?key=RG9KWpZ8wPjWWIcXoGdZIEc4',
  },
  {
    title: 'MedicSec',
    description:
      'A practical platform for building safe and secure medical devices. I write about medical device cybersecurity, product security, functional safety, risk management, and compliance with standards like IEC 62304 and ISO 14971 — integrating the processes, people, and technologies that protect patients.',
    tags: ['Medical Devices', 'Cybersecurity', 'IEC 62304', 'ISO 14971'],
    url: 'https://www.medicsec.com/',
    icon: '🔒',
    image: '/medicsec-preview.png',
  },
  {
    title: 'Picture Speaks',
    description:
      'A curated gallery of 40+ photographs from my travels — from the peaks of Kilimanjaro to the streets of Kathmandu. Browse travel photography featuring Himalayan landscapes, Nepali culture and food, wildlife, and adventure sports, each image with the story behind it.',
    tags: ['Photography', 'Himalayas', 'Nepal', 'Travel'],
    url: '#/gallery',
    icon: '📸',
    image: '/images/Nepal_Trolleybus_Tripureswore_1985.jpg',
  },
  {
    title: 'San Diego Soccer',
    description:
      "Covering San Diego's soccer culture: San Diego FC in Major League Soccer, the vibrant youth soccer scene, community tournaments, and matchday experiences around America's Finest City. Schedules, stories, and snapshots from the stands and the sidelines.",
    tags: ['Soccer', 'San Diego FC', 'MLS', 'San Diego'],
    url: 'https://soccer.nepaliboy.com/',
    icon: '⚽',
    image: '/images/soccer-preview.png',
  },
  {
    title: 'The Hope',
    description:
      'The Hope: A Memoir from the Foothills of the Himalayas — my book about growing up in Nepal during wartime, living with bipolar disorder, pursuing education against the odds, immigrating to the United States, and holding on to hope through it all. Available in paperback and ebook.',
    tags: ['Book', 'Memoir', 'Nepal', 'Immigration'],
    url: 'https://www.amazon.com/Hope-Foothills-Himalayas-education-immigration/dp/1801287775',
    icon: '📖',
    image: '/book-cover.jpg',
  },
  {
    title: 'My Muse Everest',
    description:
      'Meet Everest, my AI assistant built with Muse. I log a daily journal of everything we build together — websites, tools, automation, and creative projects — part experiment, part field notes on living and working alongside artificial intelligence.',
    tags: ['AI', 'Muse', 'Assistant', 'Projects'],
    url: 'https://ilovemuse.blog/',
    icon: '🏔️',
    image: '/everest-avatar.jpg',
  },
  {
    title: 'I Love Immigration',
    description:
      'Practical immigration resources: F-1 student visa guides, work visa news, legal migration explainers, and real stories from people who made the journey. Written from my own experience immigrating from Nepal to the United States, plus curated updates on immigration policy.',
    tags: ['Immigration', 'F-1 Visa', 'Student Visas', 'Legal Migration'],
    url: 'https://iloveimmigration.blog/',
    icon: '🛂',
    image: 'https://iloveimmigration.blog/og-image.png',
  },
  {
    title: 'Meet Me and Muse Everest at LinkedIn',
    description:
      'Follow my professional journey in medical device cybersecurity and safety, plus daily notes from my AI building experiments. I write about product security, healthcare technology, and the intersection of engineering and real life.',
    tags: ['LinkedIn', 'Cybersecurity', 'Connect'],
    url: 'https://www.linkedin.com/in/ravidhungel/',
    icon: '💼',
    image: '/profile-photo.jpg',
  },
];

export interface Story {
  title: string;
  date: string;
  description: string;
  url: string;
  image: string;
}

export const latestStories: Story[] = [
  {
    title: "Hot Springs Mountain — Dec 20, 2026 Hike",
    date: "Dec 20, 2026",
    description: "It was a beautiful Sunday morning. We drove all the way from San Diego to the trailhead of Hot Springs Mountain — the highest peak in San Diego County at 6,533 feet. Windy, flat, and beautiful on top, with a summit compass from the snow peaks in the north to the Salton Sea in the east. 3 hours 58 minutes, trailhead to trailhead. Hike type: Medium.",
    url: "https://www.nepaliboy.com/hot-springs-mountain/",
    image: "/images/hot-springs-mountain-summit.jpg",
  },
  {
    title: "Black Mountain — Dec 15, 2026 Hike",
    date: "Dec 15, 2026",
    description: "From the PQ water tank service road up the Manzanita Loop Trail to the 1,554-foot Black Mountain summit — impossibly green, still-wet trails, a muddy stretch, and a labelled 360° panorama from San Clemente Island to Mt Woodson. 4.13 miles in 2 hours 44 minutes. Hike type: Easy.",
    url: "https://www.nepaliboy.com/black-mountain/",
    image: "/images/black-mountain-summit-sign.jpg",
  },
  {
    title: "Navigating Eastern Caribbean on Icon of the Seas",
    date: "Nov 20–29, 2026",
    description: "Ten days on the world's largest cruise ship — St. Maarten, St. Thomas, a day at CocoCay, and Thanksgiving somewhere out in the ocean, November 20–29, 2026.",
    url: "https://nepalboy.github.io/myworld/miami-cruise-trip-blog.html",
    image: "https://nepalboy.github.io/myworld/images/miami-cruise-cover.jpg",
  },
  {
    title: "Hiking Cowles Mountain in Dashain - Oct 2026",
    date: "Oct 18, 2026",
    description: "San Diego's most popular hike on a crystal-clear October morning: a full parking lot by 8 AM, the 1,591-foot summit — the highest point in the city — and 360-degree views from the ocean to the eastern mountains.",
    url: "https://nepalboy.github.io/Travelnew/#/post/cowles-mountain-sunrise-hike",
    image: "https://nepalboy.github.io/Travelnew/images/cowles/cowles-01.jpg",
  },
  {
    title: "Exploring South and North Fortuna: Jewels of Mission Trails",
    date: "Sep 20, 2026",
    description: "Mission Trails Regional Park is San Diego's backyard wilderness, and the twin peaks of South and North Fortuna are its best half-day hike. Trailhead directions, elevation profiles, and photos from a weekend traverse of both summits.",
    url: "https://nepalboy.github.io/Travelnew/#/post/north-south-fortuna-mission-trails",
    image: "https://nepalboy.github.io/Travelnew/images/fortuna/fortuna-cover.jpg",
  },
  {
    title: "The Most Beautiful Scenic Hike of San Diego: Torrey Pines",
    date: "Sep 19, 2026",
    description: "Torrey Pines State Natural Reserve has some of the most dramatic coastal scenery in Southern California — sandstone cliffs, rare Torrey pine trees, and sweeping views of the Pacific. My photo walk through the reserve, with trail notes and the best overlooks.",
    url: "https://nepalboy.github.io/Travelnew/#/post/torrey-pines-scenic-hike",
    image: "https://nepalboy.github.io/Travelnew/images/torrey-pines/torrey-cover.jpg",
  },
  {
    title: "Knott's Berry Farm with Ryan and Ella.",
    date: "Aug 22, 2026",
    description: "We drove up from San Diego with real excitement — the kind only a theme park day can bring. There was no traffic at all, and we reached the park pretty early, which felt like a small victory before the day even began. Lunch at the chicken place was good. Mrs. Knott's famous…",
    url: "https://nepalboy.github.io/Travelnew/#/post/knotts-berry-farm-ryan-ella",
    image: "https://nepalboy.github.io/Travelnew/images/knotts/knotts-cover.jpg",
  },
  {
    title: "Ed Sheeran Live at Petco Park.",
    date: "Jul 21, 2026",
    description: "Ryan and I went to Petco Park to watch Ed Sheeran live on his LOOP Tour. A stadium show, right here in San Diego — the kind of night you say yes to without thinking twice. Sigrid opened the evening, warming up the crowd as the stadium filled in. The sun was still up, the…",
    url: "https://nepalboy.github.io/Travelnew/#/post/ed-sheeran-petco-park",
    image: "https://nepalboy.github.io/Travelnew/images/edsheeran/edsheeran-cover.jpg",
  },
  {
    title: "Trip to Aconcagua [22,841 ft].",
    date: "Dec 25, 2025 - Jan 17, 2026",
    description: "In contrast, the Andes of South America—where Aconcagua reigns supreme—offer a different kind of majesty. Spanning the entire length of the continent, the Andes are the longest continental mountain range in the world. They feel older, more expansive, and rugged in a way that…",
    url: "https://nepalboy.github.io/Travelnew/#/post/aconcagua-expedition-andes",
    image: "https://nepalboy.github.io/Travelnew/images/journal/journal_52db77b2148c14e855f2246b33eec686.jpeg",
  },
  {
    title: "Shakira Shakes Snapdragon: An Unforgettable Night in San Diego!",
    date: "June 27, 2025",
    description: "Leaving Rancho Penasquitos at 7:30 PM, it was a long-awaited moment. I was counting the day. It's been a while since I bought a ticket. Shakira for me is an icon of humanity, a divine success, an empathy, a sport, human civilization and a unity in the polarized world. It's…",
    url: "https://nepalboy.github.io/Travelnew/#/post/shakira-concert-san-diego",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCfwyTWz2IZiQrTsI8ZXmOcaLy1qxnxRpX1yYaMqI9HWRLvowlhITBhOw93zYPTNcmMYoC1g3Yt_hcukq7LqDfixrUzgt4Ht-Qm6ORej6Lrj8e2UCRPHU-wz60kI5cKshn_zgic9u3dzF1h1wae1yq3FCllF5y7ZcZQbWnbdggxv0c7xuigqyORw/w300-h400/IMG_3280.JPEG",
  },
  {
    title: "Hiking Kilimanjaro, the roof of Africa",
    date: "May 18, 2025",
    description: "“Jambo Jambo Bwana Habari Gani Nzuri Sana Wageni MwakariBishwa Kilimanjaro” - Kilimanjaro song \"Oh, the sheer variety of Kilimanjaro's terrain! It's like stepping through different worlds on a single mountain. You begin in the warmth of an equatorial setting at the base,…",
    url: "https://nepalboy.github.io/Travelnew/#/post/hiking-kilimanjaro",
    image: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXcOdgrNratZDgXqn6MfCsMopcCNVsJOISnfijo7MV1IMK6OFXACj32egHGEjj9xZbeKN0soMPUliFG9n47Q733WHO-55ARytS0rJ7HiHwyo50QkUXVrVanNl90Uxp81FyG8KK3LbA?key=RG9KWpZ8wPjWWIcXoGdZIEc4",
  },
  {
    title: "Hiking Mt. Whitney 2024",
    date: "December 14, 2024",
    description: "Sep 11, 2024 Onion Valley Camp Ground (9600 ft) - Day 01 Today marks the beginning of our adventure...",
    url: "https://nepalboy.github.io/Travelnew/#/post/hiking-mt-whitney",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgv4IzpVjl0RlQ0Qp4xwquMoz7jLrokwOW02O1GILIVQsQWeutgGMwU4htUvyDo7f6dFaYcvTZ0JJlVEeeRA40aMSRgCDwwiV7OknUR5rLbb_nb2jTlTtsa_kWUdeo0Nwlqo25jBcoWyU_evy_5UyR2tDeR0S1dbhxb1yJCAr8vbXtoIUH-vkYdwQ/w640-h480/IMG_1312.HEIC",
  },
  {
    title: "To Everest Base Camp and Back",
    date: "December 31, 2023",
    description: "The trek to Everest Base Camp (5,364m) is the hardest and most rewarding thing I've done on foot: Lukla's mountain airstrip, Namche Bazaar's teahouses, and sunrise over the Khumbu Icefall. My full day-by-day account, with packing lessons for high-altitude trekking in Nepal.",
    url: "https://nepalboy.github.io/Travelnew/#/post/hiking-to-everest-base-camp",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_b2260118228568a9.jpeg",
  },
  {
    title: "Trip to Catalina Island",
    date: "December 29, 2022",
    description: "It was a beautiful day on December 24, the Chrismas eve and we headed towards the Catalina Island. It was an hour drive from San Diego to Dana point and one hour fifteen minutes via catalina express west in pacific ocean. The Dana point itself was great place to explore with…",
    url: "https://nepalboy.github.io/Travelnew/#/post/trip-to-catalina-island",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_1f0beea434a68c03.jpg",
  },
  {
    title: "Sky Diving in San Diego, California",
    date: "December 26, 2021",
    description: "It was the decision that I took at the end of the year, December of 2021. I had always wanted skydiving after seeing cool Hollywood television series growing up in Nepal. I searched Google, did some basic research on safety, and figured out that it's 0.003 casualties per 1000…",
    url: "https://nepalboy.github.io/Travelnew/#/post/skydiving-san-diego",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEiKz3pgnnyhkQrLBYm7PjHZqQAZIjhXiihp9tIMvasXbK_Py0BQzYfXm_PTfr8r93Qe5goQn7iJ9Q8c8QtIDOWMDhLSyZm3lig4G2_L6iHdBvmgDVK3k4dlhNteK80k0OxVOCTW9h0tuEvGOo1ICcOvfjv9IvTtBK1cjr0u9R_uFZxQzA6_5lA=s3840",
  },
  {
    title: "Southern California : Hike to Palomar Mountain ( 6138 ft)",
    date: "April 18, 2021",
    description: "It was a beautiful day on April 11, 2021, I have decided to hike to Mt. Palomar, 6138 Ft in altitude. We decided to park the car in the 95/76 intersection (33.32953375294505, -117.16200644173152) and do the car pooling. It was about 1 hr 40m from the northern part of San…",
    url: "https://nepalboy.github.io/Travelnew/#/post/southern-california-hike-to-palomar-mountain-6138-ft",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_05985ac3468a3422.jpg",
  },
  {
    title: "A lifetime volunteering opportunity at Petco COVID vaccination site",
    date: "March 21, 2021",
    description: "It was the climax of COVID pandemic in early 2021 but the light was in the tunnel. The two vaccines moderna and pfizer were already in the market and the challenge across the world is how to administer and manage the supply chain of these vaccines beside the manufacturing and…",
    url: "https://nepalboy.github.io/Travelnew/#/post/a-lifetime-volunteering-opportunity-at-petco-covid-vaccinati",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_e6cf78cd33469bd4.png",
  },
  {
    title: "Trip to Portland, Oregon - A mixed feelings of euphoria and despair",
    date: "October 7, 2018",
    description: "Welcome to the Portland, Oregon where mountains meet the Pacific. America's one of the finest city with sustainability ingrained in the genetics and the liberalism hyped for generations to generation, unequivocally as most liberal cities, the homelessness thrives! - what went…",
    url: "https://nepalboy.github.io/Travelnew/#/post/trip-to-portland-oregon-a-mixed-feelings-of-euphoria-and-des",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_6388fa80fefc68da.jpeg",
  },
  {
    title: "Paragliding in Pokhara: Soaring Over the Himalayas",
    date: "May 29, 2017",
    description: "Pokhara is arguably the best place in the world for paragliding, and for good reason. Nestled at the foot of the Annapurna range, it offers stable thermals and views that are simply unparalleled. The experience of soaring alongside hawks and eagles, with the white peaks of…",
    url: "https://nepalboy.github.io/Travelnew/#/post/paragliding-pokhara",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhRU9Nf-vGysb3GPtagMYdmBRQnzwshOXwAGxYKQvN30BxbT9_ph6tXUwYC-TizEAwjVozgEZ4xOt5dXOs7c_1tniZa-R7FvO_59H9hp8dZ3ARfiiGtx9cdqI7cXwYSbgYUUJbI/s640/G0040132.JPG",
  },
  {
    title: "Traveling in Himalayas : Experiencing cultural and natural diversity of Nepal",
    date: "May 29, 2017",
    description: "The trail looks truly natural and aesthetically pleasant. The indispensable sage to hike and feel the himalayas surmounts by the superiority of nature and the cultural depth of the region. Experiencing the diverse landscapes from lush valleys to high altitude passes is a…",
    url: "https://nepalboy.github.io/Travelnew/#/post/traveling-in-himalayas",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhRU9Nf-vGysb3GPtagMYdmBRQnzwshOXwAGxYKQvN30BxbT9_ph6tXUwYC-TizEAwjVozgEZ4xOt5dXOs7c_1tniZa-R7FvO_59H9hp8dZ3ARfiiGtx9cdqI7cXwYSbgYUUJbI/s640/G0040132.JPG",
  },
  {
    title: "Hiking Anza-Borrego Desert State Park",
    date: "April 1, 2017",
    description: "It was early morning on March 18, 2017 when David, Mariya and myself decided to hike on Anza Borego Desert, 94 miles north east from San Diego. It has been quite foggy morning for last couple of weeks as the day temperature rises on San Diego . With the rise in temperature in…",
    url: "https://nepalboy.github.io/Travelnew/#/post/hiking-anza-borrego-desert-state-park",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_c6dca6d15d2ebb4f.png",
  },
  {
    title: "2015 - Conundrum of Nature",
    date: "June 5, 2016",
    description: "It was on early February I knew that I am moving to San Diego. When I started to share my new destiny , many people were not only amazed , but shocked and jealous. Poor me,I even don't know what it means to me as i was driven by the immigration chaos , that hunted me for some…",
    url: "https://nepalboy.github.io/Travelnew/#/post/2015-conundrum-of-nature",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_26446feb487e131d.jpg",
  },
  {
    title: "Road Trip - Kansas City to San Diego in Nutshell",
    date: "March 22, 2015",
    description: "Traveling all the way from the Geographic Mean of United States to the south west city , San Diego was really exciting and fun. I had traveled to Acadia National Park couple of years back on 2009 and it just look so amazing when I see the map that I have been to North Eastern…",
    url: "https://nepalboy.github.io/Travelnew/#/post/road-trip-kansas-city-to-san-diego-in-nutshell",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_9f81c7b3771b1661.png",
  },
  {
    title: "Lawrence in Nutshell",
    date: "July 14, 2013",
    description: "<!-- @page { margin: 0.79in } P { margin-bottom: 0.08in } --> Lawrence, Kansas is a small beautiful town in the western outskirt of Kansas City and 245 miles east from Geographic Center of US, Lebanon, Kansas. The sixth largest city in the state of Kansas with the population…",
    url: "https://nepalboy.github.io/Travelnew/#/post/lawrence-in-nutshell",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "Reminiscent of Carbondale 11/12 and Inspiring : Five L",
    date: "January 6, 2013",
    description: "Its been almost three weeks after my graduation. Graduating again after ten years!! After applying for more than 150 job applications, I started getting opportunities to have phone interviews. I had more than thirty interviews, each of them lasting almost an hour, and more…",
    url: "https://nepalboy.github.io/Travelnew/#/post/reminiscent-of-carbondale-11-12-and-inspiring-five-l",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_51f503d98390820d.jpg",
  },
  {
    title: "Fall of 2012:Reinventing Myself....",
    date: "November 27, 2012",
    description: "Light At The End of The Tunnel : source: vidomosti-ua.com Time was moving faster than ever and the life is traversing through the continuum of metamorphosis, swinging like a virtuous cycle of weather in mid-west. The change would be inherently different and complete the…",
    url: "https://nepalboy.github.io/Travelnew/#/post/fall-of-2012-reinventing-myself",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_12e23eba0dd1ea11.jpg",
  },
  {
    title: "The Change.....Summer of 2012",
    date: "September 1, 2012",
    description: "The long summer days were fading further away towards the end but were naturally gorgeous. The temperature was crazy rises hundreds for a week and cools down little in a while, taking us to and fro in a natural helm. The school and Carbondale looked utterly deserted. We made…",
    url: "https://nepalboy.github.io/Travelnew/#/post/the-change-summer-of-2012",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_07483f73f932b773.jpg",
  },
  {
    title: "2012 to 2069 - The Game of Number",
    date: "April 15, 2012",
    description: "When I pull the curtain of window in bedroom, the white snow has already covered the ground. It was the first snow of the season. We were about to leave for a trip of 2700 miles all the way to New York from Illinois. That was one of my dreams to travel all the way from…",
    url: "https://nepalboy.github.io/Travelnew/#/post/2012-to-2069-the-game-of-number",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "24*7*365 days – Cocktail of Past, Present, and Future.",
    date: "December 23, 2011",
    description: "The clock ticks seamlessly for 365 days. The beautiful greenery are gone; trees are hibernating for the snow that might precipitate any time. They look insanely naked, utterly natural, and blatantly transparent.The sun loves to hide, most of the time. I didn’t realize that…",
    url: "https://nepalboy.github.io/Travelnew/#/post/24-7-365-days-cocktail-of-past-present-and-future",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "Fall in Carbondale",
    date: "October 10, 2011",
    description: "The Garden of Rocks, IL is a colossal pinnacle of rock that tranquilizes the thought far beyond the horizon. As we watched the Shawnee National Forest, we can feel ourselves in the foothill of Himalayas in front of us, mesmerizing the wonderful high cliffs and rocks with…",
    url: "https://nepalboy.github.io/Travelnew/#/post/fall-in-carbondale",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_54367690e344e8b5.jpg",
  },
  {
    title: "The Summer of 2011",
    date: "August 27, 2011",
    description: "As the sun gets more hotter and the days become muggy and humid, the life in carbondale conspicuously irks in the mid-day of August. However, the greenish environment and the schools dynamics with new students keeps the city cunningly vibrant and beautiful, leaving back the…",
    url: "https://nepalboy.github.io/Travelnew/#/post/the-summer-of-2011",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_46d255b8efc22ecb.jpg",
  },
  {
    title: "After Six Months....",
    date: "June 24, 2011",
    description: "The days have already started to creep, inherently long and dry, explicitly muggy and humid, life seem to freeze in the mid-day and waiting for more severe hot weather to experience. The hot weather has puffy effect in the life-style of an individual compelling them to stay…",
    url: "https://nepalboy.github.io/Travelnew/#/post/after-six-months",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "The Wind Moves On..........",
    date: "May 14, 2011",
    description: "It was blatantly a horrifying and a thrilling experience when tornado was about to hit the Carbondale. As usual I used to hear the Tornado warning siren every Tuesday in the school and used to be curious of its importance and its existence in the beginning. The tornado passed…",
    url: "https://nepalboy.github.io/Travelnew/#/post/the-wind-moves-on",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "After 100 Days",
    date: "April 3, 2011",
    description: "It’s been more than hundred days now. Life keeps moving faster than before, conspicuously with the insignia of hope and ambitions flying higher and faster than ever. The school keeps on making me busy and I was moving vividly in the vicinity of indulgent philosophy towards…",
    url: "https://nepalboy.github.io/Travelnew/#/post/after-100-days",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "After One Month",
    date: "February 4, 2011",
    description: "The change is inevitable. The change in life, the weather, the need, the perceptions and even ideologies changes with time although it has not been reflected so much inside and outside. It has been more than a month in Carbondale and still I am wondering about my past life…",
    url: "https://nepalboy.github.io/Travelnew/#/post/after-one-month",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "Transition I",
    date: "January 3, 2011",
    description: "Even after traveling thousands of miles, the transition continues. I was really worried abut my long and hectic travel as I have to travel more than thirty six hours. Traveling for the first time in plane was fun after that it has always been the pain in an ass. The military…",
    url: "https://nepalboy.github.io/Travelnew/#/post/transition-i",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_586ffe95237b293d.jpg",
  },
  {
    title: "TRANSITION",
    date: "November 16, 2010",
    description: "After working for 3028 days in Nepalese Army, I am getting honorable discharge from the Military. It was my choice. I started the career in military at the time when the insurgency was at climax. I still remember the General lauding us during our appointment procession for…",
    url: "https://nepalboy.github.io/Travelnew/#/post/transition",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_a1b466ab9b31e0f3.gif",
  },
  {
    title: "US@May 2009 - Reminiscent of past",
    date: "September 6, 2009",
    description: "May 6, 2009 , Kathmandu After traveling from all the way from Katmandu to St. Louis via Delhi-London-Dallas, it was exhilarating but a long and hectic flight with so many hassles of security checks and stop over. Delhi airport was crowded with many peoples lying in floors…",
    url: "https://nepalboy.github.io/Travelnew/#/post/us-may-2009-reminiscent-of-past",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "The End Begins",
    date: "July 31, 2007",
    description: "The days were extremely hot and muggy. I could feel hot waves of air passing through my body that was very dry and humid. This summer was completely different compared to my place. It was even difficult to walk in the evening. However, the cloudy days and the fringe showers…",
    url: "https://nepalboy.github.io/Travelnew/#/post/the-end-begins",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
  {
    title: "Under Shadow Of a Green Tree",
    date: "June 29, 2007",
    description: "Most of the days were very dry and humid. The mercury goes above what we have anticipated and the shadow of green trees that were abundant around the periphery has been our humble friend for a long time. The days were very muggy and sun seems stronger than ever. As I looked…",
    url: "https://nepalboy.github.io/Travelnew/#/post/under-shadow-of-a-green-tree",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_33abba1f6c92cbcd.jpg",
  },
  {
    title: "Civilization and Superiority",
    date: "May 31, 2007",
    description: "The second longest holiday, the may holiday has started in the first week of the month. Everywhere in the town, especially in front of railway station and Bus Park students were moving with their suitcases and luggage’s. It was funny when a Chinese guy and a girl told me that…",
    url: "https://nepalboy.github.io/Travelnew/#/post/civilization-and-superiority",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_dc98cc7f7b5e9a3e.jpg",
  },
  {
    title: "Placidly Quiescent",
    date: "April 30, 2007",
    description: "When I focus my eye-lens to far edge of the hill-stations, the changes were already been able to moisturize my gray matter. The lovely-hills surrounding us have already been painted by a fresh green layer of virgin leaves. As I focus my eyes near to the surrounding there were…",
    url: "https://nepalboy.github.io/Travelnew/#/post/placidly-quiescent",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_f646248ee8cf95c4.jpg",
  },
  {
    title: "The Turning Point...!",
    date: "March 31, 2007",
    description: "It was the cold and windy but beautiful evening at Hunan Lu, the food-street of Nanjing. We were roaming around the artificial flowers that were decorated alongside the whole street with our Chinese friends in the last week of spring festival that was wrapping off very soon…",
    url: "https://nepalboy.github.io/Travelnew/#/post/the-turning-point",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_9a76ddb9a1ecfe48.jpg",
  },
  {
    title: "FADED HOPE AND SILVER LINING",
    date: "February 28, 2007",
    description: "I finished the book of Secular Humanism by Dr. Kurtz as I was eagerly waiting it with pertinent lust and desire. Certainly, it gave me a lot of pleasure and helped me to vindicate my principles and attitude of secular life. This book is the best book I have ever read in my…",
    url: "https://nepalboy.github.io/Travelnew/#/post/faded-hope-and-silver-lining",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_82ba6a3723444fd4.jpg",
  },
  {
    title: "Numerical Illusion",
    date: "January 30, 2007",
    description: "The parties to ring out 2006 have been over for almost a month and the confetti has already been cleaned away. Now it's time to look ahead to the New Year with new hopes of aspiration and school of thoughts. However, for many of us it would be nothing more than psychological…",
    url: "https://nepalboy.github.io/Travelnew/#/post/numerical-illusion",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_ebe836249c5c2faf.gif",
  },
  {
    title: "Food Epiphany and Eating Etiquette",
    date: "December 31, 2006",
    description: "The minimum temperature is below the freezing point and it accelerates to reach two digits in the mid-day. However, the cold wind will be with you most of the time that has already started to hit the inner tributaries of mind and heart both physically and psychologically.…",
    url: "https://nepalboy.github.io/Travelnew/#/post/food-epiphany-and-eating-etiquette",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_41d8eaeb76fed7bd.jpg",
  },
  {
    title: "Life is Series of Unpredicted Journeys",
    date: "December 7, 2006",
    description: "It was the beautiful morning and sun was glowing as usual. However, I could feel differences in its strength and penetration. The sun is not warmer as it used to be and the winter has already knocked us. We went to golden bridges in Qi Jiao. It was one of the cheapest markets…",
    url: "https://nepalboy.github.io/Travelnew/#/post/life-is-series-of-unpredicted-journeys",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_c4876e34612d5b7b.jpg",
  },
  {
    title: "Moving to Square One",
    date: "November 6, 2006",
    description: "The cold but soft wind has already started to blow very gently on early morning. It was fresh air I was inhaling but I could feel something more than that. I have realised that spring is nearby and it’s giving me an acknowledgement that I have a tough but exciting days ahead.…",
    url: "https://nepalboy.github.io/Travelnew/#/post/moving-to-square-one",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_3d82e5c61ade55a2.jpg",
  },
  {
    title: "Life in Nanjing, China for a Month",
    date: "October 06, 2006",
    description: "It was a beautiful evening in the month of June 2006, when I was nominated for a 10-month professional computing course in China. This experience opened my eyes to a vibrant culture and a rapidly advancing technological landscape, marking the beginning of many international…",
    url: "https://nepalboy.github.io/Travelnew/#/post/life-in-nanjing",
    image: "https://nepalboy.github.io/Travelnew/images/blogspot/placeholder.svg",
  },
];
