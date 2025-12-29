import { useContext, useState } from "react";
import { useNavigate, useNavigation, useParams } from "react-router-dom";
import { CreateJar } from "./Share";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HiMiniCalendarDateRange } from "react-icons/hi2";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function Card_detail() {
  const nav = useNavigate();
  const { id } = useParams(); // get room_id from URL
  const context = useContext(CreateJar);
  const { api, StarRating } = context; // get { api } from context
  const [ind, setInd] = useState(0);
  const [date, setDate] = useState(new Date());
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [diff, setDiff] = useState(null);
  const [error, setError] = useState("");
  const [drop, setDrop] = useState(null);
  
  if (!context || !context.api) {
    return <p>Loading...</p>;
  }
  const Days = (date) => {
    if (startDate && date) {
      const start = new Date(startDate);
      const end = new Date(date);

      const diffTime = end - start;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
     

      setDiff(diffDays);
    
    } else {
      setDiff(null);
    }
  };

  const handleChange1 = (e) => {
    setDrop(e.target.value);
  };

  const roomData = context.api.find((item) => item.room_id === id);

  if (!roomData) {
    return <p>Room not found</p>;
  }
  function show_image(i) {
    setInd(i);
  }

  const Room_book = (roomId, e) => {
    e.preventDefault();

    const modalEl = document.getElementById("staticBackdrop");

    
    if (window.bootstrap && modalEl) {
      const modalInstance = window.bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();
    }

    
    document.body.classList.remove("modal-open");
    const backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) backdrop.remove();

    const value = roomData.price;
    // console.log("diff", diff);

    const number = parseFloat(value.replace("$", ""))*(diff+1);
    // setFinalAmt(number);
   

    const india = 86.5 * number;
    // setIndian(india);

    nav("/book/" + roomId, {
      state: {
        days: (diff + 1),
        usd: number,
        inr: india,
        room: roomData,
      },
    });
    // console.log("final$", finalAmt);
    // console.log("india", indian);
  };

  return (
    <>
      <div className="container-fluid">
        <div className="container mt-4 Room_img shadow rounded p-3">
          <div className="row">
            {/* <h1>Room Details</h1> */}
            <div className="col-lg-6">
              <img
                src={roomData.room_photos[ind]}
                alt="Room"
                className="h-75 w-75 mb-3"
              />
              <div className="row  show_img1">
                <div className="col-lg-9 d-flex justify-content-around">
                  {roomData.room_photos.map((v, i) => {
                    return (
                      <>
                        <img
                          key={v}
                          src={v}
                          alt="alt image"
                          className="img-fluid"
                          onClick={() => show_image(i)}
                        />
                      </>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <h3>Category: {roomData.category}</h3>
              <p>
                <strong>Room ID:</strong> {roomData.room_id}
              </p>
              <p>
                <strong>Room Description:</strong> {roomData.description}
              </p>

              <p>
                <strong>Price:</strong> {roomData.price}
              </p>
              <div>
                <strong>Rating:</strong> <StarRating rating={roomData.rating} />
              </div>
              <p>
                <strong>Offer:</strong> {roomData.room_offer}
              </p>
              <p>
                <strong>Service:</strong> {roomData.room_service}
              </p>
              <button
                type="button"
                className="btn btn-dark"
                data-bs-toggle="modal"
                data-bs-target="#staticBackdrop"
              >
                Book now
              </button>

              {/* <form onSubmit={(e) => Room_book(id,e)}> */}
              <div
                className="modal fade"
                id="staticBackdrop"
                data-bs-backdrop="static"
                data-bs-keyboard="false"
                tabIndex="-1"
                aria-labelledby="staticBackdropLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered modal-lg">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h1 className="modal-title fs-5" id="staticBackdropLabel">
                        Confirm Check In & Out date
                      </h1>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <form onSubmit={(e) => Room_book(id, e)}>
                      <div className="modal-body">
                        <label>Check-in:</label>
                        <DatePicker
                          selected={startDate}
                          onChange={(date) => setStartDate(date)}
                          minDate={new Date()}
                          className="form-control"
                          required
                        />

                        <label className="mt-2">Check-out:</label>
                        <DatePicker
                          selected={endDate}
                          onChange={(date) => {
                            setEndDate(date);
                            Days(date);
                          }}
                          minDate={startDate}
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="modal-footer">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          data-bs-dismiss="modal"
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Show Price
                        </button>
                      </div>
                    </form>

                    {/* <div className="modal-body">
                      <HiMiniCalendarDateRange className="fs-3" />
                      <div className="">
                        <DatePicker
                          selectsStart
                          selected={startDate}
                          onChange={(date) => setStartDate(date)}
                          startDate={startDate}
                          minDate={date}
                        />
                        {error && <div style={{ color: "red" }}>{error}</div>}
                      </div>

                      <div className="mx-1">
                        <DatePicker
                          selectsEnd
                          selected={endDate}
                          endDate={endDate}
                          startDate={startDate}
                          minDate={startDate}
                          onChange={(date) => {
                            setEndDate(date);
                            Days(date);
                          }}
                        />
                        {error && <div style={{ color: "red" }}>{error}</div>}
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        data-bs-dismiss="modal"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        // onClick={() => Room_book(id)}
                      >
                        Show Price
                      </button>
                    </div> */}
                  </div>
                </div>
              </div>
              {/* </form> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
