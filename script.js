/* =========================================================
   MASTER CONFIGURATION — 100% OF TEXT, DATES, PHOTOS & FLOWERS
   Edit any text, image URL, or date below—or click "Edit" in
   the website navbar to customize everything live in browser!
========================================================= */
const DEFAULT_SITE_CONFIG = {
  // 1. Relationship Start Date (YYYY-MM-DDTHH:MM:SS) for live Days/Hours/Mins/Secs counter
  anniversaryStartDate: "2026-03-19T00:00:00",

  // 2. Curtain Entrance Screen Text
  curtain: {
    kicker: "A Romantic Celebration",
    title: "Happy Anniversary Oun",
    subtitle:
      "Behind this veil lies every heartbeat, every laugh, and every memory we have built together.",
    buttonLabel: "Open Our Story oun",
  },

  // 3. Top Glass Navbar Text
  navbar: {
    brandName: "Our Story",
    ourPhotoLink: "Our Photo",
    favoritePhotoLink: "Favorite Photo",
    messageLink: "Message",
    editButtonLabel: "Edit",
  },

  // 4. Hero Section Text & Timer Labels
  hero: {
    timerLabel: "Together For",
    daysLabel: "Days",
    hoursLabel: "Hours",
    minutesLabel: "Mins",
    secondsLabel: "Secs",
    badgeText: "Celebrating Our Love",
    heading: "Happy Anniversary",
    description:
      "Happy Anniversary 9 months together Oun,every moment with you becomes a beautiful memory",
    primaryButtonLabel: "Explore Our Memories",
    secondaryButtonLabel: "Open Love Letter",
    bouquetTag: "Forever Yours",
  },

  // 5. Section Headings & Labels
  sections: {
    photosKicker: "Captured Forever",
    photosTitle: "Our Photo",
    photosSubtitle:
      "Click any floating memory frame to read the story behind the moment oun ❤️.",
    gardenKicker: "Swipe to Explore",
    gardenTitle: "Favorite Photo",
    gardenSubtitle:
      "Swipe left or right through our enchanted blue flower garden, or tap a bouquet to reveal its hidden memory.",
    gardenRevealButton: "Reveal Flower Memory",
    messageKicker: "Written In Blue Ink",
    messageTitle: "Message",
    messageSubtitle:
      "Tap the sealed envelope below to open your anniversary letter.",
    envelopeToLabel: "For My Favorite Person Chhy",
    envelopeHintLabel: "Click the seal to open mail",
    closeMailButton: "Fold Back Into Envelope",
    modalPrevLabel: "← Previous",
    modalNextLabel: "Next →",
    footerText: "Made with endless love for our anniversary • Forever & Always",
  },

  // 6. Background Music ("Perfect — Ed Sheeran")
  music: {
    title: "Perfect — Ed Sheeran",
    subtitle: "Romantic Anniversary Soundtrack",
    bgMusicUrl: "Edd_Sheeran_-_Perfect_(mp3.pm).mp3", // Optional: paste your direct MP3 link of "Perfect" here
  },

  // 7. Replaceable Flower Images (Curated blue flower photography — swap any URL anytime)
  flowerImages: {
    curtainEmblem:
      "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=85",
    heroMainBouquet:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=85",
    heroSideLeft:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=85",
    heroSideRight:
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=600&q=85",
  },

  // 8. Our Photo Section — Floating Memory Cards
  memories: [
    {
      title: "Where Our Story Began",
      date: "Chapter I",
      image: "./img/photo_2026-12-14_22-55-33.jpg",
      message:
        "I've had feelings for you since our days at ACE. Even when we were just friends, I already fell in love with the person you are. There's something about you that makes me feel safe, comfortable, and happy whenever I talk to you.From our very first conversation, time slowed down. I still remember the way your smile lit up the entire room and made everything feel effortless.🙈",
    },
    {
      title: "Lost Touch",
      date: "Chapter II",
      image: "./img/photo_2026-12-14_22-55-40.jpg",
      message:
        "I still remember the last time we saw each other, on the day of our IELTS exam. After we finished the exam, I was waiting for you to call a PassApp. At that moment, I really wanted to confess my feelings to you, but I felt like it wasn't the right time. So I just watched you leave, looking back at you as you walked away, wishing I had the courage to tell you how I felt.😭",
    },
    {
      title: "Get in Touch Back",
      date: "Chapter III",
      image: "./img/photo_2026-12-14_22-55-42.jpg",
      message:
        "After we lost touch, I missed our conversations, our chats, and even my silly friend. I wanted to talk to you so many times, but somehow, I just couldn't bring myself to do it. And thank you, truly, for adding me to your MLBB account. You probably don't realize how happy that made me. I acted like I didn't care, but deep down, I was genuinely so happy. At that moment, all I wanted was to hug you and tell you how much I've loved and misses you all this time🥰",
    },
    {
      title: "Starting Our Relationship",
      date: "Chapter IV",
      image: "./img/photo_2026-12-14_22-55-45.jpg",
      message:
        "Thank you for choosing me. Thank you for forgiving me for all the stupid things I've done. As you know, this was my first time falling in love, and I was still learning how to love someone the right way. I always tried to become a better person and make you happy, but sometimes, because of my irresponsibility and mistakes, I still ended up making you cry and feel sad. I'm truly sorry for that. Thank you for everything, for your patience, your forgiveness, and for giving me the chance to experience what it feels like to love someone so deeply. I'll always be grateful for you oun.😻",
    },
    {
      title: "Here' s to Forever",
      date: "Our Anniversary",
      image: "./img/photo_2026-12-14_22-55-51.jpg",
      message:
        "From the day I confessed my feelings to you until now, it's already been 9 months together. Honestly, I don't even know what words could describe how much I love you Oun. No matter how hard I try, words will never be enough to express how much you mean to me. Once again, thank you for choosing me, for staying with me, and for being part of my life. I'm so lucky to have you. Happy 9 month anniversary, na Oun Sml bong. I love you so much❤️",
    },
  ],

  // 9. Favorite Photo Section — Swipeable Interactive Flower Garden
  flowers: [
    {
      id: "sapphire-rose",
      tag: "Favorite I",
      name: "Your Smile",
      description:
        "You look so beautiful whenever you smile, and I honestly can't get enough of it. I really love your smile, Oun. It always makes my day a little brighter. ❤️",
      flowerImage: "./img/photo_2026-12-14_23-04-34.jpg",
      memoryImage: "./img/photo_2026-12-14_23-04-34.jpg",
      message:
        "This picture was taken after we finished Chinese class, when we went to Fun Mall to eat together. One of those little moments with you that I'll always remember. ❤️Just like a rare blue rose, what we share is one in a million. Thank you for choosing me every single day.",
    },
    {
      id: "lace-daisies",
      tag: "Favorite II",
      name: "Your Eyes",
      description:
        "Your eyes are so bright and beautiful, Oun. I could look into them forever. I love them so much. ❤️",
      flowerImage: "./img/photo_2026-12-14_23-04-38.jpg",
      memoryImage: "./img/photo_2026-12-14_23-04-38.jpg",
      message:
        "This photo was taken when we went to a café together after visiting the selfie booth. I still remember that day, especially the taste of that chocolate. It was so strange. 😂",
    },
    {
      id: "glacier-hydrangea",
      tag: "Favorite III",
      name: "Your Cheek",
      description:
        "Your cheeks are so soft and cute, Oun. Every time I see them, I just want to give you a little kiss. You're just too adorable. ❤️",
      flowerImage: "./img/photo_2026-12-14_23-04-41.jpg",
      memoryImage: "./img/photo_2026-12-14_23-04-41.jpg",
      message:
        "This photo was taken when we went to a café together after visiting the selfie booth. I still remember that day, especially the taste of that chocolate. It was so strange. 😂",
    },
    {
      id: "celestial-lily",
      tag: "Favorite IV",
      name: "Your Lip",
      description:
        "Your lips are so cute, Oun. I really want to kiss it too. I wish I could give you a sweet little kiss right now. ❤️",
      flowerImage:
        "./img/photo_2026-12-14_22-56-06.jpg",
      memoryImage:
        "./img/photo_2026-12-14_22-56-06.jpg",
      message:
        "You look soooooo beautiful oun sml.",
    },
  ],

  // 10. Message Section — Love Letter Content
  loveLetter: {
    date: "On Our Special Anniversary",
    salutation: "My Dearest Love,",
    paragraphs: [
      "As I sit down to celebrate another month with you, I find myself amazed at how deeply you have transformed my world.",
      "I made this website for you, my special girl. I put my love and effort into it, and I really hope you like it, Oun Chhy. ❤️",
      "Here is to every memory we have painted so far, and to a lifetime of new adventures waiting ahead of us. Happy Anniversary, my love.",
    ],
    closingLine: "Forever and always yours,",
    signature: "Your Loving Partner To Lymeng",
  },
};

