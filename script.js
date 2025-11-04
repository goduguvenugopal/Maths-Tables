const numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const numberInput = document.getElementById("tableNumber");
const tableCard = document.getElementById("table");
const tabNumber = document.getElementById("tabNumber");
const showTableBtn = document.getElementById("showTableBtn");
const chipsParent = document.getElementById("chips-parent");

showTableBtn.addEventListener("click", () => {
  const number = numberInput.value.trim();
  if (number !== "") {
    mapTheTable(number);
  } else {
    alert("Please Enter the table number");
  }
});

for (let index = 1; index <= 100; index++) {
  let btn = document.createElement("button");
  btn.className = "btn btn-outline-primary";
  btn.setAttribute("id", `chip-${index}`);
  btn.textContent = index;
  btn.addEventListener("click", () => mapTheTable(index));
  chipsParent.appendChild(btn);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    mapTheTable(numberInput.value.trim() || 1);
  }
});

function mapTheTable(number) {
  numberInput.value = number;
  tabNumber.textContent = number;
  const chipButton = document.getElementById(`chip-${number}`);
  if (chipButton) {
    chipButton.scrollIntoView({
      behavior: "smooth",
    });
  }
  tableCard.innerHTML = "";
  const mappedData = numberArray.map((num) => {
    return num * number;
  });

  mappedData.map((num, index) => {
    const liElement = document.createElement("li");
    liElement.textContent = `${number} ❌ ${index + 1} 🟰 ${num}`;
    tableCard.appendChild(liElement);
  });
}

mapTheTable(1);
