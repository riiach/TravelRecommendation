document.getElementById("booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const bookingDate = document.getElementById("bookingDate").value;   // "YYYY-MM-DD"
  const bookingTimes = document.getElementById("bookingTimes").value; // JSON string like ["10:00","11:00"]

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const countryCode = document.getElementById("country-code").value;
  const phoneNum = document.getElementById("phoneNum").value;
  const message = document.getElementById("message").value;

  const responseMsg = document.getElementById("response");

  // Validate date/time picked from calendar
  if (!bookingDate) {
    responseMsg.textContent = "Please choose a date first.";
    responseMsg.style.color = "red";
    return;
  }

  let timesArr = [];
  try {
    timesArr = JSON.parse(bookingTimes || "[]");
  } catch {
    timesArr = [];
  }

  if (!timesArr.length) {
    responseMsg.textContent = "Please choose at least one time slot.";
    responseMsg.style.color = "red";
    return;
  }

  // Validate contact info
  if (!name.trim() || !email.trim()) {
    responseMsg.textContent = "Please enter your name and email.";
    responseMsg.style.color = "red";
    return;
  }

  if (!countryCode || !phoneNum.trim()) {
    responseMsg.textContent = "Please select a country code and enter phone number.";
    responseMsg.style.color = "red";
    return;
  }

  // Fixed API URL - was pointing to /contactus for localhost!
  const apiURL = 
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
        ? "http://localhost:5000/booking"
        : "https://travelrecommendation-tl40.onrender.com/booking"
    );

  console.log('Sending booking to:', apiURL); // Debug log

  try {
    const res = await fetch(apiURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingDate,
        bookingTimes: timesArr,
        name,
        email,
        countryCode,
        phoneNum,
        message,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      responseMsg.textContent = "Booking submitted successfully!";
      responseMsg.style.color = "#444444";
      
      // Clear the form
      e.target.reset();
      
      // Reset hidden fields and calendar selections
      document.getElementById("bookingDate").value = "";
      document.getElementById("bookingTimes").value = "";
      
      // Clear visual selections (if you have these elements)
      document.querySelectorAll('.days li.clicked').forEach(el => el.classList.remove('clicked'));
      document.querySelectorAll('.timeline.clicked').forEach(el => el.classList.remove('clicked'));
      
      // Clear price display
      const dateLabel = document.querySelector('.date-label');
      const timeLabel = document.querySelector('.time-label');
      const totalHours = document.querySelector('.total-hours');
      const priceLabel = document.querySelector('.price-label');
      
      if (dateLabel) dateLabel.textContent = '';
      if (timeLabel) timeLabel.textContent = '';
      if (totalHours) totalHours.textContent = '';
      if (priceLabel) priceLabel.textContent = '';
      
    } else {
      responseMsg.textContent = data.message || "Failed to submit booking. Please try again.";
      responseMsg.style.color = "red";
    }
  } catch (err) {
    console.error('Booking error:', err);
    responseMsg.textContent = "Network error. Please check your connection and try again.";
    responseMsg.style.color = "red";
  }
});