/* Load saved edits from browser localStorage if present, merged cleanly with defaults */
const STORAGE_KEY = "anniversary_site_config_v2";
let SITE_CONFIG = loadSiteConfig();

function loadSiteConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      curtain: { ...DEFAULT_SITE_CONFIG.curtain, ...(parsed.curtain || {}) },
      navbar: { ...DEFAULT_SITE_CONFIG.navbar, ...(parsed.navbar || {}) },
      hero: { ...DEFAULT_SITE_CONFIG.hero, ...(parsed.hero || {}) },
      sections: { ...DEFAULT_SITE_CONFIG.sections, ...(parsed.sections || {}) },
      music: { ...DEFAULT_SITE_CONFIG.music, ...(parsed.music || {}) },
      flowerImages: {
        ...DEFAULT_SITE_CONFIG.flowerImages,
        ...(parsed.flowerImages || {}),
      },
      memories:
        Array.isArray(parsed.memories) && parsed.memories.length
          ? parsed.memories
          : DEFAULT_SITE_CONFIG.memories,
      flowers:
        Array.isArray(parsed.flowers) && parsed.flowers.length
          ? parsed.flowers
          : DEFAULT_SITE_CONFIG.flowers,
      loveLetter: {
        ...DEFAULT_SITE_CONFIG.loveLetter,
        ...(parsed.loveLetter || {}),
      },
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
  }
}

/* =========================================================
   0. LIVE RELATIONSHIP TIMER (DAYS, HOURS, MINUTES, SECONDS)
========================================================= */
function updateRelationshipTimer() {
  const startTime = new Date(SITE_CONFIG.anniversaryStartDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - startTime);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const dEl = document.getElementById("count-days");
  const hEl = document.getElementById("count-hours");
  const mEl = document.getElementById("count-minutes");
  const sEl = document.getElementById("count-seconds");

  if (dEl) dEl.textContent = String(days).padStart(3, "0");
  if (hEl) hEl.textContent = String(hours).padStart(2, "0");
  if (mEl) mEl.textContent = String(minutes).padStart(2, "0");
  if (sEl) sEl.textContent = String(seconds).padStart(2, "0");
}
setInterval(updateRelationshipTimer, 1000);

/* =========================================================
   1. BACKGROUND MUSIC ("PERFECT — ED SHEERAN")
========================================================= */
const musicPlayerPill = document.getElementById("music-player");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");
const bgAudioEl = document.getElementById("bg-audio-element");
const musicFileInput = document.getElementById("music-file-input");

let isMusicPlaying = false;
let audioCtx = null;
let synthTimer = null;
let useExternalAudio = false;

function setMusicUI(playing) {
  isMusicPlaying = playing;
  if (!musicPlayerPill) return;
  if (playing) {
    musicPlayerPill.classList.add("playing");
    iconPlay.style.display = "none";
    iconPause.style.display = "block";
  } else {
    musicPlayerPill.classList.remove("playing");
    iconPlay.style.display = "block";
    iconPause.style.display = "none";
  }
}

