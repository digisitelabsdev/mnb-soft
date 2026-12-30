// Company content. All facts below come from mnbsoft.com
// (home, /company/about-us and /contact-us). Do not add unverified claims.

export const site = {
  name: 'MNB Soft Solution Private Limited',
  shortName: 'MNB Soft',
  brand: 'MNB SOFT',
  tagline: 'Technology @ Work',
  domain: 'https://mnbsoft.com/',
  positioning: 'Digital Business Ecosystem, Software Products and Technology Solutions',
  description:
    'MNB Soft Solution is an IT organisation in Noida, India. It builds software products and technology solutions that help businesses automate operations and manage work.',
  announcement: {
    text: 'Technology that moves businesses forward.',
    linkLabel: 'Talk to our team',
    href: 'https://mnbsoft.com/contact-us',
  },
  logo: {
    dark: '/assets/logos/m6-eyes-logo.png',
    light: '/assets/logos/m6-eyes-logo.png',
    alt: 'MNB Soft logo — Technology @ Work',
  },
  contact: {
    phone: '+91 9311 221776',
    phoneHref: 'tel:+919311221776',
    email: 'ask@mnbsoft.com',
    emailHref: 'mailto:ask@mnbsoft.com',
    hours: '10AM – 6:30PM',
    whatsapp: 'https://wa.me/919311221776?text=Hello%20I%20need%20more%20info',
    offices: [
      {
        city: 'Noida — India',
        lines: ['D-160, Sector-10', 'Gautam Budh Nagar, Noida, UP 201301'],
        phone: '+91 9311 221776',
        phoneHref: 'tel:+919311221776',
        email: 'ask@mnbsoft.com',
        emailHref: 'mailto:ask@mnbsoft.com',
        primary: true,
      },
      {
        city: 'Delhi — India',
        lines: [
          'Tecnia Institute of Advanced Studies, PG Building, 3rd Floor',
          '3 PSP Institutional Area, Madhuban Chowk, Rohini, Delhi 110085',
        ],
      },
      {
        city: 'Ras Al Khaimah — UAE',
        lines: ['Compass Building, Al Shohada Road', 'Ras Al Khaimah, United Arab Emirates'],
        phone: '+971 55 366 9427',
        phoneHref: 'tel:+971553669427',
        email: 'mnbsoftsolution@gmail.com',
        emailHref: 'mailto:mnbsoftsolution@gmail.com',
      },
      {
        city: 'Maharashtra — India',
        lines: ['Webvision Softech Pvt Ltd, 224/A, B4, 2nd Floor', 'Vishwakarma Paradise, Ambadi Rd, Vasai West, Palghar 401202'],
        phone: '+91 9373 0657 67',
        phoneHref: 'tel:+919373065767',
      },
    ],
  },
  links: {
    about: 'https://mnbsoft.com/company/about-us',
    whoWeAre: 'https://mnbsoft.com/company/who-we-are',
    team: 'https://mnbsoft.com/company/our-team',
    careers: 'https://mnbsoft.com/career',
    contact: 'https://mnbsoft.com/contact-us',
    blog: 'https://mnbsoft.com/blog',
    privacy: 'https://mnbsoft.com/privacy-policy',
    terms: 'mailto:ask@mnbsoft.com?subject=Terms%20of%20Service%20request',
    video: 'https://www.youtube.com/watch?v=VymUjeSAHXA',
  },
}

export const navigation = [
  { label: 'Home', href: '#home' },
  {
    label: 'Company',
    children: [
      { label: 'Overview', href: 'https://mnbsoft.com/company/about-us', note: 'Company profile' },
      { label: 'About Us', href: 'https://mnbsoft.com/company/about-us', note: 'Our approach' },
      { label: 'Who We Are', href: 'https://mnbsoft.com/company/who-we-are', note: 'People and purpose' },
      { label: 'Our Team', href: 'https://mnbsoft.com/company/our-team', note: 'The people behind the work' },
      { label: 'Case Studies', href: '#case-studies', note: 'Work in progress on this page' },
      { label: 'Events', href: 'https://mnbsoft.com/blog', note: 'News and updates' },
      { label: 'Careers', href: 'https://mnbsoft.com/career', note: 'Open roles' },
    ],
  },
  {
    label: 'Products',
    children: [
      { label: 'TaskFlier', href: 'https://taskflier.com/', note: 'CRM, projects and teams' },
      { label: 'MParchi', href: 'https://mparchi.com/', note: 'Billing and inventory' },
      { label: 'Host Guardians', href: 'https://www.hostguardians.com/', note: 'Cloud hosting and servers' },
      { label: 'MNB Mart', href: 'https://www.mnbmart.com/', note: 'eCommerce marketplace' },
    ],
  },
  {
    label: 'Solutions',
    menu: [
      {
        title: 'Solutions',
        items: [
          { label: 'Business Automation', href: '#solutions' },
          { label: 'SaaS Development', href: '#solutions' },
          { label: 'Cloud Solutions', href: '#solutions' },
          { label: 'Startup Solutions', href: '#solutions' },
          { label: 'Retail Software', href: '#solutions' },
          { label: 'Healthcare IT', href: '#solutions' },
          { label: 'Education ERP', href: '#solutions' },
        ],
      },
      {
        title: 'Support',
        items: [
          { label: 'Application Support', href: '#contact' },
          { label: 'Server & Hosting Management', href: '#contact' },
        ],
      },
    ],
  },
  { label: 'Industries', href: '#industries' },
  { label: 'Application Testing', href: '/', internal: true },
  { label: 'Insights', href: 'https://mnbsoft.com/blog' },
  { label: 'Contact', href: '#contact' },
]

