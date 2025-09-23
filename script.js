function validateFirstName(){
let first_name = document.getElementById("first_name").value;
let text ="";
if(first_name ===""){
    text+="First name is required.";
}else if(!/^[A-Za-z]+$/.test(first_name)){
    text+="It should contains only Alphabetical characters.";
}else if(first_name.length < 3 || first_name.length > 20) {
    text+="First name must be 3-20 Characters.";
}
    if(text){
        document.getElementById('first_name_error').textContent = text;
    }
}
document.getElementById("first_name").addEventListener("blur", validateFirstName);

function validatelastname(){
let last_name = document.getElementById("last_name").value;
let text="";
if(last_name ===""){
    text+="last name is required.";
}else if(!/^[A-Za-z]+$/.test(last_name)){
    text+="It should contains only Alphabetical characters.";
}else if(last_name.length < 3 || last_name.length > 20) {
    text+="last name must be 3-20 Characters.";
}
if(text){
        document.getElementById('last_name_error').textContent = text;
    }
}
document.getElementById("last_name").addEventListener("blur", validatelastname);

function validateemail(){
let email = document.getElementById("email").value;
let text="";
if(email===""){
    text+="Email id is required.";
}else if(email.length < 3 || email.length >30){
    text+="It must contains 3-30 Characters only.<br>";
}else if(/\s/.test(email)){
    text+="It should not contain spaces.";
}
if(text){
        document.getElementById('email_error').textContent = text;
    }
}
document.getElementById("email").addEventListener("blur", validateemail);

function validatepassword(){
let password = document.getElementById("password").value;
let text1="";
if(password=== ""){
    text1+="password is required.";
}else if(password.length < 5){
    text1+="It should contain atleast 5 characters."
}
        document.getElementById('password_error').textContent = text1;
    
}
document.getElementById("password").addEventListener("blur", validatepassword);
function validateconfirmpassword(){
let confirmpassword = document.getElementById("confirmpassword").value;
let password = document.getElementById("password").value;
let text2="";
if(confirmpassword===""){
    text2+="confirmpassword is required.";
}else if(password!==confirmpassword){
    text2+="password doesnot matched.";
}else if(password === confirmpassword){
    text2+="password matched.";
}
// console.log(password,confirmpassword);

        document.getElementById('confirmpassword_error').textContent = text2;
    
}
document.getElementById("confirmpassword").addEventListener("blur", validateconfirmpassword);

function validatephonenumber(){
let phonenumber = document.getElementById("phonenumber").value;
let text=" ";   
if(phonenumber== ""){
    text+="Phone number is required.";
}else if(!/^\d+$/.test(phonenumber)){
    text+="Characters are not allowed."
}else if(phonenumber.length!== 10){
    text+="It should contain only 10 numbers.";
}
if(text){
        document.getElementById('phonenumber_error').textContent = text;
    }
}
document.getElementById("phonenumber").addEventListener("blur", validatephonenumber);
let count = 0;

function handleSubmit(e){
    e.preventDefault();
    let haserror=false;
   const field=["first_name","last_name","email","password","confirmpassword","country_select","countrycode","select_university","phonenumber","date","gender"];
  
   for(let i=0; i<field.length; i++){
    let fieldid= field[i];
    const value = document.getElementById(fieldid).value;
    if(!value){
        document.getElementById(fieldid+"_error").textContent= "*Required";
        haserror=true;
    } else{
        document.getElementById(fieldid+"_error").textContent="";
    }
   }
   if(!haserror){
    swal.fire({
        title:"Registered Successfully!",
        text:"Welcome",
        icon:"success",
        confirmButtonText:"Ok"
    });
   
   

   count++;  
        document.getElementById("user-count").textContent = count;

        document.getElementById("registerForm").reset(); // reset form
    }
}

document.getElementById("registerForm").addEventListener("submit", handleSubmit);
  


function refreshImage() {
  document.getElementById("randomImage").src = `https://picsum.photos/800/600?random=${Date.now()}`;
}

refreshImage();
setInterval(refreshImage, 3000);

function fetchCountries(){
    const countryselect=document.getElementById("country_select");
   const xhttp= new XMLHttpRequest();
   xhttp.open("GET","https://api.first.org/data/v1/countries",true);
   xhttp.onload = function(){
    if(xhttp.status===200){
         const countries=JSON.parse(xhttp.responseText).data;
        countryselect.innerHTML = "<option value=''>Select Country</option>";
        for(let code in countries){
            const option=document.createElement("option");
            option.value=countries[code].country;
            option.textContent=countries[code].country;
            countryselect.appendChild(option);
        }   
    }
};
xhttp.send();

}

function fetchcountrycode(country) {
  if (!country) {
    countryCode.value = "";
    return;
  }

  const xhttp = new XMLHttpRequest();
  xhttp.open("GET", "https://restcountries.com/v3.1/name/" + country + "?fullText=true", true);
  xhttp.onload = function () {
    if (xhttp.status === 200) {
      const data = JSON.parse(xhttp.responseText);
      document.getElementById("countrycode").value = (data[0].idd.root || "") + (data[0].idd.suffixes[0] || "");
    }
  };
  xhttp.send();
};

function fetchuniversities(country){
    const selectuniversity=document.getElementById("select_university");
    selectuniversity.innerHTML="<option value=''>Select University</option>";
    if(!country) return;
    const xhttp= new XMLHttpRequest();
   xhttp.open("GET","http://universities.hipolabs.com/search?country=" + country,true);
   xhttp.onload = function(){
    if(xhttp.status===200){
        const universities=JSON.parse(xhttp.responseText);
        for(let code in universities){
            const option=document.createElement("option");
            option.value=universities[code].name;
            option.textContent=universities[code].name;
            selectuniversity.appendChild(option);
        }   
    }
};
xhttp.send();
};


document.getElementById("country_select").onchange=function(){
    const country = this.value;
    fetchcountrycode(country);
    fetchuniversities(country);
};
fetchCountries();