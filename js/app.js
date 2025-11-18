// Audio data
const audioData = [
  {
    id: 1,
    title: 'Wood, twig snap in forest, stereo, weaker, smaller',
    duration: '04:15',
    waveform: [20, 40, 10, 60, 30, 80, 50, 30, 70, 20, 40, 90, 60, 30, 50, 20, 70, 40, 10, 60, 80, 30, 50, 20]
  },
  {
    id: 2,
    title: 'Ambient forest atmosphere, birds chirping, wind',
    duration: '03:28',
    waveform: [30, 50, 40, 70, 60, 40, 80, 50, 30, 60, 20, 70, 50, 40, 60, 30, 80, 40, 50, 70, 30, 60, 40, 50]
  },
  {
    id: 3,
    title: 'Electronic glitch, digital interference, futuristic',
    duration: '02:15',
    waveform: [60, 80, 40, 90, 50, 70, 30, 60, 40, 80, 50, 30, 70, 60, 40, 50, 80, 30, 60, 90, 40, 70, 50, 30]
  },
  {
    id: 4,
    title: 'City traffic, urban ambience, car horns, busy street',
    duration: '05:42',
    waveform: [40, 60, 50, 70, 30, 80, 40, 60, 50, 70, 30, 80, 60, 40, 50, 70, 30, 60, 80, 40, 50, 70, 30, 60]
  },
  {
    id: 5,
    title: 'Thunder storm, rain, lightning, dramatic weather',
    duration: '06:33',
    waveform: [50, 70, 30, 90, 60, 40, 80, 50, 30, 70, 60, 40, 80, 50, 30, 70, 90, 40, 60, 50, 30, 80, 60, 40]
  },
  {
    id: 6,
    title: 'Cinematic impact, boom, deep bass, powerful hit',
    duration: '01:45',
    waveform: [30, 50, 70, 90, 60, 40, 80, 50, 30, 60, 70, 40, 80, 50, 30, 70, 60, 40, 50, 80, 30, 60, 70, 40]
  },
  {
    id: 7,
    title: 'Ocean waves, beach ambience, seagulls, relaxing',
    duration: '07:20',
    waveform: [40, 50, 60, 70, 50, 40, 60, 70, 50, 40, 60, 50, 70, 60, 40, 50, 60, 70, 50, 60, 40, 50, 60, 70]
  },
  {
    id: 8,
    title: 'Spaceship interior, engine hum, sci-fi ambience',
    duration: '04:50',
    waveform: [50, 50, 50, 60, 60, 50, 70, 60, 50, 60, 50, 70, 60, 50, 60, 50, 70, 60, 50, 60, 70, 50, 60, 50]
  },
  {
    id: 9,
    title: 'Medieval battle, swords clashing, army marching',
    duration: '03:15',
    waveform: [70, 80, 60, 90, 70, 60, 80, 70, 60, 80, 70, 60, 90, 80, 70, 60, 80, 70, 90, 80, 60, 70, 80, 70]
  }
];

// Function to generate random waveform if not provided
function generateRandomWaveform(length = 24) {
  return Array.from({ length }, () => Math.floor(Math.random() * 80) + 10);
}

// Function to create an audio card element
function createAudioCard(audio) {
  const card = document.createElement('div');
  card.className = 'audio-card';

  const waveformBars = (audio.waveform || generateRandomWaveform())
    .map(height => `<div class="wave-bar" style="height: ${height}%"></div>`)
    .join('');

  card.innerHTML = `
    <div class="audio-card-header">
      <div class="sfx-badge">
        <div class="sfx-icon" aria-label="Sound Effects Badge">
          <div class="sfx-grid" aria-hidden="true">
            <span class="cell cell-top">9</span>
            <span class="cell cell-top">M</span>
            <span class="cell cell-bottom">S</span>
            <span class="cell cell-bottom">F</span>
            <span class="cell cell-bottom">X</span>
          </div>
        </div>
      </div>
      <h3 class="audio-title">${audio.title}</h3>
    </div>
    <div class="audio-player">
      <button class="play-btn" data-audio-id="${audio.id}">▶</button>
      <div class="waveform">
        ${waveformBars}
      </div>
      <span class="duration">${audio.duration}</span>
      <button class="volume-btn">🔊</button>
    </div>
    <div class="audio-actions">
      <button class="action-btn download-btn" data-audio-id="${audio.id}" title="Download">↓</button>
      <button class="action-btn playlist-btn" data-audio-id="${audio.id}" title="Add to Playlist">♫</button>
      <button class="action-btn info-btn" data-audio-id="${audio.id}" title="Info">ⓘ</button>
    </div>
  `;

  return card;
}

// Function to populate the audio grid
function populateAudioGrid() {
  const audioGrid = document.getElementById('audio-grid');
  if (!audioGrid) return;

  audioData.forEach(audio => {
    const card = createAudioCard(audio);
    audioGrid.appendChild(card);
  });
}

// Function to handle play button clicks
function handlePlayButton(event) {
  const button = event.target.closest('.play-btn');
  if (!button) return;

  const audioId = button.getAttribute('data-audio-id');
  const isPlaying = button.textContent === '⏸';

  // Reset all play buttons
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.textContent = '▶';
  });

  // Toggle current button
  if (!isPlaying) {
    button.textContent = '⏸';
    console.log(`Playing audio ${audioId}`);
    // Add your audio playback logic here
  } else {
    console.log(`Paused audio ${audioId}`);
  }
}

// Function to handle action button clicks
function handleActionButtons(event) {
  const button = event.target.closest('.action-btn');
  if (!button) return;

  const audioId = button.getAttribute('data-audio-id');

  if (button.classList.contains('download-btn')) {
    console.log(`Downloading audio ${audioId}`);
    alert(`Downloading audio ${audioId}...`);
  } else if (button.classList.contains('playlist-btn')) {
    console.log(`Adding audio ${audioId} to playlist`);
    alert(`Added audio ${audioId} to playlist!`);
  } else if (button.classList.contains('info-btn')) {
    console.log(`Showing info for audio ${audioId}`);
    const idNum = parseInt(audioId, 10);
    const audio = audioData.find(a => a.id === idNum);
    if (audio) {
      alert(`Title: ${audio.title}\nDuration: ${audio.duration}`);
    }
  }
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  // Populate audio grid
  populateAudioGrid();

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });
  }

  // Audio player controls - Event delegation
  document.addEventListener('click', function(event) {
    handlePlayButton(event);
    handleActionButtons(event);
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Add animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe cards and other elements
  setTimeout(() => {
    document.querySelectorAll('.audio-card, .sound-card, .feature-card, .feature-item').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }, 100);

  // Newsletter form handler
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      alert('Thank you for subscribing! We will send updates to: ' + email);
      this.reset();
    });
  }

  // Button click handlers
  document.querySelectorAll('.hero-btn, .cta-btn').forEach(button => {
    button.addEventListener('click', function() {
      console.log('Button clicked:', this.textContent);
      // Add your custom action here
    });
  });
});
