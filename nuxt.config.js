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
        hid: 'keywords',
        name: 'keywords',
        content:
          'Best HR Software in Duabi, HR Payroll Software in Duabi,Free HR Software for Dubai, easy HR Software Dubai, HR Management Software Dubai, HR & Payroll software Dubai, HR Payroll Software Dubai, HR Software Solutions Dubai, Best HR Solution for Small Business,  Cloud Based HR & Payroll Solution, People Management Solution In Dubai',
      },
      {
        hid: 'og:locale',
        property: 'og:locale',
        content: 'en_US',
      },
      {
        hid: 'og:type',
        property: 'og:type',
        content: 'website',
      },
      {
        hid: 'og:title',
        property: 'og:title',
        content: 'RadixHR - The All-in-One HR Solution for Your Business',
      },
      {
        hid: 'og:description',
        property: 'og:description',
        content:
          'Discover RadixHR, the all-in-one HR solution designed to streamline and optimize your organization’s processes. With our comprehensive platform, you can automate and simplify your daily HR tasks, paving the way for hassle-free management. Say goodbye to time-consuming paperwork and welcome a new era of efficiency.Optimize your HR processes, save time, and boost productivity with RadixHR. Take the first step towards streamlined HR management—try RadixHR today and unlock a world of efficiency.',
      },
      {
        hid: 'og:url',
        property: 'og:url',
        content: 'https://radixhr.com/',
      },
      {
        hid: 'og:site_name',
        property: 'og:site_name',
        content: 'RadixHR',
      },
      {
        hid: 'og:image',
        property: 'og:image',
        content:
          'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
      },
      {
        property: 'og:image:secure_url',
        content:
          'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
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
        hid: 'twitter:card',
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        hid: 'twitter:description',
        name: 'twitter:description',
        content:
          'Discover RadixHR, the all-in-one HR solution designed to streamline and optimize your organization’s processes. With our comprehensive platform, you can automate and simplify your daily HR tasks, paving the way for hassle-free management. Say goodbye to time-consuming paperwork and welcome a new era of efficiency.Optimize your HR processes, save time, and boost productivity with RadixHR. Take the first step towards streamlined HR management—try RadixHR today and unlock a world of efficiency.',
      },
      {
        hid: 'twitter:title',
        name: 'twitter:title',
        content: 'RadixHR - The All-in-One HR Solution for Your Business',
      },
      {
        hid: 'twitter:image',
        name: 'twitter:image',
        content:
          'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
      },
      {
        name: 'twitter:image:secure_url',
        content:
          'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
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
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Asap:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600&family=JetBrains+Mono&display=swap',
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

  tailwind: {},

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/styles/index.css', '~/styles/product.css', '~/styles/main.css'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    '@nuxt/typescript-build',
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
    id: 'G-4XH1GEVBH0',
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
}
