// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Greeting {

    // Public o'zgaruvchi
    string public message;

    // Konstruktor (boshlang'ich qiymat)
    constructor(string memory _message) {
        message = _message;
    }

    // Matnni o'zgartirish funksiyasi
    function setMessage(string memory _newMessage) public {
        message = _newMessage;
    }

    // Matnni qaytarish funksiyasi
    function getMessage() public view returns (string memory) {
        return message;
    }
}
