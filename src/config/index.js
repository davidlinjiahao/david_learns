module.exports = {
  siteTitle: 'David Lin | Projects Portfolio',
  siteDescription:
    'David Lin is a startup founder based in Los Angeles, CA. He is currently a 3rd year philosophy and economics student at UCLA.',
  siteKeywords:
    'David Lin, David, Lin, Jiahao, UCLA, Projects, Developer, Startup, Founder',
  siteUrl: 'https://davidlearns.com',
  siteLanguage: 'en_US',
  googleAnalyticsID: '',
  googleVerification: '',
  name: 'David Lin',
  location: 'Los Angeles, CA',
  email: 'davidlinjiahao@gmail.com',
  github: 'https://www.linkedin.com/in/david-lin-5bab74165/',
  twitterHandle: '',
  socialMedia: [
    {
      name: 'GitHub',
      url: 'https://gitlab.com/davidlinjiahao',
    },
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/david-lin-5bab74165/',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/davidlinjiahao/?hl=en',
    },
  ],

  navLinks: [
    {
      name: 'About Me',
      url: '/#about',
    },
    {
      name: 'Past Projects',
      url: '/#projects',
    },

  ],

  navHeight: 100,
  greenColor: '#64ffda',
  navyColor: '#0a192f',
  darkNavyColor: '#020c1b',

  srConfig: (delay = 200) => ({
    origin: 'bottom',
    distance: '20px',
      duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor: 0.25,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
