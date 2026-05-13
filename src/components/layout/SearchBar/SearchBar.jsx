import React, { useState } from 'react';
import {  InputGroup, FormControl, Button, Dropdown, Row, Col, Card } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import "bootstrap-icons/font/bootstrap-icons.css";
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
  const [where, setWhere] = useState('');
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [tourType, setTourType] = useState('All tour');

  const handleSearch = () => {
    const payload = { where, startDate, endDate, tourType };
    if (onSearch) onSearch(payload);
    else console.log('Search:', payload);
  };

  const tourOptions = ['All tour', 'Adventure', 'Family', 'Couple', 'Budget'];

  return (
  
      <Card className="search-card shadow-sm rounded-4">
        <Card.Body className=" search-box">
      
            
            {/* WHERE */}
            <div className='search-location '>
              <InputGroup className="align-items-center search-field">
                <InputGroup.Text className="bg-light border-0">
                  <i className="bi bi-geo-alt"></i>
                </InputGroup.Text>
                <div className=''>
                    <span className="d-block text-start ms-3 fw-bold">Where </span>
                    <FormControl
                  placeholder=" Search destinations"
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                  className="border-0"
                />
                </div>
               
              </InputGroup>
              </div>
         

            {/* DATE RANGE */}
            <div className='date-range'>
              <InputGroup className="align-items-center search-field">
                <InputGroup.Text className="bg-light border-0">
                  <i className="bi bi-calendar-date"></i>
                </InputGroup.Text>

                <div>
                <div className=''>
                    <span className="d-block text-start ms-2 fw-bold">When </span>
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
              </InputGroup>
              
            </div>

            {/* TOUR TYPE */}
            <div className='tour-type'>
              <InputGroup className="align-items-center search-field">
                <InputGroup.Text className="bg-light border-0">
                  <i className="bi bi-flag"></i>
                </InputGroup.Text>
                <div className=''>
                    <span className="d-block text-start ms-2 fw-bold">Tour Type </span>
                <Dropdown onSelect={(key) => setTourType(key)}>
                  <Dropdown.Toggle variant="light" className="border-0 text-start">
                    {tourType}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    {tourOptions.map((t) => (
                      <Dropdown.Item key={t} eventKey={t}>
                        {t}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
                </div>
              </InputGroup>          
            </div>
            
        </Card.Body>
          {/* SEARCH BUTTON */}
          <div className='search-button'>
              <Button className="search-btn rounded-3 " onClick={handleSearch}>
                <i className="bi bi-search"></i>
                <span className="d-none d-md-inline ms-2">Search</span>
              </Button>
            </div>
      </Card>

  );
}
