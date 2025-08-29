const hre = require("hardhat");

async function main() {
  const NFTsIpfs = await hre.ethers.getContractFactory("nftsIPFS");
  const nftIpfs = await NFTsIpfs.deploy();
  await nftIpfs.deployed();
  console.log("NFTsIPFS deployed to:", nftIpfs.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
