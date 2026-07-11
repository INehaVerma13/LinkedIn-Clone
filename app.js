/* ==========================================================================
   LINKEDIN CLONE JS STATE & CONTROLLER
   ========================================================================== */

// 1. DEFAULT PREMIUM SVG DATA-URLS FOR SELF-CONTAINED ASSETS
const ASSETS = {
  userAvatar: 'assets/avatar-placeholder.png',
  banner: 'assets/banner-placeholder.png',
  aliceAvatar: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="50" r="50" fill="%23f5987e"/><circle cx="50" cy="40" r="18" fill="%23ffffff"/><path d="M22,82 C22,65 78,65 78,82 Z" fill="%23ffffff"/></svg>',
  bobAvatar: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="50" r="50" fill="%23e7a33e"/><circle cx="50" cy="40" r="20" fill="%23ffffff"/><path d="M20,80 C20,60 80,60 80,80 Z" fill="%23ffffff"/></svg>',
  charlieAvatar: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="50" r="50" fill="%2356687a"/><circle cx="50" cy="40" r="20" fill="%23ffffff"/><path d="M20,80 C20,60 80,60 80,80 Z" fill="%23ffffff"/></svg>',
  googleLogo: '🏢',
  stanfordLogo: '🎓',
  techCorpLogo: '💻',
  creativeStudioLogo: '🎨',
  financeIncLogo: '📊'
};

// 2. GLOBAL STATE DEFINITION & LOCAL STORAGE MOCK DATA
let state = {
  profile: {
    name: "Neha Verma",
    headline: "Software Engineer at Google | Tech Content Creator",
    location: "San Francisco, CA",
    avatar: ASSETS.userAvatar,
    banner: ASSETS.banner,
    about: "Full-stack developer passionate about building clean, accessible, and user-centric interfaces. Experienced in modern frontend architectures, CSS methodologies, and interactive user experiences.",
    currentCompany: "Google",
    currentEdu: "Stanford University",
    experience: [
      {
        title: "Software Engineer",
        company: "Google",
        location: "Mountain View, CA",
        startDate: "Jan 2024",
        endDate: "Present",
        description: "Developing scalable UI features for core Google Search. Collaborating with cross-functional design and product teams to implement design system tokens."
      },
      {
        title: "Frontend Developer Intern",
        company: "Creative Studio",
        location: "San Francisco, CA",
        startDate: "Jun 2023",
        endDate: "Sep 2023",
        description: "Built responsive landing pages using semantic HTML5, CSS Grid/Flexbox, and vanilla JavaScript. Improved site performance metrics by 25%."
      }
    ],
    education: [
      {
        school: "Stanford University",
        degree: "Master of Science",
        fieldOfStudy: "Computer Science",
        startYear: "2022",
        endYear: "2024"
      },
      {
        school: "UC Berkeley",
        degree: "Bachelor of Science",
        fieldOfStudy: "Electrical Engineering and Computer Science",
        startYear: "2018",
        endYear: "2022"
      }
    ],
    skills: [
      { name: "JavaScript (ES6+)", endorsements: 28, endorsedByMe: false },
      { name: "CSS Grid & Flexbox", endorsements: 19, endorsedByMe: false },
      { name: "User Interface Design", endorsements: 12, endorsedByMe: false },
      { name: "HTML5 Semantic Markup", endorsements: 15, endorsedByMe: false }
    ],
    certifications: [
      {
        name: "Google Cloud Certified Associate Cloud Engineer",
        issuer: "Google Cloud",
        issueDate: "Mar 2024",
        expirationDate: "Mar 2026",
        credentialId: "GCP-ACE-98218",
        credentialUrl: "https://google.com/credentials/98218"
      },
      {
        name: "Advanced UX Design Specialization",
        issuer: "Coursera",
        issueDate: "Oct 2023",
        expirationDate: "None",
        credentialId: "COURSERA-UX-48291",
        credentialUrl: "https://coursera.org/credentials/48291"
      }
    ],
    achievements: [
      {
        title: "1st Place Winner - Stanford Hackathon",
        issuer: "Stanford University",
        date: "Nov 2023",
        description: "Led a team of 4 to design and develop an AI-powered accessible study tool for visually impaired students. Awarded top place out of 120 participating teams."
      },
      {
        title: "Google Excellence Award",
        issuer: "Google Intern Program",
        date: "Aug 2023",
        description: "Received top evaluation marks and selected as finalist for intern project excellence award for improving Core Web Vitals on Search assets."
      }
    ]
  },
  posts: [
    {
      id: 1,
      author: "Bob Vance",
      avatar: ASSETS.bobAvatar,
      headline: "Product Manager at Finance Inc.",
      timestamp: "2h",
      content: "Thrilled to share that we just launched our new financial dashboard! A massive shoutout to the engineering and design teams for making this possible. Check out the interactive elements and let us know your feedback! #productlaunch #fintech",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' width='600' height='300'><rect width='600' height='300' fill='%230a66c2'/><text x='50%25' y='50%25' fill='%23ffffff' font-family='Arial' font-size='24' font-weight='bold' text-anchor='middle'>New Financial Dashboard</text></svg>",
      likes: 42,
      likedByMe: false,
      comments: [
        {
          author: "Alice Smith",
          avatar: ASSETS.aliceAvatar,
          headline: "HR Specialist at Tech Corp",
          content: "Fantastic release, Bob! The UI looks incredibly clean and easy to navigate."
        }
      ]
    },
    {
      id: 2,
      author: "Charlie Brown",
      avatar: ASSETS.charlieAvatar,
      headline: "Senior Software Architect",
      timestamp: "5h",
      content: "Just wrote an article on why Vanilla JS is still a powerful tool in 2026. Sometimes, removing framework overhead is exactly what your performance metrics need. What are your thoughts on this? #javascript #programming #webdev",
      image: "assets/vanilla_vs_frameworks.jpg",
      likes: 89,
      likedByMe: true,
      comments: []
    },
    {
      id: 3,
      author: "Alice Smith",
      avatar: ASSETS.aliceAvatar,
      headline: "HR Specialist at Tech Corp",
      timestamp: "1d",
      content: "Just completed a certification on Talent Acquisition Strategies! Looking forward to applying these new concepts to help grow our engineering teams at Tech Corp. If you are a frontend developer looking for new opportunities, hit me up! #careers #hr #recruiting",
      image: "assets/hr_certificate.jpg",
      likes: 25,
      likedByMe: false,
      comments: [
        {
          author: "Bob Vance",
          avatar: ASSETS.bobAvatar,
          headline: "Product Manager at Finance Inc.",
          content: "Congrats Alice! Highly deserved."
        }
      ]
    },
    {
      id: 4,
      author: "Eva Green",
      avatar: ASSETS.aliceAvatar,
      headline: "Technical Recruiter at Talent Group",
      timestamp: "2d",
      content: "What is your favorite CSS feature? For me, CSS Grid has completely changed the way we think about layout design. Fluid elements and auto-placement save hundreds of lines of code. What's your take? Grid or Flexbox? #css #frontend #development",
      image: "assets/css_grid_vs_flexbox.jpg",
      likes: 56,
      likedByMe: false,
      comments: [
        {
          author: "Charlie Brown",
          avatar: ASSETS.charlieAvatar,
          headline: "Senior Software Architect",
          content: "Grid for major structural layouts, Flexbox for directional content alignment inside cells. Best of both worlds!"
        }
      ]
    },
    {
      id: 5,
      author: "Bob Vance",
      avatar: ASSETS.bobAvatar,
      headline: "Product Manager at Finance Inc.",
      timestamp: "3d",
      content: "Quick reminder: Core Web Vitals are going to be more important than ever this year. Start optimizing those images, reduce blocking script execution, and structure clean HTML templates. Your users (and SEO metrics) will thank you! #webperf #seo",
      image: "assets/core_web_vitals.jpg",
      likes: 112,
      likedByMe: false,
      comments: []
    }
  ],
  network: {
    invitations: [
      {
        id: "inv-1",
        name: "David Miller",
        avatar: ASSETS.bobAvatar,
        headline: "Engineering Lead at Startup Co.",
        commonCount: 8
      },
      {
        id: "inv-2",
        name: "Eva Green",
        avatar: ASSETS.aliceAvatar,
        headline: "Technical Recruiter at Talent Group",
        commonCount: 3
      },
      {
        id: "inv-3",
        name: "Iris West",
        avatar: ASSETS.aliceAvatar,
        headline: "Journalist at Central News",
        commonCount: 12
      },
      {
        id: "inv-4",
        name: "Julian Albert",
        avatar: ASSETS.charlieAvatar,
        headline: "Research Associate at Science Lab",
        commonCount: 6
      }
    ],
    recommendations: [
      {
        id: "reco-1",
        name: "Franklin Rose",
        avatar: ASSETS.bobAvatar,
        headline: "Developer Advocate at OpenSource Inc.",
        commonCount: 14,
        status: "Connect"
      },
      {
        id: "reco-2",
        name: "Grace Hopper",
        avatar: ASSETS.aliceAvatar,
        headline: "AI Research Scientist",
        commonCount: 25,
        status: "Connect"
      },
      {
        id: "reco-3",
        name: "Henry Cavil",
        avatar: ASSETS.charlieAvatar,
        headline: "Visual Designer at Figma",
        commonCount: 5,
        status: "Connect"
      },
      {
        id: "reco-4",
        name: "Iris West",
        avatar: ASSETS.aliceAvatar,
        headline: "Senior Journalist",
        commonCount: 12,
        status: "Connect"
      },
      {
        id: "reco-5",
        name: "Julian Albert",
        avatar: ASSETS.charlieAvatar,
        headline: "Research Associate",
        commonCount: 6,
        status: "Connect"
      }
    ],
    connectionsCount: 242
  },
  jobs: [
    {
      id: "job-1",
      title: "Senior Front End Developer",
      company: "Tech Corp",
      location: "San Francisco, CA (Hybrid)",
      logo: ASSETS.techCorpLogo,
      applied: false,
      timestamp: "1 day ago",
      description: "We are seeking a Senior Front End Developer to lead the design and development of our customer engagement platform.\n\nRequirements:\n• 5+ years of experience with HTML5, CSS3, and JavaScript.\n• Deep knowledge of CSS architectures and responsive design systems.\n• Strong commitment to accessibility standards (WCAG).\n• Passion for writing clean, performance-optimized code."
    },
    {
      id: "job-2",
      title: "UI/UX Developer",
      company: "Creative Studio",
      location: "Remote (US)",
      logo: ASSETS.creativeStudioLogo,
      applied: false,
      timestamp: "3 days ago",
      description: "Join our creative team to bridge the gap between design and engineering. You will translate visual comps into production-ready front-end templates.\n\nRequirements:\n• Strong portfolio demonstrating layout expertise.\n• Proficiency in semantic markup, modern CSS grid systems, and micro-interactions.\n• Experience with responsive layouts and fluid typography."
    },
    {
      id: "job-3",
      title: "Staff Engineer (Search UI)",
      company: "Google",
      location: "Mountain View, CA (On-site)",
      logo: ASSETS.googleLogo,
      applied: false,
      timestamp: "2 hours ago",
      description: "Google Search is looking for a UI Engineer to lead efforts in standardizing layout behaviors across diverse platforms.\n\nRequirements:\n• 8+ years of engineering experience.\n• Architect-level command of Javascript, CSS, and layout design patterns.\n• Proven record of improving loading times and layouts on massive scales."
    },
    {
      id: "job-4",
      title: "Backend Java Engineer",
      company: "Finance Inc.",
      location: "New York, NY (Hybrid)",
      logo: ASSETS.financeIncLogo,
      applied: false,
      timestamp: "2 days ago",
      description: "Finance Inc. is looking for a Senior Java Developer to lead microservice architectures for payment pipelines.\n\nRequirements:\n• 6+ years with Java and Spring Boot.\n• High familiarity with REST APIs, SQL, and Docker.\n• Good understanding of financial compliance requirements."
    },
    {
      id: "job-5",
      title: "Lead Product Designer",
      company: "Creative Studio",
      location: "Remote (US)",
      logo: ASSETS.creativeStudioLogo,
      applied: false,
      timestamp: "4 days ago",
      description: "We are seeking a senior visual designer to lead core product designs in Figma and collaborate closely with front-end engineers.\n\nRequirements:\n• Expert level with Figma and prototyping tools.\n• Excellent eye for UI elements, transitions, and style systems.\n• Strong portfolio displaying web app visual designs."
    },
    {
      id: "job-6",
      title: "QA Automation Engineer",
      company: "Tech Corp",
      location: "Austin, TX (On-site)",
      logo: ASSETS.techCorpLogo,
      applied: false,
      timestamp: "5 days ago",
      description: "Tech Corp is automating all testing pipelines. We need a QA Engineer to write end-to-end automation scripts.\n\nRequirements:\n• 3+ years experience in automated browser testing (Playwright, Selenium).\n• Strong skills in JavaScript/Python scripting.\n• Familiarity with CI/CD integration tools."
    }
  ],
  chats: [
    {
      id: 1,
      name: "Alice Smith",
      avatar: ASSETS.aliceAvatar,
      headline: "HR Specialist at Tech Corp",
      unread: true,
      messages: [
        { sender: "Alice Smith", text: "Hi Neha! I came across your profile and was highly impressed by your experience. Are you open to new opportunities?", time: "10:30 AM" }
      ]
    },
    {
      id: 2,
      name: "Bob Vance",
      avatar: ASSETS.bobAvatar,
      headline: "Product Manager at Finance Inc.",
      unread: false,
      messages: [
        { sender: "Neha Verma", text: "Hey Bob, loved the launch update. The financial dashboard is very responsive!", time: "Yesterday" },
        { sender: "Bob Vance", text: "Thanks Neha! We worked hard on the visual performance elements.", time: "Yesterday" }
      ]
    },
    {
      id: 3,
      name: "Charlie Brown",
      avatar: ASSETS.charlieAvatar,
      headline: "Senior Software Architect",
      unread: false,
      messages: [
        { sender: "Charlie Brown", text: "Hey Neha, did you read my article on Vanilla JS? Would love to get your feedback.", time: "2 days ago" },
        { sender: "Neha Verma", text: "Yes Charlie, I did! I really liked the section on performance optimization and layout metrics.", time: "2 days ago" },
        { sender: "Charlie Brown", text: "Awesome! Let's chat more about it during our next sync.", time: "2 days ago" }
      ]
    },
    {
      id: 4,
      name: "Eva Green",
      avatar: ASSETS.aliceAvatar,
      headline: "Technical Recruiter at Talent Group",
      unread: false,
      messages: [
        { sender: "Eva Green", text: "Hi Neha, I noticed you have Google Cloud certifications! We have an opening for a Cloud Specialist at Talent Group.", time: "3 days ago" }
      ]
    }
  ],
  notifications: [
    {
      id: "notif-1",
      avatar: ASSETS.aliceAvatar,
      text: "<strong>Alice Smith</strong> and 2 others viewed your profile today.",
      time: "4h",
      unread: true,
      actionText: "View viewers"
    },
    {
      id: "notif-2",
      avatar: ASSETS.bobAvatar,
      text: "<strong>Bob Vance</strong> reacted to your post: 'Excited to build...'",
      time: "1d",
      unread: false,
      actionText: "View post"
    },
    {
      id: "notif-3",
      avatar: ASSETS.charlieAvatar,
      text: "<strong>Charlie Brown</strong> posted: 'Why Vanilla JS is still a...'",
      time: "2d",
      unread: false,
      actionText: "Read post"
    },
    {
      id: "notif-4",
      avatar: ASSETS.bobAvatar,
      text: "<strong>David Miller</strong> sent you a connection request.",
      time: "3d",
      unread: false,
      actionText: "Manage"
    },
    {
      id: "notif-5",
      avatar: ASSETS.googleLogo,
      text: "Your job application for <strong>Staff Engineer</strong> was viewed by Google.",
      time: "4d",
      unread: false,
      actionText: "Track"
    }
  ],
  currentChatId: 1,
  currentJobId: "job-1"
};

