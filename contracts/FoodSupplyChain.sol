// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract FoodSupplyChain {
    struct Product {
        string batchId;
        string productName;
        uint weight;
        string harvestDate;
        string origin;
    }
    
    struct Warehouse {
        string warehouseName;
        string warehouseLocation;
        uint arrivalTime;
        uint weightAtWarehouse;
    }

    struct Retailer {
        string retailerName;
        string retailerLocation;
        uint retailTime;
        uint weightAtRetail;
    }

    mapping(string => Product) public products; // batchId -> Product
    mapping(string => Warehouse) public warehouses; // batchId -> Warehouse info
    mapping(string => Retailer) public retailers; // batchId -> Retailer info

    event ProductCreated(string batchId, string productName, uint weight, string harvestDate, string origin);
    event ProductInWarehouse(string batchId, string warehouseName, string warehouseLocation, uint weightAtWarehouse);
    event ProductInRetail(string batchId, string retailerName, string retailerLocation, uint weightAtRetail);

    // Add product details (from farmer/producer)
    function addProduct(
        string memory batchId,
        string memory productName,
        uint weight,
        string memory harvestDate,
        string memory origin
    ) public {
        products[batchId] = Product(batchId, productName, weight, harvestDate, origin);
        emit ProductCreated(batchId, productName, weight, harvestDate, origin);
    }

    // Add warehouse details (when crate arrives at warehouse)
    function addWarehouseDetails(
        string memory batchId,
        string memory warehouseName,
        string memory warehouseLocation,
        uint arrivalTime,
        uint weightAtWarehouse
    ) public {
        require(products[batchId].weight == weightAtWarehouse, "Weight mismatch at warehouse.");
        warehouses[batchId] = Warehouse(warehouseName, warehouseLocation, arrivalTime, weightAtWarehouse);
        emit ProductInWarehouse(batchId, warehouseName, warehouseLocation, weightAtWarehouse);
    }

    // Validate the weight before adding retailer details
    function validateWeight(string memory batchId, uint weightAtRetail) internal view {
        require(warehouses[batchId].weightAtWarehouse == weightAtRetail, "Weight mismatch at retailer.");
    }

    // Update retailer details (smaller helper function)
    function updateRetailerDetails(string memory batchId, string memory retailerName, string memory retailerLocation, uint retailTime, uint weightAtRetail) internal {
        retailers[batchId].retailerName = retailerName;
        retailers[batchId].retailerLocation = retailerLocation;
        retailers[batchId].retailTime = retailTime;
        retailers[batchId].weightAtRetail = weightAtRetail;
    }

    // Add retailer details (when crate arrives at retailer)
    function addRetailerDetails(
        string memory batchId,
        string memory retailerName,
        string memory retailerLocation,
        uint retailTime,
        uint weightAtRetail
    ) public {
        validateWeight(batchId, weightAtRetail);
        updateRetailerDetails(batchId, retailerName, retailerLocation, retailTime, weightAtRetail);
        emit ProductInRetail(batchId, retailerName, retailerLocation, weightAtRetail);
    }

    // Fetch product details by batchId
    function getProductDetails(string memory batchId) public view returns (
        string memory productName,
        uint weight,
        string memory harvestDate,
        string memory origin,
        string memory warehouseName,
        string memory warehouseLocation,
        uint arrivalTime,
        uint weightAtWarehouse,
        string memory retailerName,
        string memory retailerLocation,
        uint retailTime,
        uint weightAtRetail
    ) {
        Product memory product = products[batchId];
        Warehouse memory warehouse = warehouses[batchId];
        Retailer memory retailer = retailers[batchId];
        
        return (
            product.productName,
            product.weight,
            product.harvestDate,
            product.origin,
            warehouse.warehouseName,
            warehouse.warehouseLocation,
            warehouse.arrivalTime,
            warehouse.weightAtWarehouse,
            retailer.retailerName,
            retailer.retailerLocation,
            retailer.retailTime,
            retailer.weightAtRetail
        );
    }
}
