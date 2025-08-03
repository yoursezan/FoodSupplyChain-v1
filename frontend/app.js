// Connect to Ethereum using Web3.js
const web3 = new Web3(Web3.givenProvider || "http://localhost:8545");

// const contractAddress = "0x863d2336b6e75d3A6780CD4f2c6121cEbefc27F9"; // Replace with your deployed contract address
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Replace with your deployed contract address
const abi = [
  {
    "inputs": [
      { "internalType": "string", "name": "batchId", "type": "string" },
      { "internalType": "string", "name": "productName", "type": "string" },
      { "internalType": "uint256", "name": "weight", "type": "uint256" },
      { "internalType": "string", "name": "harvestDate", "type": "string" },
      { "internalType": "string", "name": "origin", "type": "string" }
    ],
    "name": "addProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "batchId", "type": "string" },
      { "internalType": "string", "name": "warehouseName", "type": "string" },
      { "internalType": "string", "name": "warehouseLocation", "type": "string" },
      { "internalType": "uint256", "name": "arrivalTime", "type": "uint256" },
      { "internalType": "uint256", "name": "weightAtWarehouse", "type": "uint256" }
    ],
    "name": "addWarehouseDetails",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "batchId", "type": "string" },
      { "internalType": "string", "name": "retailerName", "type": "string" },
      { "internalType": "string", "name": "retailerLocation", "type": "string" },
      { "internalType": "uint256", "name": "retailTime", "type": "uint256" },
      { "internalType": "uint256", "name": "weightAtRetail", "type": "uint256" }
    ],
    "name": "addRetailerDetails",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "batchId", "type": "string" }
    ],
    "name": "getProductDetails",
    "outputs": [
      { "internalType": "string", "name": "productName", "type": "string" },
      { "internalType": "uint256", "name": "weight", "type": "uint256" },
      { "internalType": "string", "name": "harvestDate", "type": "string" },
      { "internalType": "string", "name": "origin", "type": "string" },
      { "internalType": "string", "name": "warehouseName", "type": "string" },
      { "internalType": "string", "name": "warehouseLocation", "type": "string" },
      { "internalType": "uint256", "name": "arrivalTime", "type": "uint256" },
      { "internalType": "uint256", "name": "weightAtWarehouse", "type": "uint256" },
      { "internalType": "string", "name": "retailerName", "type": "string" },
      { "internalType": "string", "name": "retailerLocation", "type": "string" },
      { "internalType": "uint256", "name": "retailTime", "type": "uint256" },
      { "internalType": "uint256", "name": "weightAtRetail", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "string", "name": "batchId", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "productName", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "weight", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "harvestDate", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "origin", "type": "string" }
    ],
    "name": "ProductCreated",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "string", "name": "batchId", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "warehouseName", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "warehouseLocation", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "weightAtWarehouse", "type": "uint256" }
    ],
    "name": "ProductInWarehouse",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "string", "name": "batchId", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "retailerName", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "retailerLocation", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "weightAtRetail", "type": "uint256" }
    ],
    "name": "ProductInRetail",
    "type": "event"
  }
]
  // Replace with the ABI from your compiled contract

let contract;
let accounts;

async function init() {
  // Get the user's Ethereum account
  accounts = await web3.eth.requestAccounts();
  contract = new web3.eth.Contract(abi, contractAddress, {
    from: accounts[0]
  });
}

async function addProduct(event) {
  event.preventDefault();
  const batchId = document.getElementById("productBatchId").value;
  const productName = document.getElementById("productName").value;
  const weight = document.getElementById("productWeight").value;
  const harvestDate = document.getElementById("harvestDate").value;
  const origin = document.getElementById("productOrigin").value;

  await contract.methods.addProduct(batchId, productName, weight, harvestDate, origin).send();
  alert("Product added successfully!");
}

async function addWarehouse(event) {
  event.preventDefault();
  const batchId = document.getElementById("batchIdWarehouse").value;
  const warehouseName = document.getElementById("warehouseName").value;
  const warehouseLocation = document.getElementById("warehouseLocation").value;
  const arrivalTime = document.getElementById("arrivalTime").value;
  const weightAtWarehouse = document.getElementById("weightAtWarehouse").value;

  await contract.methods.addWarehouseDetails(batchId, warehouseName, warehouseLocation, arrivalTime, weightAtWarehouse).send();
  alert("Warehouse details added successfully!");
}

async function addRetailer(event) {
  event.preventDefault();
  const batchId = document.getElementById("batchIdRetailer").value;
  const retailerName = document.getElementById("retailerName").value;
  const retailerLocation = document.getElementById("retailerLocation").value;
  const retailTime = document.getElementById("retailTime").value;
  const weightAtRetail = document.getElementById("weightAtRetail").value;

  await contract.methods.addRetailerDetails(batchId, retailerName, retailerLocation, retailTime, weightAtRetail).send();
  alert("Retailer details added successfully!");
}

async function searchProduct() {
  const batchId = document.getElementById("searchBatchId").value;
  const product = await contract.methods.getProductDetails(batchId).call();

  const productDetails = `
    <strong>Product:</strong> ${product[0]}<br>
    <strong>Weight:</strong> ${product[1]}<br>
    <strong>Harvest Date:</strong> ${product[2]}<br>
    <strong>Origin:</strong> ${product[3]}<br>
    <strong>Warehouse:</strong> ${product[4]} (${product[5]})<br>
    <strong>Arrival Time:</strong> ${product[6]}<br>
    <strong>Weight at Warehouse:</strong> ${product[7]}<br>
    <strong>Retailer:</strong> ${product[8]} (${product[9]})<br>
    <strong>Retail Time:</strong> ${product[10]}<br>
    <strong>Weight at Retail:</strong> ${product[11]}<br>
  `;

  document.getElementById("productDetails").innerHTML = productDetails;
}



document.getElementById("addProductForm").addEventListener("submit", addProduct);
document.getElementById("addWarehouseForm").addEventListener("submit", addWarehouse);
document.getElementById("addRetailerForm").addEventListener("submit", addRetailer);
document.getElementById("searchProductButton").addEventListener("click", searchProduct);

init();
