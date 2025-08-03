// SPDX-License-Identifier: MIT
pragma solidity 0.8.17;

import "../lib/forge-std/src/Script.sol";
import "../lib/forge-std/src/console.sol";
import "../src/FoodSupplyChain.sol";

contract DeployFoodSupplyChain is Script {
    function run() external returns (FoodSupplyChain) {
        vm.startBroadcast();

        // Deploy the FoodSupplyChain contract
        FoodSupplyChain foodSupplyChain = new FoodSupplyChain();

        console.log("FoodSupplyChain deployed at:", address(foodSupplyChain));

        vm.stopBroadcast();

        return foodSupplyChain;
    }

    function deployForTesting() external returns (FoodSupplyChain) {
        // Deploy without broadcasting for testing
        FoodSupplyChain foodSupplyChain = new FoodSupplyChain();
        console.log(
            "FoodSupplyChain deployed for testing at:",
            address(foodSupplyChain)
        );
        return foodSupplyChain;
    }
}
