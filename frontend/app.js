const API_URL = "";

//Load all expenses//

async function loadExpenses() {
  const res = await fetch(`${API_URL}/expenses`);
  const expenses = await res.json();
  renderExpenses(expenses);
}

//Render expenses//

function renderExpenses(expenses) {
  const list = document.getElementById("expense-list");
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  document.getElementById("total").textContent = "Rp" + total.toLocaleString("id-ID");
  document.getElementById("item-count").textContent = expenses.length;

  if (expenses.length === 0) {
    list.innerHTML = `<p class="empty-msg">No expenses yet. Add one above!</p>`;
    return;
  }

  list.innerHTML = expenses
    .map(
      (e) => `
        <div class="expense-item">
            <div class="expense-info">
                <div class="name">${e.name}</div>
                <div class="category">Rp${e.category}</div>
            </div>
            <div class="expense-right">
                <span class="amount">Rp ${e.amount.toLocaleString("id-ID")}</span>
                <button class="delete-btn" onclick="deleteExpense(${e.id})">Delete</button>
            </div>
        </div>
      `,
    )
    .join("");
}

//Add Expense//

async function addExpense(event) {
  const name = document.getElementById("name").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (!name || !amount || !category) {
    alert("Please fill in all fields.");
    return;
  }

  await fetch(`${API_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, amount, category }),
  });

  //Celear form//

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";

  loadExpenses();
}

//Delete Expense//

async function deleteExpense(id) {
  await fetch(`${API_URL}/expenses/${id}`, {
    method: "DELETE",
  });
  loadExpenses();
}

//Initial load or load expenses when page open//

loadExpenses();
