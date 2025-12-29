import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CreateJar } from "./Share";
import pic1 from '../component/images/img7.jpg'

export default function Booking() {
  const context = useContext(CreateJar);
  const nav = useNavigate();
  const [reserve, setReserve] = useState([]);
  const [pay, setPay] = useState("")
  const [showModal, setShowModal] = useState(false);
  const [showModal1, setShowModal1] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [showModal3, setShowModal3] = useState(false);
   const [formData, setFormData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
    bank: ""
  });


  const { id } = useParams();
  const location = useLocation();
  const { days, usd, inr, room } = location.state || {};


  useEffect(() => {

    document.body.classList.remove("modal-open");
    document.body.style.overflow = "auto";
    const backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) backdrop.remove();
  }, []);

  if (!room) return <p>No booking data found.</p>;

  let ind = context.api.findIndex((x) => x.room_id === id);

 
 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e,room) => {
    e.preventDefault();
    localStorage.setItem("Rooms", JSON.stringify(context.api));

    let booked = context.api.splice(ind, 1);
    console.log("book", booked);

    let local = localStorage.getItem("reserved");
    let pass = local ? JSON.parse(local) : [];
    pass.push(booked);

    if (Array.isArray(pass[0])) {
      pass = pass[0];

    }
    pass = pass.flat();
    context.api.sort((a, b) => a.room_id.localeCompare(b.room_id));
    pass.sort((a, b) => a.room_id.localeCompare(b.room_id));
    localStorage.setItem("reserved", JSON.stringify(pass));
    localStorage.setItem("Rooms", JSON.stringify(context.api));
    // alert("Booked Successfully");

    nav("/success");

  //  setShowModal3(true)
  }
  

  const finalBooking = () => {
    setShowModal(true);

  };

  

  const payment = (e) => {
    e.preventDefault()
    if (pay == "Qrcode") {
      console.log("Qrcode");
      setShowModal1(true);
      setShowModal2(false);


    }
    else {
      console.log("netbank");
      setShowModal2(true);
      setShowModal1(false);


    }
    // if()

    // console.log("Netbanking");  

  }

  return (
    <>
      <div className="container-fluid">
        <div className="container p-5">
          <h2 className="p-3 text-center">
            Confirm your Booking- Room ID {id}
          </h2>
          <div className=" border rounded p-3 text-center">
            <p>
              <strong>Category:</strong> {room.category}
            </p>
            <p>
              <strong>Days Booked:</strong> {days}
            </p>
            <p>
              <strong>Total Price (USD):</strong> ${usd.toFixed(2)}
            </p>
            <p>
              <strong>Total Price (INR):</strong> ₹{inr.toFixed(2)}
            </p>
            <button className="btn btn-dark" onClick={() => finalBooking()}>
              Reserve your Room
            </button>
          </div>
        </div>
      </div>
      {
        showModal && (
          <div className="container">
            <form onSubmit={(e) => payment(e)}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input required type="text" className="form-control" id="exampleInputname" aria-describedby="name" />
                <label className="form-label">Email address</label>
                <input required type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                {/* <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div> */}
              </div>
              <div className="mb-3">
                <label className="form-label">Contact No</label>
                <input required type="number" className="form-control" id="exampleInputPassword1" />
              </div>

              <div className="mb-3">
                <label className="form-label">Payment Method</label>
                <select className="form-select" aria-label="Default select example" value={pay} onChange={(e) => setPay(e.target.value)}>
                  <option value="Netbank" >NetBanking</option>
                  <option value="Qrcode" >Pay via QR code</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          </div>


        )
      }
      {
        showModal1 && (
          <div className="container text-center">

            <div className="p-1">
              <h4>Scan QR code </h4>
              <img src={pic1} alt="vg" className="img-fluid " />
              {/* <p>ksadsfd</p> */}
              
            </div>
            <button className="btn btn-success  my-3" onClick={handleSubmit}>Pay Now</button>
          </div>
        )
      }
      {
        showModal2 && (
         <div className="container mt-4">
      <h3 className="mb-3">Card / Net Banking Details</h3>
      <form onSubmit={(e)=>handleSubmit(e,room)} className="row g-3">
        {/* Card Number */}
        <div className="col-md-6">
          <label className="form-label">Card Number</label>
          <input
            type="text"
            name="cardNumber"
            maxLength="16"
            className="form-control"
            value={formData.cardNumber}
            onChange={handleChange}
            required
          />
        </div>

        {/* Card Holder Name */}
        <div className="col-md-6">
          <label className="form-label">Card Holder Name</label>
          <input
            type="text"
            name="cardHolder"
            className="form-control"
            value={formData.cardHolder}
            onChange={handleChange}
            required
          />
        </div>

        {/* Expiry Date */}
        <div className="col-md-4">
          <label className="form-label">Expiry Date</label>
          <input
            type="month"
            name="expiry"
            className="form-control"
            value={formData.expiry}
            onChange={handleChange}
            required
          />
        </div>

        {/* CVV */}
        <div className="col-md-2">
          <label className="form-label">CVV</label>
          <input
            type="password"
            name="cvv"
            maxLength="3"
            className="form-control"
            value={formData.cvv}
            onChange={handleChange}
            required
          />
        </div>

        {/* Bank Selection */}
        <div className="col-md-6">
          <label className="form-label">Select Bank</label>
          <select
            name="bank"
            className="form-select"
            value={formData.bank}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Bank --</option>
            <option value="ICICI">ICICI Bank</option>
            <option value="SBI">State Bank of India</option>
            <option value="HDFC">HDFC Bank</option>
            <option value="Axis">Axis Bank</option>
          </select>
        </div>

        {/* Submit */}
        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            Proceed to Pay
          </button>
        </div>
      </form>
    </div>
        )
      }

     
    </>
  );
}
