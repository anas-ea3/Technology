

/* Book a Demo:Form Validation: Start */


let bookademoforms = document.querySelectorAll('.bookademoform');
for(let i=0;i<bookademoforms.length;i++) {
//bookademoforms[i].style.border="2px solid red";
bookademoforms[i].addEventListener("submit", function(event) {
event.preventDefault();
})	
}

let bookademoforms2 = document.querySelectorAll('.bookademoform2');
for(let i=0;i<bookademoforms2.length;i++) {
//bookademoforms[i].style.border="2px solid red";
bookademoforms2[i].addEventListener("submit", function(event) {
event.preventDefault();
})	
}


/* Book a Demo Script:1 */
function bookademoform1() {
	

// ------------------ validation for all inputs, if submit without filling ----------------------- //   	
let inputs = document.querySelectorAll('.bookademoform .input');
for(i=0;i<inputs.length;i++) {
if(inputs[i].value===''){
inputs[i].nextElementSibling.classList.add('show');
}	
	else {
	inputs[i].nextElementSibling.classList.remove('show');
	}
}	
	
// ------------------ validation for Name ----------------------- //   
	
let bdname = document.getElementById('bdname');
let bdnamevalue = bdname.value;
if (bdnamevalue=='') {
				bdname.nextElementSibling.classList.add('show');
				bdname.nextElementSibling.nextElementSibling.classList.remove('show');
				bdname.focus();
    return false;
  }
  else if (!isNaN(bdnamevalue)) {
				bdname.nextElementSibling.nextElementSibling.classList.add('show');
				bdname.nextElementSibling.classList.remove('show');	
				document.bookademoform.bdname.focus();
    return false;	
  }  
  else {
			bdname.nextElementSibling.nextElementSibling.classList.remove('show'); 
			bdname.nextElementSibling.classList.remove('show');	
  }
	
// ------------------ Value for Company Name ----------------------- //   

let bdcompanyname = document.getElementById('bdcompanyname');
let bdcompanynamevalue = bdcompanyname.value;		
		
// ------------------ validation for Mobile ----------------------- //   	
	
let bdmobile = document.getElementById('bdmobile');
let bdmobilevalue = bdmobile.value;
if (bdmobilevalue=='') {
    bdmobile.nextElementSibling.classList.add('show');
				bdmobile.nextElementSibling.nextElementSibling.classList.remove('show');
				bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove('show');	
				bdmobile.focus();
    return false;
  }
  else if (isNaN(bdmobilevalue)) {
    bdmobile.nextElementSibling.nextElementSibling.classList.add('show');
  		bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove('show');
    bdmobile.nextElementSibling.classList.remove('show');
				bdmobile.focus();
			return false;
  }
  else if (bdmobilevalue.length<6) {
    bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.add('show');
    bdmobile.nextElementSibling.nextElementSibling.classList.remove('show');     bdmobile.nextElementSibling.classList.remove('show');		
				bdmobile.focus();
				return false;
  }  
  else {
				bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove('show');
    bdmobile.nextElementSibling.nextElementSibling.classList.remove('show'); 
				bdmobile.nextElementSibling.classList.remove('show');	
  }				
	
// ------------------ Value for Telephone ----------------------- //   
	
let bdtelephone = document.getElementById('bdtelephone');
let bdtelephonevalue = bdtelephone.value;				

// ------------------ validation for email ----------------------- //    

let bdemail = document.getElementById('bdemail');
let bdemailvalue = bdemail.value;

let emailfilter=/^\w+[\+\.\w-]*@([\w-]+\.)*\w+[\w-]*\.([a-z]{2,4}|\d+)$/i // regexp to check email
let checkemail=emailfilter.test(bdemail.value); // setting the email field to validate






if (bdemailvalue === "" ) {
bdemail.nextElementSibling.classList.add('show');
bdemail.nextElementSibling.nextElementSibling.classList.remove('show');
bdemail.focus();
return false;
}
else if(checkemail==false )
{
bdemail.nextElementSibling.nextElementSibling.classList.add('show');
bdemail.nextElementSibling.classList.remove('show');
bdemail.focus();
return false;
}	
else {
bdemail.nextElementSibling.classList.remove('show');  
bdemail.nextElementSibling.nextElementSibling.classList.remove('show');  
} 
	
	
document.querySelector('.bookademoform .form-loader').style.display='block'; // Showing the Loader after submit



// ------------------ Ajax Request Starts ------------------ //
	
let xhr = new XMLHttpRequest();
xhr.open("POST", "./mailer/book-a-demo.php", true);
let data = new FormData();	
	
data.append('bdname',bdnamevalue);
data.append('bdcompanyname',bdcompanynamevalue);
data.append('bdmobile',bdmobilevalue);
data.append('bdtelephone',bdtelephonevalue);
data.append('bdemail',bdemailvalue);
		
xhr.onreadystatechange = function() {
if (this.readyState === 4 && this.status === 200) {
document.querySelector('.form-loader').style.display='none';// hiding the Loader after Success Result	
document.querySelector('.response').classList.add('response-show');// showing response of Success Result	
document.bdform1.reset() // resetting name field of form	
document.querySelector('.response').innerHTML = this.responseText; // showing result
setTimeout(function(){document.querySelector('.response').classList.remove('response-show')},13000); // hiding the Response after few seconds
}};
xhr.send(data);	
}


