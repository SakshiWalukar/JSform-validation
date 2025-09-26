function getName(event) {
    event.preventDefault(); 
    
    const fullName = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const birthdate = document.getElementById('birthdate').value;
    const mobileNo = document.getElementById('mobile').value; 
    const password = document.getElementById('password').value;
    const address = document.getElementById('address').value;
    const gender = document.querySelector('input[name="Gender"]:checked')?.value || "Not selected";
    const country=document .getElementById('country').value;
    const state=document .getElementById('state').value;

    displayData(fullName, email, birthdate, mobileNo, password,  gender,country,state,address); 
}

function displayData(name, email, birthdate, mobileNo, password, gender,country,state,address) {
    const displayName = document.getElementById('name-data');
    displayName.innerText = 
        `Name: ${name}\nEmail: ${email}\nBirthdate: ${birthdate}\nMobile No: ${mobileNo}\nPassword: ${password}\nGender: ${gender}\nCountry:${country}\nState:${state}\nAddress: ${address}`;
}

