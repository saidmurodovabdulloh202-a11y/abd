let darkMode = localStorage.getItem("darkmode");
let themeSwitch = document.querySelector(".theme-switch");


const enableDarkmode = () => {
    document.body.classList.add("darkmode");

    localStorage.setItem("darkmode", "active");
} 

const disableDarkmode = () => {
    document.body.classList.remove("darkmode");

    localStorage.setItem("darkmode", null);
}

if(darkMode === "active") {
    enableDarkmode();
}   

themeSwitch.addEventListener("click", () => {
    
    let darkMode = localStorage.getItem("darkmode");
    
    if(darkMode !== "active") {
        enableDarkmode();
    }  else {
        disableDarkmode();
    }
})