// 3. STORAGE SYNC FUNCTIONS
function saveStateToStorage() {
  localStorage.setItem('linkedin_clone_state', JSON.stringify(state));
}

function loadStateFromStorage() {
  const data = localStorage.getItem('linkedin_clone_state');
  if (data) {
    try {
      state = JSON.parse(data);
    } catch (e) {
      console.error("Error reading localStorage state, initializing defaults", e);
    }
  }
}

// 4. SPA ROUTER FUNCTION
function initRouter() {
  const navItems = document.querySelectorAll('.nav-item[data-tab]');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item[data-tab]');
  const views = document.querySelectorAll('.spa-view');

  function switchTab(tabId) {
    // Deactivate all nav items
    navItems.forEach(item => item.classList.remove('active'));
    mobileNavItems.forEach(item => item.classList.remove('active'));
    
    // Activate target nav items
    const targetNav = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
    const targetMobile = document.querySelector(`.mobile-nav-item[data-tab="${tabId}"]`);
    if (targetNav) targetNav.classList.add('active');
    if (targetMobile) targetMobile.classList.add('active');

    // Display correct view container
    views.forEach(view => {
      if (view.id === `${tabId}-view`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    // Close any open profile dropdowns
    document.getElementById('profile-dropdown').classList.remove('active');

    // Trigger tab-specific renders
    if (tabId === 'home') renderFeed();
    if (tabId === 'network') renderNetwork();
    if (tabId === 'jobs') renderJobs();
    if (tabId === 'messaging') renderMessaging();
    if (tabId === 'notifications') renderNotifications();
    if (tabId === 'profile') renderProfile();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Bind click listeners
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = item.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  mobileNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = item.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Handle header logo click
  document.getElementById('logo-btn').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('home');
  });

  // Handle view profile buttons
  document.getElementById('view-profile-btn').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('profile');
  });

  document.getElementById('feed-sidebar-avatar').addEventListener('click', () => switchTab('profile'));
  document.getElementById('feed-sidebar-name').addEventListener('click', () => switchTab('profile'));
  
  // Set default view on load
  switchTab('home');
}

