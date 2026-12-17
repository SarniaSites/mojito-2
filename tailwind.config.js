/** Mojito - Guernsey: colours sampled from the logo, the Facebook banner and the bar's own drink photos */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#06202B', // surface (dark): banner's deep teal #032836, taken darker
          2: '#0A2E3B',       // raised dark panels: banner #032836
          3: '#12404F',       // hairlines on dark
        },
        ink: '#0C2530',       // body text on light: banner teal, near-black
        mint: {
          DEFAULT: '#EEF6EC', // surface (light): logo background #e7f9e7, warmed
          2: '#DDEFE4',       // alternate light band
        },
        aqua: '#B6EBE6',      // supporting: logo aqua #b6ebe6
        lagoon: {
          DEFAULT: '#15B6CE', // brand: the blue lagoon in the bar's photo
          deep: '#03729C',    // lagoon as text on light: banner blue #0387b8, darkened for 4.5:1
        },
        coral: {
          DEFAULT: '#F0643E', // ACTION (Call, buttons): the sex on the beach in the bar's photo (#b82a09), brightened
          deep: '#B3300C',    // action as link text on light backgrounds
        },
        sun: '#D9C27A',       // accent: the gold sun inside the logo's "o" (#c8b56b), lifted
        cream: '#F3F1E6',     // logo lettering on dark
      },
      fontFamily: {
        display: ['"Anybody Variable"', '"Arial Narrow"', 'sans-serif'],
        sans: ['"Onest Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '77.5rem' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
