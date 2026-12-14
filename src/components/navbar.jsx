import React from 'react';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const user = useSelector((state) => state.user);
  const { firstName, lastName, email, photoUrl } = user || {};
  return (
    <div className="navbar bg-base-200 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">DevTinder</a>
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
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li><a>Settings</a></li>
            <li><a>Logout</a></li>
          </ul>
        </div>
        ) : null}
        
      </div>
    </div>
  )
}

export default Navbar