// 5. RENDERING ROUTINES

// Sync global badge counts
function updateBadges() {
  const networkCount = state.network.invitations.length;
  const networkBadge = document.getElementById('network-badge');
  if (networkCount > 0) {
    networkBadge.textContent = networkCount;
    networkBadge.style.display = 'block';
  } else {
    networkBadge.style.display = 'none';
  }

  const unreadChats = state.chats.filter(c => c.unread).length;
  const messageBadge = document.getElementById('message-badge');
  if (unreadChats > 0) {
    messageBadge.textContent = unreadChats;
    messageBadge.style.display = 'block';
  } else {
    messageBadge.style.display = 'none';
  }

  const unreadNotifs = state.notifications.filter(n => n.unread).length;
  const notifyBadge = document.getElementById('notify-badge');
  if (unreadNotifs > 0) {
    notifyBadge.textContent = unreadNotifs;
    notifyBadge.style.display = 'block';
  } else {
    notifyBadge.style.display = 'none';
  }
}

// RENDER: HOME FEED
function renderFeed() {
  const container = document.getElementById('posts-container');
  container.innerHTML = '';

  // Sync left sidebar widgets
  document.getElementById('feed-sidebar-name').textContent = state.profile.name;
  document.getElementById('feed-sidebar-headline').textContent = state.profile.headline;
  document.getElementById('feed-sidebar-avatar').src = state.profile.avatar;
  document.getElementById('feed-sidebar-banner').style.backgroundImage = `url(${state.profile.banner})`;
  document.getElementById('start-post-avatar-img').src = state.profile.avatar;

  // Build post cards
  // Render newest posts first
  const sortedPosts = [...state.posts].sort((a, b) => b.id - a.id);

  sortedPosts.forEach(post => {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.id = `post-card-${post.id}`;

    // Header Content
    let headerHTML = `
      <div class="post-card-header">
        <div class="post-author-info">
          <img src="${post.avatar}" alt="Avatar" class="post-avatar">
          <div class="post-author-meta">
            <span class="author-name">${post.author}</span>
            <span class="author-headline">${post.headline}</span>
            <div class="post-time-row">
              <span>${post.timestamp}</span>
              <span class="dot-separator">•</span>
              <span class="globe-icon">🌐</span>
            </div>
          </div>
        </div>
        <button class="post-menu-btn">•••</button>
      </div>
    `;

    // Body text & optional media
    let mediaHTML = '';
    if (post.image) {
      mediaHTML = `
        <div class="post-media-container">
          <img src="${post.image}" alt="Post media" class="post-media-img">
        </div>
      `;
    }

    let bodyHTML = `
      <div class="post-card-body">
        <p class="post-text">${post.content}</p>
      </div>
      ${mediaHTML}
    `;

    // Social metrics
    let socialHTML = `
      <div class="post-social-counters">
        <div class="social-likes-count">
          <span class="like-emoji-bubble">👍</span>
          <span class="likes-text-count">${post.likes}</span>
        </div>
        <div class="social-comments-count" id="comment-trigger-${post.id}">
          <span>${post.comments.length} comments</span>
        </div>
      </div>
    `;

    // Interactive buttons
    const likedClass = post.likedByMe ? 'liked' : '';
    const likedLabel = post.likedByMe ? 'Liked' : 'Like';
    const likeSvgFill = post.likedByMe ? '#0a66c2' : 'currentColor';
    
    let actionsHTML = `
      <div class="post-interaction-bar">
        <button class="interaction-btn ${likedClass}" id="like-btn-${post.id}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="${likeSvgFill}">
            <path d="M19.46 11l-3.91-3.91a1.72 1.72 0 00-2.43 0l-.78.78a.43.43 0 000 .61L15.9 12H9a1 1 0 00-1 1v6a3 3 0 003 3h5a3 3 0 002.82-2l1.64-4.92A3 3 0 0019.46 11zM6 12H3a1 1 0 00-1 1v7a1 1 0 001 1h3a1 1 0 001-1v-7a1 1 0 00-1-1z"></path>
          </svg>
          <span>${likedLabel}</span>
        </button>
        <button class="interaction-btn" id="comment-btn-${post.id}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M22 10.5A8.5 8.5 0 0013.5 2h-1A8.5 8.5 0 004 10.5c0 2.3.9 4.4 2.5 6l-1.9 4.3a.5.5 0 00.7.6l4.6-2a8.5 8.5 0 003.6.6h1a8.5 8.5 0 008.5-8.5zM13.5 18h-1a6.5 6.5 0 01-3-.7.5.5 0 00-.5 0L6.1 18.6l1.2-2.7a.5.5 0 00-.1-.5 6.5 6.5 0 01-1.7-4.4A6.5 6.5 0 0112 4.5h1A6.5 6.5 0 0119.5 11 6.5 6.5 0 0113.5 18z"></path>
          </svg>
          <span>Comment</span>
        </button>
        <button class="interaction-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M23 12l-9-6v4h-2a12 12 0 00-12 12c4-6 6-6 12-6h2v4z"></path>
          </svg>
          <span>Repost</span>
        </button>
        <button class="interaction-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M21 3L3 10.5 11 13l2.5 8z"></path>
          </svg>
          <span>Send</span>
        </button>
      </div>
    `;

    // Comments section structure
    let commentsListHTML = '';
    post.comments.forEach(comment => {
      commentsListHTML += `
        <div class="comment-item">
          <img src="${comment.avatar}" alt="Commenter" class="comment-avatar">
          <div class="comment-bubble">
            <span class="comment-author-name">${comment.author}</span>
            <span class="comment-author-headline">${comment.headline}</span>
            <p class="comment-text">${comment.content}</p>
          </div>
        </div>
      `;
    });

    let commentSectionHTML = `
      <div class="post-comments-section" id="comments-section-${post.id}">
        <div class="comment-input-row">
          <img src="${state.profile.avatar}" alt="My Avatar" class="comment-avatar">
          <div class="comment-input-container">
            <textarea placeholder="Add a comment..." rows="1" id="comment-input-${post.id}"></textarea>
            <button class="send-comment-btn-inline disabled" id="send-comment-btn-${post.id}">Post</button>
          </div>
        </div>
        <div class="comments-list" id="comments-list-${post.id}">
          ${commentsListHTML}
        </div>
      </div>
    `;

    // Combine elements
    card.innerHTML = headerHTML + bodyHTML + socialHTML + actionsHTML + commentSectionHTML;
    container.appendChild(card);

    // Bind event handlers inside the closures
    // 1. Like button click
    const likeBtn = card.querySelector(`#like-btn-${post.id}`);
    likeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      post.likedByMe = !post.likedByMe;
      if (post.likedByMe) {
        post.likes++;
        likeBtn.classList.add('liked');
        likeBtn.querySelector('svg').setAttribute('fill', '#0a66c2');
        likeBtn.querySelector('span').textContent = 'Liked';
      } else {
        post.likes--;
        likeBtn.classList.remove('liked');
        likeBtn.querySelector('svg').setAttribute('fill', 'currentColor');
        likeBtn.querySelector('span').textContent = 'Like';
      }
      card.querySelector('.likes-text-count').textContent = post.likes;
      saveStateToStorage();
    });

    // 2. Toggle Comments drawer
    const commentSection = card.querySelector(`#comments-section-${post.id}`);
    const toggleCommentDrawer = () => {
      commentSection.classList.toggle('active');
    };
    card.querySelector(`#comment-btn-${post.id}`).addEventListener('click', toggleCommentDrawer);
    card.querySelector(`#comment-trigger-${post.id}`).addEventListener('click', toggleCommentDrawer);

    // 3. Comment Input Validation & Submission
    const commentInput = card.querySelector(`#comment-input-${post.id}`);
    const postCommentBtn = card.querySelector(`#send-comment-btn-${post.id}`);

    // Auto grow input height
    commentInput.addEventListener('input', () => {
      commentInput.style.height = 'auto';
      commentInput.style.height = (commentInput.scrollHeight) + 'px';
      if (commentInput.value.trim() !== '') {
        postCommentBtn.classList.remove('disabled');
      } else {
        postCommentBtn.classList.add('disabled');
      }
    });

    const submitComment = () => {
      const text = commentInput.value.trim();
      if (!text) return;

      const newComment = {
        author: state.profile.name,
        avatar: state.profile.avatar,
        headline: state.profile.headline,
        content: text
      };

      post.comments.push(newComment);
      saveStateToStorage();

      // Render new comment immediately
      const listContainer = card.querySelector(`#comments-list-${post.id}`);
      const newCommentDiv = document.createElement('div');
      newCommentDiv.className = 'comment-item';
      newCommentDiv.innerHTML = `
        <img src="${newComment.avatar}" alt="Commenter" class="comment-avatar">
        <div class="comment-bubble">
          <span class="comment-author-name">${newComment.author}</span>
          <span class="comment-author-headline">${newComment.headline}</span>
          <p class="comment-text">${newComment.content}</p>
        </div>
      `;
      listContainer.appendChild(newCommentDiv);

      // Reset
      commentInput.value = '';
      commentInput.style.height = 'auto';
      postCommentBtn.classList.add('disabled');
      card.querySelector(`#comment-trigger-${post.id} span`).textContent = `${post.comments.length} comments`;
    };

    postCommentBtn.addEventListener('click', submitComment);
    commentInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submitComment();
      }
    });
  });
}

