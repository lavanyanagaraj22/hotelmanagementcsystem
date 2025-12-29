import { createContext, useEffect, useState } from "react";
import Cards from "./Cards";
import Card_detail from "./Card_details";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";

export const CreateJar = createContext();

function StarRating({ rating, maxStars = 5 }) {
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    stars.push(
      <span
        key={i}
        style={{ color: i <= rating ? "#ffc107" : "#e4e5e9", fontSize: "24px" }}
      >
        {i <= rating ? "★" : "☆"}
      </span>
    );
  }

  return <div>{stars}</div>;
}


export default function Share({ children }) {
  const [api, setApi] = useState([]);
  const [single, setSingle] = useState([]);
  const [double, setDouble] = useState([]);
  const [deluxe, setDeluxe] = useState([]);
  const [superDe, setSuperDe] = useState([]);
  const [vip, setVip] = useState([]);

  useEffect(() => {
    let local = localStorage.getItem("Rooms");

    if (!local) {
      fetch("/roomuiux.json")
        .then((res) => res.json())
        .then((rdata) => {
          setApi(rdata);


          let pass = Array.isArray(local) ? JSON.parse(local) : [];
          pass.push(rdata);
          if (Array.isArray(pass[0])) {
            pass = pass[0];
          }
          pass.sort((a, b) => a.room_id.localeCompare(b.room_id));
          localStorage.setItem("Rooms", JSON.stringify(pass));

        })
    } else {
      api.sort((a, b) => a.room_id.localeCompare(b.room_id));
      setApi(JSON.parse(local))
    }




    // const single= datass.api.filter((x) => x.category === "Double");
    // setSingle(rdata.filter((x) => x.category === "Single"));
    // setDouble(rdata.filter((x) => x.category === "Double"));
    // setDeluxe(rdata.filter((x) => x.category === "Deluxe"));
    // setSuperDe(rdata.filter((x) => x.category === "Super Deluxe"));
    // setVip(rdata.filter((x) => x.category === "VIP ROOM"));


  }, []);


  return (
    <CreateJar.Provider
      value={{ api, StarRating }}
    >
      {children}
    </CreateJar.Provider>
  );
}