/* Book a Demo Script:2 */
function bookademoform2() {

// ------------------ validation for all inputs, if submit without filling ----------------------- //   	
let inputs = document.querySelectorAll('.bookademoform2 .input');
for(i=0;i<inputs.length;i++) {
if(inputs[i].value===''){
inputs[i].nextElementSibling.classList.add('show');
}	
	else {
	inputs[i].nextElementSibling.classList.remove('show');
	}
}	
	
// ------------------ validation for Name ----------------------- //   
	
let bdname = document.getElementById('bdname2');
let bdnamevalue = bdname.value;
if (bdnamevalue=='') {
				bdname.nextElementSibling.classList.add('show');
				bdname.nextElementSibling.nextElementSibling.classList.remove('show');
				bdname.focus();
    return false;
  }
  else if (!isNaN(bdnamevalue)) {
				bdname.nextElementSibling.nextElementSibling.classList.add('show');
				bdname.nextElementSibling.classList.remove('show');	
				document.bookademoform.bdname.focus();
    return false;	
  }  
  else {
			bdname.nextElementSibling.nextElementSibling.classList.remove('show'); 
			bdname.nextElementSibling.classList.remove('show');	
  }
	
// ------------------ Value for Company Name ----------------------- //   

let bdcompanyname = document.getElementById('bdcompanyname2');
let bdcompanynamevalue = bdcompanyname.value;		
		
// ------------------ validation for Mobile ----------------------- //   	
	
let bdmobile = document.getElementById('bdmobile2');
let bdmobilevalue = bdmobile.value;
if (bdmobilevalue=='') {
    bdmobile.nextElementSibling.classList.add('show');
				bdmobile.nextElementSibling.nextElementSibling.classList.remove('show');
				bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove('show');	
				bdmobile.focus();
    return false;
  }
  else if (isNaN(bdmobilevalue)) {
    bdmobile.nextElementSibling.nextElementSibling.classList.add('show');
  		bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove('show');
    bdmobile.nextElementSibling.classList.remove('show');
				bdmobile.focus();
			return false;
  }
  else if (bdmobilevalue.length<6) {
    bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.add('show');
    bdmobile.nextElementSibling.nextElementSibling.classList.remove('show');     bdmobile.nextElementSibling.classList.remove('show');		
				bdmobile.focus();
				return false;
  }  
  else {
				bdmobile.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove('show');
    bdmobile.nextElementSibling.nextElementSibling.classList.remove('show'); 
				bdmobile.nextElementSibling.classList.remove('show');	
  }				
	
// ------------------ Value for Telephone ----------------------- //   
	
let bdtelephone = document.getElementById('bdtelephone2');
let bdtelephonevalue = bdtelephone.value;				

// ------------------ validation for email ----------------------- //    

let bdemail = document.getElementById('bdemail2');
let bdemailvalue = bdemail.value;

let emailfilter=/^\w+[\+\.\w-]*@([\w-]+\.)*\w+[\w-]*\.([a-z]{2,4}|\d+)$/i // regexp to check email
let checkemail=emailfilter.test(bdemail.value); // setting the email field to validate






if (bdemailvalue === "" ) {
bdemail.nextElementSibling.classList.add('show');
bdemail.nextElementSibling.nextElementSibling.classList.remove('show');
bdemail.focus();
return false;
}
else if(checkemail==false )
{
bdemail.nextElementSibling.nextElementSibling.classList.add('show');
bdemail.nextElementSibling.classList.remove('show');
bdemail.focus();
return false;
}	
else {
bdemail.nextElementSibling.classList.remove('show');  
bdemail.nextElementSibling.nextElementSibling.classList.remove('show');  
} 
	
	
document.querySelector('.bookademoform2 .form-loader').style.display='block'; // Showing the Loader after submit



// ------------------ Ajax Request Starts ------------------ //
	
let xhr = new XMLHttpRequest();
xhr.open("POST", "./mailer/book-a-demo.php", true);
let data = new FormData();	
	
data.append('bdname',bdnamevalue);
data.append('bdcompanyname',bdcompanynamevalue);
data.append('bdmobile',bdmobilevalue);
data.append('bdtelephone',bdtelephonevalue);
data.append('bdemail',bdemailvalue);
		
xhr.onreadystatechange = function() {
if (this.readyState === 4 && this.status === 200) {
document.querySelector('.bookademoform2 .form-loader').style.display='none';// hiding the Loader after Success Result	
document.querySelector('.bookademoform2 .response').classList.add('response-show');// showing response of Success Result	
document.bdform2.reset() // resetting name field of form	
document.querySelector('.bookademoform2 .response').innerHTML = this.responseText; // showing result
setTimeout(function(){document.querySelector('.bookademoform2 .response').classList.remove('response-show')},13000); // hiding the Response after few seconds
}};
xhr.send(data);	



}





