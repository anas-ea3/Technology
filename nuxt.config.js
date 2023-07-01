export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'RadixHR - The All-in-One HR Solution for Your Business',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content:
          "A well-supported infrastructure and tools are essential to your business success. RadixHR provides all the tools you need to support your workforce in managing all your organisation's data and processes in an efficient and effective way, no matter where they are located",
      },
      { name: 'format-detection', content: 'telephone=no' },
      {
        name: 'keyword',
        content:
          'Best HR Software UAE, HR Payroll Software UAE,Free HR Software for UAE, easy HR Software UAE, HR Management Software UAE, HR & Payroll software Dubai, HR Payroll Software Dubai, HR Software Solutions Dubai, Best HR Solution for Small Business,  Cloud Based HR & Payroll Solution, People Management Solution In UAE',
      },
      {
        property: 'og:locale',
        content: 'en_US',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:title',
        content: 'RadixHR - The All-in-One HR Solution for Your Business',
      },
      {
        property: 'og:description',
        content:
          'Discover RadixHR, the all-in-one HR solution designed to streamline and optimize your organization’s processes. With our comprehensive platform, you can automate and simplify your daily HR tasks, paving the way for hassle-free management. Say goodbye to time-consuming paperwork and welcome a new era of efficiency.Optimize your HR processes, save time, and boost productivity with RadixHR. Take the first step towards streamlined HR management—try RadixHR today and unlock a world of efficiency.',
      },
      {
        property: 'og:url',
        content: 'https://radixhr.com/',
      },
      {
        property: 'og:site_name',
        content: 'RadixHR',
      },
      {
        property: 'og:image',
        content:
          'https://radixhr.com/_nuxt/img/home-banner-screenshot1.178d1c4.png',
      },
      {
        property: 'og:image:secure_url',
        content:
          'https://radixhr.com/_nuxt/img/home-banner-screenshot1.178d1c4.png',
      },
      {
        property: 'og:image:width',
        content: '1200',
      },
      {
        property: 'og:image:height',
        content: '630',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:description',
        content:
          'Discover RadixHR, the all-in-one HR solution designed to streamline and optimize your organization’s processes. With our comprehensive platform, you can automate and simplify your daily HR tasks, paving the way for hassle-free management. Say goodbye to time-consuming paperwork and welcome a new era of efficiency.Optimize your HR processes, save time, and boost productivity with RadixHR. Take the first step towards streamlined HR management—try RadixHR today and unlock a world of efficiency.',
      },
      {
        name: 'twitter:title',
        content: 'RadixHR - The All-in-One HR Solution for Your Business',
      },
      {
        name: 'twitter:image',
        content:
          'https://radixhr.com/_nuxt/img/home-banner-screenshot1.178d1c4.png',
      },
      {
        name: 'twitter:image:secure_url',
        content:
          'https://radixhr.com/_nuxt/img/home-banner-screenshot1.178d1c4.png',
      },
      {
        name: 'twitter:image:width',
        content: '1200',
      },
      {
        name: 'twitter:image:height',
        content: '630',
      },
      {
        name: 'twitter:image:alt',
        content: 'RadixHR',
      },
      {
        name: 'twitter:site',
        content: '@radix_hr',
      },
      {
        name: 'twitter:creator',
        content: '@radix_hr',
      },
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/public/favicon.ico' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    ],
  },

  tailwind: {
    theme: {
      screens: {
        sm: '640px',
        // => @media (min-width: 640px) { ... }

        md: '768px',
        // => @media (min-width: 768px) { ... }

        lg: '999px',
        // => @media (min-width: 999px) { ... }

        xl: '1280px',
        // => @media (min-width: 1280px) { ... }

        '2xl': '1536px',
        // => @media (min-width: 1536px) { ... }
      },
    },
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/styles/index.css', '~/styles/product.css'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/typescript
    '@nuxt/typescript-build',
    // https://go.nuxtjs.dev/tailwindcss
    '@nuxtjs/tailwindcss',
    '@nuxtjs/fontawesome',
    '@nuxtjs/google-analytics',
  ],

  fontawesome: {
    icons: {
      solid: true,
      brands: true,
    },
  },

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    // https://go.nuxtjs.dev/pwa
    '@nuxtjs/pwa',
  ],

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    // Workaround to avoid enforcing hard-coded localhost:3000: https://github.com/nuxt-community/axios-module/issues/308
    baseURL: '/',
  },

  // PWA module configuration: https://go.nuxtjs.dev/pwa
  pwa: {
    manifest: {
      lang: 'en',
    },
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    vendor: ['aframe'],
  },

  // Build directory file
  buildDir: 'dist',

  // Static site
  target: 'static',

  googleAnalytics: {
    id: 'G-0KQ6QVW09V',
  },
}
