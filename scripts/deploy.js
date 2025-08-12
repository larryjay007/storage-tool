// scripts/deploy.js
async function main() {
const Storage = await ethers.getContractFactory("Storage");
console.log("Deploying Storage...");

const storage = await Storage.deploy();
await storage.deployed();

console.log(`Storage deployed to: ${storage.address}`);
}

main().catch((error) => {
console.error(error);
process.exitCode = 1;
});