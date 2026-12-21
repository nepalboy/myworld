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
  description: string;
  url: string;
  image: string;
}

export const latestStories: Story[] = [
  {
    title: 'Hot Springs Mountain — Dec 20, 2026 Hike',
    description:
      'It was a beautiful Sunday morning. We drove all the way from San Diego to the trailhead of Hot Springs Mountain — the highest peak in San Diego County at 6,533 feet. Windy, flat, and beautiful on top, with a summit compass from the snow peaks in the north to the Salton Sea in the east. 3 hours 58 minutes, trailhead to trailhead. Hike type: Medium.',
    url: 'https://muse.ai/s/hot-springs-mountain-dec-20-2026-hike-lu6xs9xtxnxj5yz/kjHD4yVFtyLs6M-AooRlMdrsINdwAmB8JYL0ts47voM',
    image: '/images/hot-springs-mountain-summit.jpg',
  },
  {
    title: 'Black Mountain — Dec 15, 2026 Hike',
    description:
      'From the PQ water tank service road up the Manzanita Loop Trail to the 1,554-foot Black Mountain summit — impossibly green, still-wet trails, a muddy stretch, and a labelled 360° panorama from San Clemente Island to Mt Woodson. 4.13 miles in 2 hours 44 minutes. Hike type: Easy.',
    url: 'https://muse.ai/s/iron-mountain-dec-15-2026-hike-yxw6xphxuixpzxza/e1HonH3KinfMvV_gbDjEUD70f7aigaEWQYacgjwz1fw',
    image: '/images/black-mountain-summit-sign.jpg',
  },
  {
    title: 'Navigating Eastern Caribbean on Icon of the Seas',
    description:
      "Ten days on the world's largest cruise ship — St. Maarten, St. Thomas, a day at CocoCay, and Thanksgiving somewhere out in the ocean, November 20–29, 2026.",
    url: 'https://nepalboy.github.io/myworld/miami-cruise-trip-blog.html',
    image: 'https://nepalboy.github.io/myworld/images/miami-cruise-cover.jpg',
  },

  {
    title: 'Hiking Cowles Mountain in Dashain - Oct 2026',
    description:
      "San Diego's most popular hike on a crystal-clear October morning: a full parking lot by 8 AM, the 1,591-foot summit — the highest point in the city — and 360-degree views from the ocean to the eastern mountains.",
    url: 'https://nepalboy.github.io/Travelnew/#/post/cowles-mountain-sunrise-hike',
    image: 'https://nepalboy.github.io/Travelnew/images/cowles/cowles-01.jpg',
  },

  {
    title: 'The Most Beautiful Scenic Hike of San Diego: Torrey Pines',
    description:
      'Torrey Pines State Natural Reserve has some of the most dramatic coastal scenery in Southern California — sandstone cliffs, rare Torrey pine trees, and sweeping views of the Pacific. My photo walk through the reserve, with trail notes and the best overlooks.',
    url: 'https://nepalboy.github.io/Travelnew/#/post/torrey-pines-scenic-hike',
    image: 'https://nepalboy.github.io/Travelnew/images/torrey-pines/torrey-cover.jpg',
  },
  {
    title: 'Exploring South and North Fortuna: Jewels of Mission Trails',
    description:
      "Mission Trails Regional Park is San Diego's backyard wilderness, and the twin peaks of South and North Fortuna are its best half-day hike. Trailhead directions, elevation profiles, and photos from a weekend traverse of both summits.",
    url: 'https://nepalboy.github.io/Travelnew/#/post/north-south-fortuna-mission-trails',
    image: 'https://nepalboy.github.io/Travelnew/images/fortuna/fortuna-cover.jpg',
  },
  {
    title: 'To Everest Base Camp and Back',
    description:
      "The trek to Everest Base Camp (5,364m) is the hardest and most rewarding thing I've done on foot: Lukla's mountain airstrip, Namche Bazaar's teahouses, and sunrise over the Khumbu Icefall. My full day-by-day account, with packing lessons for high-altitude trekking in Nepal.",
    url: 'https://nepalboy.github.io/Travelnew/#/post/hiking-to-everest-base-camp',
    image: 'https://nepalboy.github.io/Travelnew/images/blogspot/blogspot_b2260118228568a9.jpeg',
  },
];
