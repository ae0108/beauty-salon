import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Services from "../pages/Services.jsx";
import Masters from "../pages/Masters.jsx";
import Booking from "../pages/Booking.jsx";
import Reviews from "../pages/Reviews.jsx";
import Contacts from "../pages/Contacts.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Profile from "../pages/Profile.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";

const withLayout = (component) => <MainLayout>{component}</MainLayout>;

const userRoutes = [
  {
    path: "/",
    element: withLayout(<Home />),
  },
  {
    path: "/about",
    element: withLayout(<About />),
  },
  {
    path: "/services",
    element: withLayout(<Services />),
  },
  {
    path: "/masters",
    element: withLayout(<Masters />),
  },
  {
    path: "/booking",
    element: withLayout(<Booking />),
  },
  {
    path: "/reviews",
    element: withLayout(<Reviews />),
  },
  {
    path: "/contacts",
    element: withLayout(<Contacts />),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        {withLayout(<Profile />)}
      </ProtectedRoute>
    ),
  },
];

export default userRoutes;