/* Expressive 6/8 Acoustic Guitar & Piano Arrangement of "Perfect" (Ab Major) */
function startPerfectMelody() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (err) {
    return;
  }

  const N = {
    Ab2: 103.83,
    Eb3: 155.56,
    F3: 174.61,
    Db3: 138.59,
    Ab3: 207.65,
    Bb3: 233.08,
    C4: 261.63,
    Db4: 277.18,
    Eb4: 311.13,
    F4: 349.23,
    G4: 392.0,
    Ab4: 415.3,
    Bb4: 466.16,
    C5: 523.25,
    Db5: 554.37,
    Eb5: 622.25,
  };

  const progression = [
    {
      bass: N.Ab2,
      arp: [N.Ab3, N.C4, N.Eb4, N.Ab4, N.Eb4, N.C4],
      mel: [N.Eb4, N.Eb4, N.F4, N.Eb4, N.C4, N.Ab3],
    },
    {
      bass: N.F3,
      arp: [N.F3, N.Ab3, N.C4, N.F4, N.C4, N.Ab3],
      mel: [N.C5, N.C5, N.Bb4, N.Ab4, N.Bb4, N.C5],
    },
    {
      bass: N.Db3,
      arp: [N.Db3, N.F3, N.Ab3, N.Db4, N.Ab3, N.F3],
      mel: [N.Db5, N.C5, N.Bb4, N.Ab4, N.F4, N.Ab4],
    },
    {
      bass: N.Eb3,
      arp: [N.Eb3, N.G4 / 2, N.Bb3, N.Eb4, N.Bb3, N.G4 / 2],
      mel: [N.Bb4, N.Bb4, N.C5, N.Bb4, N.Ab4, N.G4],
    },
    {
      bass: N.Ab2,
      arp: [N.Ab3, N.C4, N.Eb4, N.Ab4, N.Eb4, N.C4],
      mel: [N.C5, N.Bb4, N.Ab4, N.Eb5, N.C5, N.Ab4],
    },
    {
      bass: N.F3,
      arp: [N.F3, N.Ab3, N.C4, N.F4, N.C4, N.Ab3],
      mel: [N.Db5, N.C5, N.Bb4, N.Ab4, N.F4, N.Ab4],
    },
    {
      bass: N.Db3,
      arp: [N.Db3, N.F3, N.Ab3, N.Db4, N.Ab3, N.F3],
      mel: [N.Bb4, N.Ab4, N.F4, N.Ab4, N.Bb4, N.C5],
    },
    {
      bass: N.Eb3,
      arp: [N.Eb3, N.G4 / 2, N.Bb3, N.Eb4, N.Bb3, N.G4 / 2],
      mel: [N.Ab4, 0, 0, N.Ab4, 0, 0],
    },
  ];

  let bar = 0;
  let eighth = 0;

  function playTone(freq, duration, gainPeak, type = "sine") {
    if (!freq || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  function tick() {
    const currentBar = progression[bar % progression.length];
    if (eighth === 0) playTone(currentBar.bass, 2.2, 0.05, "triangle");
    playTone(currentBar.arp[eighth], 1.0, 0.025, "sine");
    const melFreq = currentBar.mel[eighth];
    if (melFreq > 0) {
      playTone(melFreq, 1.35, 0.05, "sine");
      playTone(melFreq * 2, 0.9, 0.01, "triangle");
    }
    eighth++;
    if (eighth >= 6) {
      eighth = 0;
      bar++;
    }
  }

  tick();
  clearInterval(synthTimer);
  synthTimer = setInterval(tick, 340);
}

function stopPerfectMelody() {
  clearInterval(synthTimer);
  synthTimer = null;
}

function playBackgroundMusic() {
  try {
    if (useExternalAudio && bgAudioEl && bgAudioEl.src) {
      bgAudioEl.volume = 0.75;
      bgAudioEl
        .play()
        .then(() => setMusicUI(true))
        .catch(() => {
          startPerfectMelody();
          setMusicUI(true);
        });
    } else {
      startPerfectMelody();
      setMusicUI(true);
    }
  } catch (err) {
    console.warn("Audio start skipped:", err);
  }
}

function pauseBackgroundMusic() {
  if (useExternalAudio && bgAudioEl) bgAudioEl.pause();
  stopPerfectMelody();
  setMusicUI(false);
}

if (musicToggleBtn) {
  musicToggleBtn.addEventListener("click", () => {
    if (isMusicPlaying) pauseBackgroundMusic();
    else playBackgroundMusic();
  });
}

if (musicFileInput) {
  musicFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    stopPerfectMelody();
    bgAudioEl.src = objectUrl;
    useExternalAudio = true;
    document.getElementById("music-track-title").textContent =
      file.name.replace(/\.[^/.]+$/, "");
    document.getElementById("music-track-sub").textContent =
      "Custom Audio Loaded";
    playBackgroundMusic();
  });
}

