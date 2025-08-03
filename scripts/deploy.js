async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying contracts with the account:", deployer.address);

    const FoodSupplyChain = await ethers.getContractFactory("FoodSupplyChain");
    const contract = await FoodSupplyChain.deploy();
    console.log("FoodSupplyChain contract deployed to:", contract.address);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
