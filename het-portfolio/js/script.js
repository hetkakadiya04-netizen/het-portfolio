// ====== LOADER ======
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500); // Artificial delay to ensure cool loader is seen
});

// ====== MOBILE MENU ======
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    if (menuOpen) {
        mobileMenu.style.height = mobileMenu.scrollHeight + 'px';
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark text-2xl"></i>';
    } else {
        mobileMenu.style.height = '0px';
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-2xl"></i>';
    }
});

// Close mobile menu on clicking a link
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.style.height = '0px';
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-2xl"></i>';
    });
});

// ====== STICKY NAVBAR ======
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
        navbar.classList.replace('bg-dark/70', 'bg-dark/95');
        navbar.classList.replace('py-4', 'py-2');
    } else {
        navbar.classList.remove('shadow-lg');
        navbar.classList.replace('bg-dark/95', 'bg-dark/70');
        navbar.classList.replace('py-2', 'py-4');
    }
});

// ====== DARK MODE TOGGLE (Aesthetic only since we are building a dark theme) ======
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    // The design is strictly dark mode futuristic.
    // This toggle adds a special "ultra-dark" or toggles some subtle glow classes as Easter egg.
    document.body.classList.toggle('darker-theme-active');
    const iconMoon = themeToggle.querySelector('.fa-moon');
    const iconSun = themeToggle.querySelector('.fa-sun');
    
    if(document.body.classList.contains('darker-theme-active')) {
        document.body.style.backgroundColor = '#000';
        iconMoon.classList.add('hidden');
        iconSun.classList.remove('hidden');
    } else {
        document.body.style.backgroundColor = '#0a0a0f';
        iconMoon.classList.remove('hidden');
        iconSun.classList.add('hidden');
    }
});

// ====== TYPING ANIMATION ======
const typedTextElement = document.getElementById('typed-text');
const phrases = ["Data Scientist", "Machine Learning Enthusiast", "Financial Data Analyst", "Pattern Recognition Expert"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 100;

function typeEffect() {
    if(!typedTextElement) return;
    
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1) + '|';
        charIndex--;
        typeDelay = 50;
    } else {
        typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1) + '|';
        charIndex++;
        typeDelay = 120;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeDelay = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeDelay = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeDelay);
}
setTimeout(typeEffect, 1500);

// ====== SCROLL REVEAL & PROGRESS BARS ======
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const progressBars = document.querySelectorAll('.skill-item .h-full');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            
            // Check if it's the skills section to trigger bars
            if(entry.target.id === 'skills' || entry.target.closest('#skills')) {
                 progressBars.forEach(bar => {
                     const targetWidth = bar.getAttribute('data-width');
                     if(targetWidth) {
                         bar.style.width = targetWidth;
                     }
                 });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

const skillsSection = document.getElementById('skills');
if(skillsSection) revealObserver.observe(skillsSection);


// ====== BACK TO TOP BUTTON ======
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.add('opacity-100');
    } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.remove('opacity-100');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ====== PARTICLES.JS INIT ======
if(typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 60,
                "density": { "enable": true, "value_area": 800 }
            },
            "color": { "value": ["#00f0ff", "#7000ff", "#ffffff"] },
            "shape": {
                "type": "circle",
            },
            "opacity": {
                "value": 0.4,
                "random": true,
                "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": { "enable": true, "speed": 2, "size_min": 0.1, "sync": false }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#00f0ff",
                "opacity": 0.2,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 1.5,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": { "enable": true, "rotateX": 600, "rotateY": 1200 }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "grab" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
            },
            "modes": {
                "grab": { "distance": 180, "line_linked": { "opacity": 0.5 } },
                "push": { "particles_nb": 3 }
            }
        },
        "retina_detect": true
    });
}

