
import "./index.scss";
import login from "../../assets/login.png";
import Header from "../../components/Header/index";
import { useState } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import { format } from "date-fns";

export default function Stellar() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  // City + Country data
  const data = [
    { country: "Azerbaijan", city: "Baku" },
    { country: "Azerbaijan", city: "Ganja" },
    { country: "Turkey", city: "Istanbul" },
    { country: "Turkey", city: "Ankara" },
    { country: "France", city: "Paris" },
    { country: "France", city: "Lyon" },
  ];

  const options = data.map((item) => ({
    value: `${item.city}, ${item.country}`,
    label: `${item.city}, ${item.country}`,
  }));

  return (
    <div className="login-section">
      <Header />
      <div id="stellar" className="login-background">
        <img src={login} alt="background" className="bg-img" />
        <div className="login-content">
          <p className="login-title">
            Discover the <br /> furthest
          </p>
       

          <div className="location-search">
            {/* City selector */}
            
            <Select
              options={options}
              value={selectedCity}
              onChange={setSelectedCity}
            
              placeholder="Search for a place or activity"
              isClearable
              styles={{
                control: (base) => ({
                  ...base,
                  borderRadius: "8px",
                  borderColor: "#ccc",
                  boxShadow: "none",
                  "&:hover": { borderColor: "#888" },
                }),
                menu: (base) => ({
                  ...base,
                  borderRadius: "8px",
                }),
              }}
            />
            

            {/* Date picker */}
            
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              placeholderText="Select Dates"
              dateFormat="dd/MM/yyyy"
              isClearable
              className="date-picker-input"
              popperPlacement="bottom " 
            />
         
          </div>
        </div>
      </div>
    </div>
  );
}
