// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract DonationPlatform is ReentrancyGuard {

    struct Campaign {
        address payable creator;
        string title;
        string description;
        uint256 target;
        uint256 amountCollected;
        uint256 deadline;
        bool targetReached;
        bool fundsClaimed;
        bool refunded;
        string[] imageUrl;
        string[] videoUrl;
    }

    struct Donation {
        address donor;
        uint256 amount;
        uint256 timestamp;
    }

    uint public campaignCount;

    mapping(uint => Campaign) public campaigns;
    mapping(uint => Donation[]) public donations;
    mapping(uint => mapping(address => uint)) public contributions;

    event CampaignCreated(uint indexed id, address indexed creator);
    event Donated(uint indexed campaignId, address indexed donor, uint amount);
    event Refunded(uint indexed campaignId, address indexed donor, uint amount);
    event FundsClaimed(uint indexed campaignId, address indexed creator, uint amount);

    // ✅ CREATE CAMPAIGN
    function createCampaign(
        string memory _title,
        string memory _description,
        uint256 _target,
        uint256 _deadline,
        string[] memory _imageUrl,
        string[] memory _videoUrl
    ) public {
        require(_target > 0, "Target must be > 0");
        require(_deadline > block.timestamp, "Invalid deadline");

        campaignCount++;

        Campaign storage c = campaigns[campaignCount];

        c.creator = payable(msg.sender);
        c.title = _title;
        c.description = _description;
        c.target = _target;
        c.deadline = _deadline;
        c.imageUrl = _imageUrl;
        c.videoUrl = _videoUrl;

        emit CampaignCreated(campaignCount, msg.sender);
    }

    // ✅ GET CAMPAIGNS
    function getCampaigns() public view returns (Campaign[] memory) {
        Campaign[] memory all = new Campaign[](campaignCount);

        for (uint i = 1; i <= campaignCount; i++) {
            all[i - 1] = campaigns[i];
        }

        return all;
    }

    // ✅ DONATE
    function donateToCampaign(uint _id) public payable nonReentrant {
        require(_id > 0 && _id <= campaignCount, "Invalid campaign");

        Campaign storage c = campaigns[_id];

        require(block.timestamp < c.deadline, "Campaign ended");
        require(!c.targetReached, "Target reached");
        require(msg.value > 0, "Send ETH");

        c.amountCollected += msg.value;

        if (c.amountCollected >= c.target) {
            c.targetReached = true;
        }

        donations[_id].push(Donation({
            donor: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp
        }));

        contributions[_id][msg.sender] += msg.value;

        emit Donated(_id, msg.sender, msg.value);
    }

    // ✅ CLAIM FUNDS
    function claimFunds(uint _id) public nonReentrant {
        Campaign storage c = campaigns[_id];

        require(msg.sender == c.creator, "Not creator");
        require(block.timestamp > c.deadline, "Not ended");
        require(c.targetReached, "Target not reached");
        require(!c.fundsClaimed, "Already claimed");

        uint amount = c.amountCollected;

        c.amountCollected = 0;
        c.fundsClaimed = true;

        (bool success, ) = c.creator.call{value: amount}("");
        require(success, "Transfer failed");

        emit FundsClaimed(_id, c.creator, amount);
    }

    // ✅ REFUND
    function refund(uint _id) public nonReentrant {
        Campaign storage c = campaigns[_id];

        require(block.timestamp > c.deadline, "Not expired");
        require(!c.targetReached, "Campaign successful");
        require(!c.fundsClaimed, "Funds claimed");

        uint amount = contributions[_id][msg.sender];
        require(amount > 0, "No funds");

        contributions[_id][msg.sender] = 0;

        if (c.amountCollected >= amount) {
            c.amountCollected -= amount;
        } else {
            c.amountCollected = 0;
        }

        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Refund failed");

        if (c.amountCollected == 0) {
            c.refunded = true;
        }

        emit Refunded(_id, msg.sender, amount);
    }

    function getDonations(uint _id) public view returns (Donation[] memory) {
        return donations[_id];
    }
}



//🔹 Add this in donate (UX + safety)
//require(c.amountCollected < c.target, "Target already reached");

//👉 Prevents overfunding

//🔹 Add cancel campaign (advanced feature)
//function cancelCampaign(uint _id) public {
//    require(msg.sender == campaigns[_id].creator);
//}