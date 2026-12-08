
// Import createBrowserRouter to define all website routes.
import { createBrowserRouter } from 'react-router-dom';

// Import the main application component.
import App from './App.jsx';

// Import navigation menus for each user role.
import AdminMenu from './AdminMenu.jsx';
import CustomerMenu from './CustomerMenu.jsx';
import RiderMenu from './RiderMenu.jsx';

// Import admin-related components.
import AdminLogin from './components/AdminLogin.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import AddProduct from './components/AddProduct.jsx';
import ManageOrders from './components/ManageOrders.jsx';

// Import customer-related components.
import Register from './components/Register.jsx';
import Login from './components/Login.jsx';
import ContactUs from './components/ContactUs.jsx';
import CustomizeCake from './components/CustomizeCake.jsx';
import PlaceOrder from './components/PlaceOrder.jsx';
import CustomerPanel from './components/CustomerPanel.jsx';

// Import rider-related components.
import RiderLogin from './components/RiderLogin.jsx';
import RiderPanel from './components/RiderPanel.jsx';
import AssignedOrders from './components/AssignedOrders.jsx';

// Import ProtectedRoute to check login status and user role.
import ProtectedRoute from './ProtectedRoute.jsx';

// Create the router and define all application routes.
export const router = createBrowserRouter([

  // Public homepage: anyone can access this page.
  { path: '/', element: <App /> },

  // Public admin homepage and login page.
  { path: '/admin', element: <AdminMenu /> },
  { path: '/admin-login', element: <><AdminMenu /><AdminLogin /></> },

  // Protected admin dashboard.
  // ProtectedRoute checks whether the user is logged in and has the admin role.
  // If allowed, AdminMenu and AdminDashboard are displayed.
  {
    path: '/admin-dashboard',
    element: <ProtectedRoute role="admin"><AdminMenu /><AdminDashboard /></ProtectedRoute>,
  },

  // Only logged-in admins can access the add product page.
  {
    path: '/add-product',
    element: <ProtectedRoute role="admin"><AdminMenu /><AddProduct /></ProtectedRoute>,
  },

  // Only logged-in admins can manage customer orders.
  {
    path: '/manage-orders',
    element: <ProtectedRoute role="admin"><AdminMenu /><ManageOrders /></ProtectedRoute>,
  },

  // Public customer homepage and signup/login pages.
  { path: '/customer', element: <CustomerMenu /> },
  { path: '/signup', element: <><CustomerMenu /><Register /></> },
  { path: '/login', element: <><CustomerMenu /><Login /></> },

  // Public contact page: customers do not need to log in.
  { path: '/contact', element: <><CustomerMenu /><ContactUs /></> },

  // Only logged-in customers can customize cakes.
  {
    path: '/customize-cake',
    element: <ProtectedRoute role="customer"><CustomerMenu /><CustomizeCake /></ProtectedRoute>,
  },

  // Only logged-in customers can place orders.
  {
    path: '/place-order',
    element: <ProtectedRoute role="customer"><CustomerMenu /><PlaceOrder /></ProtectedRoute>,
  },

  // Only logged-in customers can access their dashboard.
  {
    path: '/customer-dashboard',
    element: <ProtectedRoute role="customer"><CustomerMenu /><CustomerPanel /></ProtectedRoute>,
  },

  // Only logged-in customers can view their orders.
  {
    path: '/customer/orders',
    element: <ProtectedRoute role="customer"><CustomerMenu /><CustomerPanel /></ProtectedRoute>,
  },

  // Only logged-in customers can access the customer panel.
  {
    path: '/customer-panel',
    element: <ProtectedRoute role="customer"><CustomerMenu /><CustomerPanel /></ProtectedRoute>,
  },

  // Public rider homepage and login page.
  { path: '/rider', element: <RiderMenu /> },
  { path: '/rider-login', element: <><RiderMenu /><RiderLogin /></> },

  // Only logged-in riders can access the rider dashboard.
  {
    path: '/rider-dashboard',
    element: <ProtectedRoute role="rider"><RiderMenu /><RiderPanel /></ProtectedRoute>,
  },

  // Only logged-in riders can view their assigned orders.
  {
    path: '/assigned-orders',
    element: <ProtectedRoute role="rider"><RiderMenu /><AssignedOrders /></ProtectedRoute>,
  },
]);
