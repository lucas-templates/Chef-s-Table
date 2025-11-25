// Class Preview Videos
document.addEventListener('DOMContentLoaded', function() {
    // Initialize preview cards
    const previewCards = document.querySelectorAll('.preview-card');
    const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
    const videoModalTitle = document.getElementById('videoModalTitle');

    // Video data (in a real app, this would come from an API)
    const videoData = {
        1: {
            title: 'French Pastry Mastery - Preview',
            chef: 'Chef Pierre Dubois',
            description: 'Get a taste of our exclusive French pastry class'
        },
        2: {
            title: 'Modern Italian Cuisine - Preview',
            chef: 'Chef Marco Rossi',
            description: 'Experience contemporary Italian cooking techniques'
        },
        3: {
            title: 'Japanese Kaiseki - Preview',
            chef: 'Chef Yuki Tanaka',
            description: 'Discover the art of traditional Kaiseki cuisine'
        }
    };

    // Add click event to preview cards
    previewCards.forEach(card => {
        card.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video');
            const video = videoData[videoId];
            
            if (video) {
                videoModalTitle.textContent = video.title;
                videoModal.show();
            }
        });

        // Add hover effect
        card.addEventListener('mouseenter', function() {
            previewCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Interactive Scheduling
    initializeSchedule();
});

// Schedule Data
const scheduleData = [
    {
        id: 1,
        title: 'French Pastry Mastery',
        chef: 'Chef Pierre Dubois',
        date: '2025-01-15',
        time: '18:00',
        duration: '2 hours',
        students: 12,
        price: 299,
        cuisine: 'French'
    },
    {
        id: 2,
        title: 'Modern Italian Cuisine',
        chef: 'Chef Marco Rossi',
        date: '2025-01-17',
        time: '19:00',
        duration: '2.5 hours',
        students: 15,
        price: 349,
        cuisine: 'Italian'
    },
    {
        id: 3,
        title: 'Japanese Kaiseki',
        chef: 'Chef Yuki Tanaka',
        date: '2025-01-20',
        time: '17:00',
        duration: '3 hours',
        students: 10,
        price: 399,
        cuisine: 'Japanese'
    },
    {
        id: 4,
        title: 'French Pastry Mastery',
        chef: 'Chef Pierre Dubois',
        date: '2025-01-22',
        time: '18:00',
        duration: '2 hours',
        students: 12,
        price: 299,
        cuisine: 'French'
    },
    {
        id: 5,
        title: 'Modern Italian Cuisine',
        chef: 'Chef Marco Rossi',
        date: '2025-01-24',
        time: '19:00',
        duration: '2.5 hours',
        students: 15,
        price: 349,
        cuisine: 'Italian'
    },
    {
        id: 6,
        title: 'Japanese Kaiseki',
        chef: 'Chef Yuki Tanaka',
        date: '2025-01-27',
        time: '17:00',
        duration: '3 hours',
        students: 10,
        price: 399,
        cuisine: 'Japanese'
    }
];

function initializeSchedule() {
    const scheduleList = document.getElementById('scheduleList');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Render schedule items
    function renderSchedule(filter = 'all') {
        scheduleList.innerHTML = '';
        
        let filteredData = scheduleData;
        
        if (filter === 'this-week') {
            filteredData = getThisWeekClasses();
        } else if (filter === 'next-week') {
            filteredData = getNextWeekClasses();
        }

        if (filteredData.length === 0) {
            scheduleList.innerHTML = '<p style="text-align: center; color: rgba(212, 175, 55, 0.7); padding: 40px;">No classes scheduled for this period.</p>';
            return;
        }

        filteredData.forEach(item => {
            const scheduleItem = createScheduleItem(item);
            scheduleList.appendChild(scheduleItem);
        });
    }

    // Create schedule item element
    function createScheduleItem(item) {
        const div = document.createElement('div');
        div.className = 'schedule-item';
        div.innerHTML = `
            <div class="schedule-item-header">
                <div>
                    <h4 class="schedule-item-title">${item.title}</h4>
                    <p class="schedule-item-chef">${item.chef}</p>
                </div>
                <span class="schedule-item-date">${formatDate(item.date)}</span>
            </div>
            <div class="schedule-item-details">
                <span><i class="bi bi-clock"></i> ${item.time}</span>
                <span><i class="bi bi-hourglass-split"></i> ${item.duration}</span>
                <span><i class="bi bi-people"></i> ${item.students} students</span>
            </div>
            <div class="schedule-item-footer">
                <div class="schedule-item-price">$${item.price}</div>
                <button class="btn-book-class" onclick="bookClass(${item.id})">Book Now</button>
            </div>
        `;
        return div;
    }

    // Filter button event listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            renderSchedule(filter);
        });
    });

    // Initial render
    renderSchedule();
}

// Get classes for this week
function getThisWeekClasses() {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    return scheduleData.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= startOfWeek && itemDate <= endOfWeek;
    });
}

// Get classes for next week
function getNextWeekClasses() {
    const today = new Date();
    const nextWeekStart = new Date(today);
    nextWeekStart.setDate(today.getDate() + (7 - today.getDay()));
    nextWeekStart.setHours(0, 0, 0, 0);
    
    const nextWeekEnd = new Date(nextWeekStart);
    nextWeekEnd.setDate(nextWeekStart.getDate() + 6);
    nextWeekEnd.setHours(23, 59, 59, 999);

    return scheduleData.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= nextWeekStart && itemDate <= nextWeekEnd;
    });
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Book class function
function bookClass(classId) {
    const classItem = scheduleData.find(item => item.id === classId);
    if (classItem) {
        // In a real application, this would redirect to a booking page or open a booking modal
        alert(`Booking ${classItem.title} with ${classItem.chef}\nDate: ${formatDate(classItem.date)}\nTime: ${classItem.time}\nPrice: $${classItem.price}\n\nIn a production app, this would open a booking form.`);
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

