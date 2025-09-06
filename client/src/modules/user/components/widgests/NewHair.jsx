import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import b1 from "../../../../../images/b1.jpeg";
import homeService from "../../../../../images/b3.jpeg";
import electricalService from "../../../../../images/b2.jpeg";

function NewHair() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="site-section bg-light">
      <div className="container">
        <Slider {...settings}>
          {/* Hair Salon Service */}
          <div className="row mb-5 align-items-center">
            <div style={{ display: "flex" }}>
              <div className="col-lg-6 d-flex align-items-center">
                <img src={b1} alt="Hair Salon" className="img-fluid" />
              </div>
              <div className="col-lg-6 bg-white p-md-5">
                <h2 className="display-1 text-black line-height-1 site-section-heading mb-4 pb-3">
                  Professional Hair Salon Services
                </h2>
                <p className="text-black lead">
                  <em>
                    “Our hair salon offers a variety of services to keep your
                    hair looking its best. From haircuts and styling to color
                    treatments and keratin therapies, our experienced stylists
                    are here to provide you with exceptional service and
                    stunning results.”
                  </em>
                </p>
                <p className="lead text-black">
                  — <em>Jessica Roberts</em>
                </p>
              </div>
            </div>
          </div>

          {/* Home Service */}
          <div className="row mb-5 align-items-center">
            <div style={{ display: "flex" }}>
              <div className="col-lg-6 d-flex align-items-center">
                <img
                  src={homeService}
                  alt="Home Service"
                  className="img-fluid"
                />
              </div>
              <div className="col-lg-6 bg-white p-md-5">
                <h2 className="display-1 text-black line-height-1 site-section-heading mb-4 pb-3">
                  Reliable Home Services
                </h2>
                <p className="text-black lead">
                  <em>
                    “We provide a wide range of home services to keep your
                    household running smoothly. Whether you need cleaning,
                    maintenance, or repairs, our skilled professionals are ready
                    to assist you with top-notch service and reliability.”
                  </em>
                </p>
                <p className="lead text-black">
                  — <em>Michael Johnson</em>
                </p>
              </div>
            </div>
          </div>

          {/* Electrical Gadget Service */}
          <div className="row mb-5 align-items-center">
            <div style={{ display: "flex" }}>
              <div className="col-lg-6 d-flex align-items-center">
                <img
                  src={electricalService}
                  alt="Electrical Service"
                  className="img-fluid"
                />
              </div>
              <div className="col-lg-6 bg-white p-md-5">
                <h2 className="display-1 text-black line-height-1 site-section-heading mb-4 pb-3">
                  Expert Electrical Gadget Services
                </h2>
                <p className="text-black lead">
                  <em>
                    “Our team of certified electricians is equipped to handle
                    all your electrical gadget needs. From installation and
                    repairs to troubleshooting and maintenance, we ensure that
                    your gadgets function safely and efficiently.”
                  </em>
                </p>
                <p className="lead text-black">
                  — <em>Sarah Williams</em>
                </p>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </div>
  );
}

export default NewHair;
