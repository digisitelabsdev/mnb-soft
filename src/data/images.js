// Central image configuration.
// Every photo is a stable Unsplash CDN URL. Replace a value here to change
// the image everywhere it is used. Keep the `photo()` helper for sizing.

const photo = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}` +
  (h ? `&h=${h}` : '') +
  '&q=80'

export const IMAGES = {
  about: {
    src: photo('1521737604893-d14cc237f11d', 1200),
    alt: 'Technology team working together in a modern office',
  },
  hero:
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&h=630&q=80',
  careers: {
    src: photo('1552664730-d307ca884978', 1200),
    alt: 'Team members discussing a project in a meeting room',
  },
  industries: {
    startups: {
      src: photo('1551434678-e076c223a692', 1000),
      alt: 'Startup team reviewing a software product together',
    },
    retail: {
      src: photo('1556742049-0cfed4f6a45d', 1000),
      alt: 'Retail counter with a card payment terminal',
    },
    healthcare: {
      src: photo('1576091160399-112ba8d25d1d', 1000),
      alt: 'Healthcare professional using a digital tablet',
    },
    education: {
      src: photo('1503676260728-1c00da094a0b', 1000),
      alt: 'Students learning with computers in a classroom',
    },
    enterprise: {
      src: photo('1556761175-b413da4baf72', 1000),
      alt: 'Enterprise team in a business planning meeting',
    },
  },
  contact: {
    src: photo('1600880292203-757bb62b4baf', 1000),
    alt: 'Business team in a consultation meeting',
  },
  automation: {
    src: photo('1460925895917-afdab827c52f', 1000),
    alt: 'Analytics dashboard on a laptop screen',
  },
  cloud: {
    src: photo('1451187580459-43490279c0fa', 1000),
    alt: 'Network of connected digital devices',
  },
  // Application Testing landing page
  testing: {
    code: {
      src: photo('1517694712202-14dd9538aa97', 1200),
      alt: 'Laptop screen showing application source code',
    },
    workspace: {
      src: photo('1531482615713-2afd69097998', 1200),
      alt: 'Developer workstation with two monitors and code',
    },
    engineer: {
      src: photo('1581091226825-a6a2a5aee158', 1200),
      alt: 'Software engineer reviewing a build on a laptop',
    },
    mobile: {
      src: photo('1516321318423-f06f85e504b3', 1200),
      alt: 'Mobile application interface on a smartphone',
    },
    dashboard: {
      src: photo('1551288049-bebda4e38f71', 1200),
      alt: 'Analytics dashboard with charts on a monitor',
    },
    team: {
      src: photo('1573164713988-8665fc963095', 1200),
      alt: 'Technology team working together at a desk',
    },
    device: {
      src: photo('1587440871875-191322ee64b0', 1200),
      alt: 'Responsive web layout shown on desktop and mobile screens',
    },
    fintech: {
      src: photo('1563986768609-322da13575f3', 1000),
      alt: 'Financial application dashboard on a laptop',
    },
  },
}

export const unsplash = photo
