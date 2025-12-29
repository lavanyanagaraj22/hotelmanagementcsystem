import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Home from "../src/component/Home.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Share from "./component/Share.jsx";
import Card_detail from "./component/Card_details";
import Cards from "./component/Cards.jsx";
// import New from '../src/component/new.jsx'
// import Carousel from '../src/component/carousel.jsx'
import Footer from '../src/component/Footer.jsx'
import Booking from '../src/component/Booking.jsx'
import Show from '../src/component/Showcon.jsx'
import Vacate from '../src/component/Vacate.jsx'
import Success from "./component/success.jsx";



function App() {
  return (

    <>
    {/* <Show/>  */}
  {/* <Footer/> */}
    {/* <Carousel/> */}
      <BrowserRouter>
      <Routes>
        <Route path="/cards" element={[<Cards />,<Footer/>]} />
        <Route path="/card_de/:id" element={[<Card_detail />,<Footer/>]} />
        <Route path="/"element={[<Home/>,<Footer/>]}/>
        <Route path="/book/:id"element={[<Booking/>,<Footer/>]}/>
        <Route path="/vacate"element={[<Vacate/>,<Footer/>]}/>
        <Route path="/success" element={[<Success/>,<Footer/>]}/>
      </Routes>
    </BrowserRouter>
     </>
  );
}

export default App;