/* =========================================================
   2. POPULATE ALL TEXT, IMAGES, MEMORIES, GARDEN & LETTER
========================================================= */
function populateAllContent() {
  // Curtain
  document.getElementById("curtain-kicker").textContent =
    SITE_CONFIG.curtain.kicker;
  document.getElementById("curtain-title").textContent =
    SITE_CONFIG.curtain.title;
  document.getElementById("curtain-subtitle").textContent =
    SITE_CONFIG.curtain.subtitle;
  document.getElementById("curtain-btn-label").textContent =
    SITE_CONFIG.curtain.buttonLabel;
  document.getElementById("curtain-flower-img").src =
    SITE_CONFIG.flowerImages.curtainEmblem;

  // Navbar
  document.getElementById("nav-brand-text").textContent =
    SITE_CONFIG.navbar.brandName;
  document.getElementById("nav-link-photos").textContent =
    SITE_CONFIG.navbar.ourPhotoLink;
  document.getElementById("nav-link-garden").textContent =
    SITE_CONFIG.navbar.favoritePhotoLink;
  document.getElementById("nav-link-message").textContent =
    SITE_CONFIG.navbar.messageLink;
  document.getElementById("nav-edit-label").textContent =
    SITE_CONFIG.navbar.editButtonLabel;

  // Hero & Timer
  document.getElementById("timer-label").textContent =
    SITE_CONFIG.hero.timerLabel;
  document.getElementById("unit-days-lbl").textContent =
    SITE_CONFIG.hero.daysLabel;
  document.getElementById("unit-hours-lbl").textContent =
    SITE_CONFIG.hero.hoursLabel;
  document.getElementById("unit-minutes-lbl").textContent =
    SITE_CONFIG.hero.minutesLabel;
  document.getElementById("unit-seconds-lbl").textContent =
    SITE_CONFIG.hero.secondsLabel;
  document.getElementById("hero-badge-text").textContent =
    SITE_CONFIG.hero.badgeText;
  document.getElementById("hero-heading").textContent =
    SITE_CONFIG.hero.heading;
  document.getElementById("hero-description").textContent =
    SITE_CONFIG.hero.description;
  document.getElementById("hero-primary-btn-label").textContent =
    SITE_CONFIG.hero.primaryButtonLabel;
  document.getElementById("hero-secondary-btn-label").textContent =
    SITE_CONFIG.hero.secondaryButtonLabel;
  document.getElementById("hero-bouquet-tag").textContent =
    SITE_CONFIG.hero.bouquetTag;
  document.getElementById("hero-main-bouquet-img").src =
    SITE_CONFIG.flowerImages.heroMainBouquet;
  document.getElementById("hero-side-left-img").src =
    SITE_CONFIG.flowerImages.heroSideLeft;
  document.getElementById("hero-side-right-img").src =
    SITE_CONFIG.flowerImages.heroSideRight;

  // Section Headings & Labels
  document.getElementById("photos-kicker").textContent =
    SITE_CONFIG.sections.photosKicker;
  document.getElementById("photos-title").textContent =
    SITE_CONFIG.sections.photosTitle;
  document.getElementById("photos-subtitle").textContent =
    SITE_CONFIG.sections.photosSubtitle;
  document.getElementById("garden-kicker").textContent =
    SITE_CONFIG.sections.gardenKicker;
  document.getElementById("garden-title").textContent =
    SITE_CONFIG.sections.gardenTitle;
  document.getElementById("garden-subtitle").textContent =
    SITE_CONFIG.sections.gardenSubtitle;
  document.getElementById("garden-reveal-btn-label").textContent =
    SITE_CONFIG.sections.gardenRevealButton;
  document.getElementById("message-kicker").textContent =
    SITE_CONFIG.sections.messageKicker;
  document.getElementById("message-title").textContent =
    SITE_CONFIG.sections.messageTitle;
  document.getElementById("message-subtitle").textContent =
    SITE_CONFIG.sections.messageSubtitle;
  document.getElementById("envelope-to-label").textContent =
    SITE_CONFIG.sections.envelopeToLabel;
  document.getElementById("envelope-hint-label").textContent =
    SITE_CONFIG.sections.envelopeHintLabel;
  document.getElementById("close-mail-btn").textContent =
    SITE_CONFIG.sections.closeMailButton;
  document.getElementById("modal-prev-btn").textContent =
    SITE_CONFIG.sections.modalPrevLabel;
  document.getElementById("modal-next-btn").textContent =
    SITE_CONFIG.sections.modalNextLabel;
  document.getElementById("footer-text").textContent =
    SITE_CONFIG.sections.footerText;

  // Music Info
  document.getElementById("music-track-title").textContent =
    SITE_CONFIG.music.title;
  document.getElementById("music-track-sub").textContent =
    SITE_CONFIG.music.subtitle;
  if (
    SITE_CONFIG.music.bgMusicUrl &&
    SITE_CONFIG.music.bgMusicUrl.trim() !== ""
  ) {
    bgAudioEl.src = SITE_CONFIG.music.bgMusicUrl.trim();
    useExternalAudio = true;
  } else {
    useExternalAudio = false;
  }

  // Love Letter
  document.getElementById("letter-date-display").textContent =
    SITE_CONFIG.loveLetter.date;
  document.getElementById("letter-salutation").textContent =
    SITE_CONFIG.loveLetter.salutation;
  const paragraphsContainer = document.getElementById("letter-paragraphs");
  paragraphsContainer.innerHTML = "";
  SITE_CONFIG.loveLetter.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    paragraphsContainer.appendChild(p);
  });
  document.getElementById("letter-closing-line").textContent =
    SITE_CONFIG.loveLetter.closingLine;
  document.getElementById("letter-signature").textContent =
    SITE_CONFIG.loveLetter.signature;

  // Memories & Garden
  renderMemories();
  renderGarden();
  updateRelationshipTimer();
}

/* =========================================================
   3. FLOATING BLUE PETALS & SPARKLES PARTICLE ENGINE
========================================================= */
const canvas = document.getElementById("petal-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
const isMobile = window.innerWidth < 768;
const PARTICLE_COUNT = isMobile ? 26 : 48;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class PetalParticle {
  constructor(burst = false) {
    this.reset(burst);
  }
  reset(burst = false) {
    this.isSparkle = Math.random() < 0.36;
    this.x = burst
      ? canvas.width * 0.5 + (Math.random() - 0.5) * 260
      : Math.random() * canvas.width;
    this.y = burst
      ? canvas.height * 0.45 + (Math.random() - 0.5) * 180
      : -20 - Math.random() * canvas.height;
    this.size = this.isSparkle
      ? 1.8 + Math.random() * 2.6
      : 6 + Math.random() * 8;
    this.speedY = burst
      ? -1.5 + Math.random() * 3.8
      : 0.45 + Math.random() * 1.15;
    this.speedX = burst
      ? (Math.random() - 0.5) * 6.5
      : (Math.random() - 0.5) * 0.85;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.03;
    this.swayOffset = Math.random() * 100;
    this.alpha = 0.45 + Math.random() * 0.5;
    const blues = [
      "rgba(186, 230, 253,",
      "rgba(125, 211, 252,",
      "rgba(224, 242, 254,",
      "rgba(147, 197, 253,",
    ];
    this.colorPrefix = blues[Math.floor(Math.random() * blues.length)];
  }
  update(time) {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(time * 0.0012 + this.swayOffset) * 0.45;
    this.angle += this.spin;
    if (
      this.y > canvas.height + 30 ||
      this.x < -40 ||
      this.x > canvas.width + 40
    ) {
      this.reset(false);
    }
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    if (this.isSparkle) {
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#7dd3fc";
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -this.size);
      ctx.bezierCurveTo(
        this.size * 0.85,
        -this.size * 0.4,
        this.size * 0.85,
        this.size * 0.6,
        0,
        this.size,
      );
      ctx.bezierCurveTo(
        -this.size * 0.85,
        this.size * 0.6,
        -this.size * 0.85,
        -this.size * 0.4,
        0,
        -this.size,
      );
      ctx.fillStyle = `${this.colorPrefix} ${this.alpha})`;
      ctx.fill();
    }
    ctx.restore();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(new PetalParticle(false));
}

function triggerPetalBurst(count = 24) {
  for (let i = 0; i < count; i++) {
    particles.push(new PetalParticle(true));
  }
  setTimeout(() => {
    if (particles.length > PARTICLE_COUNT) {
      particles.splice(PARTICLE_COUNT, particles.length - PARTICLE_COUNT);
    }
  }, 4500);
}

function animateParticles(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update(time);
    particles[i].draw();
  }
  requestAnimationFrame(animateParticles);
}
requestAnimationFrame(animateParticles);

