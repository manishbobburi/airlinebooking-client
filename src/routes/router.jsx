import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import SearchResults from '../features/search/components/SearchResults';
import MainLayout from '../layouts/MainLayout';
import ReviewFlight from '../features/booking/components/ReviewFlight';
import SignIn from '../features/user/components/SignIn';
import SignUp from '../features/user/components/SignUp';
import ProtectedRoutes from './ProtectedRoutes';
import PaymentLayout from '../layouts/PaymentLayout';
import BookingConfirmationLayout from '../layouts/BookingConfirmationLayout';
import BookingsList from '../features/booking/components/BookingsList';
import AuthLayout from '../layouts/AuthLayout';
import Home from '../pages/Home';

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="reviewDetails/:id" element={<ReviewFlight />} />
        <Route path="payments/:bookingId/:totalCost" element={<ProtectedRoutes> <PaymentLayout /> </ProtectedRoutes>} />
        <Route path="booking" element={<ProtectedRoutes> <BookingConfirmationLayout /> </ProtectedRoutes>}/>
        <Route path="mybookings" element={<ProtectedRoutes> <BookingsList /> </ProtectedRoutes>} />
        <Route path="profile" element={<ProtectedRoutes><div>User Profile</div></ProtectedRoutes>} />
        <Route path="*" element={<div>404 Not found</div>} />
      </Route>
      <Route  element={<AuthLayout />}>
        <Route path="signIn" element={<SignIn />}/>
        <Route path="signUp" element={<SignUp />}/>
      </Route>
    </>
  )
);

export default router;