// RENDER: MY NETWORK
function renderNetwork() {
  // Connections Display
  document.getElementById('connections-count-display').textContent = state.network.connectionsCount;

  // Invitations List
  const inviteList = document.getElementById('invitations-list-container');
  const inviteContainer = document.getElementById('invitations-container');
  inviteList.innerHTML = '';

  if (state.network.invitations.length === 0) {
    inviteContainer.style.display = 'none';
  } else {
    inviteContainer.style.display = 'block';
    state.network.invitations.forEach(invite => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="invite-profile">
          <img src="${invite.avatar}" alt="Avatar" class="invite-avatar">
          <div class="invite-meta">
            <span class="invite-name">${invite.name}</span>
            <span class="invite-headline">${invite.headline}</span>
            <span class="invite-common">👥 ${invite.commonCount} mutual connections</span>
          </div>
        </div>
        <div class="invite-actions">
          <button class="invite-btn ignore-btn" data-id="${invite.id}">Ignore</button>
          <button class="invite-btn accept-btn" data-id="${invite.id}">Accept</button>
        </div>
      `;

      // Accept handler
      li.querySelector('.accept-btn').addEventListener('click', () => {
        state.network.connectionsCount++;
        state.network.invitations = state.network.invitations.filter(i => i.id !== invite.id);
        saveStateToStorage();
        updateBadges();
        renderNetwork();
      });

      // Ignore handler
      li.querySelector('.ignore-btn').addEventListener('click', () => {
        state.network.invitations = state.network.invitations.filter(i => i.id !== invite.id);
        saveStateToStorage();
        updateBadges();
        renderNetwork();
      });

      inviteList.appendChild(li);
    });
  }

  // Recommendations Grid
  const gridContainer = document.getElementById('recommendations-grid-container');
  gridContainer.innerHTML = '';

  state.network.recommendations.forEach(reco => {
    const card = document.createElement('div');
    card.className = 'recommendation-card';
    card.innerHTML = `
      <div class="reco-banner"></div>
      <div class="reco-avatar-container">
        <img src="${reco.avatar}" alt="Avatar" class="reco-avatar">
      </div>
      <div class="reco-info">
        <span class="reco-name">${reco.name}</span>
        <span class="reco-headline">${reco.headline}</span>
        <span class="reco-common">👥 ${reco.commonCount} mutual connections</span>
      </div>
      <button class="reco-connect-btn ${reco.status.toLowerCase() === 'pending' ? 'pending' : ''}">${reco.status}</button>
    `;

    const connectBtn = card.querySelector('.reco-connect-btn');
    connectBtn.addEventListener('click', () => {
      if (reco.status === 'Connect') {
        reco.status = 'Pending';
        connectBtn.textContent = 'Pending';
        connectBtn.classList.add('pending');
      } else {
        reco.status = 'Connect';
        connectBtn.textContent = 'Connect';
        connectBtn.classList.remove('pending');
      }
      saveStateToStorage();
    });

    gridContainer.appendChild(card);
  });
}

// RENDER: JOBS
function renderJobs() {
  const jobsList = document.getElementById('jobs-list-container');
  const detailsPanel = document.getElementById('job-detail-panel');
  
  // Search inputs
  const titleSearch = document.getElementById('job-search-title').value.toLowerCase();
  const locationSearch = document.getElementById('job-search-location').value.toLowerCase();

  // Filter lists
  const filteredJobs = state.jobs.filter(job => {
    const matchesTitle = job.title.toLowerCase().includes(titleSearch) || job.company.toLowerCase().includes(titleSearch);
    const matchesLoc = job.location.toLowerCase().includes(locationSearch);
    return matchesTitle && matchesLoc;
  });

  // Render left panel job cards
  jobsList.innerHTML = '';
  if (filteredJobs.length === 0) {
    jobsList.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-gray);">No jobs found matching your criteria.</div>';
    detailsPanel.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-gray);">Select a job to view details.</div>';
    return;
  }

  // Set active ID if not present or not valid
  if (!state.currentJobId || !filteredJobs.find(j => j.id === state.currentJobId)) {
    state.currentJobId = filteredJobs[0].id;
  }

  filteredJobs.forEach(job => {
    const div = document.createElement('div');
    div.className = `job-card-item ${job.id === state.currentJobId ? 'active' : ''}`;
    div.innerHTML = `
      <div class="job-item-logo">${job.logo}</div>
      <div class="job-item-details">
        <span class="job-item-title">${job.title}</span>
        <span class="job-item-company">${job.company}</span>
        <span class="job-item-loc">${job.location}</span>
        <span class="job-item-meta">${job.applied ? '✓ Applied' : 'Easy Apply'}</span>
      </div>
    `;

    div.addEventListener('click', () => {
      state.currentJobId = job.id;
      // Re-highlight cards and render details
      document.querySelectorAll('.job-card-item').forEach(el => el.classList.remove('active'));
      div.classList.add('active');
      renderJobDetails(job);
    });

    jobsList.appendChild(div);
  });

  // Render detail view of active job
  const activeJob = state.jobs.find(j => j.id === state.currentJobId);
  if (activeJob) {
    renderJobDetails(activeJob);
  }
}

function renderJobDetails(job) {
  const panel = document.getElementById('job-detail-panel');
  const applyLabel = job.applied ? 'Applied' : 'Easy Apply';
  const appliedClass = job.applied ? 'applied' : '';
  const disableApply = job.applied ? 'disabled' : '';

  panel.innerHTML = `
    <div class="job-detail-header">
      <h2 class="job-detail-title">${job.title}</h2>
      <div class="job-detail-subtitle">${job.company} • ${job.location}</div>
      <div class="job-detail-meta-list">
        <span>Posted ${job.timestamp}</span>
        <span>•</span>
        <span>Over 100 applicants</span>
      </div>
      <div class="job-detail-actions">
        <button class="easy-apply-btn ${appliedClass}" ${disableApply} id="easy-apply-action-btn">${applyLabel}</button>
        <button class="save-job-btn">Save</button>
      </div>
    </div>
    <hr style="margin: 16px 0;">
    <div class="job-detail-description">
      <h3>About the job</h3>
      ${job.description}
    </div>
  `;

  if (!job.applied) {
    document.getElementById('easy-apply-action-btn').addEventListener('click', () => {
      // Set values on Easy Apply Modal
      document.getElementById('apply-modal-job-title').textContent = job.title;
      document.getElementById('apply-modal-company-info').textContent = `${job.company} • ${job.location}`;
      
      // Open modal
      openModal('job-apply-modal');
    });
  }
}

// RENDER: MESSAGING
function renderMessaging() {
  const threadsContainer = document.getElementById('chat-threads-container');
  threadsContainer.innerHTML = '';

  state.chats.forEach(chat => {
    const activeClass = chat.id === state.currentChatId ? 'active' : '';
    const unreadClass = chat.unread ? 'unread' : '';
    const lastMsg = chat.messages[chat.messages.length - 1];
    const snippet = lastMsg ? `${lastMsg.sender === "Neha Verma" ? "You: " : ""}${lastMsg.text}` : "";
    const time = lastMsg ? lastMsg.time : "";

    const div = document.createElement('div');
    div.className = `chat-thread-item ${activeClass} ${unreadClass}`;
    div.innerHTML = `
      <img src="${chat.avatar}" alt="Avatar" class="thread-avatar">
      <div class="thread-info">
        <div class="thread-top">
          <span class="thread-name">${chat.name}</span>
          <span class="thread-time">${time}</span>
        </div>
        <span class="thread-snippet">${snippet}</span>
      </div>
    `;

    div.addEventListener('click', () => {
      state.currentChatId = chat.id;
      chat.unread = false;
      saveStateToStorage();
      updateBadges();
      renderMessaging();
    });

    threadsContainer.appendChild(div);
  });

  // Render Active Chat Window
  const activeChat = state.chats.find(c => c.id === state.currentChatId);
  const screen = document.getElementById('messaging-screen-container');
  screen.innerHTML = '';

  if (!activeChat) {
    screen.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-gray);">Select a conversation to start messaging.</div>';
    return;
  }

  // Header
  const header = document.createElement('div');
  header.className = 'chat-window-header';
  header.innerHTML = `
    <span class="chat-window-name">${activeChat.name}</span>
    <span class="chat-window-status">${activeChat.headline}</span>
  `;
  screen.appendChild(header);

  // Message history timeline
  const timeline = document.createElement('div');
  timeline.className = 'chat-messages-timeline';
  timeline.id = 'chat-timeline';
  
  activeChat.messages.forEach(msg => {
    const isOutgoing = msg.sender === "Neha Verma";
    const bubbleRow = document.createElement('div');
    bubbleRow.className = `message-bubble-row ${isOutgoing ? 'outgoing' : 'incoming'}`;
    
    const avatar = isOutgoing ? state.profile.avatar : activeChat.avatar;
    
    bubbleRow.innerHTML = `
      <img src="${avatar}" alt="Avatar" class="msg-avatar">
      <div class="msg-bubble-content">
        <span class="msg-text">${msg.text}</span>
        <span class="msg-time">${msg.time}</span>
      </div>
    `;
    timeline.appendChild(bubbleRow);
  });
  screen.appendChild(timeline);

  // Auto-scroll timeline to bottom
  timeline.scrollTop = timeline.scrollHeight;

  // Chat Input Box
  const inputPanel = document.createElement('div');
  inputPanel.className = 'chat-input-panel';
  inputPanel.innerHTML = `
    <div class="chat-textarea-container">
      <textarea id="chat-textarea-box" placeholder="Write a message..." rows="2"></textarea>
    </div>
    <div class="chat-input-toolbar">
      <div class="chat-toolbar-left">
        <span>📷</span>
        <span>📎</span>
        <span>GIF</span>
        <span>😊</span>
      </div>
      <button class="chat-send-btn disabled" id="chat-submit-message-btn" disabled>Send</button>
    </div>
  `;
  screen.appendChild(inputPanel);

  const textareaBox = inputPanel.querySelector('#chat-textarea-box');
  const sendBtn = inputPanel.querySelector('#chat-submit-message-btn');

  // Input listener for styling
  textareaBox.addEventListener('input', () => {
    if (textareaBox.value.trim() !== '') {
      sendBtn.classList.remove('disabled');
      sendBtn.removeAttribute('disabled');
    } else {
      sendBtn.classList.add('disabled');
      sendBtn.setAttribute('disabled', 'true');
    }
  });

  const sendMessage = () => {
    const text = textareaBox.value.trim();
    if (!text) return;

    // Get time string
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    minutes = minutes < 10 ? '0' + minutes : minutes;
    const timeStr = `${hours}:${minutes} ${ampm}`;

    const newMsg = {
      sender: "Neha Verma",
      text: text,
      time: timeStr
    };

    activeChat.messages.push(newMsg);
    saveStateToStorage();

    // Rerender timeline and update thread snippet
    renderMessaging();
  };

  sendBtn.addEventListener('click', sendMessage);
  textareaBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
}

// RENDER: NOTIFICATIONS
function renderNotifications() {
  const list = document.getElementById('notifications-list-container');
  list.innerHTML = '';

  state.notifications.forEach(notif => {
    const unreadClass = notif.unread ? 'unread' : '';
    const div = document.createElement('div');
    div.className = `notification-item ${unreadClass}`;
    
    div.innerHTML = `
      <img src="${notif.avatar}" alt="Avatar" class="notif-avatar">
      <div class="notif-content-block">
        <span class="notif-text">${notif.text}</span>
        <div class="notif-time-row">
          <span>${notif.time} ago</span>
        </div>
      </div>
      <div class="notif-item-action">
        <button class="notif-action-btn-mini">${notif.actionText}</button>
      </div>
    `;

    // Mark as read when clicked
    div.addEventListener('click', () => {
      if (notif.unread) {
        notif.unread = false;
        saveStateToStorage();
        updateBadges();
        renderNotifications();
      }
    });

    list.appendChild(div);
  });
}

// RENDER: PROFILE PAGE
function renderProfile() {
  // Basic Details
  document.getElementById('profile-fullname-display').textContent = state.profile.name;
  document.getElementById('profile-headline-display').textContent = state.profile.headline;
  document.getElementById('profile-location-display').textContent = state.profile.location;
  document.getElementById('profile-connections-count').textContent = state.network.connectionsCount;
  document.getElementById('profile-avatar-display').src = state.profile.avatar;
  document.getElementById('profile-banner-display').style.backgroundImage = `url(${state.profile.banner})`;
  document.getElementById('profile-current-company-display').textContent = state.profile.currentCompany;
  document.getElementById('profile-current-edu-display').textContent = state.profile.currentEdu;
  document.getElementById('header-avatar-img').src = state.profile.avatar;
  document.getElementById('dropdown-avatar-img').src = state.profile.avatar;
  document.getElementById('dropdown-profile-name').textContent = state.profile.name;
  document.getElementById('dropdown-profile-headline').textContent = state.profile.headline;
  document.getElementById('ad-avatar-img').src = state.profile.avatar;

  // About Section
  document.getElementById('profile-about-display').textContent = state.profile.about;

  // Experience List
  const expList = document.getElementById('profile-experience-list');
  expList.innerHTML = '';

  state.profile.experience.forEach((exp, idx) => {
    const li = document.createElement('li');
    li.className = 'timeline-item';
    li.innerHTML = `
      <div class="timeline-logo">🏢</div>
      <div class="timeline-info">
        <span class="timeline-item-title">${exp.title}</span>
        <span class="timeline-item-company">${exp.company}</span>
        <span class="timeline-item-date">${exp.startDate} - ${exp.endDate}</span>
        <span class="timeline-item-loc">${exp.location}</span>
        <p class="timeline-item-desc">${exp.description}</p>
        <button class="item-edit-trigger" data-index="${idx}">✏️</button>
      </div>
    `;

    li.querySelector('.item-edit-trigger').addEventListener('click', () => {
      // Set values on Experience Modal for editing
      document.getElementById('experience-modal-title').textContent = "Edit experience";
      document.getElementById('edit-experience-index').value = idx;
      document.getElementById('exp-title-input').value = exp.title;
      document.getElementById('exp-company-input').value = exp.company;
      document.getElementById('exp-location-input').value = exp.location;
      document.getElementById('exp-start-input').value = exp.startDate;
      document.getElementById('exp-end-input').value = exp.endDate;
      document.getElementById('exp-desc-input').value = exp.description;
      
      // Show delete button
      document.getElementById('delete-experience-btn').classList.remove('hide-btn');

      openModal('profile-experience-modal');
    });

    expList.appendChild(li);
  });

  // Education List
  const eduList = document.getElementById('profile-education-list');
  eduList.innerHTML = '';

  state.profile.education.forEach((edu, idx) => {
    const li = document.createElement('li');
    li.className = 'timeline-item';
    li.innerHTML = `
      <div class="timeline-logo">🎓</div>
      <div class="timeline-info">
        <span class="timeline-item-title">${edu.school}</span>
        <span class="timeline-item-company">${edu.degree}, ${edu.fieldOfStudy}</span>
        <span class="timeline-item-date">${edu.startYear} - ${edu.endYear}</span>
        <button class="item-edit-trigger" data-index="${idx}">✏️</button>
      </div>
    `;

    li.querySelector('.item-edit-trigger').addEventListener('click', () => {
      document.getElementById('education-modal-title').textContent = "Edit education";
      document.getElementById('edit-education-index').value = idx;
      document.getElementById('edu-school-input').value = edu.school;
      document.getElementById('edu-degree-input').value = edu.degree;
      document.getElementById('edu-field-input').value = edu.fieldOfStudy;
      document.getElementById('edu-start-input').value = edu.startYear;
      document.getElementById('edu-end-input').value = edu.endYear;

      document.getElementById('delete-education-btn').classList.remove('hide-btn');

      openModal('profile-education-modal');
    });

    eduList.appendChild(li);
  });

  // Skills List
  const skillsList = document.getElementById('profile-skills-list');
  skillsList.innerHTML = '';

  state.profile.skills.forEach((skill, idx) => {
    const div = document.createElement('div');
    div.className = 'skill-row-item';
    const endorsedClass = skill.endorsedByMe ? 'endorsed' : '';
    const endorseLabel = skill.endorsedByMe ? 'Endorsed' : 'Endorse';

    div.innerHTML = `
      <div class="skill-details">
        <span class="skill-title-name">${skill.name}</span>
        <span class="skill-endorsements">✓ ${skill.endorsements} endorsements</span>
      </div>
      <button class="skill-endorse-btn ${endorsedClass}">${endorseLabel}</button>
    `;

    div.querySelector('.skill-endorse-btn').addEventListener('click', () => {
      skill.endorsedByMe = !skill.endorsedByMe;
      if (skill.endorsedByMe) {
        skill.endorsements++;
      } else {
        skill.endorsements--;
      }
      saveStateToStorage();
      renderProfile();
    });

    skillsList.appendChild(div);
  });

  // Certifications List
  const certList = document.getElementById('profile-certifications-list');
  certList.innerHTML = '';

  if (!state.profile.certifications) state.profile.certifications = [];

  state.profile.certifications.forEach((cert, idx) => {
    const li = document.createElement('li');
    li.className = 'timeline-item';
    
    let credentialDetails = '';
    if (cert.credentialId) {
      credentialDetails += `<span class="timeline-item-loc">Credential ID: ${cert.credentialId}</span>`;
    }
    if (cert.credentialUrl) {
      credentialDetails += `<a href="${cert.credentialUrl}" target="_blank" class="timeline-item-desc" style="font-weight: 600; margin-top: 4px; display: inline-block;">Show credential ↗</a>`;
    }

    li.innerHTML = `
      <div class="timeline-logo">📜</div>
      <div class="timeline-info">
        <span class="timeline-item-title">${cert.name}</span>
        <span class="timeline-item-company">${cert.issuer}</span>
        <span class="timeline-item-date">Issued ${cert.issueDate} • Expires ${cert.expirationDate || 'None'}</span>
        ${credentialDetails}
        <button class="item-edit-trigger" data-index="${idx}">✏️</button>
      </div>
    `;

    li.querySelector('.item-edit-trigger').addEventListener('click', () => {
      document.getElementById('certification-modal-title').textContent = "Edit certification";
      document.getElementById('edit-certification-index').value = idx;
      document.getElementById('cert-name-input').value = cert.name;
      document.getElementById('cert-org-input').value = cert.issuer;
      document.getElementById('cert-issue-input').value = cert.issueDate;
      document.getElementById('cert-expire-input').value = cert.expirationDate || '';
      document.getElementById('cert-id-input').value = cert.credentialId || '';
      document.getElementById('cert-url-input').value = cert.credentialUrl || '';

      document.getElementById('delete-certification-btn').classList.remove('hide-btn');

      openModal('profile-certification-modal');
    });

    certList.appendChild(li);
  });

  // Achievements List
  const achList = document.getElementById('profile-achievements-list');
  achList.innerHTML = '';

  if (!state.profile.achievements) state.profile.achievements = [];

  state.profile.achievements.forEach((ach, idx) => {
    const li = document.createElement('li');
    li.className = 'timeline-item';
    li.innerHTML = `
      <div class="timeline-logo">🏆</div>
      <div class="timeline-info">
        <span class="timeline-item-title">${ach.title}</span>
        <span class="timeline-item-company">${ach.issuer}</span>
        <span class="timeline-item-date">${ach.date}</span>
        <p class="timeline-item-desc">${ach.description || ''}</p>
        <button class="item-edit-trigger" data-index="${idx}">✏️</button>
      </div>
    `;

    li.querySelector('.item-edit-trigger').addEventListener('click', () => {
      document.getElementById('achievement-modal-title').textContent = "Edit achievement";
      document.getElementById('edit-achievement-index').value = idx;
      document.getElementById('ach-title-input').value = ach.title;
      document.getElementById('ach-issuer-input').value = ach.issuer;
      document.getElementById('ach-date-input').value = ach.date;
      document.getElementById('ach-desc-input').value = ach.description || '';

      document.getElementById('delete-achievement-btn').classList.remove('hide-btn');

      openModal('profile-achievement-modal');
    });

    achList.appendChild(li);
  });
}

// 6. MODAL SYSTEM STATE & LOGIC
const modalOverlay = document.getElementById('modal-overlay-bg');
const modalCards = document.querySelectorAll('.modal-card');

function openModal(modalId) {
  modalOverlay.classList.add('active');
  modalCards.forEach(card => {
    if (card.id === modalId) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
  document.body.style.overflow = 'hidden'; // Lock background scrolling
}

function closeModal() {
  modalOverlay.classList.remove('active');
  modalCards.forEach(card => card.classList.remove('active'));
  document.body.style.overflow = 'auto'; // Restore scrolling
}

function initModalListeners() {
  // Bind close triggers
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });
  document.querySelectorAll('.secondary-btn').forEach(btn => {
    if (btn.id !== 'save-profile-header-btn' && btn.id !== 'save-profile-about-btn') {
      btn.addEventListener('click', closeModal);
    }
  });
  
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // A. Start a Post Modal Event Handlers
  const openPostBtn = document.getElementById('open-post-modal-btn');
  const postTextarea = document.getElementById('post-textarea');
  const submitPostBtn = document.getElementById('submit-post-btn');
  const mediaPreview = document.getElementById('post-media-preview');

  openPostBtn.addEventListener('click', () => {
    // Reset modal
    postTextarea.value = '';
    mediaPreview.style.display = 'none';
    mediaPreview.innerHTML = '';
    submitPostBtn.classList.add('disabled-btn');
    submitPostBtn.setAttribute('disabled', 'true');
    
    // Set avatars
    document.getElementById('modal-post-avatar-img').src = state.profile.avatar;
    document.getElementById('modal-post-fullname').textContent = state.profile.name;
    
    openModal('post-create-modal');
  });

  postTextarea.addEventListener('input', () => {
    if (postTextarea.value.trim() !== '') {
      submitPostBtn.classList.remove('disabled-btn');
      submitPostBtn.removeAttribute('disabled');
    } else {
      submitPostBtn.classList.add('disabled-btn');
      submitPostBtn.setAttribute('disabled', 'true');
    }
  });

  // Tag helper suggestions
  const addHashtag = (tag) => {
    postTextarea.value = postTextarea.value.trim() + ' ' + tag + ' ';
    postTextarea.focus();
    submitPostBtn.classList.remove('disabled-btn');
    submitPostBtn.removeAttribute('disabled');
  };
  document.getElementById('hashtag-suggest-javascript').addEventListener('click', () => addHashtag('#javascript'));
  document.getElementById('hashtag-suggest-hiring').addEventListener('click', () => addHashtag('#hiring'));
  document.getElementById('hashtag-suggest-career').addEventListener('click', () => addHashtag('#career'));

  // Media simulation in post creator
  document.getElementById('toolbar-btn-photo').addEventListener('click', () => {
    mediaPreview.style.display = 'flex';
    mediaPreview.innerHTML = `
      <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' width='600' height='300'><rect width='600' height='300' fill='%23eef3f8'/><text x='50%25' y='50%25' fill='%23666666' font-family='Arial' font-size='20' text-anchor='middle'>📷 Mock Photo Upload Attached</text></svg>" alt="Attached pic">
    `;
  });

  submitPostBtn.addEventListener('click', () => {
    const text = postTextarea.value.trim();
    if (!text) return;

    const hasImage = mediaPreview.style.display === 'flex';
    const mockImage = hasImage ? "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' width='600' height='300'><rect width='600' height='300' fill='%230a66c2'/><text x='50%25' y='50%25' fill='%23ffffff' font-family='Arial' font-size='24' text-anchor='middle'>Attached Project Showcase</text></svg>" : "";

    const newPost = {
      id: state.posts.length + 1,
      author: state.profile.name,
      avatar: state.profile.avatar,
      headline: state.profile.headline,
      timestamp: "Just now",
      content: text,
      image: mockImage,
      likes: 0,
      likedByMe: false,
      comments: []
    };

    state.posts.push(newPost);
    saveStateToStorage();
    closeModal();
    renderFeed();
  });

  // B. Intro Header Edit Modal
  const editIntroBtn = document.getElementById('edit-profile-header-btn');
  const saveIntroBtn = document.getElementById('save-profile-header-btn');
  const cancelIntroBtn = document.getElementById('cancel-header-modal-btn');
  const closeIntroBtn = document.getElementById('close-header-modal-btn');

  editIntroBtn.addEventListener('click', () => {
    document.getElementById('edit-fullname-input').value = state.profile.name;
    document.getElementById('edit-headline-input').value = state.profile.headline;
    document.getElementById('edit-current-company').value = state.profile.currentCompany;
    document.getElementById('edit-current-edu').value = state.profile.currentEdu;
    document.getElementById('edit-location-input').value = state.profile.location;

    openModal('profile-header-edit-modal');
  });

  saveIntroBtn.addEventListener('click', () => {
    const name = document.getElementById('edit-fullname-input').value.trim();
    const headline = document.getElementById('edit-headline-input').value.trim();
    const company = document.getElementById('edit-current-company').value.trim();
    const edu = document.getElementById('edit-current-edu').value.trim();
    const loc = document.getElementById('edit-location-input').value.trim();

    if (!name || !headline) {
      alert("Name and headline fields are required.");
      return;
    }

    state.profile.name = name;
    state.profile.headline = headline;
    state.profile.currentCompany = company;
    state.profile.currentEdu = edu;
    state.profile.location = loc;

    saveStateToStorage();
    closeModal();
    renderProfile();
  });

  cancelIntroBtn.addEventListener('click', closeModal);

  // C. About Summary Edit Modal
  const editAboutBtn = document.getElementById('edit-profile-about-btn');
  const saveAboutBtn = document.getElementById('save-profile-about-btn');
  const cancelAboutBtn = document.getElementById('cancel-about-modal-btn');

  editAboutBtn.addEventListener('click', () => {
    document.getElementById('edit-about-input').value = state.profile.about;
    openModal('profile-about-edit-modal');
  });

  saveAboutBtn.addEventListener('click', () => {
    state.profile.about = document.getElementById('edit-about-input').value;
    saveStateToStorage();
    closeModal();
    renderProfile();
  });

  cancelAboutBtn.addEventListener('click', closeModal);

  // D. Experience Add/Edit Modal
  const addExpBtn = document.getElementById('add-experience-btn');
  const saveExpBtn = document.getElementById('save-experience-btn');
  const deleteExpBtn = document.getElementById('delete-experience-btn');
  const cancelExpBtn = document.getElementById('cancel-experience-modal-btn');

  addExpBtn.addEventListener('click', () => {
    document.getElementById('experience-modal-title').textContent = "Add experience";
    document.getElementById('edit-experience-index').value = "";
    document.getElementById('exp-title-input').value = "";
    document.getElementById('exp-company-input').value = "";
    document.getElementById('exp-location-input').value = "";
    document.getElementById('exp-start-input').value = "";
    document.getElementById('exp-end-input').value = "";
    document.getElementById('exp-desc-input').value = "";

    deleteExpBtn.classList.add('hide-btn');
    openModal('profile-experience-modal');
  });

  saveExpBtn.addEventListener('click', () => {
    const title = document.getElementById('exp-title-input').value.trim();
    const company = document.getElementById('exp-company-input').value.trim();
    const location = document.getElementById('exp-location-input').value.trim();
    const start = document.getElementById('exp-start-input').value.trim();
    const end = document.getElementById('exp-end-input').value.trim();
    const desc = document.getElementById('exp-desc-input').value.trim();
    const indexVal = document.getElementById('edit-experience-index').value;

    if (!title || !company || !start || !end) {
      alert("Please fill in all starred (*) fields.");
      return;
    }

    const expObj = { title, company, location, startDate: start, endDate: end, description: desc };

    if (indexVal !== "") {
      // Editing
      state.profile.experience[parseInt(indexVal)] = expObj;
    } else {
      // Adding new
      state.profile.experience.unshift(expObj);
    }

    // Sync current company with most recent experience title/company
    if (state.profile.experience.length > 0) {
      state.profile.currentCompany = state.profile.experience[0].company;
    }

    saveStateToStorage();
    closeModal();
    renderProfile();
  });

  deleteExpBtn.addEventListener('click', () => {
    const indexVal = document.getElementById('edit-experience-index').value;
    if (indexVal !== "") {
      state.profile.experience.splice(parseInt(indexVal), 1);
      
      // Update current company
      if (state.profile.experience.length > 0) {
        state.profile.currentCompany = state.profile.experience[0].company;
      } else {
        state.profile.currentCompany = "Open to Opportunities";
      }

      saveStateToStorage();
      closeModal();
      renderProfile();
    }
  });

  cancelExpBtn.addEventListener('click', closeModal);

  // E. Education Add/Edit Modal
  const addEduBtn = document.getElementById('add-education-btn');
  const saveEduBtn = document.getElementById('save-education-btn');
  const deleteEduBtn = document.getElementById('delete-education-btn');
  const cancelEduBtn = document.getElementById('cancel-education-modal-btn');

  addEduBtn.addEventListener('click', () => {
    document.getElementById('education-modal-title').textContent = "Add education";
    document.getElementById('edit-education-index').value = "";
    document.getElementById('edu-school-input').value = "";
    document.getElementById('edu-degree-input').value = "";
    document.getElementById('edu-field-input').value = "";
    document.getElementById('edu-start-input').value = "";
    document.getElementById('edu-end-input').value = "";

    deleteEduBtn.classList.add('hide-btn');
    openModal('profile-education-modal');
  });

  saveEduBtn.addEventListener('click', () => {
    const school = document.getElementById('edu-school-input').value.trim();
    const degree = document.getElementById('edu-degree-input').value.trim();
    const field = document.getElementById('edu-field-input').value.trim();
    const start = document.getElementById('edu-start-input').value.trim();
    const end = document.getElementById('edu-end-input').value.trim();
    const indexVal = document.getElementById('edit-education-index').value;

    if (!school || !degree || !start || !end) {
      alert("Please fill in all starred (*) fields.");
      return;
    }

    const eduObj = { school, degree, fieldOfStudy: field, startYear: start, endYear: end };

    if (indexVal !== "") {
      state.profile.education[parseInt(indexVal)] = eduObj;
    } else {
      state.profile.education.unshift(eduObj);
    }

    // Sync header school details
    if (state.profile.education.length > 0) {
      state.profile.currentEdu = state.profile.education[0].school;
    }

    saveStateToStorage();
    closeModal();
    renderProfile();
  });

  deleteEduBtn.addEventListener('click', () => {
    const indexVal = document.getElementById('edit-education-index').value;
    if (indexVal !== "") {
      state.profile.education.splice(parseInt(indexVal), 1);

      if (state.profile.education.length > 0) {
        state.profile.currentEdu = state.profile.education[0].school;
      } else {
        state.profile.currentEdu = "";
      }

      saveStateToStorage();
      closeModal();
      renderProfile();
    }
  });

  cancelEduBtn.addEventListener('click', closeModal);

  // F. Skills Add Modal
  const addSkillBtn = document.getElementById('add-skill-btn');
  const saveSkillBtn = document.getElementById('save-skill-btn');
  const cancelSkillBtn = document.getElementById('cancel-skill-modal-btn');

  addSkillBtn.addEventListener('click', () => {
    document.getElementById('skill-name-input').value = "";
    openModal('profile-skill-modal');
  });

  saveSkillBtn.addEventListener('click', () => {
    const name = document.getElementById('skill-name-input').value.trim();
    if (!name) return;

    // Check if skill already exists
    const exists = state.profile.skills.find(s => s.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      alert("This skill is already on your profile!");
      return;
    }

    state.profile.skills.push({ name, endorsements: 0, endorsedByMe: false });
    saveStateToStorage();
    closeModal();
    renderProfile();
  });

  cancelSkillBtn.addEventListener('click', closeModal);

  // Certifications Add/Edit Modals
  const addCertBtn = document.getElementById('add-certification-btn');
  const saveCertBtn = document.getElementById('save-certification-btn');
  const deleteCertBtn = document.getElementById('delete-certification-btn');
  const cancelCertBtn = document.getElementById('cancel-certification-modal-btn');
  const closeCertBtn = document.getElementById('close-certification-modal-btn');

  if (addCertBtn) {
    addCertBtn.addEventListener('click', () => {
      document.getElementById('certification-modal-title').textContent = "Add certification";
      document.getElementById('edit-certification-index').value = "";
      document.getElementById('cert-name-input').value = "";
      document.getElementById('cert-org-input').value = "";
      document.getElementById('cert-issue-input').value = "";
      document.getElementById('cert-expire-input').value = "";
      document.getElementById('cert-id-input').value = "";
      document.getElementById('cert-url-input').value = "";

      deleteCertBtn.classList.add('hide-btn');
      openModal('profile-certification-modal');
    });
  }

  if (saveCertBtn) {
    saveCertBtn.addEventListener('click', () => {
      const name = document.getElementById('cert-name-input').value.trim();
      const issuer = document.getElementById('cert-org-input').value.trim();
      const issueDate = document.getElementById('cert-issue-input').value.trim();
      const expirationDate = document.getElementById('cert-expire-input').value.trim();
      const credentialId = document.getElementById('cert-id-input').value.trim();
      const credentialUrl = document.getElementById('cert-url-input').value.trim();
      const indexVal = document.getElementById('edit-certification-index').value;

      if (!name || !issuer || !issueDate) {
        alert("Name, issuing organization, and issue date are required.");
        return;
      }

      const certObj = { name, issuer, issueDate, expirationDate, credentialId, credentialUrl };

      if (!state.profile.certifications) state.profile.certifications = [];

      if (indexVal !== "") {
        state.profile.certifications[parseInt(indexVal)] = certObj;
      } else {
        state.profile.certifications.unshift(certObj);
      }

      saveStateToStorage();
      closeModal();
      renderProfile();
    });
  }

  if (deleteCertBtn) {
    deleteCertBtn.addEventListener('click', () => {
      const indexVal = document.getElementById('edit-certification-index').value;
      if (indexVal !== "" && state.profile.certifications) {
        state.profile.certifications.splice(parseInt(indexVal), 1);
        saveStateToStorage();
        closeModal();
        renderProfile();
      }
    });
  }

  if (cancelCertBtn) cancelCertBtn.addEventListener('click', closeModal);
  if (closeCertBtn) closeCertBtn.addEventListener('click', closeModal);

  // Achievements Add/Edit Modals
  const addAchBtn = document.getElementById('add-achievement-btn');
  const saveAchBtn = document.getElementById('save-achievement-btn');
  const deleteAchBtn = document.getElementById('delete-achievement-btn');
  const cancelAchBtn = document.getElementById('cancel-achievement-modal-btn');
  const closeAchBtn = document.getElementById('close-achievement-modal-btn');

  if (addAchBtn) {
    addAchBtn.addEventListener('click', () => {
      document.getElementById('achievement-modal-title').textContent = "Add achievement";
      document.getElementById('edit-achievement-index').value = "";
      document.getElementById('ach-title-input').value = "";
      document.getElementById('ach-issuer-input').value = "";
      document.getElementById('ach-date-input').value = "";
      document.getElementById('ach-desc-input').value = "";

      deleteAchBtn.classList.add('hide-btn');
      openModal('profile-achievement-modal');
    });
  }

  if (saveAchBtn) {
    saveAchBtn.addEventListener('click', () => {
      const title = document.getElementById('ach-title-input').value.trim();
      const issuer = document.getElementById('ach-issuer-input').value.trim();
      const date = document.getElementById('ach-date-input').value.trim();
      const description = document.getElementById('ach-desc-input').value.trim();
      const indexVal = document.getElementById('edit-achievement-index').value;

      if (!title || !issuer || !date) {
        alert("Title, associated issuer, and date are required.");
        return;
      }

      const achObj = { title, issuer, date, description };

      if (!state.profile.achievements) state.profile.achievements = [];

      if (indexVal !== "") {
        state.profile.achievements[parseInt(indexVal)] = achObj;
      } else {
        state.profile.achievements.unshift(achObj);
      }

      saveStateToStorage();
      closeModal();
      renderProfile();
    });
  }

  if (deleteAchBtn) {
    deleteAchBtn.addEventListener('click', () => {
      const indexVal = document.getElementById('edit-achievement-index').value;
      if (indexVal !== "" && state.profile.achievements) {
        state.profile.achievements.splice(parseInt(indexVal), 1);
        saveStateToStorage();
        closeModal();
        renderProfile();
      }
    });
  }

  if (cancelAchBtn) cancelAchBtn.addEventListener('click', closeModal);
  if (closeAchBtn) closeAchBtn.addEventListener('click', closeModal);

  // G. Easy Apply Job Modal Submission
  const submitApplyBtn = document.getElementById('submit-job-application-btn');
  const cancelApplyBtn = document.getElementById('cancel-job-apply-modal-btn');

  submitApplyBtn.addEventListener('click', () => {
    const name = document.getElementById('apply-fullname').value.trim();
    const email = document.getElementById('apply-email').value.trim();
    const phone = document.getElementById('apply-phone').value.trim();

    if (!name || !email || !phone) {
      alert("All fields are required to apply.");
      return;
    }

    // Set job as applied in state
    const job = state.jobs.find(j => j.id === state.currentJobId);
    if (job) {
      job.applied = true;
      saveStateToStorage();
      alert(`Application submitted successfully for ${job.title} at ${job.company}!`);
    }

    closeModal();
    renderJobs();
  });

  cancelApplyBtn.addEventListener('click', closeModal);
}

// 7. INTERACTIVE SHELL LOGIC (Header Search, Me Dropdown, etc.)
function initShellListeners() {
  // A. Me Dropdown toggle
  const dropdownTrigger = document.getElementById('profile-dropdown-trigger');
  const dropdownMenu = document.getElementById('profile-dropdown');

  dropdownTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    if (!dropdownTrigger.contains(e.target)) {
      dropdownMenu.classList.remove('active');
    }
  });

  // B. Global Search Bar logic
  const searchInput = document.getElementById('global-search');
  const searchMenu = document.getElementById('search-dropdown-menu');

  searchInput.addEventListener('focus', () => {
    searchMenu.classList.add('active');
    renderSearchRecommendations('');
  });

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    renderSearchRecommendations(query);
  });

  document.addEventListener('click', (e) => {
    const container = document.querySelector('.search-container');
    if (!container.contains(e.target)) {
      searchMenu.classList.remove('active');
    }
  });

  function renderSearchRecommendations(query) {
    searchMenu.innerHTML = '';
    
    // recommendations: list of jobs, connections, recent hashtags
    const recs = [
      { type: "hashtag", title: "javascript", subtitle: "250K+ posts" },
      { type: "hashtag", title: "webdevelopment", subtitle: "120K+ posts" },
      { type: "profile", title: "Alice Smith", subtitle: "HR Specialist at Tech Corp", avatar: ASSETS.aliceAvatar },
      { type: "profile", title: "Bob Vance", subtitle: "Product Manager at Finance Inc.", avatar: ASSETS.bobAvatar },
      { type: "job", title: "Senior Front End Developer", subtitle: "Tech Corp • San Francisco" }
    ];

    const filtered = recs.filter(r => r.title.toLowerCase().includes(query));

    if (filtered.length === 0) {
      searchMenu.innerHTML = '<div style="padding: 12px; text-align: center; color: var(--text-gray);">No matches found</div>';
      return;
    }

    filtered.forEach(item => {
      const div = document.createElement('div');
      div.className = 'search-item';
      
      let iconHTML = '🔍';
      if (item.type === 'hashtag') iconHTML = '#️⃣';
      if (item.type === 'profile') iconHTML = `<img src="${item.avatar}" style="width:24px;height:24px;border-radius:50%;object-fit:cover;">`;
      if (item.type === 'job') iconHTML = '💼';

      div.innerHTML = `
        <div class="search-item-icon">${iconHTML}</div>
        <div class="search-item-info">
          <span class="search-item-title">${item.title}</span>
          <span class="search-item-subtitle">${item.subtitle}</span>
        </div>
      `;

      div.addEventListener('mousedown', () => {
        searchInput.value = item.title;
        searchMenu.classList.remove('active');
        
        // Context routing depending on recommendation type
        if (item.type === 'profile') {
          // Switch to Messaging view and select user chat
          const chat = state.chats.find(c => c.name === item.title);
          if (chat) {
            state.currentChatId = chat.id;
            saveStateToStorage();
            document.querySelector('.nav-item[data-tab="messaging"]').click();
          }
        } else if (item.type === 'job') {
          // Switch to Jobs and focus target job
          const job = state.jobs.find(j => j.title === item.title);
          if (job) {
            state.currentJobId = job.id;
            document.getElementById('job-search-title').value = item.title;
            saveStateToStorage();
            document.querySelector('.nav-item[data-tab="jobs"]').click();
          }
        } else if (item.type === 'hashtag') {
          // Filter Feed posts
          document.querySelector('.nav-item[data-tab="home"]').click();
          const posts = state.posts.filter(p => p.content.toLowerCase().includes(`#${item.title}`));
          if (posts.length > 0) {
            // Simulated feed filter (just alert user for details)
            alert(`Filtering feed by hashtag #${item.title}`);
          }
        }
      });

      searchMenu.appendChild(div);
    });
  }

  // Bind jobs page search button click
  document.getElementById('search-jobs-submit-btn').addEventListener('click', () => {
    renderJobs();
  });
  // Handle keyenter on job inputs
  document.getElementById('job-search-title').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') renderJobs();
  });
  document.getElementById('job-search-location').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') renderJobs();
  });

  // News list expansions trigger
  const newsBtn = document.querySelector('.show-more-news-btn');
  if (newsBtn) {
    newsBtn.addEventListener('click', () => {
      alert("LinkedIn News items are updated in real-time. Showing all latest breaking professional news!");
    });
  }

  // Sign out simulation
  document.getElementById('sign-out-btn').addEventListener('click', (e) => {
    e.preventDefault();
    if (confirm("Are you sure you want to sign out and reset the clone to default data?")) {
      localStorage.removeItem('linkedin_clone_state');
      location.reload();
    }
  });
}

// 8. ON INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  updateBadges();
  initRouter();
  initShellListeners();
  initModalListeners();
});
