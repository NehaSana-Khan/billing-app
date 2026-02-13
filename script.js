let products = [];
let totalProfit = 0;

function addProduct() {
    let name = document.getElementById("productName").value;
    let barcode = document.getElementById("barcode").value;
    let costPrice = parseFloat(document.getElementById("costPrice").value);
    let sellPrice = parseFloat(document.getElementById("sellPrice").value);
    let stock = parseInt(document.getElementById("stock").value);
    let tax = parseFloat(document.getElementById("tax").value);

    let product = {
        name,
        barcode,
        costPrice,
        sellPrice,
        stock,
        tax,
        sold: 0
    };

    products.push(product);
    alert("Product Added Successfully!");
    displayProducts();

}

function generateBill() {
    let barcode = document.getElementById("scanBarcode").value;
    let quantity = parseInt(document.getElementById("quantity").value);

    let product = products.find(p => p.barcode === barcode);

    if (!product) {
        alert("Product Not Found!");
        return;
    }

    if (product.stock < quantity) {
        alert("Not enough stock!");
        return;
    }

    let total = product.sellPrice * quantity;
    let taxAmount = (total * product.tax) / 100;
    let finalAmount = total + taxAmount;

    product.stock -= quantity;
    product.sold += quantity;

    totalProfit += (product.sellPrice - product.costPrice) * quantity;

    document.getElementById("billOutput").innerText =`Total Amount (with tax): ₹${finalAmount}`;
    displayProducts();


}

function calculateProfit() {
    document.getElementById("profitOutput").innerText =
        `Total Profit This Month: ₹${totalProfit}`;
}
function startScanner() {
    const html5QrCode = new Html5Qrcode("reader");

    Html5Qrcode.getCameras().then(devices => {
        if (devices.length > 0) {

            html5QrCode.start(
                devices[0].id,
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 }
                },
                (decodedText) => {
                    document.getElementById("scanBarcode").value = decodedText;
                    html5QrCode.stop();
                    alert("Barcode Scanned Successfully!");
                },
                (errorMessage) => {
                    // ignore scan errors
                }
            );

        } else {
            alert("No camera found");
        }
    }).catch(err => {
        alert("Camera Error: " + err);
    });
}
function displayProducts() {
    const tableBody = document.querySelector("#productTable tbody");
    tableBody.innerHTML = "";

    products.forEach(product => {
        let row = `
            <tr>
                <td>${product.name}</td>
                <td>${product.barcode}</td>
                <td>₹${product.costPrice}</td>
                <td>₹${product.sellPrice}</td>
                <td style="color:${product.stock < 5 ? 'red' : 'black'}">
                    ${product.stock}
                </td>
                <td>${product.tax}%</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    updateDashboard();
}
function updateDashboard() {
    let totalSales = 0;
    let totalStock = 0;

    products.forEach(p => {
        totalSales += p.sold * p.sellPrice;
        totalStock += p.stock;
    });

    document.getElementById("totalSales").innerText = "₹" + totalSales;
    document.getElementById("dashboardProfit").innerText = "₹" + totalProfit;
    document.getElementById("totalProducts").innerText = products.length;
}
displayProducts();
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text("Billing Receipt", 20, 20);
    doc.text(document.getElementById("billOutput").innerText, 20, 40);

    doc.save("Bill.pdf");
}






