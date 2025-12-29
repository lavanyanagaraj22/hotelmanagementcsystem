import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreateJar } from "./Share"; // Make sure it matches the name in Share.jsx

export default function Cards() {
  const datass = useContext(CreateJar); // get { api }
  const { api, StarRating, single } = datass;
  const [user, setUser] = useState([]);
  const nav = useNavigate();
 

  useEffect(() => {
    let local = localStorage.getItem("Rooms");
    let pass = JSON.parse(local);
    setUser(pass);
  }, []);

  const double1 = user.filter((x) => x.category === "Single");
  const double2 = user.filter((x) => x.category === "Double");
  const double3 = user.filter((x) => x.category === "Deluxe");
  const double4 = user.filter((x) => x.category === "Super Deluxe");
  const double5 = user.filter((x) => x.category === "VIP ROOM");
  
  if (!datass || !datass.api || datass.api.length === 0) {
    return <p>Loading data...</p>;
  }

  const ViewDetails = (id) => {
    // console.log(id);
    nav("/card_de/" + id);
  };
 

  return (
    <div className="container-fluid">
      <div className="container">
        <h1 className="text-center">Available Room Categories</h1>
        {/* nav tap start */}
        <ul
          className="nav nav-tabs flex-nowrap overflow-auto flex-row d-flex"
          id="myTab"
          role="tablist"
        >
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="home-tab"
              data-bs-toggle="tab"
              data-bs-target="#home-tab-pane"
              type="button"
              role="tab"
              aria-controls="home-tab-pane"
              aria-selected="true"
            >
              Single
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="profile-tab"
              data-bs-toggle="tab"
              data-bs-target="#profile-tab-pane"
              type="button"
              role="tab"
              aria-controls="profile-tab-pane"
              aria-selected="false"
            >
              Double
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="contact-tab"
              data-bs-toggle="tab"
              data-bs-target="#contact-tab-pane"
              type="button"
              role="tab"
              aria-controls="contact-tab-pane"
              aria-selected="false"
            >
              Deluxe
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="super-tab"
              data-bs-toggle="tab"
              data-bs-target="#super-tab-pane"
              type="button"
              role="tab"
              aria-controls="super-tab-pane"
              aria-selected="false"
            >
              Super Deluxe
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="vip-tab"
              data-bs-toggle="tab"
              data-bs-target="#vip-tab-pane"
              type="button"
              role="tab"
              aria-controls="vip-tab-pane"
              aria-selected="false"
            >
              VIP
            </button>
          </li>
        </ul>
        <div className="tab-content" id="myTabContent">
          <div
            className="tab-pane fade show active"
            id="home-tab-pane"
            role="tabpanel"
            aria-labelledby="home-tab"
            tabIndex="0"
          >
            <div className="row">
              {double1.map((val, ind) => (
                <div className="col-lg-4 my-3">
                  <div className="card" key={ind}>
                    <img
                      className="main-image"
                      src={val.room_photos[0]}
                      alt="Main"
                    />

                    <div className="card-body">
                      <h5 className="card-title">Category: {val.category}</h5>
                      <label>
                        <strong>Room NO:</strong> {val.room_id}
                      </label>
                      <br />
                      <label>
                        <strong>Price:</strong> {val.price}
                      </label>
                      <br />
                      <label>
                        <StarRating rating={val.rating} />
                      </label>
                      <br />
                      <label>
                        <strong>Offer:</strong> {val.room_offer}
                      </label>
                      <br />
                      <label>
                        <strong>Service:</strong> {val.room_service}
                      </label>
                      <br />
                      
                        <button
                          className="btn btn-dark my-2"
                          onClick={() => ViewDetails(val.room_id, ind)}
                        >
                          View More Details
                        </button>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="profile-tab-pane"
            role="tabpanel"
            aria-labelledby="profile-tab"
            tabIndex="0"
          >
            <div className="row">
               {double2.map((val, ind) => (
                <div className="col-lg-4 my-3">
                  <div className="card" key={ind}>
                    <img
                      className="main-image"
                      src={val.room_photos[0]}
                      alt="Main"
                    />

                    <div className="card-body">
                      <h5 className="card-title">Category: {val.category}</h5>
                      <label>
                        <strong>Room NO:</strong> {val.room_id}
                      </label>
                      <br />
                      <label>
                        <strong>Price:</strong> {val.price}
                      </label>
                      <br />
                      <label>
                        <StarRating rating={val.rating} />
                      </label>
                      <br />
                      <label>
                        <strong>Offer:</strong> {val.room_offer}
                      </label>
                      <br />
                      <label>
                        <strong>Service:</strong> {val.room_service}
                      </label>
                      <br />
                      
                        <button
                          className="btn btn-dark my-2"
                          onClick={() => ViewDetails(val.room_id, ind)}
                        >
                          View More Details
                        </button>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="contact-tab-pane"
            role="tabpanel"
            aria-labelledby="contact-tab"
            tabIndex="0"
          >
            <div className="row">
              {double3.map((val, ind) => (
                <div className="col-lg-4 my-3">
                  <div className="card" key={ind}>
                    <img
                      className="main-image"
                      src={val.room_photos[0]}
                      alt="Main"
                    />

                    <div className="card-body">
                      <h5 className="card-title">Category: {val.category}</h5>
                      <label>
                        <strong>Room NO:</strong> {val.room_id}
                      </label>
                      <br />
                      <label>
                        <strong>Price:</strong> {val.price}
                      </label>
                      <br />
                      <label>
                        <StarRating rating={val.rating} />
                      </label>
                      <br />
                      <label>
                        <strong>Offer:</strong> {val.room_offer}
                      </label>
                      <br />
                      <label>
                        <strong>Service:</strong> {val.room_service}
                      </label>
                      <br />
                      
                        <button
                          className="btn btn-dark my-2"
                          onClick={() => ViewDetails(val.room_id, ind)}
                        >
                          View More Details
                        </button>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="tab-pane fade"
            id="super-tab-pane"
            role="tabpanel"
            aria-labelledby="super-tab"
            tabIndex="0"
          >
            <div className="row">
              {double4.map((val, ind) => (
                <div className="col-lg-4 my-3">
                  <div className="card" key={ind}>
                    <img
                      className="main-image"
                      src={val.room_photos[0]}
                      alt="Main"
                    />

                    <div className="card-body">
                      <h5 className="card-title">Category: {val.category}</h5>
                      <label>
                        <strong>Room NO:</strong> {val.room_id}
                      </label>
                      <br />
                      <label>
                        <strong>Price:</strong> {val.price}
                      </label>
                      <br />
                      <label>
                        <StarRating rating={val.rating} />
                      </label>
                      <br />
                      <label>
                        <strong>Offer:</strong> {val.room_offer}
                      </label>
                      <br />
                      <label>
                        <strong>Service:</strong> {val.room_service}
                      </label>
                      <br />
                      
                        <button
                          className="btn btn-dark my-2"
                          onClick={() => ViewDetails(val.room_id, ind)}
                        >
                          View More Details
                        </button>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="vip-tab-pane"
            role="tabpanel"
            aria-labelledby="vip-tab"
            tabIndex="0"
          >
            <div className="row">
             {double5.map((val, ind) => (
                <div className="col-lg-4 my-3">
                  <div className="card" key={ind}>
                    <img
                      className="main-image"
                      src={val.room_photos[0]}
                      alt="Main"
                    />

                    <div className="card-body">
                      <h5 className="card-title">Category: {val.category}</h5>
                      <label>
                        <strong>Room NO:</strong> {val.room_id}
                      </label>
                      <br />
                      <label>
                        <strong>Price:</strong> {val.price}
                      </label>
                      <br />
                      <label>
                        <StarRating rating={val.rating} />
                      </label>
                      <br />
                      <label>
                        <strong>Offer:</strong> {val.room_offer}
                      </label>
                      <br />
                      <label>
                        <strong>Service:</strong> {val.room_service}
                      </label>
                      <br />
                      
                        <button
                          className="btn btn-dark my-2"
                          onClick={() => ViewDetails(val.room_id, ind)}
                        >
                          View More Details
                        </button>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* nav tap  end */}
      </div>
    </div>
  );
}