/* =========================================================
   4. CURTAIN OPENING & ENTRANCE ANIMATION (FAIL-SAFE)
========================================================= */
const curtainOverlay = document.getElementById("curtain-overlay");
const openCurtainBtn = document.getElementById("open-curtain-btn");

let curtainAlreadyOpened = false;

function openCurtainExperience(e) {
  if (e) e.preventDefault();
  if (curtainAlreadyOpened) return;
  curtainAlreadyOpened = true;

  // 1. Trigger CSS slide immediately so curtains always open smoothly
  curtainOverlay.classList.add("curtain-opening");
  triggerPetalBurst(28);
  playBackgroundMusic();

  // 2. Enhance with GSAP if loaded
  if (typeof gsap !== "undefined") {
    try {
      gsap.fromTo(
        "#hero-main-bouquet",
        { scale: 0.84, opacity: 0, y: 26 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.35,
          delay: 0.35,
          ease: "back.out(1.4)",
        },
      );
      gsap.fromTo(
        ".hero-text-col > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.45,
          ease: "power3.out",
        },
      );
    } catch (err) {
      console.warn("GSAP hero entrance skipped:", err);
    }
  }

  // 3. Remove overlay from interaction after curtains finish sliding
  setTimeout(() => {
    curtainOverlay.classList.add("curtain-hidden");
    curtainOverlay.style.display = "none";
  }, 1750);
}

if (openCurtainBtn) {
  openCurtainBtn.addEventListener("click", openCurtainExperience);
}

/* =========================================================
   5. HERO 3D PARALLAX & BOUQUET TILT INTERACTION
========================================================= */
const heroSection = document.getElementById("hero");
const heroMainBouquet = document.getElementById("hero-main-bouquet");
const heroSideLeft = document.getElementById("hero-side-left");
const heroSideRight = document.getElementById("hero-side-right");

if (heroSection && !isMobile) {
  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    if (heroMainBouquet) {
      heroMainBouquet.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 10}deg) translateY(${ny * -10}px)`;
    }
    if (heroSideLeft) {
      heroSideLeft.style.transform = `rotate(-11deg) translate(${nx * -18}px, ${ny * -12}px)`;
    }
    if (heroSideRight) {
      heroSideRight.style.transform = `rotate(11deg) translate(${nx * 18}px, ${ny * -12}px)`;
    }
  });

  heroSection.addEventListener("mouseleave", () => {
    if (heroMainBouquet)
      heroMainBouquet.style.transform =
        "rotateY(0deg) rotateX(0deg) translateY(0)";
    if (heroSideLeft) heroSideLeft.style.transform = "rotate(-11deg)";
    if (heroSideRight) heroSideRight.style.transform = "rotate(11deg)";
  });
}

/* =========================================================
   6. OUR PHOTO SECTION & LIGHTBOX MODAL
========================================================= */
const memoriesGrid = document.getElementById("memories-grid");
const memoryModal = document.getElementById("memory-modal");
const modalImg = document.getElementById("modal-img");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalNavRow = document.getElementById("modal-nav-row");
const modalPrevBtn = document.getElementById("modal-prev-btn");
const modalNextBtn = document.getElementById("modal-next-btn");
const modalCloseBtn = document.getElementById("modal-close-btn");

let currentMemoryIndex = 0;

function renderMemories() {
  memoriesGrid.innerHTML = "";
  SITE_CONFIG.memories.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "memory-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open memory: ${item.title}`);

    card.innerHTML = `
      <div class="memory-photo-wrap">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <span class="memory-date-pill">${item.date}</span>
      </div>
      <div class="memory-meta">
        <h3 class="memory-title">${item.title}</h3>
        <p class="memory-excerpt">${item.message}</p>
      </div>
    `;

    card.addEventListener("click", () => openMemoryModal(index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMemoryModal(index);
      }
    });

    memoriesGrid.appendChild(card);
  });
}

function openMemoryModal(index) {
  currentMemoryIndex =
    (index + SITE_CONFIG.memories.length) % SITE_CONFIG.memories.length;
  const item = SITE_CONFIG.memories[currentMemoryIndex];
  modalImg.src = item.image;
  modalTag.textContent = item.date;
  modalTitle.textContent = item.title;
  modalMessage.textContent = item.message;
  modalNavRow.style.display = "flex";
  memoryModal.classList.add("open");
}

function openFlowerMemoryModal(flower) {
  modalImg.src = flower.memoryImage;
  modalTag.textContent = flower.name;
  modalTitle.textContent = flower.tag;
  modalMessage.textContent = flower.message;
  modalNavRow.style.display = "none";
  memoryModal.classList.add("open");
}

function closeModal() {
  memoryModal.classList.remove("open");
}

modalPrevBtn.addEventListener("click", () =>
  openMemoryModal(currentMemoryIndex - 1),
);
modalNextBtn.addEventListener("click", () =>
  openMemoryModal(currentMemoryIndex + 1),
);
modalCloseBtn.addEventListener("click", closeModal);
memoryModal.addEventListener("click", (e) => {
  if (e.target === memoryModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && memoryModal.classList.contains("open"))
    closeModal();
});

