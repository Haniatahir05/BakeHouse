
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import bakingImg from './assets/Baking.jpg';
import classicChocolateImg from './assets/classic chocolate.jpeg';
import redVelvetImg from './assets/valvet cupcakes.jpg';
import chocoCookiesImg from './assets/choco cookies.jpg';
import designCakeImg from './assets/design cake.jpg';
import bakehouseMark from './assets/bakehouse-mark.svg';
import api from './Api.jsx';

// NAVBAR
export function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top navbar-bakehouse">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <img
            className="brand-mark"
            src={bakehouseMark}
            alt="BakeHouse bakery logo"
          />
          <span className="brand-wordmark">BakeHouse</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navMenu"
        >
          <ul className="navbar-nav align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <a className="nav-link active" href="#home">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#recipes">Recipes</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#shop">Shop</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#custom">Customize</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/signup">
                Sign Up
              </Link>
            </li>

            <li className="nav-item">
              <Link className="btn btn-outline-dark btn-sm px-3 nav-action" to="/login">
                Login
              </Link>
            </li>

            <li className="nav-item">
              <a className="btn btn-dark btn-sm px-3 nav-action" href="#cart">
                🛒 Cart
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

// PRODUCT CARD
function ProductCard({ product, size }) {
  return (
    <div className={`col-12 col-lg-${size}`}>
      <div className="card product-card h-100">

        {product.image && (
          <img
            src={product.image}
            className="card-img-top"
            alt={product.name}
            style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        )}

        <div className="card-body text-center">
          <h5 className="card-title">{product.name}</h5>

          <p className="card-text text-muted">
            PKR {product.price.toLocaleString()}
          </p>

          <button
            type="button"
            className="btn btn-sm btn-dark product-action"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

// MAIN APP
function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    let active = true;

    api.get('/services/Products')
      .then((response) => {
        if (active) {
          setProducts(response.data.map((product) => ({
            id: product._id,
            name: product.productName,
            price: product.price,
            image: product.image,
          })));
        }
      })
      .catch((error) => {
        console.error('Failed to load products:', error.message);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="hero d-flex align-items-center"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bakingImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '600px'
        }}
      >
        <div className="container text-center text-white">
          <h1 className="hero-title">
            Bake it. Love it. And Order it.
          </h1>

          <p className="hero-sub">
            Fresh cakes, sweet recipes, and everything in between.
          </p>

          <a href="#shop" className="btn btn-warning btn-lg me-2">
            Order Now
          </a>

          <a href="#recipes" className="btn btn-outline-light btn-lg">
            Explore Recipes
          </a>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section id="shop" className="py-5">
        <div className="container">

          <h2 className="section-title text-center mb-4">
            Featured Products
          </h2>

          <div className="row justify-content-center g-4">

            {products.map((item, index) => (
              <ProductCard
                key={item.id}
                product={item}
                size={
                  index < 4
                    ? 3
                    : index === 4
                    ? 4
                    : index === 5
                    ? 4
                    : 3
                }
              />
            ))}

          </div>
        </div>
      </section>

      {/* POPULAR RECIPES */}
      <section id="recipes" className="py-5 bg-light">
        <div className="container">

          <h2 className="section-title text-center mb-4">
            Popular Recipes
          </h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card recipe-card h-100">
                <img
                  src={classicChocolateImg}
                  className="card-img-top"
                  alt="Chocolate Cake Recipe"
                />

                <div className="card-body">
                  <h5 className="card-title">Classic Chocolate Cake</h5>

                  <p className="card-text text-muted recipe-meta">
                    Prep: 20 min | Difficulty: Easy
                  </p>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-dark recipe-action"
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card recipe-card h-100">
                <img
                  src={redVelvetImg}
                  className="card-img-top"
                  alt="Red Velvet Recipe"
                />

                <div className="card-body">
                  <h5 className="card-title">Red Velvet Cupcakes</h5>

                  <p className="card-text text-muted recipe-meta">
                    Prep: 30 min | Difficulty: Medium
                  </p>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-dark recipe-action"
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card recipe-card h-100">
                <img
                  src={chocoCookiesImg}
                  className="card-img-top"
                  alt="Cookies Recipe"
                />

                <div className="card-body">
                  <h5 className="card-title">Choco Chip Cookies</h5>

                  <p className="card-text text-muted recipe-meta">
                    Prep: 15 min | Difficulty: Easy
                  </p>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-dark recipe-action"
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CUSTOMIZE CAKE */}
      <section id="custom" className="py-5 custom-cake-section">
        <div className="container">

          <div className="row align-items-center g-4">

            <div className="col-md-7 custom-cake-media">
              <img
                src={designCakeImg}
                className="img-fluid custom-cake-image"
                alt="Custom Cake"
              />
            </div>

            <div className="col-md-5 custom-cake-copy">
              <h2 className="section-title">
                Design Your Own Cake
              </h2>

              <p className="text-muted">
                Choose flavor, size, frosting, toppings and write a custom
                message. Your cake, your way.
              </p>

              <button
                type="button"
                className="btn btn-warning btn-lg custom-cake-action"
              >
                Customize Now
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* WEEKEND SPECIAL */}
      <section className="py-5 bg-dark text-white text-center weekend-special">
        <div className="container weekend-special-content">

          <h2 className="section-title mb-3">
            Weekend Special
          </h2>

          <p className="mb-4">
            Get 20% off on all cakes ordered this weekend. Use code
            <strong className="weekend-code"> SWEET20 </strong>
            at checkout.
          </p>

          <a href="#shop" className="btn btn-warning btn-lg weekend-action">
            Shop Now
          </a>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-5 about-section">
        <div className="container text-center about-content">

          <h2 className="section-title about-title">
            About BakeHouse
          </h2>

          <p className="text-muted about-copy">
            BakeHouse brings together bakers and home cooks — browse recipes
            to bake at home, or order fresh cakes and treats made by our team,
            delivered to your door.
          </p>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-4 bg-light text-center text-muted footer-bakehouse">
        <p className="mb-0 footer-copy">
          &copy; 2026 BakeHouse. All rights reserved.
        </p>
      </footer>

    </>
  );
}

export default App;