// ====== THREE.JS MINIMAL CLEAN TRIANGLE NETWORK ======
const initThreeJS = () => {
    if(typeof THREE === 'undefined') return;
    
    const container = document.getElementById('canvas-container');
    if (!container) return;
    container.innerHTML = ''; // Clear previous

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // Minimal and clean
    const particleCount = 100;
    const maxDistance = 3.5; 
    
    // Points
    const pGeometry = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    const pVelocities = [];

    // Distribute particles across the entire view
    for (let i = 0; i < particleCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / particleCount);
        const theta = Math.sqrt(particleCount * Math.PI) * phi;
        const r = Math.random() * 6.5; 
        
        pPositions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
        pPositions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
        pPositions[i * 3 + 2] = r * Math.cos(phi);
        
        // Smooth drifting velocities
        pVelocities.push(new THREE.Vector3(
            (Math.random() - 0.5) * 0.012,
            (Math.random() - 0.5) * 0.012,
            (Math.random() - 0.5) * 0.012
        ));
    }

    pGeometry.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    
    const pMaterial = new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: 0.035,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
    });
    const points = new THREE.Points(pGeometry, pMaterial);
    networkGroup.add(points);

    // Glowing lines
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending
    });
    const lGeometry = new THREE.BufferGeometry();
    const maxLines = particleCount * particleCount; 
    const lPositions = new Float32Array(maxLines * 6);
    lGeometry.setAttribute('position', new THREE.BufferAttribute(lPositions, 3));
    const lines = new THREE.LineSegments(lGeometry, lineMaterial);
    networkGroup.add(lines);

    // Dynamic clean triangles
    const tMaterial = new THREE.MeshBasicMaterial({
        color: 0x7000ff,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
    const tGeometry = new THREE.BufferGeometry();
    const maxTriangles = 1500;
    const tPositions = new Float32Array(maxTriangles * 9);
    tGeometry.setAttribute('position', new THREE.BufferAttribute(tPositions, 3));
    const triangles = new THREE.Mesh(tGeometry, tMaterial);
    networkGroup.add(triangles);

    camera.position.z = 8.0; 

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX) * 0.001;
        mouseY = (event.clientY - windowHalfY) * 0.001;
    });

    const v1 = new THREE.Vector3();
    const v2 = new THREE.Vector3();
    const v3 = new THREE.Vector3();
    let time = 0;

    const animate = function () {
        requestAnimationFrame(animate);

        targetX = mouseX * 0.25;
        targetY = mouseY * 0.25;

        // Smooth rotation interacting with mouse
        networkGroup.rotation.y += 0.03 * (targetX - networkGroup.rotation.y);
        networkGroup.rotation.x += 0.03 * (targetY - networkGroup.rotation.x);
        
        // Slightly faster but very smooth continuous rotation
        networkGroup.rotation.y += 0.004;
        networkGroup.rotation.z += 0.002;

        let lineIndex = 0;
        let triIndex = 0;

        const posArray = pGeometry.attributes.position.array;

        // Animate particles slowly Over time
        for (let i = 0; i < particleCount; i++) {
            v1.set(posArray[i * 3], posArray[i * 3 + 1], posArray[i * 3 + 2]);
            
            v1.add(pVelocities[i]);
            
            // Boundary bounce within the full sphere view
            if (v1.length() > 6.8) {
                v1.multiplyScalar(6.7 / v1.length());
                pVelocities[i].negate();
            }

            posArray[i * 3] = v1.x;
            posArray[i * 3 + 1] = v1.y;
            posArray[i * 3 + 2] = v1.z;

            let connections = 0;
            for (let j = i + 1; j < particleCount; j++) {
                v2.set(posArray[j * 3], posArray[j * 3 + 1], posArray[j * 3 + 2]);
                const dist = v1.distanceTo(v2);

                if (dist < maxDistance) {
                    lPositions[lineIndex++] = v1.x;
                    lPositions[lineIndex++] = v1.y;
                    lPositions[lineIndex++] = v1.z;

                    lPositions[lineIndex++] = v2.x;
                    lPositions[lineIndex++] = v2.y;
                    lPositions[lineIndex++] = v2.z;
                    
                    connections++;

                    // Limit connections to avoid chaos
                    if(connections < 4) {
                        for(let k = j + 1; k < particleCount; k++) {
                            v3.set(posArray[k * 3], posArray[k * 3 + 1], posArray[k * 3 + 2]);
                            if (v2.distanceTo(v3) < maxDistance && v1.distanceTo(v3) < maxDistance) {
                                if (triIndex < maxTriangles * 9) {
                                    tPositions[triIndex++] = v1.x;
                                    tPositions[triIndex++] = v1.y;
                                    tPositions[triIndex++] = v1.z;
                                    
                                    tPositions[triIndex++] = v2.x;
                                    tPositions[triIndex++] = v2.y;
                                    tPositions[triIndex++] = v2.z;
                                    
                                    tPositions[triIndex++] = v3.x;
                                    tPositions[triIndex++] = v3.y;
                                    tPositions[triIndex++] = v3.z;
                                }
                            }
                        }
                    }
                }
            }
        }

        pGeometry.attributes.position.needsUpdate = true;
        
        lGeometry.setDrawRange(0, lineIndex / 3);
        lGeometry.attributes.position.needsUpdate = true;

        tGeometry.setDrawRange(0, triIndex / 3);
        tGeometry.attributes.position.needsUpdate = true;

        // Slow smooth lighting pulse
        time += 0.01;
        tMaterial.opacity = 0.03 + Math.sin(time) * 0.02;
        lineMaterial.opacity = 0.10 + Math.cos(time * 0.6) * 0.05;

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        if(container.clientWidth > 0) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
};