/* =========================================================
   7. FAVORITE PHOTO — INTERACTIVE SWIPEABLE FLOWER GARDEN
========================================================= */
const gardenStage = document.getElementById("garden-stage");
const gardenDots = document.getElementById("garden-dots");
const gardenFlowerTag = document.getElementById("garden-flower-tag");
const gardenFlowerName = document.getElementById("garden-flower-name");
const gardenFlowerDesc = document.getElementById("garden-flower-desc");
const gardenRevealBtn = document.getElementById("garden-reveal-btn");
const gardenPrevBtn = document.getElementById("garden-prev");
const gardenNextBtn = document.getElementById("garden-next");
const gardenSwipeArea = document.getElementById("garden-swipe-area");

let activeFlowerIdx = 0;

function renderGarden() {
  gardenStage.innerHTML = "";
  gardenDots.innerHTML = "";

  SITE_CONFIG.flowers.forEach((flower, idx) => {
    const slide = document.createElement("div");
    slide.className = "flower-slide-item";
    slide.innerHTML = `
      <div class="flower-aura"></div>
      <div class="garden-flower-card">
        <img src="${flower.flowerImage}" alt="${flower.name}" loading="lazy" />
      </div>
    `;

    slide.addEventListener("click", () => {
      if (idx === activeFlowerIdx) {
        triggerPetalBurst(14);
        openFlowerMemoryModal(flower);
      } else {
        setActiveFlower(idx);
      }
    });

    gardenStage.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "garden-dot";
    dot.setAttribute("aria-label", `Select ${flower.name}`);
    dot.addEventListener("click", () => setActiveFlower(idx));
    gardenDots.appendChild(dot);
  });

  updateGardenClasses();
}

function setActiveFlower(newIndex) {
  const total = SITE_CONFIG.flowers.length;
  activeFlowerIdx = (newIndex + total) % total;
  updateGardenClasses();
  triggerPetalBurst(10);
}

function updateGardenClasses() {
  const slides = gardenStage.querySelectorAll(".flower-slide-item");
  const dots = gardenDots.querySelectorAll(".garden-dot");
  const total = SITE_CONFIG.flowers.length;
  const prevIdx = (activeFlowerIdx - 1 + total) % total;
  const nextIdx = (activeFlowerIdx + 1) % total;

  slides.forEach((slide, idx) => {
    slide.className = "flower-slide-item";
    if (idx === activeFlowerIdx) slide.classList.add("active");
    else if (idx === prevIdx) slide.classList.add("prev");
    else if (idx === nextIdx) slide.classList.add("next");
    else if (idx < activeFlowerIdx) slide.classList.add("hidden-left");
    else slide.classList.add("hidden-right");
  });

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === activeFlowerIdx);
  });

  const currentFlower = SITE_CONFIG.flowers[activeFlowerIdx];
  if (currentFlower) {
    gardenFlowerTag.textContent = currentFlower.tag;
    gardenFlowerName.textContent = currentFlower.name;
    gardenFlowerDesc.textContent = currentFlower.description;
  }
}

gardenPrevBtn.addEventListener("click", () =>
  setActiveFlower(activeFlowerIdx - 1),
);
gardenNextBtn.addEventListener("click", () =>
  setActiveFlower(activeFlowerIdx + 1),
);
gardenRevealBtn.addEventListener("click", () => {
  triggerPetalBurst(14);
  openFlowerMemoryModal(SITE_CONFIG.flowers[activeFlowerIdx]);
});

let touchStartX = 0;
let touchEndX = 0;
gardenSwipeArea.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);

gardenSwipeArea.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 42) {
      if (diff > 0) setActiveFlower(activeFlowerIdx + 1);
      else setActiveFlower(activeFlowerIdx - 1);
    }
  },
  { passive: true },
);

/* =========================================================
   8. MESSAGE SECTION — CLICK-TO-OPEN MAIL ENVELOPE & LETTER
========================================================= */
const mailEnvelopeTrigger = document.getElementById("mail-envelope-trigger");
const letterPaper = document.getElementById("letter-paper");
const closeMailBtn = document.getElementById("close-mail-btn");

function openMailLetter() {
  if (!mailEnvelopeTrigger || !letterPaper) return;
  mailEnvelopeTrigger.classList.add("opened");
  triggerPetalBurst(22);

  setTimeout(() => {
    mailEnvelopeTrigger.style.display = "none";
    letterPaper.style.display = "block";
    letterPaper.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      letterPaper.classList.add("visible");
    });
  }, 550);
}

function closeMailLetter() {
  if (!mailEnvelopeTrigger || !letterPaper) return;
  letterPaper.classList.remove("visible");
  letterPaper.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    letterPaper.style.display = "none";
    mailEnvelopeTrigger.style.display = "flex";
    requestAnimationFrame(() => {
      mailEnvelopeTrigger.classList.remove("opened");
    });
  }, 400);
}

if (mailEnvelopeTrigger) {
  mailEnvelopeTrigger.addEventListener("click", openMailLetter);
  mailEnvelopeTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMailLetter();
    }
  });
}

if (closeMailBtn) {
  closeMailBtn.addEventListener("click", closeMailLetter);
}

