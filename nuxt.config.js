export default {
  // Disable server-side rendering (https://go.nuxtjs.dev/ssr-mode)
  ssr: false,

  // Target (https://go.nuxtjs.dev/config-target)
  target: 'static',

  // Global page headers (https://go.nuxtjs.dev/config-head)
  head: {
    title: 'RadixHR',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700,800"
      }
    ],
    script: [
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/wow/0.1.12/wow.min.js'
      },
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/Swiper/5.4.5/js/swiper.min.js'
      },
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/jquery.isotope/3.0.6/isotope.pkgd.min.js'
      },
      {
        src: 'https://maps.googleapis.com/maps/api/js?key=AIzaSyDk2HrmqE4sWSei0XdKGbOMOHN3Mm2Bf-M&#038;ver=2.1.6'
      }
    ]
  },

  // Global CSS (https://go.nuxtjs.dev/config-css)
  css: [
    'element-ui/lib/theme-chalk/index.css',
    '~/assets/scss/index',
    '~/assets/css/app',
    '~/assets/dependencies/bootstrap/css/bootstrap.min.css',
    '~/assets/dependencies/fontawesome/css/all.min.css',
    '~/assets/dependencies/swiper/css/swiper.min.css',
    '~/assets/dependencies/wow/css/animate.css',
    '~/assets/dependencies/magnific-popup/css/magnific-popup.css',
    '~/assets/dependencies/components-elegant-icons/css/elegant-icons.min.css',
    '~/assets/dependencies/simple-line-icons/css/simple-line-icons.css'
  ],

  // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
  plugins: [
    '@/plugins/element-ui',
    '~/plugins/dependencies/jquery/jquery.min.js',
    '~/plugins/dependencies/bootstrap/js/bootstrap.min.js',
    // '~/plugins/dependencies/swiper/js/swiper.min.js',
    '~/plugins/dependencies/jquery.appear/jquery.appear.js',
    // '~/plugins/dependencies/wow/js/wow.min.js',
    '~/plugins/dependencies/countUp.js/countUp.min.js',
    // '~/plugins/dependencies/isotope-layout/isotope.pkgd.min.js',
    '~/plugins/dependencies/imagesloaded/imagesloaded.pkgd.min.js',
    '~/plugins/dependencies/jquery.parallax-scroll/js/jquery.parallax-scroll.js',
    '~/plugins/dependencies/magnific-popup/js/jquery.magnific-popup.min.js',
    '~/plugins/dependencies/gmap3/js/gmap3.min.js',
    '~/plugins/js/header.js',
    '~/plugins/js/app.js',

  ],

  // Auto import components (https://go.nuxtjs.dev/config-components)
  components: true,

  // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
  buildModules: [
  ],

  // Modules (https://go.nuxtjs.dev/config-modules)
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    // https://go.nuxtjs.dev/pwa
    '@nuxtjs/pwa',
  ],

  // Axios module configuration (https://go.nuxtjs.dev/config-axios)
  axios: {},

  // Build Configuration (https://go.nuxtjs.dev/config-build)
  build: {
    transpile: [/^element-ui/],
  }
}
