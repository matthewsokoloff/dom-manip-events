// 1

const link = document.querySelector("a");
link.textContent = "Mozilla Developer Network";
link.href = "https://developer.mozilla.org";

const basicSection = document.querySelector("#basic-dom");

const para = document.createElement("p");
para.textContent = "We hope you enjoyed the ride.";
basicSection.appendChild(para);

const text = document.createTextNode(" — the premier source for web development knowledge.");
const linkPara = document.querySelector("#basic-dom p");
linkPara.appendChild(text);

para.classList.add("highlight");
para.style.color = "white";
para.style.backgroundColor = "black";
para.style.padding = "10px";
para.style.width = "250px";
para.style.textAlign = "center";


// 2

const input = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const list = document.querySelector("#shopping-list");

addButton.addEventListener("click", function () {
    const itemText = input.value;

    if (itemText === "") {
        return;
    }

    const listItem = document.createElement("li");
    const span = document.createElement("span");
    const deleteButton = document.createElement("button");

    span.textContent = itemText;
    deleteButton.textContent = "Delete";

    listItem.appendChild(span);
    listItem.appendChild(deleteButton);
    list.appendChild(listItem);

    deleteButton.addEventListener("click", function () {
        list.removeChild(listItem);
    });

    input.value = "";
    input.focus();
});