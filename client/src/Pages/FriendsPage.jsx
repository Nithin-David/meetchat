import React from 'react'
import { getUserFriends } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
import NoFriendsFound from '../components/NoFriendsFound';
import FriendCard from '../components/FriendCard';

const FriendsPage = () => {

     const { data: friends = [], isLoading: loadingFriends } = useQuery({
       queryKey: ["friends"],
       queryFn: getUserFriends,
     });
  return (
    <div className="container mx-auto space-y-10">
      <div>
        <h1 className='text-2xl font-bold'>Your Friends</h1>
      </div>
      <div className='h-full overflow-y-auto'>
        {loadingFriends ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {friends.map((friend) => (
              <FriendCard key={friend._id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FriendsPage