// Grunt Starts
module.exports = grunt => {
grunt.initConfig({
/* PurifyCSS Starts */	
  purifycss: {
	  options: {
	  minify: true,
	  whitelist : ['show-back-to-top','*splide*', '*data-aos*','*aos*'] // add dynamically creating classes here to avoid removing it in purification 	 			
	},
	// add header.html & footer.html alongwith all pages to get global css
globals: // This is the Stylesheet name and 'src' is the pages which refering it
{
	src: ['*.html','includes/*.html'], 
	css: ['assets/css/globals.css'],
	dest: 'assets/css/globals.min.css', 
},
home:  // This is the Stylesheet name and 'src' is the pages which refering it
{
src: ['*.html','includes/*.html'], 
	css: ['assets/css/home.css'],
	dest: 'assets/css/home.min.css', 
},	
subpages: {  // This is the Stylesheet name and 'src' is the pages which refering it
src: ['*.html','includes/*.html'], 
	css: ['assets/css/subpages.css'],
	dest: 'assets/css/subpages.min.css'
},			
},
/* Uglify Starts */
uglify: {
	options: {
				mangle: false,
	compress: {
   		dead_code: false,
   		unused: false
    }
   },
 my_target: {
   files: {
     'assets/js/home.min.js': ['assets/js/home.js'], // destination first and source second
     'assets/js/globals.min.js': ['assets/js/globals.js'], // destination first and source second
     'assets/js/subpages.min.js': ['assets/js/subpages.js'], // destination first and source second
  }
  }
  }
});

grunt.loadNpmTasks('grunt-purifycss'); // loading Purify CSS
grunt.loadNpmTasks('grunt-contrib-uglify');	// loading the Uglify Task
grunt.registerTask('default', ['purifycss','uglify']); // register both task together

}