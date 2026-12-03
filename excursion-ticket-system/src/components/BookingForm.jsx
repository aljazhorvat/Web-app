
function BookingForm() {
  return (
    <form className="booking-form">
            <h3>Excursion details</h3>
            <div className="form-section">
                <h4>Payment</h4>
                <div className="form-grid">
                        <span>Payment status : </span><label htmlFor="payment-status">
                            <select id="payment-status" defaultValue="unpaid" required>
                                <option value="paid">Paid</option>
                                <option value="partially-paid">Partially paid</option>
                                <option value="unpaid">Unpaid</option>
                            </select>
                        </label>
                        <div className="form-group">
                            <label htmlFor="total-price">
                                Total price : 
                            </label>
                            <input
                                type="number"
                                id="total-price"
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                                required
                            />
                            <span>€</span>
                        </div>    

                        <div className="form-group">
                            <label htmlFor="deposit">
                                Deposit : 
                            </label>
                            <input
                                type="number"
                                id="deposit"
                                min="0"
                                step="0.01"
                                defaultValue="0"
                                
                            />
                            <span>€</span>
                        </div> 
                </div>
            </div>

            <div className="form-section">
                <h4>Customer</h4>

                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="customer-name">
                        Customer name :
                        </label>
                        <input
                        type="text"
                        id="customer-name"
                        required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="surname">
                        Customer surname :
                        </label>
                        <input
                        type="text"
                        id="surname"
                        required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="customer-email">
                        Customer email :
                        </label>
                        <input
                        type="email"
                        id="customer-email"
                        placeholder="customer@example.com"
                        />
                    </div>  

                    <div className="form-group">
                        <label htmlFor="customer-phone">
                        Customer phone :
                        </label>
                        <input
                        type="tel"
                        id="customer-phone"
                        placeholder="+1 234 567 890"
                        />
                    </div>  
                </div>
            </div>

            <div className="form-section">
                <h4>Activity</h4>     
                <div className="form-grid">
                    
                    <div className="form-group">
                        <label htmlFor="excursion">
                        Experience :
                        </label>
                        <select id="excursion" defaultValue="" required>
                        <option value="" disabled>
                            Select an experience
                        </option>
                        <option value="whale-watching">
                            Whale watching
                        </option>
                        <option value="boat-trip">
                            Boat trip
                        </option>
                        <option value="private-tour">
                            Private tour
                        </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">
                        Excursion date :
                        </label>
                        <input
                        type="date"
                        id="date"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="time">
                        Departure time :
                        </label>
                        <input
                        type="time"
                        id="time"
                        />
                    </div>


                    <div className="form-group">
                        <label htmlFor="participants">
                        Number of people : 
                        </label>
                        <input
                        type="number"
                        id="participants"
                        min="1"
                        defaultValue="1"
                        required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">
                        Location:
                        </label>
                        <input
                        type="text"
                        id="location"
                        placeholder="Enter location"
                        />
                    </div>
                </div>
            </div>

        <div className="form-section">
            <h3>Additional information</h3>

            <div className="form-group">
                <label htmlFor="notes">
                    Booking notes :
                </label>
                <textarea
                    id="notes"
                    placeholder=" Important information"
                    rows="3"
                />
            </div>
        </div>

        <div className="form-actions">
            <button type="reset" className="secondary-button">
            Clear form
            </button>

            <span className="spacer"></span>
            
            <button type="button" className="primary-button">
            Generate ticket
            </button>
        </div>

    </form>
  );
}

export default BookingForm;
