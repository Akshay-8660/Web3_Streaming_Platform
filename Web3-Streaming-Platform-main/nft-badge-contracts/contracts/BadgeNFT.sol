// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract BadgeNFT is ERC721 {
    uint256 public nextId = 1;

    constructor() ERC721("StreamChain Badge", "SCB") {}

    // ⛔ REMOVED onlyOwner restriction
    // ⭐ Any wallet can mint badges now (perfect for exhibition/demo)
    function mint(address to) external {
        _mint(to, nextId);
        nextId++;
    }

    function tokenURI(uint256 tokenId) public pure override returns (string memory) {
        require(tokenId >= 1 && tokenId <= 6, "Invalid badge");

        return string(
            abi.encodePacked(
                "https://your-domain.com/badges/",
                _toString(tokenId),
                ".json"
            )
        );
    }

    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}
