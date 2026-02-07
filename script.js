let balance = 0;

function addIncome() {
  const desc = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);

  if (desc === "" || amount <= 0) {
    alert("Please enter valid details");
    return;
  }

  balance += amount;
  updateUI(desc, amount, "income");
}

function addExpense() {
  const desc = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);

  if (desc === "" || amount <= 0) {
    alert("Please enter valid details");
    return;
  }

  balance -= amount;
  updateUI(desc, amount, "expense");
}

function updateUI(desc, amount, type) {
  const balanceText = document.getElementById("balance");
  const list = document.getElementById("list");

  balanceText.textContent = `$${balance.toFixed(2)}`;

  const li = document.createElement("li");
  li.className = type;

  if (type === "income") {
    li.textContent = `${desc} +$${amount}`;
  } else {
    li.textContent = `${desc} -$${amount}`;
  }

  list.appendChild(li);

  document.getElementById("description").value = "";
  document.getElementById("amount").value = "";
}