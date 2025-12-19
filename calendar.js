// calendar.js - Interactive calendar for Sisyphus Gym

document.addEventListener('DOMContentLoaded', function() {
    // ======================
    // INTERACTIVE CALENDAR
    // ======================
    
    // Only run if calendar elements exist on page
    if (!document.querySelector('.calendar-grid')) {
        return;
    }
    
    // DOM Elements
    const calendarGrid = document.querySelector('.calendar-grid');
    const currentMonthEl = document.getElementById('current-month');
    const prevBtn = document.getElementById('prev-month');
    const nextBtn = document.getElementById('next-month');
    const eventDetails = document.getElementById('event-details');
    const selectedEventEl = document.getElementById('selected-event');
    
    // Current date
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    
    // Fun events data (day of month -> event)
    const specialEvents = {
        1: "New Month, New Boulder!",
        4: "Boulder Polishing Workshop",
        8: "Towel Folding Competition",
        12: "Uphill Sprint Challenge",
        15: "Mid-Month Motivation Crisis Support Group",
        18: "Boulder Decorating Contest",
        22: "Sisyphus Storytime & Smoothies",
        25: "Almost There! Achievement Day",
        28: "Monthly Progress Reset Party",
        31: "Existential Dread Yoga"
    };
    
    // Day names
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Month names
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Full day names
    const dayNamesFull = [
        'Sunday', 'Monday', 'Tuesday', 'Wednesday', 
        'Thursday', 'Friday', 'Saturday'
    ];
    
    // Fun facts array
    const funFacts = [
        "Pro tip: If your boulder feels heavy, you're doing it right!",
        "Today's motivational quote: 'I think therefore I am... tired.'",
        "Remember: Every rep gets you closer to where you started!",
        "Fun fact: Our founder once pushed a boulder for 12 hours straight. It rolled back in 12 seconds.",
        "Today's challenge: Try to enjoy the process. We're still figuring out how.",
        "Did you know? The average member pushes their boulder 3.7 times before taking a break.",
        "Wisdom of the day: It's not about the destination, it's about the... wait, what were we doing again?"
    ];
    
    // Render the calendar
    function renderCalendar() {
        // Clear the grid
        calendarGrid.innerHTML = '';
        
        // Add day headers
        for (let i = 0; i < dayNames.length; i++) {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'day-header';
            dayHeader.textContent = dayNames[i];
            calendarGrid.appendChild(dayHeader);
        }
        
        // Get first day of month
        const firstDay = new Date(currentYear, currentMonth, 1);
        const startingDay = firstDay.getDay(); // 0 = Sunday
        
        // Get number of days in month
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        
        // Update month display
        currentMonthEl.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        
        // Add empty days for padding
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty-day';
            calendarGrid.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.dataset.day = day;
            
            // Check what day of the week it is
            const dayOfWeek = new Date(currentYear, currentMonth, day).getDay();
            
            // Day number
            const dayNumber = document.createElement('div');
            dayNumber.className = 'day-number';
            dayNumber.textContent = day;
            dayElement.appendChild(dayNumber);
            
            // Sunday is Rock Reset Day
            if (dayOfWeek === 0) {
                const sundayEvent = document.createElement('div');
                sundayEvent.className = 'event sunday';
                sundayEvent.textContent = 'Rock Reset Day';
                dayElement.appendChild(sundayEvent);
            }
            
            // Add special events
            if (specialEvents[day]) {
                const event = document.createElement('div');
                event.className = 'event other-event';
                event.textContent = specialEvents[day];
                dayElement.appendChild(event);
            }
            
            // Add some random fun events
            if (day % 7 === 3) {
                const funEvent = document.createElement('div');
                funEvent.className = 'event fun-event';
                funEvent.textContent = 'Boulder Bowling';
                dayElement.appendChild(funEvent);
            }
            
            // Add another fun event on some days
            if (day % 10 === 0) {
                const funEvent = document.createElement('div');
                funEvent.className = 'event fun-event';
                funEvent.textContent = 'Hill Climbing Race';
                dayElement.appendChild(funEvent);
            }
            
            // Add click event
            dayElement.addEventListener('click', function() {
                showEventDetails(day, dayOfWeek);
            });
            
            calendarGrid.appendChild(dayElement);
        }
    }
    
    // Show event details when a day is clicked
    function showEventDetails(day, dayOfWeek) {
        let eventText = '';
        
        // Sunday is always Rock Reset Day
        if (dayOfWeek === 0) {
            eventText = `<strong>${dayNamesFull[dayOfWeek]}, ${monthNames[currentMonth]} ${day}</strong><br>
                        <strong>Event: Rock Reset Day!</strong><br>
                        Time: All day<br>
                        Location: The Big Hill<br>
                        Description: Weekly tradition! Bring your boulder to the top of the hill and watch it roll back down. Repeat until you find meaning in the struggle.`;
        } 
        // Check for special event
        else if (specialEvents[day]) {
            eventText = `<strong>${dayNamesFull[dayOfWeek]}, ${monthNames[currentMonth]} ${day}</strong><br>
                        <strong>Event: ${specialEvents[day]}</strong><br>
                        Time: 6:00 PM<br>
                        Location: Main Gym<br>
                        Description: Join us for this special event! Free protein shake for participants.`;
        }
        // Regular day
        else {
            eventText = `<strong>${dayNamesFull[dayOfWeek]}, ${monthNames[currentMonth]} ${day}</strong><br>
                        <strong>Regular Gym Hours</strong><br>
                        Time: 24/7 (as always)<br>
                        Location: All locations<br>
                        Description: Another day, another boulder to push. Remember: The struggle itself toward the heights is enough to fill a person's heart.`;
        }
        
        // Add a random fun fact for empty days
        if (dayOfWeek !== 0 && !specialEvents[day]) {
            const randomFact = funFacts[day % funFacts.length];
            eventText += `<br><br><em>${randomFact}</em>`;
        }
        
        selectedEventEl.innerHTML = eventText;
        eventDetails.style.display = 'block';
        
        // Scroll to event details
        eventDetails.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Navigation functions
    function goToPreviousMonth() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
        eventDetails.style.display = 'none';
    }
    
    function goToNextMonth() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
        eventDetails.style.display = 'none';
    }
    
    // Event listeners for navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPreviousMonth);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextMonth);
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            goToPreviousMonth();
        } else if (event.key === 'ArrowRight') {
            goToNextMonth();
        }
    });
    
    // Initialize calendar
    renderCalendar();
});