import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './navbar';
import Footer from './footer';
import useFetch from '../hooks/useFetch';
import { API_ENDPOINTS, BASE_API_URL } from '../utils/constants';
import { addUser } from '../store/userSlice';

const Layout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const [data, error] = useFetch(
    BASE_API_URL + API_ENDPOINTS.PROFILE,
    !user
  );

  useEffect(() => {
    if (data && !user) {
      dispatch(addUser(data));
    }
  }, [data, user, dispatch]);

  useEffect(() => {
    if (error?.status === 401 && !user) {
      console.error('Unauthorized access. Redirecting to login page.', error);
      navigate('/login');
    } else if (error) {
      console.error('Error fetching profile data:', error);
    }
  }, [error, navigate]);

  return (
    <div>
        <Navbar />
        <Outlet />
        <Footer />
    </div>
  )
}

export default Layout