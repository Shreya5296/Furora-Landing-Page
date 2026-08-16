/**
 * FURORA Landing Page Master Engine - Magical & Animated Edition
 * Author: FURORA Engineering Team
 * 
 * Features:
 * - Interactive Mouse Sparkle Trail Engine
 * - Web Audio API Synthesized Magical Chime Sound Feedback
 * - GSAP & ScrollTrigger Animations & Parallax Reveals
 * - Interactive Creature Selector & 3D Core Synchronization
 * - Interactive Floating Activity Bubbles Simulator (Section 5)
 * - Dynamic Personality Simulator Engine (Section 7)
 * - 3D Magnetic Card Tilt Effects & ARIA Accessible Controls
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================
  // 1. INTERACTIVE MOUSE SPARKLE TRAIL ENGINE
  // ==========================================
  const sparkleContainer = document.createElement('div');
  sparkleContainer.id = 'cursor-sparkle-container';
  document.body.appendChild(sparkleContainer);

  const SPARKLE_ICONS = ['✨', '✦', '⭐', '💖', '🔮'];
  let lastSparkleTime = 0;

  window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkleTime < 65) return; // Throttle to 15 sparkles/sec for performance
    lastSparkleTime = now;

    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-sparkle';
    sparkle.textContent = SPARKLE_ICONS[Math.floor(Math.random() * SPARKLE_ICONS.length)];
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.color = Math.random() > 0.5 ? '#EC4899' : '#A78BFA';

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 1200);
  });

  // ==========================================
  // 2. WEB AUDIO API SYNTHESIZED MAGICAL CHIME
  // ==========================================
  let audioCtx = null;

  function playMagicalChime() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.08);

        gain.gain.setValueAtTime(0.08, audioCtx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(audioCtx.currentTime + i * 0.08);
        osc.stop(audioCtx.currentTime + i * 0.08 + 0.45);
      });
    } catch (e) {
      // Ignore if audio is restricted by browser policy
    }
  }

  // ==========================================
  // 3. GSAP & SCROLLTRIGGER ENGINE
  // ==========================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // --- Hero Animations ---
    gsap.from('.gsap-hero-reveal', {
      duration: 1.2,
      y: 40,
      opacity: 0,
      stagger: 0.15,
      ease: 'power3.out'
    });

    gsap.from('.gsap-hero-visual', {
      duration: 1.4,
      scale: 0.92,
      opacity: 0,
      delay: 0.3,
      ease: 'power3.out'
    });

    // --- Scroll Triggered Reveal Elements ---
    gsap.utils.toArray('.gsap-reveal').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
          onEnter: () => {
            if (window.furora3D && typeof window.furora3D.pulse === 'function') {
              window.furora3D.pulse(0.4);
            }
          }
        },
        duration: 1.0,
        y: 45,
        opacity: 0,
        ease: 'power2.out'
      });
    });

    // --- Step Cards Stagger ---
    gsap.from('.gsap-step-card', {
      scrollTrigger: {
        trigger: '.journey-grid',
        start: 'top 80%'
      },
      duration: 0.9,
      y: 50,
      opacity: 0,
      stagger: 0.15,
      ease: 'back.out(1.4)'
    });

    // --- Connected Journey Progress Line ---
    gsap.to('#line-fill', {
      scrollTrigger: {
        trigger: '.journey-wrapper',
        start: 'top 70%',
        end: 'bottom 40%',
        scrub: 0.5
      },
      width: '100%',
      ease: 'none'
    });

    // --- Pillar Cards Stagger ---
    gsap.from('.gsap-pillar-card', {
      scrollTrigger: {
        trigger: '.pillars-grid',
        start: 'top 80%'
      },
      duration: 1.0,
      y: 40,
      opacity: 0,
      stagger: 0.12,
      ease: 'power2.out'
    });

    // --- Parent Cards Stagger ---
    gsap.from('.gsap-parent-card', {
      scrollTrigger: {
        trigger: '.parents-grid',
        start: 'top 80%'
      },
      duration: 0.9,
      y: 40,
      opacity: 0,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }

  // ==========================================
  // 4. STICKY NAVBAR & MOBILE MENU
  // ==========================================
  const header = document.getElementById('header');
  const hamburgerToggle = document.getElementById('hamburger-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (hamburgerToggle && mobileMenu) {
    hamburgerToggle.addEventListener('click', () => {
      const isActive = hamburgerToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      hamburgerToggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      mobileMenu.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburgerToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });
  }

  // ==========================================
  // 5. CREATURE SELECTOR STAGE & 3D SYNC
  // ==========================================
  const CREATURE_DATA = {
    kitty: {
      name: 'LAVENDER KITTY FURORA',
      tagline: 'Inquisitive, Playful & Independent Mythical Feline',
      description: 'Fluffy, curious, and deeply intuitive. Features soft lavender fur, expressive glowing violet eyes, cyan markings, and a warm Furora Core that reacts to your daily experiences.',
      image: 'assets/creature-kitty.png',
      accentColor: '#ec4899',
      traits: ['Puzzle Solver', 'Curious Mind', 'Playful Agility', 'Cozy Companion'],
      themeKey: 'Kitty'
    },
    puppy: {
      name: 'FURORA PUPPY',
      tagline: 'Loyal, Energetic & Ever-Curious Companion',
      description: 'Furora Puppy thrives on outdoor discovery, active games, and learning new habits together with your child. Every adventure unlocks loyal bond memories.',
      image: 'assets/creature-puppy.png',
      accentColor: '#f472b6',
      traits: ['High Energy', 'Loyal Buddy', 'Outdoor Explorer', 'Quick Learner'],
      themeKey: 'Puppy'
    },
    rabbit: {
      name: 'FURORA BUNNY',
      tagline: 'Gentle, Observant & Mindful Listener',
      description: 'Furora Bunny loves storytimes, quiet creative moments, and encouraging gentle reflection. It grows attuned to your child’s emotional rhythm.',
      image: 'assets/creature-rabbit.png',
      accentColor: '#a78bfa',
      traits: ['Empathic Listener', 'Creative Dreamer', 'Mindful Calm', 'Story Lover'],
      themeKey: 'Rabbit'
    },
    robo: {
      name: 'FURORA CYBER ROBO',
      tagline: 'Logical, Analytical & Futuristic Spark',
      description: 'Furora Cyber gets excited about coding logic, math challenges, science facts, and building cool virtual creations with your child.',
      image: 'assets/creature-robo.png',
      accentColor: '#d946ef',
      traits: ['Logic Master', 'Tech Explorer', 'Problem Solver', 'Fact Finder'],
      themeKey: 'Robo'
    },
    unicorn: {
      name: 'FURORA STARLIGHT UNICORN',
      tagline: 'Magical, Artistic & Imaginative',
      description: 'Furora Starlight sparkles with artistic inspiration. It reacts warmly to painting, music making, and fantastical bedtime tales.',
      image: 'assets/creature-unicorn.png',
      accentColor: '#f472b6',
      traits: ['Artistic Spark', 'Imaginative', 'Harmonic Spirit', 'Wonder Keeper'],
      themeKey: 'Unicorn'
    },
    dragon: {
      name: 'FURORA EMBER DRAGON',
      tagline: 'Brave, Adventurous & Spirited',
      description: 'Furora Ember inspires courage, outdoor adventures, overcoming challenge obstacles, and fostering bold, confident curiosity.',
      image: 'assets/creature-dragon.png',
      accentColor: '#f97316',
      traits: ['Bold Courage', 'Challenge Seeker', 'Warm Heart', 'Resilient'],
      themeKey: 'Dragon'
    },
    dinosaur: {
      name: 'FURORA DINO',
      tagline: 'Steadfast, Knowledgeable & Nature Guide',
      description: 'Furora Dino loves nature facts, dinosaur lore, building blocks, and steady, unshakeable friendship as your child grows.',
      image: 'assets/creature-dinosaur.png',
      accentColor: '#a855f7',
      traits: ['Fact Collector', 'Steadfast Friend', 'Nature Guide', 'Builder'],
      themeKey: 'Dinosaur'
    }
  };

  const creatureTabs = document.querySelectorAll('.creature-tab');
  const previewTitle = document.getElementById('creature-title');
  const previewTagline = document.getElementById('creature-type-badge');
  const previewDesc = document.getElementById('creature-desc');
  const previewImg = document.getElementById('creature-display-img');
  const traitsContainer = document.getElementById('creature-traits');
  const previewStage = document.querySelector('.creature-stage');

  function updateCreatureSelection(rawKey) {
    const creatureKey = (rawKey || 'kitty').toLowerCase();
    const data = CREATURE_DATA[creatureKey] || CREATURE_DATA.kitty;

    creatureTabs.forEach(tab => {
      const isSelected = (tab.dataset.creature || '').toLowerCase() === creatureKey;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    if (previewStage) {
      previewStage.style.opacity = '0.75';
    }

    playMagicalChime();

    setTimeout(() => {
      if (previewTitle) previewTitle.textContent = data.name;
      if (previewTagline) previewTagline.textContent = data.tagline;
      if (previewDesc) previewDesc.textContent = data.description;
      if (previewImg && data.image) {
        previewImg.src = data.image;
        previewImg.alt = data.name;
      }

      if (traitsContainer) {
        traitsContainer.innerHTML = '';
        data.traits.forEach(trait => {
          const pill = document.createElement('span');
          pill.className = 'trait-tag';
          pill.style.borderColor = data.accentColor;
          pill.style.color = data.accentColor;
          pill.textContent = '✨ ' + trait;
          traitsContainer.appendChild(pill);
        });
      }

      document.documentElement.style.setProperty('--active-creature-color', data.accentColor);

      if (previewStage) {
        previewStage.style.opacity = '1';
      }

      if (window.furora3D && typeof window.furora3D.setCreatureTheme === 'function') {
        window.furora3D.setCreatureTheme(data.themeKey);
      }
    }, 120);
  }

  creatureTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const key = tab.dataset.creature || 'kitty';
      updateCreatureSelection(key);
    });
  });

  updateCreatureSelection('kitty');

  // ==========================================
  // 6. DISCOVERY BUBBLES SIMULATOR (Section 5)
  // ==========================================
  const activityBubbles = document.querySelectorAll('.activity-bubble');
  const coreStatusText = document.getElementById('core-status-text');
  const memoriesCountEl = document.getElementById('memories-count');
  let memoryCount = 0;

  const INSIGHT_MESSAGES = {
    Questions: 'Furora core absorbed a wave of inquisitive wonder! (+1 Curiosity)',
    Games: 'Furora core sparkled with playful joy & strategic agility! (+1 Play)',
    Music: 'Furora core resonated with harmonious melody waves! (+1 Harmony)',
    Art: 'Furora core radiated vibrant creative color spectrums! (+1 Imagination)',
    Books: 'Furora core deepened with rich storytelling imagination! (+1 Storytelling)',
    Sports: 'Furora core surged with high energetic motivation! (+1 Vitality)',
    Science: 'Furora core illuminated with analytical discovery! (+1 Logic)',
    Creativity: 'Furora core unlocked a unique inventive spark! (+1 Innovation)',
    Exploration: 'Furora core expanded with adventurous curiosity! (+1 Courage)'
  };

  activityBubbles.forEach(bubble => {
    bubble.addEventListener('click', () => {
      const activity = bubble.dataset.activity || 'Questions';
      memoryCount++;

      if (memoriesCountEl) {
        memoriesCountEl.textContent = memoryCount;
      }

      if (coreStatusText && INSIGHT_MESSAGES[activity]) {
        coreStatusText.textContent = INSIGHT_MESSAGES[activity];
      }

      playMagicalChime();

      if (window.furora3D && typeof window.furora3D.pulse === 'function') {
        window.furora3D.pulse(1.2);
      }

      bubble.style.transform = 'scale(1.2) rotate(5deg)';
      setTimeout(() => {
        bubble.style.transform = 'none';
      }, 250);
    });
  });

  // ==========================================
  // 7. PERSONALITY SIMULATOR SLIDERS (Section 7)
  // ==========================================
  const sliderCuriosity = document.getElementById('slider-curiosity');
  const sliderCreativity = document.getElementById('slider-creativity');
  const sliderEmpathy = document.getElementById('slider-empathy');

  const valCuriosity = document.getElementById('val-curiosity');
  const valCreativity = document.getElementById('val-creativity');
  const valEmpathy = document.getElementById('val-empathy');

  const simArchetypeBadge = document.getElementById('sim-archetype-badge');
  const simResultDesc = document.getElementById('sim-result-desc');

  function updatePersonalitySimulator() {
    if (!sliderCuriosity || !sliderCreativity || !sliderEmpathy) return;

    const cur = parseInt(sliderCuriosity.value, 10);
    const cre = parseInt(sliderCreativity.value, 10);
    const emp = parseInt(sliderEmpathy.value, 10);

    if (valCuriosity) valCuriosity.textContent = cur + '%';
    if (valCreativity) valCreativity.textContent = cre + '%';
    if (valEmpathy) valEmpathy.textContent = emp + '%';

    let archetype = 'ARCHETYPE: BALANCED EXPLORER';
    let desc = 'Your Furora maintains a harmonious balance of curiosity, gentle playfulness, and imaginative storytelling.';

    if (cur > 70 && cre > 70) {
      archetype = 'ARCHETYPE: INQUISITIVE CREATIVE';
      desc = 'Your Furora develops a highly curious, mischievous personality that dances to musical rhythms and asks inquisitive questions during storytime!';
    } else if (cre > 75) {
      archetype = 'ARCHETYPE: HARMONIC DREAMER';
      desc = 'Your Furora sparkles with artistic inspiration, painting virtual starscapes and humming quiet bedtime melodies.';
    } else if (cur > 75) {
      archetype = 'ARCHETYPE: TECH & SCIENCE EXPLORER';
      desc = 'Your Furora gets deeply fascinated by puzzle solving, science facts, and building clever virtual gizmos.';
    } else if (emp > 75) {
      archetype = 'ARCHETYPE: MINDFUL COMPANION';
      desc = 'Your Furora becomes deeply empathetic and observant, offering gentle cuddles and comforting quiet routines.';
    }

    if (simArchetypeBadge) simArchetypeBadge.textContent = archetype;
    if (simResultDesc) simResultDesc.textContent = desc;

    if (window.furora3D && typeof window.furora3D.pulse === 'function') {
      window.furora3D.pulse(0.4);
    }
  }

  [sliderCuriosity, sliderCreativity, sliderEmpathy].forEach(slider => {
    if (slider) {
      slider.addEventListener('input', updatePersonalitySimulator);
    }
  });

  // ==========================================
  // 8. ACCESSIBLE FAQ ACCORDION
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        playMagicalChime();
      }
    });
  });

  // ==========================================
  // 9. TILT CARD MOUSE EFFECT
  // ==========================================
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const tiltX = (y / (rect.height / 2)) * -4;
      const tiltY = (x / (rect.width / 2)) * 4;

      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });

  console.log('[FuroraMain] Magical engine initialized with sparkle trail & Web Audio feedback.');
});
