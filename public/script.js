document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let allTalks = [];

    // Fetch talks from the server
    fetch('/api/talks')
        .then(response => response.json())
        .then(data => {
            allTalks = data;
            renderSchedule(allTalks);
        })
        .catch(error => {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<div class="no-results">Failed to load schedule. Please try again later.</div>';
        });

    // Live search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderSchedule(allTalks);
            return;
        }

        const filteredTalks = allTalks.filter(talk => 
            talk.categories.some(cat => cat.toLowerCase().includes(searchTerm))
        );

        renderSchedule(filteredTalks, true);
    });

    function renderSchedule(talks, isFiltered = false) {
        scheduleContainer.innerHTML = '';

        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<div class="no-results">No talks found for this category.</div>';
            return;
        }

        talks.forEach((talk, index) => {
            // Render the talk card
            const talkCard = document.createElement('div');
            talkCard.className = 'talk-card';
            talkCard.innerHTML = `
                <div class="time-range">${talk.startTime} - ${talk.endTime}</div>
                <h2 class="talk-title">${talk.title}</h2>
                <p class="speakers">By ${talk.speakers.join(' & ')}</p>
                <div class="categories">
                    ${talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                </div>
                <p class="description">${talk.description}</p>
            `;
            scheduleContainer.appendChild(talkCard);

            // Insert Lunch Break after the 3rd talk (id: 3) IF we are showing the full schedule
            if (!isFiltered && talk.id === 3) {
                const lunchBreak = document.createElement('div');
                lunchBreak.className = 'lunch-break';
                lunchBreak.innerHTML = `🍴 1:20 PM - 2:20 PM: Lunch Break (Networking)`;
                scheduleContainer.appendChild(lunchBreak);
            }
        });
    }
});
