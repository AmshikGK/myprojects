import React from "react";

function Featured() {
  return (
    <div>
      <div className="site-section">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-md-7">
              <h2 className="site-section-heading font-weight-light text-black text-center">
                Featured Services
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 text-center mb-5 mb-lg-5">
              <div className="h-100 p-4 p-lg-5 bg-light site-block-feature-7">
                <span className="icon fas fa-home display-3 text-primary mb-4 d-block" />
                <h3 className="text-black h4">Home Services</h3>
                <p>
                  Professional home maintenance and repair services. Get quality
                  help for your household needs.
                </p>
                {/* <p>
                  <strong className="font-weight-bold text-primary">$49</strong>
                </p> */}
              </div>
            </div>
            <div className="col-md-6 col-lg-4 text-center mb-5 mb-lg-5">
              <div className="h-100 p-4 p-lg-5 bg-light site-block-feature-7">
                <span className="icon fas fa-tools display-3 text-primary mb-4 d-block" />
                <h3 className="text-black h4">Electronic Services</h3>
                <p>
                  Expert repair and maintenance for your electronic devices.
                  Fast and reliable solutions for all your tech needs.
                </p>
                {/* <p>
                  <strong className="font-weight-bold text-primary">$89</strong>
                </p> */}
              </div>
            </div>
            <div className="col-md-6 col-lg-4 text-center mb-5 mb-lg-5">
              <div className="h-100 p-4 p-lg-5 bg-light site-block-feature-7">
                <span className="icon fas fa-cut display-3 text-primary mb-4 d-block" />
                <h3 className="text-black h4">Hair Salon Services</h3>
                <p>
                  Top-notch haircuts and styling services. Experience luxury and
                  comfort at our salon.
                </p>
                {/* <p>
                  <strong className="font-weight-bold text-primary">$35</strong>
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
