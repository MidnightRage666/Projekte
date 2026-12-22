const err = document.getElementsByClassName(".err");
const inputBuy = document.getElementById("input-buy");
const addAddBtn = document.getElementById("add-buy");
const shopList = document.getElementById("shopping-list");
const clearAllBtn = document.querySelector(".clear-all");

addAddBtn.addEventListener("click", (e) =>{
    e.preventDefault();

    if (inputBuy.value !== "")
    {
        const shopText = inputBuy.value;
        const newLi = document.createElement("li");
        newLi.className = "buy";

        const buyInput = document.createElement("input");
        buyInput.type = "text";
        buyInput.disabled = true;
        buyInput.className = "disabled-buy";

        buyInput.value = shopText;

        newLi.appendChild(buyInput);

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "deleteBtn";

        newLi.appendChild(deleteBtn);
    }
})