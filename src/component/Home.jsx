import "../component/Main.css";
// import {} from "@fortawesome/fontawesome-svg-core";
// import {} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faLocationDot, faPhoneAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import img2 from "../component/images/img2.jpg";
import img1 from "../component/images/img1.jpg";
import { Link, useNavigate } from "react-router-dom";
import img5 from "../component/images/img5.jpg";
import img6 from "../component/images/img6.jpeg";
import { IoIosPeople } from "react-icons/io";
import { GiSpookyHouse, GiTimeTrap } from "react-icons/gi";
import { IoFitnessOutline } from "react-icons/io5";
import { PiPersonSimpleSwim } from "react-icons/pi";
import { useContext, useEffect, useState } from "react";
import { CreateJar } from "./Share";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Home() {
  const nav = useNavigate();
  const data1 = useContext(CreateJar);
  const { api, StarRating } = data1;
  // console.log("use context vule"+ data1.api);

  console.log(data1.api);

  const [double, SetDouble] = useState(null);
  // console.log(data1);

  const Showrooms = () => {
    // console.log("show rooms");
    nav("/cards");
  };

  //  data1.api.sort((a, b) => a.room_id.localeCompare(b.room_id));

  const rdata = data1.api.filter((x) => x.category === "Double");


  const Rindex = api.filter((number, index) => index % 10 === 0);
  // console.log(Rindex); 

  const testimonials = [
    {
      name: "Sarah Martinez",
      title: "COO of Apex Solutions",
      image:
        "https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rating: 4,
      feedback:
        "Choosing Bokinn was one of the best decisions we’ve ever made. They have proven to be a reliable and innovative partner, always ready to tackle new challenges with and expertise. Their commitment to and delivering tailored.",
    },
    {
      name: "Sarah Martinez",
      title: "COO of Apex Solutions",
      image:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rating: 3,
      feedback:
        "Choosing Bokinn was one of the best decisions we’ve ever made. They have proven to be a reliable and innovative partner, always ready to tackle new challenges with and expertise. Their commitment to and delivering tailored.",
    },
    // Add more testimonial objects here...
  ];

  return (
    <>
      {/* <div className="container-fluid border d-lg-block d-none">
        <div className="container">
          <div className="row Icon_phone">
            <div className="col-lg-5">
              <FontAwesomeIcon icon={faPhoneAlt} />
              <span className="mx-1">+91-9043508644</span>
              <FontAwesomeIcon icon={faEnvelope} className="mx-3" />
              <span className="mx-1">lavanyanagaraj22@gmail.com</span>
            </div>
            <div className="col-lg-4"></div>
            <div className="col-lg-3">
              <FontAwesomeIcon icon={faLocationDot} />
              <span className="mx-1">1/241,Babuji nagar,TM Poondi,Tirupur</span>
            </div>
          </div>
        </div>
      </div> */}
      <div className="container-fluid">
        <div className="container">
          <div className="row Icon_phone">
            <div className="col-lg-4 justify-content-between d-lg-flex d-none">
              <span>Home</span>
              <div className="dropdown">
                <a
                  className="dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ color: "gray" }}
                >
                  Category
                </a>

                <ul className="dropdown-menu my-4">
                  <li>
                    <Link to="/cards" className="dropdown-item">
                      Single
                    </Link>
                  </li>
                  <li>
                    <Link to="/cards" className="dropdown-item">
                      Double
                    </Link>
                  </li>
                  <li>
                    <Link to="/cards" className="dropdown-item">
                      Deluxe
                    </Link>
                  </li>
                  <li>
                    <Link to="/cards" className="dropdown-item">
                      Super Deluxe
                    </Link>
                  </li>
                  <li>
                    <Link to="/cards" className="dropdown-item">
                      VIP Room
                    </Link>
                  </li>
                </ul>
              </div>
             
              
              <span>AboutUs</span>
            </div>
            <div className="col-lg-4 text-center">
              <h4>Moonlit</h4>
            </div>
            <div className="col-lg-4 justify-content-evenly d-lg-flex d-none">
              {/* <button className="btn border ">Sign In</button> */}
              {/* <button className="btn border ">Sign Up</button> */}
              <Link to="/vacate">
              
              <button className="btn border">Booked Rooms</button>
              </Link>  
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid my-1">
        {/* <div className="container"> */}
        <div
          id="carouselExampleInterval"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active" data-bs-interval="10000">
              <img src={img1} className="img-fluid" alt="img1" />
              <div className="img_content">
                <p className="my-2">Welcome to Our Hotel</p>
                <h1> Luxury Stay Hotel Experience Comfort & Elegance</h1>
                <button
                  className="btn "
                  style={{ backgroundColor: "#ab8a62" }}
                  onClick={() => Showrooms()}
                >
                  Discover Rooms
                </button>
              </div>
            </div>

            <div className="carousel-item">
              <img src={img2} className="img-fluid" alt="img" />
              <div className="img_content">
                <p>Welcome to Our Hotel</p>
                <h1> Luxury Stay Hotel Experience Comfort & Elegance</h1>
                <button
                  className="btn"
                  style={{ backgroundColor: "#ab8a62" }}
                  onClick={() => Showrooms()}
                >
                  Discover Roomsfghhh
                </button>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
        {/* </div> */}
      </div>
      <div className="container-fluid">
        <div className="container position-relative">
          <div className="row img-pos2">
            <div className="col-lg-6 position-relative">
              <div className="position-relative ">
                <img src={img5} alt="alt_img" className="img-fluid img-pos0" />
              </div>
            </div>
            <div className="col-lg-1"></div>
            <div className="col-lg-5 text-style ">
              <h5
                style={{
                  color: "#e8ad47",
                  fontFamily: "serif",
                  fontSize: "25px",
                }}
              >
                About US
              </h5>
              <p id="text-size">Welcome To Our Moonlit Hotel & Resort</p>
              <p
                style={{
                  color: "#a5a3a0",
                  fontFamily: "serif",
                  fontSize: "18px",
                }}
              >
                Welcome to Bokinn, where luxury meets comfort in the heart of
                Canada. Since 1999, we have been dedicated to providing an
                exceptional stay for our guests, blending modern amenities with
                timeless elegance. Our beautifully designed rooms and suites
                offer stunning views and plush accommodations, ensuring a
                restful retreat whether you're here for business or leisure.
              </p>
              <button
                className="btn"
                style={{ backgroundColor: "#ab8a62", color: "white" }}
              >
                Learn More
              </button>
            </div>
          </div>
          <div className="row img-pos">
            <img src={img6} alt="altimg" className="img-fluid img-pos1" />
          </div>
          <div className="row">
            <div className="col-lg-3  text-pos">
              <div
                className="row shadow border p-3"
                style={{ borderRadius: "20px", backgroundColor: "white" }}
              >
                <div
                  className="col-lg-4 "
                  style={{
                    backgroundColor: "#d3cfc9",
                    borderRadius: "20px",
                    height: "60px",
                    textAlign: "center",
                    color: "#ab8a62",
                  }}
                >
                  <IoIosPeople className="" style={{ fontSize: "50px" }} />
                </div>
                <div className="col-lg-7">
                  <h3>50+</h3>
                  <p>Experienced Staff</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="container-fluid shadow my-5"
        style={{ backgroundColor: "#f1f1f1" }}
      >
        <div className="container">
          <h1
            className="p-5 text-center"
            style={{ fontFamily: "TimesnewRoman", fontSize: "60px" }}
          >
            Hotel Facilities
          </h1>
          <div className="row">
            <div className="col-lg-3">
              <div className="card text-center mb-5">
                <span style={{ fontSize: "60px", color: "#ab8a62" }}>
                  <GiSpookyHouse />
                </span>
                <div className="card-body">
                  <h5 className="card-title">Rooms and Suites</h5>
                  <p className="card-text mb-3">
                    {" "}
                    Varied types of rooms, from standard to luxury suites,
                    equipped with essentials like beds.
                  </p>
                  {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card text-center mb-5">
                <span style={{ fontSize: "60px", color: "#ab8a62" }}>
                  <GiTimeTrap />
                </span>
                <div className="card-body">
                  <h5 className="card-title">24 hours Security</h5>
                  <p className="card-text mb-3">
                    {" "}
                    On-site security personnel and best surveillance to spand
                    time with your families Secure storage for valuables
                  </p>
                  {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card text-center mb-5">
                <span
                  className=""
                  style={{ fontSize: "60px", color: "#ab8a62" }}
                >
                  <IoFitnessOutline />
                </span>
                <div className="card-body">
                  <h5 className="card-title">Fitness Center</h5>
                  <p className="card-text mb-3">
                    {" "}
                    Varied types of rooms, from standard to luxury suites,
                    equipped with essentials like beds.
                  </p>
                  {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card text-center mb-5">
                <span style={{ fontSize: "60px", color: "#ab8a62" }}>
                  <PiPersonSimpleSwim />
                </span>
                <div className="card-body">
                  <h5 className="card-title">Swimming Pool</h5>
                  <p className="card-text mb-3">
                    {" "}
                    Varied types of rooms, from standard to luxury suites,
                    equipped with essentials like beds.
                  </p>
                  {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid  m-1">
        <div className="row">
          <div className="max-w-5xl mx-auto py-10">
            <Swiper
              // modules={[Autoplay]}
              autoplay={{
                delay: 2500,     // time in ms between slides
                disableOnInteraction: false, // keep autoplay even after user interaction
              }}
              loop={true}
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              breakpoints={{
                320: { slidesPerView: 1 }, // mobile
                640: { slidesPerView: 2 }, // tablets
                768: { slidesPerView: 3 }, // small laptops
                // 1024: { slidesPerView: 4 },    // desktops
              }}
              // navigation
              pagination={{ clickable: true }}
            // loop={true}
            >
              {Rindex.map((card, index) => (
                <SwiperSlide key={index}>
                  <div className="rounded-lg shadow-lg bg-white overflow-hidden position-relative">
                    <img
                      src={card.room_photos[0]}
                      alt={card.room_id}
                      className="img-fluid"
                    />
                  </div>
                  <div
                    className="p-4 position-absolute "
                    style={{ top: "40%" }}
                  >
                    <h1 className="text-gray-600 text-sm text-white">
                      {card.category}
                    </h1>
                    <h2 className="text-xl font-semibold text-white">
                      {card.price}
                    </h2>
                    <StarRating rating={card.rating} />
                    <button className="pbtn-light p-2 text-sm rounded-pill text-bg-dark ">
                      View More Rooms
                    </button>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
      <div className="container-fluid ">
        <div className="container py-5 ">
          <p
            className="text-center mb-4"
            style={{ fontFamily: "TimesnewRoman", fontSize: "60px" }}
          >
            What Our Clients Say
          </p>

          <Swiper
            
            autoplay={{
              delay: 2500,     // time in ms between slides
              disableOnInteraction: false, // keep autoplay even after user interaction
            }}
            
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            loop={true}
            spaceBetween={30}
            slidesPerView={1}
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="d-flex flex-column flex-lg-row align-items-center justify-content-center  text-lg-start">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="rounded-circle"
                    style={{
                      width: "200px",
                      height: "200px",
                      objectFit: "cover",
                      marginRight: "40px",
                    }}
                  />
                  <div style={{ maxWidth: "600px" }}>
                    <StarRating rating={t.rating} />
                    <p className="mt-3">{t.feedback}</p>
                    <h4 className="mt-3 mb-1">{t.name}</h4>
                    <small>{t.title}</small>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
}
