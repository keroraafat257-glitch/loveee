// تظهر الصفحة الأولى عند تحميل الموقع
document.getElementById("passwordPage").classList.add("active");

// 1️⃣ كلمة السر
function checkPassword() {
  let pass = document.getElementById("password").value;
  if(pass === "1234"){ // غير كلمة السر
    document.getElementById("passwordPage").classList.remove("active");
    document.getElementById("welcomePage").classList.add("active");
  } else {
    alert("كلمة السر غلط 😅 حاول تاني");
  }
}

// 2️⃣ زر ابدأ الرحلة
function startJourney() {
  document.getElementById("welcomePage").classList.remove("active");
  document.getElementById("videoPage").classList.add("active");
}

// 3️⃣ زر ادخل للصور
function showPhotos() {
  document.getElementById("videoPage").classList.remove("active");
  document.getElementById("photoPage").classList.add("active");
}