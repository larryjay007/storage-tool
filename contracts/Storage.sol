// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

contract Storage {
uint256 private storedNumber;

// Store a number
function store(uint256 number) public {
storedNumber = number;
}

// Retrieve the stored number
function retrieve() public view returns (uint256) {
return storedNumber;
}
}
