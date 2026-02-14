let salon = {
    name: "Pet Palace",
    hours: "8am - 6pm",
    phone: "",
    address: ""
}

function displaySalonInfo(){
    console.log("salon info function")
    let salonInfo = document.getElementById("salonInfo")
    salonInfo.innerHTML = ` <p>${salon.name}</p>
                            <p>${salon.hours}</p>
                            <p>${salon.phone}</p>
                            <p>${salon.address}</p>`
}

displaySalonInfo()

