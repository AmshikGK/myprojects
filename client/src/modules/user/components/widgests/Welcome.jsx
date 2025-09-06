import React from "react";

function Welcome() {
  return (
    <div>
      <div className="site-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-lg-4 text-center">
              <h3 className="line-height-1 mb-3">
                <span className="d-block display-4 line-height-1 text-black">
                  Welcome to
                </span>{" "}
                <span className="d-block display-4 line-height-1">
                  <em className="text-primary font-weight-bold">
                    Doorstep Ease
                  </em>
                </span>
              </h3>
              <p>
                Experience the convenience of our premium doorstep services.
                From essential home repairs to comprehensive maintenance
                solutions, we bring expert help right to your door. Say goodbye
                to the hassle of traveling and enjoy high-quality service in the
                comfort of your own home.
              </p>
              <p>
                <a href="#">
                  <small className="text-uppercase font-weight-bold">
                    Learn More
                  </small>
                </a>
              </p>
            </div>
            <div className="col-md-6 col-lg-4">
              <figure className="h-100 hover-bg-enlarge">
                <div
                  className="bg-image h-100 bg-image-md-height"
                  style={{
                    backgroundImage: 'url("images/img_2.jpg")',
                  }}
                />
              </figure>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="border p-4 d-flex align-items-center justify-content-center h-100">
                <div className="text-center">
                  <h2 className="text-primary h2 mb-5">Service Hours</h2>
                  <p className="mb-4">
                    <span className="d-block font-weight-bold">Mon – Fri </span>
                    9:00 AM – 7:00 PM
                  </p>
                  <p className="mb-4">
                    <span className="d-block font-weight-bold">Saturday</span>
                    10:00 AM – 4:00 PM
                  </p>
                  <p className="mb-4">
                    <span className="d-block font-weight-bold">Sunday</span>
                    Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
