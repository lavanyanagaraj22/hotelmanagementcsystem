export default function Footer() {
  const sub_fun = (e) => {
    alert("thanks for Subcribing");
    // console.log(e.target.name)
    // e.target.value= " ";
    console.log(e.innerHTML);
    
  };

  return (
    <>
      <div className="container-fluid bg-dark text-light">
        <div className="row text-center align-items-center">
          <div className="col-lg-6 p-2 ">
            <p
              className=""
              style={{ fontSize: "50px", fontFamily: "sans-serif" }}
            >
              Join Our Newsletter
            </p>
          </div>
          <div className="col-lg-6 p-5 d-flex">
            <div className="row">
              <div className="col-lg-10">
<input
              type="text"
              placeholder="Enter your mail"
              className=" border border-warning rounded"
            />
              </div>
              <div className="col-lg-2">
                <button
              className="btn btn-warning"
              name="sub"
              onClick={(e) => sub_fun(e)}
            >
              Subcribe
            </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-3">
            <h2>Moonlit</h2>
            <p>
              Each room features plush bedding, high-quality linens, and a
              selection of ensure a restful night's sleep.
            </p>
          </div>
          <div className="col-lg-3">
            <h2>Quick Links</h2>
            <p>Room & Suites</p>
            <p>Dining</p>
            <p>Spa & Wellness</p>
            <p>Special Offers</p>
          </div>
          <div className="col-lg-3">
            <h2>Guest Service</h2>
            <p>Room & Suites</p>
            <p>Dining</p>
            <p>Spa & Wellness</p>
            <p>Special Offers</p>
          </div>
          <div className="col-lg-3">
            <h2>Contact US</h2>
            <p>+1029-09382938</p>
            <p>lavanya @gmail.com</p>
            <p>Toronata,Canada</p>
            {/* <p>Special Offers</p> */}
          </div>
        </div>
      </div>
    </>
  );
}
