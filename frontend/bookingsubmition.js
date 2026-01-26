document.getElementById("booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const bookingDate = document.getElementById("bookingDate")?.value;
  const bookingTimes = document.getElementById("bookingTimes")?.value;

  const name = document.getElementById("name")?.value;
  const email = document.getElementById("email")?.value;
  const countryCode = document.getElementById("country-code")?.value;
  const phoneNum = document.getElementById("phoneNum")?.value;
  const message = document.getElementById("message")?.value;

  const responseMsg = document.getElementById("response");

  if (!responseMsg) {
    console.error("Response message element not found!");
    return;
  }

  // Validate date/time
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
  if (!name?.trim() || !email?.trim()) {
    responseMsg.textContent = "Please enter your name and email.";
    responseMsg.style.color = "red";
    return;
  }

  if (!countryCode || !phoneNum?.trim()) {
    responseMsg.textContent = "Please select a country code and enter phone number.";
    responseMsg.style.color = "red";
    return;
  }

  // CRITICAL FIX: Detect environment correctly
  const hostname = window.location.hostname;
  const isLocalhost = hostname === "localhost" || 
                      hostname === "127.0.0.1" || 
                      hostname === "";

  // Use Render URL for production, localhost for local development
  const apiURL = isLocalhost
    ? "http://localhost:5000/booking"
    : "https://travelrecommendation-tl40.onrender.com/booking";

  console.log('Current hostname:', hostname);
  console.log('Is localhost?', isLocalhost);
  console.log('API URL:', apiURL);

  try {
    const res = await fetch(apiURL, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json"
      },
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
      
      // Reset hidden fields
      const bookingDateEl = document.getElementById("bookingDate");
      const bookingTimesEl = document.getElementById("bookingTimes");
      if (bookingDateEl) bookingDateEl.value = "";
      if (bookingTimesEl) bookingTimesEl.value = "";
      
      // Clear visual selections
      document.querySelectorAll('.days li.clicked')?.forEach(el => el.classList.remove('clicked'));
      document.querySelectorAll('.timeline.clicked')?.forEach(el => el.classList.remove('clicked'));
      
      // Clear price display
      const dateLabel = document.querySelector('.date-label');
      const timeLabel = document.querySelector('.time-label');
      const totalHours = document.querySelector('.total-hours');
      const priceLabel = document.querySelector('.price-label');
      
      if (dateLabel) dateLabel.textContent = '';
      if (timeLabel) timeLabel.textContent = '';
      if (totalHours) totalHours.textContent = '';
      if (priceLabel) priceLabel.textContent = '';
      
      // Clear time array
      if (typeof time !== 'undefined') {
        time = [];
      }
      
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