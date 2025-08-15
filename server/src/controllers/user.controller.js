import FriendRequest from "../models/FriendRequest.js";
import User from "../models/User.js";

export const getRecommentedUsers = async (req, res) => {
try {
    const currentUserId = req.user._id;
    const currentUser = await User.findById(currentUserId);

    if(!currentUser) {
        return res.status(404).json({ message: "User not found" });
    };

    const excludedUserIds = [currentUserId, ...currentUser.friends];
    const recommentedUsers = await User.find({
        _id: {$nin: excludedUserIds},
        // isOnborded: true
    });

    return res.status(200).json(recommentedUsers);

} catch (error) {
    console.log("Error in getRecommentedUsers:", error);
    return res.status(500).json({ message: "Internal server error" });
}
}

export const getFriends = async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const currentUser = await User.findById(currentUserId).select('friends').populate('friends', 'fullname profilePicture learningLanguage nativeLanguage');

        if(!currentUser) {
            return res.status(404).json({ message: "User not found" });
        };

        return res.status(200).json(currentUser.friends);

    } catch (error) {
        console.log("Error in getFriends:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

};

export const sendFriendRequest = async (req, res) => {
    try {
        const senderId = req.user._id;
        const recipientId = req.params.id;

        if(senderId === recipientId){
            return res.status(400).json({ message: "You cannot send a friend request to yourself." });
        };

        const recipient = await User.findById(recipientId);
        if(!recipient){
            return res.status(404).json({ message: "Recipient not found." });
        };

        if(recipient.friends.includes(senderId)){
            return res.status(400).json({ message: "You are already friends with this user." });
        }

        const existingRequest = await FriendRequest.findOne({
          $or: [
            { sender: senderId, recipient: recipientId },
            { sender: recipientId, recipient: senderId },
          ],
        });

        if(existingRequest){
            return res.status(400).json({ message: "Friend request already exists." });
        };

        const newFriendRequest = await FriendRequest.create({
          sender: senderId,
          recipient: recipientId,
        });

        return res.status(201).json(newFriendRequest);

    } catch (error) {
        console.log("Error in sendFriendRequest:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const acceptFriendRequest = async (req, res) => {
    try {
        const friendRequestId = req.params.id;
        const currentUser = req.user._id;

        const friendRequest = await FriendRequest.findById(friendRequestId);

        if(!friendRequest){
            return res.status(404).json({ message: "Friend request not found." });
        };

        if(friendRequest.recipient.toString() !== currentUser.toString()){
            return res.status(403).json({ message: "You are not authorized to accept this friend request." });
        };

        friendRequest.status = "accepted";
        await friendRequest.save();

        await User.findByIdAndUpdate(friendRequest.sender, {
            $addToSet: {friends: friendRequest.recipient}
        });

        await User.findByIdAndUpdate(friendRequest.recipient, {
            $addToSet: {friends: friendRequest.sender}
        });

        return res.status(200).json({ message: "Friend request accepted." });

    } catch (error) {
        console.log("Error in acceptFriendRequest:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getFriendRequests = async (req, res) => {
    try {
        const currentUserId = req.user._id;

        const incomingReqs = await FriendRequest.find({
            recipient: currentUserId,
            status: "pending"
        }).populate('sender', 'fullname profilePic learningLanguage nativeLanguage');

        const acceptedReqs = await FriendRequest.find({
            sender: currentUserId,
            status: "accepted"
        }).populate('recipient', 'fullname profilePic')

        return res.status(200).json({incomingReqs, acceptedReqs});
    } catch (error) {
        console.log("Error in getFriendRequests:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getOutgoingFriendRequests = async (req, res) => {
    try {
        const currentUserId = req.user._id;

        const outgoingFriendRequests = await FriendRequest.find({
            sender: currentUserId,
            status: "pending"
        }).populate('recipient', "fullname profilePic");

        return res.status(200).json(outgoingFriendRequests);
    } catch (error) {
        console.log("Error in getOutgoingFriendRequests:", error);  
        return res.status(500).json({ message: "Internal server error" });
    }
}