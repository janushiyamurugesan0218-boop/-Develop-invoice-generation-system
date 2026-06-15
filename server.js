// Automatically set today's date in the date input field
document.getElementById('invoiceDate').valueAsDate = new Date();

// Function to add a new item row in the form
function addItem() {
    const container = document.getElementById('items-container');
    const newRow = document.createElement('div');
    newRow.className = 'item-row';
    newRow.innerHTML = `
        <input type="text" class="item-desc" placeholder="Item Description" required>
        <input type="number" class="item-qty" placeholder="Qty" min="1" value="1" required>
        <input type="number" class="item-price" placeholder="Price ($)" min="0" step="0.01" required>
        <button type="button" class="btn-danger" onclick="removeItem(this)">X</button>
    `;
    container.appendChild(newRow);
}

// Function to remove an item row
function removeItem(button) {
    const row = button.parentElement;
    const container = document.getElementById('items-container');
    // Ensure at least one item remains
    if (container.children.length > 1) {
        row.remove();
    } else {
        alert("An invoice must have at least one item!");
    }
}

// Function to compile data and calculate totals
function generateInvoice() {
    const clientName = document.getElementById('clientName').value;
    const invoiceDate = document.getElementById('invoiceDate').value;
    const taxRate = parseFloat(document.getElementById('taxRate').value) || 0;

    // Validation Check
    if (!clientName || !invoiceDate) {
        alert("Please fill out the Client Name and Invoice Date.");
        return;
    }

    const itemRows = document.querySelectorAll('.item-row');
    let subtotal = 0;
    
    // Clear previous preview table data
    const tableBody = document.getElementById('invoice-table-body');
    tableBody.innerHTML = '';

    // Loop through rows to extract values and calculate totals
    for (let row of itemRows) {
        const desc = row.querySelector('.item-desc').value;
        const qty = parseInt(row.querySelector('.item-qty').value) || 0;
        const price = parseFloat(row.querySelector('.item-price').value) || 0;

        if (!desc || qty <= 0 || price < 0) {
            alert("Please provide valid inputs for all item fields.");
            return;
        }

        const itemTotal = qty * price;
        subtotal += itemTotal;

        // Create table row for preview
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${desc}</td>
            <td>${qty}</td>
            <td>$${price.toFixed(2)}</td>
            <td>$${itemTotal.toFixed(2)}</td>
        `;
        tableBody.appendChild(tr);
    }

    // Calculations
    const taxAmount = subtotal * (taxRate / 100);
    const grandTotal = subtotal + taxAmount;

    // Inject data into Preview Component
    document.getElementById('preview-client').innerText = clientName;
    document.getElementById('preview-date').innerText = invoiceDate;
    document.getElementById('preview-number').innerText = Math.floor(100000 + Math.random() * 900000); // Random 6-digit invoice #
    
    document.getElementById('preview-subtotal').innerText = subtotal.toFixed(2);
    document.getElementById('preview-tax').innerText = taxAmount.toFixed(2);
    document.getElementById('preview-grandtotal').innerText = grandTotal.toFixed(2);

    // Make the preview visible
    document.getElementById('invoice-preview').style.display = 'block';
}