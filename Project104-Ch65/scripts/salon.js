let salon = {
    name: "Pet Palace",
    hours: "8am - 6pm",
    phone: "559-555-4567",
    address: "223 Main Street, Fresno, CA 93801"
}

function displaySalonInfo(){
    console.log("salon info function")
    let salonInfo = document.getElementById("salonInfo")
    salonInfo.innerHTML = ` <p>${salon.name}<br>
                                Hours: ${salon.hours} |
                                Phone: ${salon.phone} |
                                Address: ${salon.address}</p>`
    }

displaySalonInfo()