export const footerNav = [
  {
    title: 'Products',
    links: [
      { label: 'TaskFlier', href: 'https://taskflier.com/' },
      { label: 'MParchi', href: 'https://mparchi.com/' },
      { label: 'Host Guardians', href: 'https://www.hostguardians.com/' },
      { label: 'MNB Mart', href: 'https://www.mnbmart.com/' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Business Automation', href: '#solutions' },
      { label: 'SaaS Product Development', href: '#solutions' },
      { label: 'Cloud Business Solutions', href: '#solutions' },
      { label: 'Startup IT Solutions', href: '#solutions' },
      { label: 'Application Support', href: '#contact' },
      { label: 'Server & Hosting Management', href: '#contact' },
      { label: 'Application Testing', href: '/', internal: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: 'https://mnbsoft.com/company/about-us' },
      { label: 'Who We Are', href: 'https://mnbsoft.com/company/who-we-are' },
      { label: 'Our Team', href: 'https://mnbsoft.com/company/our-team' },
      { label: 'Insights', href: 'https://mnbsoft.com/blog' },
      { label: 'Careers', href: 'https://mnbsoft.com/career' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

export const aboutCopy = {
  eyebrow: 'Our company',
  title: 'Practical Technology. Trusted Results.',
  paragraphs: [
    'MNB Soft Solution is an IT organisation in Noida, India. We design and maintain software products that help businesses handle everyday operational work — collaboration tools, billing, hosting and marketplace platforms.',
    'We build our platforms to be user-friendly, consistent and responsive. We focus on what works, and we give businesses only what they need to operate better and grow with confidence.',
  ],
  pillars: [
    {
      title: 'Business-focused innovation',
      text: 'Products built around real operational work, not around technology for its own sake.',
      icon: 'Lightbulb',
    },
    {
      title: 'Connected digital products',
      text: 'A growing product family that shares one ecosystem and one way of working.',
      icon: 'Boxes',
    },
    {
      title: 'Reliable technology solutions',
      text: 'Support and maintenance continue after delivery, for the life of the platform.',
      icon: 'ShieldCheck',
    },
  ],
  cta: { label: 'Discover MNB Soft', href: 'https://mnbsoft.com/company/about-us' },
}

export const whyMNB = {
  eyebrow: 'Why MNB Soft',
  title: "Your Technology Partner for What's Next.",
  intro:
    'The same priorities apply to every product and every service we deliver: uptime, clarity and long-term value.',
  items: [
    {
      icon: 'Server',
      title: 'Reliable Infrastructure',
      text: 'Our hosting and ticketing systems are designed with uptime, speed and data protection as first priorities.',
    },
    {
      icon: 'Headphones',
      title: 'Responsive Support',
      text: 'Knowledgeable, up-to-date support teams respond when something needs attention.',
    },
    {
      icon: 'TrendingUp',
      title: 'Scalable Solutions',
      text: 'Start with what you need, then grow when the time is right — without changing platforms.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Professional Integrity',
      text: 'No unfriendly contracts and no services you do not need. We aim for long-term value.',
    },
  ],
}

export const testimonials = [
  {
    quote:
      'A genuinely useful suite of business management software worth every penny. I personally recommend to all MSMEs like mine.',
    name: 'Manoj Kumar',
    role: 'CEO & Founder',
  },
  {
    quote:
      "A wonderful step and must say the need of the hour. With a team of dedicated professionals they're providing excellent services.",
    name: 'Akhilesh Shrivastav',
    role: 'Founder of Jaspe Perfume',
  },
  {
    quote:
      'Very nice business management software, reduced a lot of workload of my team, user friendly, full value of money.',
    name: 'Ashok Sharma',
    role: 'Manager at Oman',
  },
  {
    quote:
      'Highly Recommend MNB Soft Solutions! Their team is highly professional, skilled, and dedicated to providing customized solutions tailored to meet client needs.',
    name: 'MI. AHMAD',
    role: 'NV Shoppe Founder',
  },
]
