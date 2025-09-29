import { NavLink } from 'react-router-dom';
import tripsLogo from '../assets/tripma-logo.svg';

function NavBar() {
  const isLoggedIn = localStorage.getItem('auth');
  const navClass = ({ isActive }) => (isActive ? 'active-link text-blue-700' : '');

  const loggedInMenu = (
    <>
      <li>
        <NavLink to="/mybookings" className={navClass}>
          My Bookings
        </NavLink>
      </li>
      <li>
        <NavLink to="/profile" className={navClass}>
          Profile
        </NavLink>
      </li>
    </>
  );

  const loggedOutMenu = (
    <>
      <li>
        <NavLink to="/signIn" className={navClass}>
          Sign In
        </NavLink>
      </li>
      <li>
        <NavLink to="/signUp" className={navClass}>
          <button className="py-3 px-4 bg-blue-600 text-white rounded">Sign Up</button>
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="flex justify-between fixed top-0 left-0 w-full  bg-white z-50 py-2 sm:py-1">
      <div>
        <img src={tripsLogo} alt="" />
      </div>

      <ul className="flex gap-10 items-center px-8 text-gray-500">
        <li>
          <NavLink to="/" className={navClass}>
            Flights
          </NavLink>
        </li>
        {isLoggedIn ? loggedInMenu : loggedOutMenu}
      </ul>
    </div>
  );
}

export default NavBar;