/* =========================================================
   9. NAVBAR SCROLL STATE & SCROLL-TRIGGERED ANIMATIONS
========================================================= */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 180;
      if (window.scrollY >= top) currentId = sec.getAttribute("id");
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentId}`,
      );
    });
  },
  { passive: true },
);

if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  try {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".memory-card", {
      scrollTrigger: { trigger: "#our-photo", start: "top 78%" },
      y: 45,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
    });
    gsap.from(".garden-carousel-wrapper", {
      scrollTrigger: { trigger: "#favorite-photo", start: "top 78%" },
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  } catch (err) {
    console.warn("ScrollTrigger setup skipped:", err);
  }
}

/* =========================================================
   10. LIVE CUSTOMIZER DRAWER (EDIT EVERY TEXT & PHOTO IN BROWSER)
========================================================= */
const customizerBackdrop = document.getElementById("customizer-backdrop");
const openCustomizerBtn = document.getElementById("open-customizer-btn");
const closeCustomizerBtn = document.getElementById("close-customizer-btn");
const customizerFormContainer = document.getElementById(
  "customizer-form-container",
);
const saveConfigBtn = document.getElementById("save-config-btn");
const resetConfigBtn = document.getElementById("reset-config-btn");
const copyConfigBtn = document.getElementById("copy-config-btn");

function buildCustomizerForm() {
  customizerFormContainer.innerHTML = `
    <div class="cust-group">
      <div class="cust-group-title">1. Anniversary Date & Music</div>
      <div class="cust-field">
        <label>Start Date & Time (YYYY-MM-DDTHH:MM:SS)</label>
        <input type="text" data-path="anniversaryStartDate" value="${SITE_CONFIG.anniversaryStartDate}" />
      </div>
      <div class="cust-field">
        <label>Song Title</label>
        <input type="text" data-path="music.title" value="${SITE_CONFIG.music.title}" />
      </div>
      <div class="cust-field">
        <label>Song Subtitle</label>
        <input type="text" data-path="music.subtitle" value="${SITE_CONFIG.music.subtitle}" />
      </div>
      <div class="cust-field">
        <label>Direct MP3 URL (Optional)</label>
        <input type="text" data-path="music.bgMusicUrl" value="${SITE_CONFIG.music.bgMusicUrl}" placeholder="https://example.com/perfect.mp3" />
      </div>
    </div>

    <div class="cust-group">
      <div class="cust-group-title">2. Curtain Welcome Screen</div>
      <div class="cust-field"><label>Top Kicker</label><input type="text" data-path="curtain.kicker" value="${SITE_CONFIG.curtain.kicker}" /></div>
      <div class="cust-field"><label>Main Curtain Title</label><input type="text" data-path="curtain.title" value="${SITE_CONFIG.curtain.title}" /></div>
      <div class="cust-field"><label>Curtain Message</label><textarea data-path="curtain.subtitle">${SITE_CONFIG.curtain.subtitle}</textarea></div>
      <div class="cust-field"><label>Open Button Label</label><input type="text" data-path="curtain.buttonLabel" value="${SITE_CONFIG.curtain.buttonLabel}" /></div>
    </div>

    <div class="cust-group">
      <div class="cust-group-title">3. Navbar & Hero Text</div>
      <div class="cust-field"><label>Brand Name</label><input type="text" data-path="navbar.brandName" value="${SITE_CONFIG.navbar.brandName}" /></div>
      <div class="cust-field"><label>Nav Link 1</label><input type="text" data-path="navbar.ourPhotoLink" value="${SITE_CONFIG.navbar.ourPhotoLink}" /></div>
      <div class="cust-field"><label>Nav Link 2</label><input type="text" data-path="navbar.favoritePhotoLink" value="${SITE_CONFIG.navbar.favoritePhotoLink}" /></div>
      <div class="cust-field"><label>Nav Link 3</label><input type="text" data-path="navbar.messageLink" value="${SITE_CONFIG.navbar.messageLink}" /></div>
      <div class="cust-field"><label>Timer Label</label><input type="text" data-path="hero.timerLabel" value="${SITE_CONFIG.hero.timerLabel}" /></div>
      <div class="cust-field"><label>Hero Badge</label><input type="text" data-path="hero.badgeText" value="${SITE_CONFIG.hero.badgeText}" /></div>
      <div class="cust-field"><label>Hero Heading</label><input type="text" data-path="hero.heading" value="${SITE_CONFIG.hero.heading}" /></div>
      <div class="cust-field"><label>Hero Description</label><textarea data-path="hero.description">${SITE_CONFIG.hero.description}</textarea></div>
      <div class="cust-field"><label>Primary Button</label><input type="text" data-path="hero.primaryButtonLabel" value="${SITE_CONFIG.hero.primaryButtonLabel}" /></div>
      <div class="cust-field"><label>Secondary Button</label><input type="text" data-path="hero.secondaryButtonLabel" value="${SITE_CONFIG.hero.secondaryButtonLabel}" /></div>
      <div class="cust-field"><label>Bouquet Ribbon Tag</label><input type="text" data-path="hero.bouquetTag" value="${SITE_CONFIG.hero.bouquetTag}" /></div>
    </div>

    <div class="cust-group">
      <div class="cust-group-title">4. Hero & Curtain Flower Images (URLs)</div>
      <div class="cust-field"><label>Curtain Flower Image URL</label><input type="text" data-path="flowerImages.curtainEmblem" value="${SITE_CONFIG.flowerImages.curtainEmblem}" /></div>
      <div class="cust-field"><label>Hero Main Bouquet URL</label><input type="text" data-path="flowerImages.heroMainBouquet" value="${SITE_CONFIG.flowerImages.heroMainBouquet}" /></div>
      <div class="cust-field"><label>Hero Left Flower URL</label><input type="text" data-path="flowerImages.heroSideLeft" value="${SITE_CONFIG.flowerImages.heroSideLeft}" /></div>
      <div class="cust-field"><label>Hero Right Flower URL</label><input type="text" data-path="flowerImages.heroSideRight" value="${SITE_CONFIG.flowerImages.heroSideRight}" /></div>
    </div>

    <div class="cust-group">
      <div class="cust-group-title">5. Section Headings & Envelope Text</div>
      <div class="cust-field"><label>Our Photo Heading</label><input type="text" data-path="sections.photosTitle" value="${SITE_CONFIG.sections.photosTitle}" /></div>
      <div class="cust-field"><label>Our Photo Subtitle</label><input type="text" data-path="sections.photosSubtitle" value="${SITE_CONFIG.sections.photosSubtitle}" /></div>
      <div class="cust-field"><label>Favorite Photo Heading</label><input type="text" data-path="sections.gardenTitle" value="${SITE_CONFIG.sections.gardenTitle}" /></div>
      <div class="cust-field"><label>Favorite Photo Subtitle</label><input type="text" data-path="sections.gardenSubtitle" value="${SITE_CONFIG.sections.gardenSubtitle}" /></div>
      <div class="cust-field"><label>Message Heading</label><input type="text" data-path="sections.messageTitle" value="${SITE_CONFIG.sections.messageTitle}" /></div>
      <div class="cust-field"><label>Envelope Front Title</label><input type="text" data-path="sections.envelopeToLabel" value="${SITE_CONFIG.sections.envelopeToLabel}" /></div>
      <div class="cust-field"><label>Envelope Front Hint</label><input type="text" data-path="sections.envelopeHintLabel" value="${SITE_CONFIG.sections.envelopeHintLabel}" /></div>
      <div class="cust-field"><label>Footer Text</label><input type="text" data-path="sections.footerText" value="${SITE_CONFIG.sections.footerText}" /></div>
    </div>

    <div class="cust-group">
      <div class="cust-group-title">6. Love Letter Inside Mail</div>
      <div class="cust-field"><label>Letter Date</label><input type="text" data-path="loveLetter.date" value="${SITE_CONFIG.loveLetter.date}" /></div>
      <div class="cust-field"><label>Salutation</label><input type="text" data-path="loveLetter.salutation" value="${SITE_CONFIG.loveLetter.salutation}" /></div>
      <div class="cust-field"><label>Paragraph 1</label><textarea data-path="loveLetter.paragraphs.0">${SITE_CONFIG.loveLetter.paragraphs[0] || ""}</textarea></div>
      <div class="cust-field"><label>Paragraph 2</label><textarea data-path="loveLetter.paragraphs.1">${SITE_CONFIG.loveLetter.paragraphs[1] || ""}</textarea></div>
      <div class="cust-field"><label>Paragraph 3</label><textarea data-path="loveLetter.paragraphs.2">${SITE_CONFIG.loveLetter.paragraphs[2] || ""}</textarea></div>
      <div class="cust-field"><label>Closing Line</label><input type="text" data-path="loveLetter.closingLine" value="${SITE_CONFIG.loveLetter.closingLine}" /></div>
      <div class="cust-field"><label>Your Signature</label><input type="text" data-path="loveLetter.signature" value="${SITE_CONFIG.loveLetter.signature}" /></div>
    </div>
  `;

  // Dynamically add editors for each Memory card
  SITE_CONFIG.memories.forEach((mem, i) => {
    const group = document.createElement("div");
    group.className = "cust-group";
    group.innerHTML = `
      <div class="cust-group-title">Our Photo #${i + 1}: ${mem.title}</div>
      <div class="cust-field"><label>Title</label><input type="text" data-path="memories.${i}.title" value="${mem.title}" /></div>
      <div class="cust-field"><label>Chapter / Date Tag</label><input type="text" data-path="memories.${i}.date" value="${mem.date}" /></div>
      <div class="cust-field"><label>Photo URL</label><input type="text" data-path="memories.${i}.image" value="${mem.image}" /></div>
      <div class="cust-field"><label>Romantic Message</label><textarea data-path="memories.${i}.message">${mem.message}</textarea></div>
    `;
    customizerFormContainer.appendChild(group);
  });

  // Dynamically add editors for each Flower Garden item
  SITE_CONFIG.flowers.forEach((fl, i) => {
    const group = document.createElement("div");
    group.className = "cust-group";
    group.innerHTML = `
      <div class="cust-group-title">Flower Garden #${i + 1}: ${fl.name}</div>
      <div class="cust-field"><label>Bouquet Tag</label><input type="text" data-path="flowers.${i}.tag" value="${fl.tag}" /></div>
      <div class="cust-field"><label>Flower Name</label><input type="text" data-path="flowers.${i}.name" value="${fl.name}" /></div>
      <div class="cust-field"><label>Description</label><textarea data-path="flowers.${i}.description">${fl.description}</textarea></div>
      <div class="cust-field"><label>Flower Image URL</label><input type="text" data-path="flowers.${i}.flowerImage" value="${fl.flowerImage}" /></div>
      <div class="cust-field"><label>Hidden Memory Photo URL</label><input type="text" data-path="flowers.${i}.memoryImage" value="${fl.memoryImage}" /></div>
      <div class="cust-field"><label>Hidden Memory Message</label><textarea data-path="flowers.${i}.message">${fl.message}</textarea></div>
    `;
    customizerFormContainer.appendChild(group);
  });
}

function setByPath(obj, path, value) {
  const keys = path.split(".");
  let curr = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = isNaN(keys[i]) ? keys[i] : Number(keys[i]);
    curr = curr[k];
  }
  const lastKey = isNaN(keys[keys.length - 1])
    ? keys[keys.length - 1]
    : Number(keys[keys.length - 1]);
  curr[lastKey] = value;
}

if (openCustomizerBtn) {
  openCustomizerBtn.addEventListener("click", () => {
    buildCustomizerForm();
    customizerBackdrop.classList.add("open");
    customizerBackdrop.setAttribute("aria-hidden", "false");
  });
}

if (closeCustomizerBtn) {
  closeCustomizerBtn.addEventListener("click", () => {
    customizerBackdrop.classList.remove("open");
    customizerBackdrop.setAttribute("aria-hidden", "true");
  });
}

if (saveConfigBtn) {
  saveConfigBtn.addEventListener("click", () => {
    const fields = customizerFormContainer.querySelectorAll("[data-path]");
    fields.forEach((el) => {
      setByPath(SITE_CONFIG, el.getAttribute("data-path"), el.value);
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SITE_CONFIG));
    } catch (e) {}
    populateAllContent();
    customizerBackdrop.classList.remove("open");
  });
}

if (resetConfigBtn) {
  resetConfigBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    SITE_CONFIG = JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
    populateAllContent();
    buildCustomizerForm();
  });
}

if (copyConfigBtn) {
  copyConfigBtn.addEventListener("click", () => {
    const fields = customizerFormContainer.querySelectorAll("[data-path]");
    fields.forEach((el) => {
      setByPath(SITE_CONFIG, el.getAttribute("data-path"), el.value);
    });
    const code = `const DEFAULT_SITE_CONFIG = ${JSON.stringify(SITE_CONFIG, null, 2)};`;
    navigator.clipboard.writeText(code).then(() => {
      copyConfigBtn.textContent = "Copied!";
      setTimeout(() => {
        copyConfigBtn.textContent = "Copy SITE_CONFIG Code";
      }, 2000);
    });
  });
}

/* Initial Render */
populateAllContent();
