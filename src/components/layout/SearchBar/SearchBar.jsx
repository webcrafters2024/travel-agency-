import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function SearchBar({ onSearch }) {

  const [where, setWhere] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [tourType, setTourType] = useState("All tour");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSearch = () => {
    const payload = { where, startDate, endDate, tourType };
    if (onSearch) onSearch(payload);
    else console.log("Search:", payload);
  };

  const tourOptions = ["All tour", "Adventure", "Family", "Couple", "Budget"];

  return (
    <div className="card search-card shadow-sm rounded-4">
      <div className="card-body search-box">
        {/* WHERE */}
        <div className="search-location">
          <div className="input-group align-items-center search-field">
            <span className="input-group-text bg-light border-0">
              <i className="bi bi-geo-alt"></i>
            </span>
            <div>
              <span className="d-block text-start ms-3 fw-bold">Where</span>
              <input
                type="text"
                placeholder="Search destinations"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
                className="form-control border-0"
                list="destinations"
              />
              <datalist id="destinations">
                <option value="Goa" />
                <option value="Manali" />
                <option value="Kerala" />
                <option value="Rajasthan" />
                <option value="Shimla" />
                <option value="Dehradun" />
                <option value="Ooty" />
                <option value="Ladakh" />
              </datalist>
            </div>
          </div>
        </div>

        {/* DATE RANGE */}
        <div className="date-range">
          <div className="input-group align-items-center search-field">
            <span className="input-group-text bg-light border-0">
              <i className="bi bi-calendar-date"></i>
            </span>
            <div>
              <span className="d-block text-start ms-2 fw-bold">When</span>
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={(update) => setDateRange(update)}
                isClearable
                placeholderText="Select dates"
                className="form-control border-0"
                popperPlacement="bottom-start"
                wrapperClassName="w-100"
                monthsShown={2}
                dateFormat="MMM dd"
              />
            </div>
          </div>
        </div>

        {/* TOUR TYPE */}
        <div className="tour-type">
          <div className="input-group align-items-center search-field">
            <span className="input-group-text bg-light border-0">
              <i className="bi bi-flag"></i>
            </span>
            <div>
              <span className="d-block text-start ms-2 fw-bold">Tour Type</span>
              <div className={`dropdown ${dropdownOpen ? "show" : ""}`}>
                <button
                  className="btn btn-light border-0 text-start dropdown-toggle"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {tourType}
                </button>
                <ul className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
                  {tourOptions.map((t) => (
                    <li key={t}>
                      <button
                        className="dropdown-item"
                        onClick={() => {
                          setTourType(t);
                          setDropdownOpen(false);
                        }}
                      >
                        {t}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH BUTTON */}
      <div className="search-button">
        <button className="btn search-btn rounded-3" onClick={handleSearch}>
          <i className="bi bi-search"></i>
          <span className="d-none d-md-inline ms-2">Search</span>
        </button>
      </div>
    </div>
  );
}
