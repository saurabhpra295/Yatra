"use client"

import React from "react";
import Head from "next/head";
import Script from "next/script";

export default function AboutPage() {
  return ( 
  
  
  <>
 <Head>
  
  <title>Pacific - Free Bootstrap 4 Template by Colorlib</title>
  <meta charSet="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1, shrink-to-fit=no"
  />
  <link
    href="https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700,800,900"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Arizonia&display=swap"
    rel="stylesheet"
  />
  <link
    rel="stylesheet"
    href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css"
  />
  <link rel="stylesheet" href="css/animate.css" />
  <link rel="stylesheet" href="css/owl.carousel.min.css" />
  <link rel="stylesheet" href="css/owl.theme.default.min.css" />
  <link rel="stylesheet" href="css/magnific-popup.css" />
  <link rel="stylesheet" href="css/bootstrap-datepicker.css" />
  <link rel="stylesheet" href="css/jquery.timepicker.css" />
  <link rel="stylesheet" href="css/flaticon.css" />
  <link rel="stylesheet" href="css/style.css" />


  </Head>

  <nav
    className="navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light"
    id="ftco-navbar"
  >
    <div className="container">
      <a className="navbar-brand" href="index.html">
        Bhaarat Travels<span>Travel Agency</span>
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#ftco-nav"
        aria-controls="ftco-nav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="oi oi-menu" /> Menu
      </button>
      <div className="collapse navbar-collapse" id="ftco-nav">
        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <a href="index.html" className="nav-link">
              Home
            </a>
          </li>
          <li className="nav-item active">
            <a href="about.html" className="nav-link">
              About
            </a>
          </li>
          <li className="nav-item">
            <a href="destination.html" className="nav-link">
              Destination
            </a>
          </li>
          <li className="nav-item">
            <a href="hotel.html" className="nav-link">
              Hotel
            </a>
          </li>
          <li className="nav-item">
            <a href="blog.html" className="nav-link">
              Blog
            </a>
          </li>
          <li className="nav-item">
            <a href="contact.html" className="nav-link">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  {/* END nav */}
  <section
    className="hero-wrap hero-wrap-2 js-fullheight"
    style={{ backgroundImage: 'url("images/bg_1.jpg")' }}
  >
    <div className="overlay" />
    <div className="container">
      <div className="row no-gutters slider-text js-fullheight align-items-end justify-content-center">
        <div className="col-md-9 ftco-animate pb-5 text-center">
          <p className="breadcrumbs">
            <span className="mr-2">
              <a href="index.html">
                Home <i className="fa fa-chevron-right" />
              </a>
            </span>{" "}
            <span>
              About us <i className="fa fa-chevron-right" />
            </span>
          </p>
          <h1 className="mb-0 bread">About Us</h1>
        </div>
      </div>
    </div>
  </section>
  <section className="ftco-section services-section">
    <div className="container">
      <div className="row d-flex">
        <div className="col-md-6 order-md-last heading-section pl-md-5 ftco-animate d-flex align-items-center">
          <div className="w-100">
            <span className="subheading">Welcome to Pacific</span>
            <h2 className="mb-4">It's time to start your adventure</h2>
            <p>
              A small river named Duden flows by their place and supplies it
              with the necessary regelialia. It is a paradisematic country, in
              which roasted parts of sentences fly into your mouth.
            </p>
            <p>
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean. A small river named Duden flows by their
              place and supplies it with the necessary regelialia.
            </p>
            <p>
              <a href="#" className="btn btn-primary py-3 px-4">
                Search Destination
              </a>
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="row">
            <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
              <div
                className="services services-1 color-1 d-block img"
                style={{ backgroundImage: "url(images/services-1.jpg)" }}
              >
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="flaticon-paragliding" />
                </div>
                <div className="media-body">
                  <h3 className="heading mb-3">Activities</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
              <div
                className="services services-1 color-2 d-block img"
                style={{ backgroundImage: "url(images/services-2.jpg)" }}
              >
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="flaticon-route" />
                </div>
                <div className="media-body">
                  <h3 className="heading mb-3">Travel Arrangements</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
              <div
                className="services services-1 color-3 d-block img"
                style={{ backgroundImage: "url(images/services-3.jpg)" }}
              >
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="flaticon-tour-guide" />
                </div>
                <div className="media-body">
                  <h3 className="heading mb-3">Private Guide</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
              <div
                className="services services-1 color-4 d-block img"
                style={{ backgroundImage: "url(images/services-4.jpg)" }}
              >
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="flaticon-map" />
                </div>
                <div className="media-body">
                  <h3 className="heading mb-3">Location Manager</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section
    className="ftco-section ftco-about img"
    style={{ backgroundImage: "url(images/bg_4.jpg)" }}
  >
    <div className="overlay" />
    <div className="container py-md-5">
      <div className="row py-md-5">
        <div className="col-md d-flex align-items-center justify-content-center">
          <a
            href="https://vimeo.com/45830194"
            className="icon-video popup-vimeo d-flex align-items-center justify-content-center mb-4"
          >
            <span className="fa fa-play" />
          </a>
        </div>
      </div>
    </div>
  </section>
  <section className="ftco-section ftco-about ftco-no-pt img">
    <div className="container">
      <div className="row d-flex">
        <div className="col-md-12 about-intro">
          <div className="row">
            <div className="col-md-6 d-flex align-items-stretch">
              <div
                className="img d-flex w-100 align-items-center justify-content-center"
                style={{ backgroundImage: "url(images/about-1.jpg)" }}
              ></div>
            </div>
            <div className="col-md-6 pl-md-5 py-5">
              <div className="row justify-content-start pb-3">
                <div className="col-md-12 heading-section ftco-animate">
                  <span className="subheading">Meet our founder</span>
                  <h2 className="mb-4">Vipul Dimri</h2>
                  <p>
                    Driven by a deep passion for travel and a relentless work
                    ethic, the founder of Bharat Travel has worked tirelessly to
                    turn a vision into reality — making world-class travel
                    experiences accessible to everyone. With hands-on effort,
                    late nights, and unwavering commitment, he has built this
                    company from the ground up, ensuring that every package
                    reflects his dedication to quality, honesty, and exploration
                    beyond borders
                  </p>
                  <p>
                    <a href="#" className="btn btn-primary">
                      Read more
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section
    className="ftco-section testimony-section bg-bottom"
    style={{ backgroundImage: "url(images/bg_1.jpg)" }}
  >
    <div className="overlay" />
    <div className="container">
      <div className="row justify-content-center pb-4">
        <div className="col-md-7 text-center heading-section heading-section-white ftco-animate">
          <span className="subheading">Testimonial</span>
          <h2 className="mb-4">Tourist Feedback</h2>
        </div>
      </div>
      <div className="row ftco-animate">
        <div className="col-md-12">
          <div className="carousel-testimony owl-carousel">
            <div className="item">
              <div className="testimony-wrap py-4">
                <div className="text">
                  <p className="star">
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                  </p>
                  <p className="mb-4">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="user-img"
                      style={{ backgroundImage: "url(images/person_1.jpg)" }}
                    />
                    <div className="pl-3">
                      <p className="name">Roger Scott</p>
                      <span className="position">Marketing Manager</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimony-wrap py-4">
                <div className="text">
                  <p className="star">
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                  </p>
                  <p className="mb-4">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="user-img"
                      style={{ backgroundImage: "url(images/person_2.jpg)" }}
                    />
                    <div className="pl-3">
                      <p className="name">Roger Scott</p>
                      <span className="position">Marketing Manager</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimony-wrap py-4">
                <div className="text">
                  <p className="star">
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                  </p>
                  <p className="mb-4">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="user-img"
                      style={{ backgroundImage: "url(images/person_3.jpg)" }}
                    />
                    <div className="pl-3">
                      <p className="name">Roger Scott</p>
                      <span className="position">Marketing Manager</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimony-wrap py-4">
                <div className="text">
                  <p className="star">
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                  </p>
                  <p className="mb-4">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="user-img"
                      style={{ backgroundImage: "url(images/person_1.jpg)" }}
                    />
                    <div className="pl-3">
                      <p className="name">Roger Scott</p>
                      <span className="position">Marketing Manager</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="testimony-wrap py-4">
                <div className="text">
                  <p className="star">
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                    <span className="fa fa-star" />
                  </p>
                  <p className="mb-4">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="user-img"
                      style={{ backgroundImage: "url(images/person_2.jpg)" }}
                    />
                    <div className="pl-3">
                      <p className="name">Roger Scott</p>
                      <span className="position">Marketing Manager</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="ftco-intro ftco-section ftco-no-pt">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-12 text-center">
          <div
            className="img"
            style={{ backgroundImage: "url(images/bg_2.jpg)" }}
          >
            <div className="overlay" />
            <h2>We Are Pacific A Travel Agency</h2>
            <p>
              We can manage your dream building A small river named Duden flows
              by their place
            </p>
            <p className="mb-0">
              <a href="#" className="btn btn-primary px-4 py-3">
                Ask For A Quote
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <footer
    className="ftco-footer bg-bottom ftco-no-pt"
    style={{ backgroundImage: "url(images/bg_3.jpg)" }}
  >
    <div className="container">
      <div className="row mb-5">
        <div className="col-md pt-5">
          <div className="ftco-footer-widget pt-md-5 mb-4">
            <h2 className="ftco-heading-2">About</h2>
            <p>
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts.
            </p>
            <ul className="ftco-footer-social list-unstyled float-md-left float-lft">
              <li className="ftco-animate">
                <a href="#">
                  <span className="fa fa-twitter" />
                </a>
              </li>
              <li className="ftco-animate">
                <a href="#">
                  <span className="fa fa-facebook" />
                </a>
              </li>
              <li className="ftco-animate">
                <a href="#">
                  <span className="fa fa-instagram" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md pt-5 border-left">
          <div className="ftco-footer-widget pt-md-5 mb-4 ml-md-5">
            <h2 className="ftco-heading-2">Infromation</h2>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="py-2 d-block">
                  Online Enquiry
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  General Enquiries
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Booking Conditions
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Privacy and Policy
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Call Us
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md pt-5 border-left">
          <div className="ftco-footer-widget pt-md-5 mb-4">
            <h2 className="ftco-heading-2">Experience</h2>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="py-2 d-block">
                  Adventure
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Hotel and Restaurant
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Beach
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Nature
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Camping
                </a>
              </li>
              <li>
                <a href="#" className="py-2 d-block">
                  Party
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md pt-5 border-left">
          <div className="ftco-footer-widget pt-md-5 mb-4">
            <h2 className="ftco-heading-2">Have a Questions?</h2>
            <div className="block-23 mb-3">
              <ul>
                <li>
                  <span className="icon fa fa-map-marker" />
                  <span className="text">
                    203 Fake St. Mountain View, San Francisco, California, USA
                  </span>
                </li>
                <li>
                  <a href="#">
                    <span className="icon fa fa-phone" />
                    <span className="text">+2 392 3929 210</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <span className="icon fa fa-paper-plane" />
                    <span className="text">info@yourdomain.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12 text-center">
          <p>
            {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
            Copyright © All rights reserved | This template is made with{" "}
            <i className="fa fa-heart" aria-hidden="true" /> by{" "}
            <a href="https://colorlib.com" target="_blank">
              Colorlib
            </a>
            {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
          </p>
        </div>
      </div>
    </div>
  </footer>



    <Script src="js/jquery.min.js"></Script>
			<Script src="js/jquery-migrate-3.0.1.min.js"></Script>
			<Script src="js/popper.min.js"></Script>
			<Script src="js/bootstrap.min.js"></Script>
			<Script src="js/jquery.easing.1.3.js"></Script>
			<Script src="js/jquery.waypoints.min.js"></Script>
			<Script src="js/jquery.stellar.min.js"></Script>
			<Script src="js/owl.carousel.min.js"></Script>
			<Script src="js/jquery.magnific-popup.min.js"></Script>
			<Script src="js/jquery.animateNumber.min.js"></Script>
			<Script src="js/bootstrap-datepicker.js"></Script>
			<Script src="js/scrollax.min.js"></Script>
			<Script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyBVWaKrjvy3MaE7SQ74_uJiULgl1JY0H2s&sensor=false"></Script>
			<Script src="js/google-map.js"></Script>
			<Script src="js/main.js"></Script>


</>



  

  );
}