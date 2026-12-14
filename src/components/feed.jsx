import React, { useEffect } from 'react'
import { API_ENDPOINTS, BASE_API_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from '../store/feedSlice';
import { User } from './user';

function Feed() {
  const dispatch = useDispatch();
  const feed = useSelector(state => state.feed);

  const fetchFeed = async () => {
    try {
      const response = await fetch(`${BASE_API_URL}${API_ENDPOINTS.FEED}`, {
        method: "GET",
        credentials: "include",
      })
      const data = await response.json();
      dispatch(addFeed(data.data));
      
    } catch (error) {
      console.error('Error fetching feed:', error);
    }
  }

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <div className="flex justify-center my-10">
      {feed && <User user={feed[0]} />}
    </div>
  )
}

export default Feed;