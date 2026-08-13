// ===================================
// 1. SELECT HTML ELEMENTS
// ===================================
const expenseForm = document.querySelector('#expense-form');
const itemNameInput = document.querySelector('#item-name');
const itemAmtInput = document.querySelector('#item-amount');
const expenseList = document.querySelector('#expense-list');
const totalDisplay = document.querySelector('#total-display');

// Application State
let totalSpending = 0;

// ===================================
// 2. FORM SUBMISSION EVENT LISTENER
// ===================================
expenseForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Stop page refresh

    // Extract and parse inputs
    const description = itemNameInput.value.trim();
    const amount = Number(itemAmtInput.value);

    // Validation
    if (!description || isNaN(amount) || amount <= 0) {
        alert('Please enter valid expense details.');
        return;
    }

    // Create UI Row cleanly and securely
    addExpenseRow(description, amount);

    // Update State & UI
    totalSpending += amount;
    updateTotalDisplay();

    // Reset Form Inputs
    expenseForm.reset();
    itemNameInput.focus();
});

// ===================================
// 3. DYNAMIC DOM CREATION (XSS SAFE)
// ===================================
function addExpenseRow(description, amount) {
    const li = document.createElement('li');
    li.className = 'expense-item';
    li.dataset.amount = amount; // Store raw amount in dataset!

    // Description Span (Safe textContent)
    const descSpan = document.createElement('span');
    descSpan.textContent = description;

    // Amount & Action Container
    const rightContainer = document.createElement('div');

    const amtSpan = document.createElement('span');
    amtSpan.style.marginRight = '10px';
    amtSpan.textContent = `$${amount.toFixed(2)}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'btn-delete';

    rightContainer.append(amtSpan, deleteBtn);
    li.append(descSpan, rightContainer);

    expenseList.appendChild(li);
}

// ===================================
// 4. EVENT DELEGATION FOR DELETION
// ===================================
expenseList.addEventListener('click', (event) => {
    if (event.target.matches('.btn-delete')) {
        const row = event.target.closest('.expense-item');
        const rowAmount = Number(row.dataset.amount);

        // Deduct from total
        totalSpending -= rowAmount;
        updateTotalDisplay();

        // Remove node from DOM
        row.remove();
    }
});

// Helper Function
function updateTotalDisplay() {
    totalDisplay.textContent = Math.max(0, totalSpending).toFixed(2);
}