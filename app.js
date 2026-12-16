const STORAGE_KEY = "supermarketProducts";

const form = document.getElementById("productForm");
const rows = document.getElementById("productRows");
const search = document.getElementById("search");
const message = document.getElementById("message");

let products = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

let editId = null;


// Save products in localStorage
function saveProducts() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(products)
    );

    renderProducts();
}


// Display products
function renderProducts() {

    const term = search.value.trim().toLowerCase();

    const limit = Number(
        document.getElementById("stockLimit").value
    );

    const visible = products.filter(product =>
        product.id.toLowerCase().includes(term) ||
        product.name.toLowerCase().includes(term)
    );

    rows.replaceChildren();

    visible.forEach(product => {

        const tr = document.createElement("tr");

        if (product.quantity < limit) {
            tr.classList.add("low-stock");
        }

        const values = [
            product.id,
            product.name,
            product.category,
            "₹" + Number(product.price).toFixed(2),
            product.quantity
        ];

        values.forEach(value => {

            const td = document.createElement("td");

            td.textContent = value;

            tr.appendChild(td);

        });


        // Stock status
        const status = document.createElement("td");

        if (product.quantity < limit) {

            status.textContent = "Low Stock";

            status.className = "status-low";

        } else {

            status.textContent = "Available";

            status.className = "status-good";

        }

        tr.appendChild(status);


        // Action buttons
        const action = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit";

        editButton.addEventListener("click", () => {

            editProduct(product.id);

        });


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {

            deleteProduct(product.id);

        });
