import React from "react";

function Footer() {
  return (
    <div>
      <footer className="site-footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="mb-5">
                <h3 className="footer-heading mb-4">About Our Services</h3>
                <p>
                  We offer a wide range of services including home services,
                  electronic gadget repairs, and premium hair salon experiences.
                  Our goal is to provide convenient, high-quality service
                  to our customers at the comfort of their homes or at
                  one of our specialized service centers.
                </p>
              </div>
            </div>
            <div className="col-lg-4 mb-5 mb-lg-0">
              <div className="row mb-5">
                <div className="col-md-12">
                  <h3 className="footer-heading mb-4">Quick Menu</h3>
                </div>
                <div className="col-md-6 col-lg-6">
                  <ul className="list-unstyled">
                    <li>
                      <a href="#">Home</a>
                    </li>
                    <li>
                      <a href="/services">Services</a>
                    </li>
                    <li>
                      <a href="#">Our Experts</a>
                    </li>
                    <li>
                      <a href="#">Blog</a>
                    </li>
                  </ul>
                </div>
                <div className="col-md-6 col-lg-6">
                  <ul className="list-unstyled">
                    <li>
                      <a href="#">About Us</a>
                    </li>
                    <li>
                      <a href="#">Terms of Service</a>
                    </li>
                    <li>
                      <a href="/contact">Contact Us</a>
                    </li>
                    <li>
                      <a href="/services">Book a Service</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-5 mb-lg-0">
              <div className="mb-5">
                <h3 className="footer-heading mb-2">Subscribe to Our Newsletter</h3>
                <p>
                  Stay updated with the latest offers on home services, electronic gadget repairs, 
                  and salon appointments. Join our newsletter for exclusive deals.
                </p>
                <form action="#" method="post">
                  <div className="input-group mb-3">
                    <input
                      type="text"
                      className="form-control border-secondary text-white bg-transparent"
                      placeholder="Enter Email"
                      aria-label="Enter Email"
                      aria-describedby="button-addon2"
                    />
                    <div className="input-group-append">
                      <button
                        className="btn btn-primary text-white"
                        type="button"
                        id="button-addon2"
                      >
                        Subscribe
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="row pt-5 mt-5 text-center">
            <div className="col-md-12">
              <div className="mb-5">
                <a href="#" className="pl-0 pr-3">
                  <span className="icon-facebook" />
                </a>
                <a href="#" className="pl-3 pr-3">
                  <span className="icon-twitter" />
                </a>
                <a href="#" className="pl-3 pr-3">
                  <span className="icon-instagram" />
                </a>
                <a href="#" className="pl-3 pr-3">
                  <span className="icon-linkedin" />
                </a>
              </div>
              <p>
                © {new Date().getFullYear()} All rights reserved. | Designed by Knock Door
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
