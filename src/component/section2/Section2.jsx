import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SendIcon from "@mui/icons-material/Send";
import "swiper/css";
import "./Section2.css";
import seoul from "../../assets/seoul.png";
import tokyo from "../../assets/tokyo.png";
import rome from "../../assets/rome.png";
import london from "../../assets/london.png";
import paris from "../../assets/paris.png";
import usa from "../../assets/usa.png";
import { SlLike } from "react-icons/sl";
export const Section2 = () => {
  const Destinations = [
    {
      id: 1,
      name: "Seoul, South Korea",
      price: "$50,42k",
      image: seoul,
      period: "10 ",
    },
    {
      id: 2,
      name: "Tokyo, Japan",
      price: "$60,42k",
      image: tokyo,
      period: "12 ",
    },
    {
      id: 3,
      name: "Rome, Italy",
      price: "$70,42k",
      image: rome,
      period: "8 ",
    },
    {
      id: 4,
      name: "London, UK",
      price: "$80,42k",
      image: london,
      period: "14 ",
    },
    {
      id: 5,
      name: "Paris, France",
      price: "$90,42k",
      image: paris, // Placeholder image
      period: "7 ",
    },
    {
      id: 6,
      name: "New York, USA",
      price: "$100,42k",
      image: usa, // Placeholder image
      period: "5 ",
    },
  ];
  return (
    <div className="section2">
      <h1>Top Destinations</h1>
      <Swiper
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          600: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          900: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1200: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        }}
      >
        {Destinations.map((destination) => (
          <SwiperSlide key={destination.id}>
            <div className="destination">
              <img src={destination.image} alt={destination.name} />
              <div className="f">
                <h2>{destination.name}</h2>
                <p> {destination.price}</p>
              </div>
              <div className="ff">
                <button
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#034445ff",
                    padding: "0.5rem",
                  }}
                >
                  <SlLike fontSize={30} />
                </button>{" "}
                {destination.period} Days Trip
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
