let fullName = document.querySelector(".fullName");
let cnic = document.querySelector(".cnic");
let age = document.querySelector(".age");
let course = document.querySelector(".course");
let campus = document.querySelector(".campus");
let image = document.querySelector(".image");



let IdCardGenerate = document.querySelector("#CardParent");  



let StudentData ={};

function generateIdCard(){
    if(!fullName.value.trim()){
     return SweetAlert("error", "Oops..", "All fields are required ..");
    }
    if(!/^\d{13}$/.test(cnic.value)){
     return SweetAlert("error", "Oops..", "CNIC no must be 13 digits ..");
    }
    if(age.value == "select your Age") {
    return SweetAlert("error", "Oops..", "All fields are required ..");
  }
    if(course.value == "Select your course") {
    return SweetAlert("error", "Oops..", "All fields are required ..");
  }
      if (campus.value == "Select your campus") {
   return SweetAlert("error", "Oops..", "All fields are required ..");
  } 
   if(!image.files[0]){
return SweetAlert("error", "Oops..", "All fields are required ..");
  }
  let rollNumber = rollNumGenerate();
  let imageKaURL =ImageURLKaFunction(image.files[0]);


 
StudentData.fullName = fullName.value;
StudentData.cnic = cnic.value;
StudentData.campus = campus.value;
StudentData.course = course.value;
StudentData.age = age.value;
StudentData.profileIMG = imageKaURL;
StudentData.rollNum =`W-${rollNumber}` ;
IdCardGenerator(StudentData);




}

function IdCardGenerator(data){
  IdCardGenerate.innerHTML = ` <div class="id-card ">

                <div class="header">
                    Student ID Card
                </div>

                <div class="content">

                    <div class="photo">
                        <img src="${data.profileIMG}" alt="Profile">
                    </div>

                    <div class="details">
                           <p><strong>Full Name:</strong> ${data.fullName}</p>
          <p><strong>CNIC:</strong> ${data.cnic}</p>
          <p><strong>Age:</strong> ${data.age}</p>
          <p><strong>Course:</strong> ${data.course}</p>
          <p><strong>Campus:</strong> ${data.campus}</p>
          <p><strong>Roll No:</strong> ${data.rollNum}</p>
        </div>

                </div>

                <div class="footer">
                    Valid Student Identity Card
                </div>

            </div>
`
}


function ImageURLKaFunction(file){
 if(file){
   const imageURL = URL.createObjectURL(file);
return imageURL
 }
}

function rollNumGenerate() {
  let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  let rollNum = "";
  for (let i = 0; i < 6; i++) {
    let randomNum = Math.floor(Math.random() * nums.length);

    rollNum += nums[randomNum];
  }

  return rollNum;
}







function SweetAlert(icon, title, text) {
  return Swal.fire({
    icon,
    title,
    text,
  });
}