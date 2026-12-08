import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getMyOrders } from '../Api.jsx';

function CustomerPanel() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/services/Products')
      .then((response) => setProducts(response.data))
      .catch((error) => {
        setLoadError(error.message);
        console.error('Failed to load products:', error.message);
      });

    getMyOrders()
      .then((response) => setOrders(response.data))
      .catch((error) => {
        setLoadError(error.response?.data?.message || error.message);
        console.error('Failed to load customer orders:', error.message);
      });
  }, []);

  function logout() {
    localStorage.removeItem("customerAccessToken");
    navigate("/");
  }

  return (
    <div className="container-fluid my-4">
      {/* Top Header */}
      <div className="card shadow-sm mb-4 border-0 bg-white">
        <div className="card-body d-flex justify-content-between align-items-center">
          <h3 className="m-0 text-dark fw-bold">BakeHouse - Customer Portal</h3>
          <button className="btn btn-outline-danger btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3 col-lg-2 mb-3">
          <div className="list-group shadow-sm">
            <button className="list-group-item list-group-item-action active bg-dark text-white border-dark fw-semibold">
              Dashboard / Home
            </button>
            <Link to="/#shop" className="list-group-item list-group-item-action text-secondary">Shop</Link>
            <button className="list-group-item list-group-item-action text-secondary">Recipes</button>
            <button className="list-group-item list-group-item-action text-secondary">Cart</button>
            <Link to="/customize-cake" className="list-group-item list-group-item-action text-secondary">Custom Cake</Link>
            <Link to="/customer/orders" className="list-group-item list-group-item-action text-secondary">My Orders</Link>
            <button className="list-group-item list-group-item-action text-secondary">Wishlist</button>
            <button className="list-group-item list-group-item-action text-secondary">My Profile</button>
            <button className="list-group-item list-group-item-action text-secondary">Offers</button>
            <Link to="/contact" className="list-group-item list-group-item-action text-secondary">Contact Us</Link>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="col-md-9 col-lg-10">
          <div className="card shadow-sm p-4 border-0 bg-light">
            <h4 className="text-dark fw-bold mb-1">Welcome to BakeHouse! 🍰</h4>
            <p className="text-secondary mb-4">Freshly baked happiness delivered to your doorstep.</p>

            <h5 className="fw-bold mb-3 text-dark">Featured Bakery Items</h5>
            
            <div className="row g-3">
              {products.map((product) => (
                <div className="col-md-4" key={product._id}>
                  <div className="card h-100 shadow-sm border-0 bg-white">
                    {product.image && (
                      <img
                        src={product.image}
                        className="card-img-top"
                        alt={product.productName}
                      />
                    )}
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <h6 className="card-title fw-bold text-dark">{product.productName}</h6>
                        <p className="card-text text-secondary small">{product.productDescription}</p>
                      </div>
                      <div>
                        <p className="fw-bold text-dark mb-2">PKR {product.price?.toLocaleString()}</p>
                        <button className="btn btn-sm btn-dark w-100" disabled>Add to Cart</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {loadError && <p className="text-danger mt-3">{loadError}</p>}

            <div id="my-orders" className="mt-5">
              <h5 className="fw-bold mb-3 text-dark">My Orders</h5>
              {orders.length === 0 && <p className="text-secondary">No orders found.</p>}
              {orders.map((order) => (
                <div className="border rounded p-3 mb-2 bg-white" key={order._id}>
                  <p className="mb-1"><strong>Order ID:</strong> {order._id}</p>
                  <p className="mb-1"><strong>Status:</strong> {order.status}</p>
                  <p className="mb-0"><strong>Total:</strong> PKR {order.totalAmount?.toLocaleString()}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerPanel;