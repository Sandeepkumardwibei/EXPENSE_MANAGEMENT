// ELEMENTS
const balance = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const list = document.getElementById('list');

const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

const darkBtn = document.getElementById('darkBtn');
const lightBtn = document.getElementById('lightBtn');

// =======================
// 💰 INITIAL VALUES
// =======================
let balanceVal = 10800;
let income = 10800;
let expense = 0;

// Store transactions
let transactions = [];

// =======================
// 🌙 DARK / LIGHT MODE
// =======================
darkBtn.onclick = () => {
    document.body.classList.add('dark');
    document.body.classList.remove('light');
};

lightBtn.onclick = () => {
    document.body.classList.add('light');
    document.body.classList.remove('dark');
};

// =======================
// 🔄 UPDATE UI FUNCTION
// =======================
function updateUI() {
    balance.innerText = `Balance: ₹${balanceVal}`;
    incomeEl.innerText = `₹${income}`;
    expenseEl.innerText = `₹${expense}`;
}

// =======================
// ➕ ADD TRANSACTION
// =======================
form.onsubmit = (e) => {
    e.preventDefault();

    const desc = text.value.trim();
    const amt = +amount.value;

    // Validation
    if (!desc || !amt) {
        alert("Please enter valid data");
        return;
    }

    if (type.value === "") {
        alert("Select Income or Expense");
        return;
    }

    // Transaction object
    const transaction = {
        text: desc,
        amount: amt,
        type: type.value
    };

    transactions.push(transaction);

    // LOGIC
    if (type.value === "income") {
        balanceVal += amt;
        income += amt;
    } else {
        balanceVal -= amt;
        expense += amt;
    }

    // ⚠️ LOW BALANCE WARNING
    if (balanceVal < 500) {
        alert("⚠️ Stop spending! Balance is below ₹500");
    }

    // Add to list
    const li = document.createElement('li');
    li.innerHTML = `
        ${desc} - ₹${amt} (${type.value})
        <button onclick="deleteTransaction(${transactions.length - 1})">x</button>
    `;
    list.appendChild(li);

    // Clear inputs
    text.value = "";
    amount.value = "";
    type.value = "";

    updateUI();
};

// =======================
// ❌ DELETE TRANSACTION
// =======================
function deleteTransaction(index) {
    const t = transactions[index];

    // Reverse effect
    if (t.type === "income") {
        balanceVal -= t.amount;
        income -= t.amount;
    } else {
        balanceVal += t.amount;
        expense -= t.amount;
    }

    transactions.splice(index, 1);

    renderList();
    updateUI();
}

// =======================
// 🔄 RENDER LIST AGAIN
// =======================
function renderList() {
    list.innerHTML = "";

    transactions.forEach((t, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${t.text} - ₹${t.amount} (${t.type})
            <button onclick="deleteTransaction(${i})">x</button>
        `;
        list.appendChild(li);
    });
}

// =======================
// 🌟 MOUSE LIGHT EFFECT
// =======================
const light = document.createElement("div");
light.classList.add("light-effect");
document.body.appendChild(light);

document.addEventListener("mousemove", (e) => {
    light.style.left = (e.pageX - 100) + "px";
    light.style.top = (e.pageY - 100) + "px";
});

// =======================
// 🚀 INITIAL LOAD
// =======================
updateUI();