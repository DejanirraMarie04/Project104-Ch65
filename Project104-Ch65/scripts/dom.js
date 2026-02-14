function changeTitle(){
    // Testing
    // alert("Is connected");

    //Get the HTML element with id="title" and store it in a variable
    var title = document.getElementById("title");

    // Change the text inside the title
    title.innerHTML = "Practicing Javascript"

    // Get All the elements with class="text" and store in a variable
    var paragraphs = document.getElementsByClassName("text");

    paragraphs[0].style.color = "blue";
    paragraphs[1].style.color = "red";
}

function addItem(){
    let inputValue = document.getElementById("itemInput").value;

    let list = document.getElementById("list");

    let li = document.createElement("li");
    li.innerHTML = inputValue;

    list.appendChild(li);

    inputValue.value("");
}