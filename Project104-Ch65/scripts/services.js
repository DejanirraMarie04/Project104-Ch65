$("#servicesForm").submit(function(event) {
    event.preventDefault();
    //console.log(event);
    const serviceName = $("#serviceName").val().trim();
    const description = $("#serviceDescription").val().trim();
    const price = $("#servicePrice").val();

    if (serviceName == "" || description =="" || price <= 0) {
        //alert("All fields are required.");
    }

    if(!serviceName){
        $("#serviceName").css("border", "2px solid red");
    } else {
        $("#serviceName").removeAttr("style");
    }

    if(!description){
        $("#serviceDescription").css("border", "2px solid red");
    } else {
        $("#serviceDescription").removeAttr("style");
    }

    if(!price || price <= 0){
        $("#servicePrice").css("border", "2px solid red");
    } else {
        $("#servicePrice").removeAttr("style");
    }


    this.reset();
});


//===========
//Dark Mode
//===========
$("#changeMode").click(function(){
    $("body").toggleClass("dark-mode");

    if ($("body").hasClass("dark-mode")) {
        $("#changeMode").text("☀️");
    } else {
        $("#changeMode").text("🌙");
    }
});