import express from 'express';
import { protectedRoute } from '../middleware/auth.middleware.js';
import { acceptFriendRequest, getFriendRequests, getFriends, getOutgoingFriendRequests, getRecommentedUsers, sendFriendRequest } from '../controllers/user.controller.js';

const router = express.Router();

router.use(protectedRoute);

router.get('/', getRecommentedUsers);
router.get('/friends', getFriends);

router.post('/friend-request/:id', sendFriendRequest);
router.put('/friend-request/:id/accept', acceptFriendRequest);

router.get('/friend-requests', getFriendRequests)
router.get('/outgoing-friend-requests', getOutgoingFriendRequests)

export default router;