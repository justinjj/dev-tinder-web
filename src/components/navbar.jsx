import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addUser } from '../store/userSlice';

const Navbar = () => {
  const user = useSelector((state) => state.user);
  const { firstName, lastName, email, photoUrl } = user || {};
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(addUser(null));
    navigate('/login');
  };

  return (
    <div className="navbar bg-base-200 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">Dev Tinder</Link>
      </div>
      <div className="flex gap-2">
        {user ? (
        <div className="flex items-center gap-2">
          <span className="font-semibold">{firstName} {lastName}</span>
          <span className="text-sm text-gray-500">{email}</span>
        </div>
        ) : null}
        {user ? (
          <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src={photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} />
            </div>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li>
              <Link to="/profile" className="btn btn-ghost">Go to Profile</Link>
            </li>
            <li><a>Settings</a></li>
            <li>
              <a onClick={handleLogout}>Logout</a>
            </li>
          </ul>
        </div>
        ) : null}
        
      </div>
    </div>
  )
}

export default Navbar