var saveBtn = document.getElementById("SAVE");
var resetBtn = document.getElementById("RESET");

var inputs = document.getElementsByTagName("input");

var cardArea = document.createElement("div");
document.body.appendChild(cardArea);

saveBtn.onclick = function () {
    var model = inputs[0].value;
    var company = inputs[1].value;
    var carName = inputs[2].value;
    var cc = inputs[3].value;
    var file = inputs[4].files[0]; 

    if (model === "" || company === "" || carName === "" || cc === "") {
        alert("Please fill all fields!");
        return;
    }

    var card = document.createElement("div");
    card.style.border = "1px solid black";
    card.style.padding = "10px";
    card.style.margin = "10px 0";
    card.style.width = "250px";

    var imgTag = "";
    if (file) {
        var imgURL = URL.createObjectURL(file);
        imgTag = "<img src='" + imgURL + "' width='100%' height='140'>";
    }

    card.innerHTML =
        imgTag +
        "<p><b>Model:</b> " + model + "</p>" +
        "<p><b>Company:</b> " + company + "</p>" +
        "<p><b>Car Name:</b> " + carName + "</p>" +
        "<p><b>Car CC:</b> " + cc + "</p>";

    cardArea.appendChild(card);

    for (var i = 0; i < inputs.length; i++) {
        inputs[i].value = "";
    }
};

resetBtn.onclick = function () {
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].value = "";
    }

    cardArea.innerHTML = "";
};