// Defer Three.js initialization slightly to ensure container is rendered properly
setTimeout(initThreeJS, 500);

// ====== CHART.JS VISUALIZATIONS ======

if(typeof Chart !== 'undefined') {
    // Common Chart Colors
    const colorPrimary = 'rgba(0, 240, 255, 1)';
    const colorPrimaryBg = 'rgba(0, 240, 255, 0.15)';
    const colorSecondary = 'rgba(112, 0, 255, 1)';
    const colorSecondaryBg = 'rgba(112, 0, 255, 0.4)'; // Brighter for bar chart
    const colorText = '#9ca3af';
    const colorGrid = 'rgba(255, 255, 255, 0.05)';

    // Setup Global Defaults
    Chart.defaults.color = colorText;
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. Line Chart (Market Trend)
    const marketCtx = document.getElementById('marketTrendChart');
    if (marketCtx) {
        new Chart(marketCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Simulated Market Trend',
                    data: [65, 59, 80, 81, 56, 85, 95],
                    borderColor: colorPrimary,
                    backgroundColor: colorPrimaryBg,
                    borderWidth: 2,
                    tension: 0.4, // Smooth curves
                    fill: true,
                    pointBackgroundColor: '#0a0a0f',
                    pointBorderColor: colorPrimary,
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(5, 5, 7, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#ccc',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: false
                    }
                },
                scales: {
                    x: {
                        grid: { color: colorGrid, drawBorder: false }
                    },
                    y: {
                        grid: { color: colorGrid, drawBorder: false },
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // 2. Bar Chart (Dataset Comparison)
    const datasetCtx = document.getElementById('datasetComparisonChart');
    if (datasetCtx) {
        new Chart(datasetCtx, {
            type: 'bar',
            data: {
                labels: ['Model A', 'Model B', 'Model C', 'Model D'],
                datasets: [{
                    label: 'Accuracy Score',
                    data: [82, 95, 78, 88],
                    backgroundColor: [
                        'rgba(0, 240, 255, 0.6)',
                        'rgba(112, 0, 255, 0.6)',
                        'rgba(255, 255, 255, 0.2)',
                        'rgba(0, 240, 255, 0.3)'
                    ],
                    borderColor: [
                        colorPrimary,
                        colorSecondary,
                        '#fff',
                        colorPrimary
                    ],
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(5, 5, 7, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#ccc',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 10
                    }
                },
                scales: {
                    x: {
                        grid: { display: false, drawBorder: false }
                    },
                    y: {
                        grid: { color: colorGrid, drawBorder: false },
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // 3. Doughnut Chart (Allocation)
    const allocationCtx = document.getElementById('allocationChart');
    if (allocationCtx) {
        new Chart(allocationCtx, {
            type: 'doughnut',
            data: {
                labels: ['Data Cleaning', 'Feature Engineering', 'Model Training', 'Evaluation'],
                datasets: [{
                    data: [35, 25, 30, 10],
                    backgroundColor: [
                        'rgba(0, 240, 255, 0.8)',
                        'rgba(112, 0, 255, 0.8)',
                        'rgba(255, 255, 255, 0.6)',
                        'rgba(0, 240, 255, 0.2)'
                    ],
                    borderColor: '#0a0a0f',
                    borderWidth: 2,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: {
                        display: false // Text details are kept in HTML alongside chart
                    },
                    tooltip: {
                        backgroundColor: 'rgba(5, 5, 7, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#ccc',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 10
                    }
                }
            }
        });
    }
}
