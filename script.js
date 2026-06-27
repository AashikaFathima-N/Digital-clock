const citySelect = document.getElementById("citySelect");

function getTime(zone){
return new Date().toLocaleTimeString("en-US",{
timeZone:zone,
hour12:true
});
}

function updateMainClock(){

const zone = citySelect.value;

const city =
citySelect.options[citySelect.selectedIndex].text;

document.getElementById("cityName").textContent = city;

const now = new Date();

const localTime = new Date(
now.toLocaleString("en-US",{timeZone:zone})
);

document.getElementById("time").textContent =
localTime.toLocaleTimeString();

document.getElementById("date").textContent =
localTime.toDateString();
}

function updateWorldClocks(){

document.getElementById("india").textContent =
getTime("Asia/Kolkata");

document.getElementById("london").textContent =
getTime("Europe/London");

document.getElementById("newyork").textContent =
getTime("America/New_York");

document.getElementById("tokyo").textContent =
getTime("Asia/Tokyo");

}

setInterval(()=>{
updateMainClock();
updateWorldClocks();
},1000);

updateMainClock();
updateWorldClocks();