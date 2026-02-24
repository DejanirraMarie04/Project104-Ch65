// How to trigger an event after clicking a button?
// Using jQuery

// Selector              Action
$("#triggerEventButton").click(function(){
    alert("Hello class! Happy Valentine's Day!");
});

$("#hideButton").click(function(){
    $("p").hide();
});

$("#showButton").click(function(){
    $("p").show();
});

$("#toggleButton").click(function(){
    $("h2").toggle();
});

$("#changeTextButton").click(function(){
    $("p").text("It's Valentine's Day!");
});

$("#addCssButton").click(function(){
    $("h1")
    .css("color", "orchid")
    .css("border", "solid. purple, 2px")
    .css("padding", "10px")
    .css("background-color", "lavender");
});

// Create a CSS class in the style.css file and add it to the elements when clicking the button
$("#applyCssClassButton").click(function(){
    $("p").addClass("my-class");
});