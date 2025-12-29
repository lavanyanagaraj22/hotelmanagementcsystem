import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CreateJar } from "./Share"; // Make sure it matches the name in Share.jsx

export default function Cards() {
  const datass = useContext(CreateJar); // get { api }
  const { api, StarRating, single } = datass;
  const [book, setBook] = useState([]);
  const [mainArr, setMainArr] = useState([]);
  const [single1, setSingle] = useState([]);
  const [double1, setDouble] = useState([]);
  const [deluxe1, setDeluxe] = useState([]);
  const [super1, setSuperDe] = useState([]);
  const [vip1, setVip] = useState([]);
  const nav = useNavigate();


  useEffect(() => {
    let local = localStorage.getItem("reserved");
    let pass = JSON.parse(local);
    let local1 = localStorage.getItem("Rooms");
    let pass1 = JSON.parse(local1);
    setBook(pass);
    setMainArr(pass1);
  }, []);
  const Vacate_room = (ind) => {
    let room_v = book.splice(ind, 1);
    mainArr.push(room_v);

    const mainArr1 = mainArr.flat();
    mainArr1.sort((a, b) => a.room_id.localeCompare(b.room_id));
    console.log(mainArr1);

    localStorage.setItem("reserved", JSON.stringify(book));
    localStorage.setItem("Rooms", JSON.stringify(mainArr1));
    alert("Vacate Successfully");
    nav("/");
  };

  if (book.length == 0) {
    return (
      <div className="container-fluid">
        <div className="container text-center p-5 shadow border rounded ">
          <h1>Nothing Booked</h1>
          You want to book room <Link to="/cards">clike here</Link>
        </div>
      </div>
    );
  } else {
    const single1 = book.filter((x) => x.category === "Single");
    const double1 = book.filter((x) => x.category === "Double");
    const deluxe1 = book.filter((x) => x.category === "Deluxe");
    const super1 = book.filter((x) => x.category === "Super Deluxe");
    const vip1 = book.filter((x) => x.category === "VIP ROOM");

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
                {single1.length > 0
                  ? single1.map((val, ind) => (
                    <div className="col-lg-6">
                      <div className="card m-1" key={ind}>
                        <div className="row align-items-center">
                          <div className="col-lg-6 " style={{ width: "" }}>
                            <div className="container">
                              <img
                                className="main-image"
                                src={val.room_photos[0]}
                                alt="Main"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="card-body">
                              <h5 className="card-title">
                                Category: {val.category}
                              </h5>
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

                              { }
                              <button
                                className="btn btn-dark my-2"
                                onClick={() => Vacate_room(ind)}
                              >
                                Vacate Room
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  : <p>No Rooms Booked </p>}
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
                {double1.length > 0
                  ? double1.map((val, ind) => (
                    <div className="col-lg-6">
                      <div className="card m-1" key={ind}>
                        <div className="row align-items-center">
                          <div className="col-lg-6 " style={{ width: "" }}>
                            <div className="container">
                              <img
                                className="main-image"
                                src={val.room_photos[0]}
                                alt="Main"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="card-body">
                              <h5 className="card-title">
                                Category: {val.category}
                              </h5>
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

                              { }
                              <button
                                className="btn btn-dark my-2"
                                onClick={() => Vacate_room(ind)}
                              >
                                Vacate Room
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  : <p>No Rooms Booked </p>}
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
                {deluxe1.length > 0
                  ? deluxe1.map((val, ind) => (
                    <div className="col-lg-6">
                      <div className="card m-1" key={ind}>
                        <div className="row align-items-center">
                          <div className="col-lg-6 " style={{ width: "" }}>
                            <div className="container">
                              <img
                                className="main-image"
                                src={val.room_photos[0]}
                                alt="Main"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="card-body">
                              <h5 className="card-title">
                                Category: {val.category}
                              </h5>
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

                              { }
                              <button
                                className="btn btn-dark my-2"
                                onClick={() => Vacate_room(ind)}
                              >
                                Vacate Room
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  : <p>No Rooms Booked </p>}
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
                {super1.length > 0
                  ? super1.map((val, ind) => (
                    <div className="col-lg-6">
                      <div className="card m-1" key={ind}>
                        <div className="row align-items-center">
                          <div className="col-lg-6 " style={{ width: "" }}>
                            <div className="container">
                              <img
                                className="main-image"
                                src={val.room_photos[0]}
                                alt="Main"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="card-body">
                              <h5 className="card-title">
                                Category: {val.category}
                              </h5>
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

                              { }
                              <button
                                className="btn btn-dark my-2"
                                onClick={() => Vacate_room(ind)}
                              >
                                Vacate Room
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  : <p>No Rooms Booked </p>}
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
                {vip1.length > 0
                  ? vip1.map((val, ind) => (
                    <div className="col-lg-6">
                      <div className="card m-1" key={ind}>
                        <div className="row align-items-center">
                          <div className="col-lg-6 " style={{ width: "" }}>
                            <div className="container">
                              <img
                                className="main-image"
                                src={val.room_photos[0]}
                                alt="Main"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="card-body">
                              <h5 className="card-title">
                                Category: {val.category}
                              </h5>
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

                              { }
                              <button
                                className="btn btn-dark my-2"
                                onClick={() => Vacate_room(ind)}
                              >
                                Vacate Room
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  : <p>No Rooms Booked </p>}
              </div>
            </div>
          </div>

          {/* nav tap  end */}
        </div>
      </div>
    );
  }
}
