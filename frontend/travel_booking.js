const currentDate = document.querySelector('.current-date'),
      daysTag = document.querySelector('.days'),
      prevNextIcon = document.querySelectorAll('.months span'),
      timeTag = document.querySelector('.times'),
      dateLabel = document.querySelector('.date-label'),
      timeLabel = document.querySelector('.time-label'),
      totalHours = document.querySelector('.total-hours'),
      priceLabel = document.querySelector('.price-label'),
      countryCodeSel = document.getElementById('country-code');

// getting new date, current year and month
let date = new Date(),
currYear = date.getFullYear(),
currMonth = date.getMonth();

console.log(currYear, currMonth);

// data
const timeSlots = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
      months = ["January", "February", "March", "April", "May", "June", "July", 
                "August", "September", "October", "November", "December"],
      days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

let booked = [
  { id: "1", year: 2025, month: 0, date: 28, time: ["10:00", "11:00"], firstName: "Ria" },
  { id: "2", year: 2025, month: 0, date: 28, time: ["10:00"], firstName: "Bob" },
  { id: "3", year: 2025, month: 0, date: 29, time: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"], firstName: "Alice" },
  { id: "4", year: 2025, month: 0, date: 29, time: ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"], firstName: "Sophia"} 
];

let time = [];

// returns array of reservations that match the date
function getReservationsForDate(year, month, day) {
  return booked.filter(r => Number(r.year) === Number(year) &&
                            Number(r.month) === Number(month) &&
                            Number(r.date) === Number(day));
}

// returns new Set for reserved time set
function getReservedTimeSet(year, month, day) {
  const res = getReservationsForDate(year, month, day);
  const reservedTime = new Set();
  res.forEach(r => {
    if (Array.isArray(r.time)) {
      r.time.forEach(t => reservedTime.add(t));
    }
  });
  return reservedTime;
}

// true if every slot in timeSlots is reserved for the date
function isFullyBooked(year, month, day) {
  const reservedSet = getReservedTimeSet(year, month, day);
  return reservedSet.size >= timeSlots.length;
}

// returns array of available times (timeSlots minus reserved)
function getAvailableTimes(year, month, day) {
  const reservedSet = getReservedTimeSet(year, month, day);
  return timeSlots.filter(t => !reservedSet.has(t));
}

const isPassed = (year, month, day) => {
    const today = new Date();
    const compareDate = new Date(year, month, day);

    if (compareDate.toDateString() === today.toDateString()) {
        return 'today';
    } else if (compareDate < today) {
        return 'passed';
    } else {
        return '';
    }
}

const renderCalendar = () => {
    let firstDayOfMonth = new Date(currYear, currMonth, 1).getDay(),
    lastDateOfMonth = new Date(currYear, currMonth + 1, 0).getDate(),
    lastDayOfMonth = new Date(currYear, currMonth + 1, lastDateOfMonth).getDay(),
    lastDateOfLastMonth = new Date(currYear, currMonth, 0).getDate(),
    liTag = '';

    for (let i = firstDayOfMonth; i > 0; i--) {
        liTag += `<li class="inactive">${lastDateOfLastMonth - i + 1}</li>`;
    }

    for (let i = 1; i <= lastDateOfMonth; i++) {
        let isToday = (i === date.getDate() && currMonth === new Date().getMonth()
                        && currYear === new Date().getFullYear()) ? "active" : "";

        let fully = isFullyBooked(currYear, currMonth, i);
        let reservedSet = getReservedTimeSet(currYear, currMonth, i);
        let partly = (!fully && reservedSet.size > 0);
        let bookedClass = fully ? "inactive" : "";
        let partialClass = partly ? "partly-booked" : "";
        let passedClass = isPassed(currYear, currMonth, i) === "passed" ? "inactive" : "";

        liTag += `<li class="${isToday} ${bookedClass} ${partialClass} ${passedClass}" data-date="${i}">${i}</li>`;
    }

    for (let i = lastDayOfMonth; i < 6; i++) {
        liTag += `<li class="inactive">${i - lastDayOfMonth + 1}</li>`;
    }

    if (currentDate) currentDate.innerText = `${months[currMonth]} ${currYear}`;
    if (daysTag) daysTag.innerHTML = liTag;
}
renderCalendar();

prevNextIcon.forEach((icon) => {
    icon.addEventListener("click", () => {
        currMonth = icon.id === "prev" ? currMonth - 1 : currMonth + 1;

        if(currMonth < 0 || currMonth > 11) {
            date = new Date(currYear, currMonth); 
            currYear = date.getFullYear();
            currMonth = date.getMonth();
        } else {
            date = new Date();
        }
        renderCalendar();
    });
});

function renderTime(selectedYear, selectedMonth, selectedDate) {
  const reservations = getReservationsForDate(selectedYear, selectedMonth, selectedDate);
    
  const bookedTimes = new Set();
  reservations.forEach(r => {
    if (Array.isArray(r.time)) {
      r.time.forEach(t => bookedTimes.add(t));
    } else {
      bookedTimes.add(r.time);
    }
  });

  console.log(bookedTimes);

  let liTag = '';
  for (const str of timeSlots) {
    const isBooked = bookedTimes.has(str);
    liTag += `<li class="timeline ${isBooked ? "booked" : ""}" data-time="${str}">${str}</li>`;
  }

  if (timeTag) timeTag.innerHTML = liTag;
}

function formatTimeRanges(times) {
  const sorted = times.slice().sort((a, b) => parseInt(a.replace(':','')) - parseInt(b.replace(':','')));
  const result = [];
  let start = sorted[0];

  for (let i = 1; i <= sorted.length; i++) {
    const prev = sorted[i - 1];
    const curr = sorted[i];

    if (!curr || parseInt(curr.replace(':','')) !== parseInt(prev.replace(':','')) + 100) {
      result.push(start === prev ? start : `${start} - ${prev}`);
      start = curr;
    }
  }

  return result.join(', ');
}

function renderCountryCode() {
  if (!countryCodeSel || typeof countryPhoneCodes === 'undefined') {
    console.warn('Country code selector or data not found');
    return;
  }
  
  countryPhoneCodes.forEach((country) => {
    const option = document.createElement("option");
    option.value = country.code;
    option.textContent = `${country.code} ${country.name}`;
    countryCodeSel.appendChild(option);
  });
}
renderCountryCode();

// Days click handler
if (daysTag) {
  daysTag.addEventListener("click", (e) => {
    if (e.target.tagName === "LI" && !e.target.classList.contains("inactive")) {
      document.querySelectorAll('.days li').forEach(li => li.classList.remove("clicked"));
      
      e.target.classList.add("clicked");
      
      let dateNum = Number(e.target.textContent.trim()),
          dayNum = new Date(currYear, currMonth, dateNum).getDay();
      
      console.log(dateNum, dayNum);

      // NULL CHECK: Only update if element exists
      if (dateLabel) {
        dateLabel.textContent = `${currMonth + 1} . ${dateNum} ${days[dayNum]}`;
      }
      
      renderTime(currYear, currMonth, dateNum);
      
      // Store selected date in hidden input for form submission
      const bookingDateInput = document.getElementById("bookingDate");
      if (bookingDateInput) {
        bookingDateInput.value = `${currYear}-${String(currMonth+1).padStart(2,"0")}-${String(dateNum).padStart(2,"0")}`;
      }
    }
  });
}

// Time slots click handler
if (timeTag) {
  timeTag.addEventListener("click", (e) => {
    if (e.target.tagName === "LI" && !e.target.classList.contains("booked")) {
      e.target.classList.toggle("clicked");
      const selectedTime = e.target.textContent.trim();

      if (e.target.classList.contains("clicked")) {
        if (!time.includes(selectedTime)) time.push(selectedTime);
      } else {
        time = time.filter(t => t !== selectedTime);
      }

      // NULL CHECK: Only update if element exists
      if (timeLabel) {
        timeLabel.textContent = time.length ? formatTimeRanges(time) : "";
      }
      
      console.log(time);

      // Store selected times in hidden input for form submission
      const bookingTimesInput = document.getElementById("bookingTimes");
      if (bookingTimesInput) {
        bookingTimesInput.value = JSON.stringify(time);
      }

      // Update price display
      if (time.length === 0) {
        if (totalHours) totalHours.textContent = '';
        if (priceLabel) priceLabel.textContent = '';
      } else {
        let hoursInNum = time.map((t) => parseInt(t.split(':')[0]));
        if (totalHours) totalHours.textContent = ` (${hoursInNum.length}h)`;
        if (priceLabel) priceLabel.textContent = `Total: $${hoursInNum.length * 120} ($120 / h)`;
      }
    }
  });
}