/* Book a Demo:Form Validation: End */

/* Modal Window: Start */
let modalwindow=document.querySelectorAll('.modal-window');
let modalopen=document.querySelectorAll('.modal-open');
let modalclose=document.querySelectorAll('.modal-close');
let validationmessage=document.querySelectorAll('.form .validation');


// tranform issue fix
let globalcontainer = document.querySelectorAll('.container')
let i;
for(i=0;i<modalopen.length;i++){
modalopen[i].addEventListener('click', function(){
this.nextElementSibling.querySelector('.modal-window').classList.toggle('show-modal');
document.body.classList.toggle('modal-overflow-hide');
});
}

for(i=0;i<modalclose.length;i++){
modalclose[i].addEventListener('click', function(){

for(i=0;i<modalwindow.length;i++){
modalwindow[i].classList.remove('show-modal');
document.body.classList.remove('modal-overflow-hide');
}

// remove the validation show when close button hits
for(i=0;i<validationmessage.length;i++){
validationmessage[i].classList.remove('show');
}

});
}
/* Modal Window: End */


/* Main Navigation: Start */
var nav_trigger = document.querySelector(".nav-trigger");
nav_trigger.addEventListener("click", function () {
  this.classList.toggle("active");
});

var slideUp = function slideUp(target) {
  var duration = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 500;
  target.style.transitionProperty = 'height, margin, padding';
  target.style.transitionDuration = duration + 'ms';
  target.style.boxSizing = 'border-box';
  target.style.height = target.offsetHeight + 'px';
  target.offsetHeight;
  target.style.overflow = 'hidden';
  target.style.height = 0;
  target.style.paddingTop = 0;
  target.style.paddingBottom = 0;
  target.style.marginTop = 0;
  target.style.marginBottom = 0;
  window.setTimeout(function () {
    target.style.display = 'none';
    target.style.removeProperty('height');
    target.style.removeProperty('padding-top');
    target.style.removeProperty('padding-bottom');
    target.style.removeProperty('margin-top');
    target.style.removeProperty('margin-bottom');
    target.style.removeProperty('overflow');
    target.style.removeProperty('transition-duration');
    target.style.removeProperty('transition-property'); //alert("!");
  }, duration);
};

var slideDown = function slideDown(target) {
  var duration = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 500;
  target.style.removeProperty('display');
  var display = window.getComputedStyle(target).display;
  if (display === 'none') display = 'block';
  target.style.display = display;
  var height = target.offsetHeight;
  target.style.overflow = 'hidden';
  target.style.height = 0;
  target.style.paddingTop = 0;
  target.style.paddingBottom = 0;
  target.style.marginTop = 0;
  target.style.marginBottom = 0;
  target.offsetHeight;
  target.style.boxSizing = 'border-box';
  target.style.transitionProperty = "height, margin, padding";
  target.style.transitionDuration = duration + 'ms';
  target.style.height = height + 'px';
  target.style.removeProperty('padding-top');
  target.style.removeProperty('padding-bottom');
  target.style.removeProperty('margin-top');
  target.style.removeProperty('margin-bottom');
  window.setTimeout(function () {
    target.style.removeProperty('height');
    target.style.removeProperty('overflow');
    target.style.removeProperty('transition-duration');
    target.style.removeProperty('transition-property');
  }, duration);
};

var slideToggle = function slideToggle(target) {
  var duration = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 500;

  if (window.getComputedStyle(target).display === 'none') {
    return slideDown(target, duration);
  } else {
    return slideUp(target, duration);
  }
};

document.getElementById("nav-trigger-toggle").addEventListener('click', function () {
  slideToggle(document.getElementById("main-navigation"), 600);
});
/* Main Navigation: End */

/* Back to Top: Start */
"use strict";
//Get the button:
backtotop = document.querySelector(".back-to-top");
// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};
function scrollFunction() {
"use strict";
if (document.body.scrollTop > 600 || document.documentElement.scrollTop > 500) {
backtotop.classList.add('show-back-to-top');
backtotop.style.opacity = 1; 
} else {
backtotop.style.opacity = 0;
backtotop.classList.remove('show-back-to-top');
}
}
// When the user clicks on the button, scroll to the top of the document
function topFunction() {
document.body.scrollTop = 0; // For Safari
document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}



	





/* CopyRight */
document.getElementById('copyright_year').innerHTML=(new Date().getFullYear());




