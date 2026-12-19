// --- DOM Elements ---
const statusDiv = document.getElementById('status');
const locationInfoDiv = document.getElementById('location-info');
const contentArea = document.getElementById('content-area');
const latSpan = document.getElementById('latitude');
const lonSpan = document.getElementById('longitude');
const accSpan = document.getElementById('accuracy');
const phaseNameSpan = document.getElementById('phase-name');
const illuminationValueSpan = document.getElementById('illumination-value');
const moonriseSpan = document.getElementById('moonrise');
const moonsetSpan = document.getElementById('moonset');
const moonTimesMessage = document.getElementById('moon-times-message');
const altitudeValueSpan = document.getElementById('altitude-value');
const azimuthValueSpan = document.getElementById('azimuth-value');
const distanceValueSpan = document.getElementById('distance-value');
const zodiacSpan = document.getElementById('zodiac');
const moonAgeValueSpan = document.getElementById('moon-age-value');
const moonImageDiv = document.getElementById('realistic-moon-image');
const refreshButton = document.getElementById('refresh-button');
const refreshIconSvg = document.getElementById('refresh-icon-svg');
const nextNewMoonSpan = document.getElementById('next-new-moon');
const nextFirstQuarterSpan = document.getElementById('next-first-quarter');
const nextFullMoonSpan = document.getElementById('next-full-moon');
const nextLastQuarterSpan = document.getElementById('next-last-quarter');
const starryBackground = document.getElementById('starry-background');

// Sky Map Modal Elements
const skyMapButton = document.getElementById('sky-map-button');
const skyMapModal = document.getElementById('sky-map-modal');
const modalCloseButton = document.getElementById('modal-close-button');
const skyMapCanvas = document.getElementById('sky-map-canvas');
const skyMapCanvasContainer = document.getElementById('sky-map-canvas-container');
const skyMapLoaderContainer = document.getElementById('sky-map-loader-container');

// Sky Map Info Panel Elements
const skyMapAltitude = document.getElementById('sky-map-altitude');
const skyMapAzimuth = document.getElementById('sky-map-azimuth');
const skyMapDirection = document.getElementById('sky-map-direction');
const skyMapDistance = document.getElementById('sky-map-distance');
const skyMapVisibility = document.getElementById('sky-map-visibility');

// Date Picker Elements
const moonDatePicker = document.getElementById('moon-date-picker');
const moonDateTodayBtn = document.getElementById('moon-date-today-btn');
let selectedDate = null; // Date object or null for today

// --- Default Location ---
const defaultLocation = { latitude: 40.7128, longitude: -74.0060 }; // New York

// --- Constants ---
const LUNAR_CYCLE_DAYS = 29.530588853;
const MOON_IMAGE_COUNT = 30;
const ANIMATION_DURATION = 1000;
const AUTO_REFRESH_INTERVAL_MS = 10 * 1000; // 10 seconds for more realtime updates
const NUM_STARS = 100;
const NUM_SHOOTING_STARS = 3;
const VISUAL_MOON_DISTANCE_IN_SKY_MAP = 50; // Arbitrary distance for moon in 3D scene

// --- State Variables ---
let autoRefreshTimer = null;
let currentMoonPositionData = null; // To store {altitude, azimuth, distance} for the sky map

// --- Moon Images Array ---
const moonPhaseImages = ['https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2803.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2824.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2852.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2876.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2924.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2900.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2970.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2975.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.2997.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3023.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3043.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3068.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3094.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3118.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3164.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3188.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3213.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3238.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3262.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3287.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3311.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3359.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3384.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3408.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3432.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3454.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3461.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3464.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3487.jpg', 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3498.jpg'];

// --- Three.js Scene Variables ---
let skyScene, skyCamera, skyRenderer, skyControls, moonMesh, starsPoints, horizonPlane;
let skyMapInitialized = false;
let skyMapAnimationId = null;
let moonLight = null; // Directional sunlight
let earthshineDirLight = null; // Directional Earthshine from observer direction

// --- Helper Functions ---
function formatTime(date) { if (!date || isNaN(date.getTime())) return '–'; return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
function formatDate(date) { if (!date || isNaN(date.getTime())) return '–'; return date.toLocaleDateString([], { month: 'short', day: 'numeric' }); }
function getPhaseName(phaseValue) { if (phaseValue < 0.02 || phaseValue > 0.98) return 'New Moon'; if (phaseValue < 0.23) return 'Waxing Crescent'; if (phaseValue < 0.27) return 'First Quarter'; if (phaseValue < 0.48) return 'Waxing Gibbous'; if (phaseValue < 0.52) return 'Full Moon'; if (phaseValue < 0.73) return 'Waning Gibbous'; if (phaseValue < 0.77) return 'Last Quarter'; return 'Waning Crescent'; }
function getZodiacSign(longitude) { const normalizedLon = (longitude % 360 + 360) % 360; const signs = [{ name: 'Aries', start: 0 }, { name: 'Taurus', start: 30 }, { name: 'Gemini', start: 60 }, { name: 'Cancer', start: 90 }, { name: 'Leo', start: 120 }, { name: 'Virgo', start: 150 }, { name: 'Libra', start: 180 }, { name: 'Scorpio', start: 210 }, { name: 'Sagittarius', start: 240 }, { name: 'Capricorn', start: 270 }, { name: 'Aquarius', start: 300 }, { name: 'Pisces', start: 330 }]; for (let i = signs.length - 1; i >= 0; i--) { if (normalizedLon >= signs[i].start) return signs[i].name; } return 'Aries'; }
function animateCountUp(element, endValue, duration = 1000, decimals = 0, isLocaleString = false) { if (!element) return; const startValue = parseFloat(element.textContent.replace(/,/g, '')) || 0; const range = endValue - startValue; let startTime = null; if (Math.abs(range) < 0.01 && decimals > 0) { element.textContent = isLocaleString ? Math.round(endValue).toLocaleString() : endValue.toFixed(decimals); return; } if (range === 0 && decimals === 0) { element.textContent = isLocaleString ? Math.round(endValue).toLocaleString() : endValue.toFixed(decimals); return; } function step(timestamp) { if (!startTime) startTime = timestamp; const progress = Math.min((timestamp - startTime) / duration, 1); let currentValue = startValue + range * progress; if (isLocaleString) { element.textContent = Math.round(currentValue).toLocaleString(); } else { element.textContent = currentValue.toFixed(decimals); } if (progress < 1) { requestAnimationFrame(step); } else { if (isLocaleString) { element.textContent = Math.round(endValue).toLocaleString(); } else { element.textContent = endValue.toFixed(decimals); } } } requestAnimationFrame(step); }
function updateMoonVisual(moonAgeDays) { if (!moonImageDiv) return; let imageIndex = Math.round(moonAgeDays); imageIndex = Math.max(0, Math.min(MOON_IMAGE_COUNT - 1, imageIndex)); const imageUrl = moonPhaseImages[imageIndex]; if (imageUrl) { const img = new Image(); img.onload = () => { moonImageDiv.style.backgroundImage = `url('${imageUrl}')`; }; img.onerror = () => { console.error(`Failed to load image for index ${imageIndex}: ${imageUrl}`); moonImageDiv.style.backgroundImage = `url('https://placehold.co/250x250/2c2c2e/cccccc?text=Load+Error')`; }; img.src = imageUrl; } else { moonImageDiv.style.backgroundImage = `url('https://placehold.co/250x250/ff0000/ffffff?text=Missing+URL')`; } }
function calculateUpcomingPhases(currentPhaseValue, currentDate) { const targetPhases = { newMoon: 0, firstQuarter: 0.25, fullMoon: 0.5, lastQuarter: 0.75 }; const results = {}; const currentTimestamp = currentDate.getTime(); for (const [name, targetPhase] of Object.entries(targetPhases)) { let phaseDifference = targetPhase - currentPhaseValue; if (phaseDifference < -0.01) { phaseDifference += 1; } const daysUntilPhase = phaseDifference * LUNAR_CYCLE_DAYS; const phaseTimestamp = currentTimestamp + daysUntilPhase * 24 * 60 * 60 * 1000; results[name] = new Date(phaseTimestamp); } return results; }
function createStarryBackground() { if (!starryBackground) return; starryBackground.innerHTML = ''; for (let i = 0; i < NUM_STARS; i++) { const star = document.createElement('div'); star.classList.add('star'); const size = Math.random() * 2 + 0.5; star.style.width = `${size}px`; star.style.height = `${size}px`; star.style.top = `${Math.random() * 100}%`; star.style.left = `${Math.random() * 100}%`; star.style.animationDelay = `${Math.random() * 50}s, ${Math.random() * 3}s`; star.style.animationDuration = `${Math.random() * 30 + 40}s, ${Math.random() * 2 + 2}s`; starryBackground.appendChild(star); } for (let i = 0; i < NUM_SHOOTING_STARS; i++) { const shootingStar = document.createElement('div'); shootingStar.classList.add('shooting-star'); const height = Math.random() * 2 + 1; shootingStar.style.height = `${height}px`; shootingStar.style.width = `${height * (Math.random() * 15 + 10)}px`; shootingStar.style.top = `${Math.random() * 70}%`; shootingStar.style.left = `-${Math.random() * 20 + 20}%`; shootingStar.style.animationDelay = `${Math.random() * 10 + i * 3}s`; shootingStar.style.animationDuration = `${Math.random() * 3 + 3}s`; starryBackground.appendChild(shootingStar); } }

// Helper: Convert azimuth (deg) to compass direction
function azimuthToDirection(az) {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'N'];
    const ix = Math.round(((az % 360) / 45));
    return dirs[ix];
}

// Animate moon marker pop-in
function animateMoonPopIn() {
    if (!moonMesh) return;
    moonMesh.scale.set(0.1, 0.1, 0.1);
    let t = 0;
    function popStep() {
        t += 0.08;
        const s = Math.min(1, 0.1 + 0.9 * (1 - Math.exp(-4 * t)));
        moonMesh.scale.set(s, s, s);
        if (s < 1) requestAnimationFrame(popStep);
    }
    requestAnimationFrame(popStep);
}

// Validate external NASA imagery URL before using it in CSS url(...)
function sanitizeNasaImageUrl(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return null;
    try {
        const parsed = new URL(rawUrl, "https://svs.gsfc.nasa.gov");
        if (parsed.protocol !== "https:") return null;
        const host = parsed.hostname.toLowerCase();
        if (host === "nasa.gov" || host.endsWith(".nasa.gov")) {
            // Reject characters that could break out of CSS url("...")
            const safeHref = parsed.href;
            if (/["'()\\\s]/.test(safeHref)) return null;
            return safeHref;
        }
    } catch {
        return null;
    }
    return null;
}

// --- NASA Dial-A-Moon API Helper ---
async function fetchNasaDialAMoonImageUrl(date) {
    const pad = n => n.toString().padStart(2, "0");
    const yyyy = date.getUTCFullYear();
    const mm = pad(date.getUTCMonth() + 1);
    const dd = pad(date.getUTCDate());
    const hh = pad(date.getUTCHours());
    const min = pad(date.getUTCMinutes());
    const apiUrl = `https://svs.gsfc.nasa.gov/api/dialamoon/date/${yyyy}-${mm}-${dd}/${hh}:${min}`;
    try {
        const resp = await fetch(apiUrl);
        if (!resp.ok) throw new Error("NASA Dial-A-Moon API error");
        const data = await resp.json();
        if (Array.isArray(data.results) && data.results.length > 0 && data.results[0].image) {
            return sanitizeNasaImageUrl(data.results[0].image);
        }
    } catch (e) {
        console.warn("Could not fetch NASA Dial-A-Moon image:", e);
    }
    return null;
}

// Improved moon visual update with local preloading and seamless transition
async function updateMoonVisualWithNasa(date) {
    if (!moonImageDiv) return;
    const now = date || new Date();
    // Save current background image (if any)
    const prevBg = moonImageDiv.style.backgroundImage;
    let loadingTimeout = null;
    let imageSet = false;

    // Check if active date is during a Total / Partial Lunar Eclipse
    const eclipseEvent = typeof CELESTIAL_EVENTS !== 'undefined' ? CELESTIAL_EVENTS.find(ev => {
        return ev.category === 'lunar-eclipse' && Math.abs(ev.date.getTime() - now.getTime()) <= (6 * 3600 * 1000);
    }) : null;

    if (eclipseEvent && eclipseEvent.isTotality) {
        moonImageDiv.style.filter = "drop-shadow(0 0 35px rgba(239, 68, 68, 0.65)) brightness(0.92) contrast(1.15) sepia(0.35) saturate(1.9) hue-rotate(335deg)";
    } else {
        moonImageDiv.style.filter = "";
    }

    // Preload new image
    const url = await fetchNasaDialAMoonImageUrl(date);
    if (url) {
        const img = new window.Image();
        img.onload = () => {
            imageSet = true;
            moonImageDiv.style.backgroundImage = `url('${url}')`;
        };
        img.onerror = () => {
            imageSet = true;
            // fallback to phase image
            const moonIllumination = SunCalc.getMoonIllumination(now);
            const moonAge = moonIllumination.phase * LUNAR_CYCLE_DAYS;
            updateMoonVisual(moonAge);
        };
        img.src = url;

        // Only show loading placeholder if not loaded after 120ms
        loadingTimeout = setTimeout(() => {
            if (!imageSet) {
                moonImageDiv.style.backgroundImage = "url('https://placehold.co/250x250/222/fff?text=Loading...')";
            }
        }, 120);
    } else {
        // fallback to phase image
        const moonIllumination = SunCalc.getMoonIllumination(now);
        const moonAge = moonIllumination.phase * LUNAR_CYCLE_DAYS;
        updateMoonVisual(moonAge);
    }
}

// Helper: Get Screen Orientation Angle across standard and legacy browsers
function getScreenOrientationAngle() {
    if (typeof window.screen !== 'undefined' && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
        return window.screen.orientation.angle;
    }
    if (typeof window.orientation === 'number') {
        return window.orientation;
    }
    return 0;
}

// --- First-Person Astronomical Ground Observer Controller with Live Mobile Gyroscope / Compass ---
class AstronomicalGroundControls {
    constructor(camera, domElement) {
        this.camera = camera;
        this.domElement = domElement;
        this.observerPos = new THREE.Vector3(0, 1.7, 0);

        // phi: polar angle (0 = zenith straight up, Math.PI/2 = horizon, Math.PI = nadir)
        // theta: azimuthal angle (yaw rotation around world Y axis, 0 = North / -Z)
        this.phi = Math.PI / 2 - THREE.MathUtils.degToRad(12);
        this.theta = 0;

        this.targetPhi = this.phi;
        this.targetTheta = this.theta;

        this.minPolarAngle = THREE.MathUtils.degToRad(5);   // near zenith
        this.maxPolarAngle = THREE.MathUtils.degToRad(100); // 10 deg below horizon

        this.minFov = 12; // High-magnification optical telephoto zoom
        this.maxFov = 75; // Wide celestial landscape view
        this.targetFov = camera.fov || 60;

        this.rotateSpeed = 0.0035;
        this.damping = 0.08;

        this.isPointerDown = false;
        this.prevPointerPos = { x: 0, y: 0 };
        this.initialPinchDist = null;
        this.initialPinchFov = 60;

        // --- Live Mobile Gyroscope / Compass State ---
        this.isGyroscopeActive = false;
        this.hasSensorData = false;
        this.deviceOrientation = { alpha: 0, beta: 0, gamma: 0, heading: null, accuracy: null };
        this.screenOrientation = getScreenOrientationAngle();
        this.dampingSpeed = 12.0;

        this._zee = new THREE.Vector3(0, 0, 1);
        this._euler = new THREE.Euler(0, 0, 0, 'YXZ');
        this._q0 = new THREE.Quaternion();
        this._q1 = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)); // -PI/2 around X (back camera looking out)
        this.targetQuaternion = new THREE.Quaternion();

        this._onOrientationChange = this._onOrientationChange.bind(this);
        this._onScreenOrientationChange = this._onScreenOrientationChange.bind(this);

        this._initListeners();
    }

    _initListeners() {
        const el = this.domElement;

        // Mouse drag navigation
        el.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            this.isPointerDown = true;
            this.prevPointerPos = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mousemove', (e) => {
            if (!this.isPointerDown) return;
            const dx = e.clientX - this.prevPointerPos.x;
            const dy = e.clientY - this.prevPointerPos.y;
            this.prevPointerPos = { x: e.clientX, y: e.clientY };

            // If user manually drags while gyro is active, switch to manual touch mode
            if (this.isGyroscopeActive) {
                this.disableGyroscope();
                if (typeof updateGyroButtonUI === 'function') updateGyroButtonUI(false);
            }

            this.targetTheta -= dx * this.rotateSpeed;
            this.targetPhi = THREE.MathUtils.clamp(
                this.targetPhi - dy * this.rotateSpeed,
                this.minPolarAngle,
                this.maxPolarAngle
            );
        });

        window.addEventListener('mouseup', () => {
            this.isPointerDown = false;
        });

        // Mouse wheel optical FOV zoom
        el.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY * 0.04;
            this.targetFov = THREE.MathUtils.clamp(this.targetFov + delta, this.minFov, this.maxFov);
        }, { passive: false });

        // Touch drag navigation & 2-finger pinch-to-zoom
        el.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                this.isPointerDown = true;
                this.prevPointerPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            } else if (e.touches.length === 2) {
                this.isPointerDown = false;
                this.initialPinchDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
                this.initialPinchFov = this.targetFov;
            }
        }, { passive: true });

        el.addEventListener('touchmove', (e) => {
            if (e.touches.length === 1 && this.isPointerDown) {
                const dx = e.touches[0].clientX - this.prevPointerPos.x;
                const dy = e.touches[0].clientY - this.prevPointerPos.y;
                this.prevPointerPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };

                // If user drags while gyro is active, switch to manual touch mode
                if (this.isGyroscopeActive) {
                    this.disableGyroscope();
                    if (typeof updateGyroButtonUI === 'function') updateGyroButtonUI(false);
                }

                this.targetTheta -= dx * this.rotateSpeed * 1.1;
                this.targetPhi = THREE.MathUtils.clamp(
                    this.targetPhi - dy * this.rotateSpeed * 1.1,
                    this.minPolarAngle,
                    this.maxPolarAngle
                );
            } else if (e.touches.length === 2 && this.initialPinchDist) {
                const dist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
                const diff = (this.initialPinchDist - dist) * 0.12;
                this.targetFov = THREE.MathUtils.clamp(this.initialPinchFov + diff, this.minFov, this.maxFov);
            }
        }, { passive: true });

        el.addEventListener('touchend', () => {
            this.isPointerDown = false;
            this.initialPinchDist = null;
        }, { passive: true });
    }

    async enableGyroscope() {
        if (this.isGyroscopeActive) return true;

        // 1. Check & request iOS 13+ device orientation permission
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            try {
                const state = await DeviceOrientationEvent.requestPermission();
                if (state !== 'granted') {
                    console.warn('Device orientation permission denied by user.');
                    return false;
                }
            } catch (err) {
                console.warn('Device orientation permission request failed:', err);
                return false;
            }
        }

        // 2. Attach sensor listeners
        if ('ondeviceorientationabsolute' in window) {
            window.addEventListener('deviceorientationabsolute', this._onOrientationChange, true);
        } else if ('ondeviceorientation' in window) {
            window.addEventListener('deviceorientation', this._onOrientationChange, true);
        } else {
            return false;
        }

        // 3. Screen rotation listener
        if (screen.orientation && screen.orientation.addEventListener) {
            screen.orientation.addEventListener('change', this._onScreenOrientationChange, false);
        } else {
            window.addEventListener('orientationchange', this._onScreenOrientationChange, false);
        }

        this.screenOrientation = getScreenOrientationAngle();
        this.isGyroscopeActive = true;
        return true;
    }

    disableGyroscope() {
        if (!this.isGyroscopeActive) return;
        this.isGyroscopeActive = false;
        this.hasSensorData = false;

        window.removeEventListener('deviceorientationabsolute', this._onOrientationChange, true);
        window.removeEventListener('deviceorientation', this._onOrientationChange, true);

        if (screen.orientation && screen.orientation.removeEventListener) {
            screen.orientation.removeEventListener('change', this._onScreenOrientationChange, false);
        } else {
            window.removeEventListener('orientationchange', this._onScreenOrientationChange, false);
        }

        // Sync spherical yaw & pitch with current camera quaternion to prevent camera jumping
        const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
        const altitudeRad = Math.asin(THREE.MathUtils.clamp(forward.y, -1, 1));
        this.phi = Math.PI / 2 - altitudeRad;
        this.targetPhi = this.phi;

        let azimuthRad = Math.atan2(-forward.x, -forward.z);
        this.theta = azimuthRad;
        this.targetTheta = this.theta;
    }

    _onOrientationChange(event) {
        if (!event || event.alpha === null) return;
        this.hasSensorData = true;

        let alpha = event.alpha;
        let beta = event.beta;
        let gamma = event.gamma;

        // Handle iOS True Compass Heading
        if (event.webkitCompassHeading !== undefined && event.webkitCompassHeading !== null) {
            this.deviceOrientation.heading = event.webkitCompassHeading;
            this.deviceOrientation.accuracy = event.webkitCompassAccuracy;
            // Convert clockwise compass heading to counter-clockwise alpha
            alpha = 360 - event.webkitCompassHeading;
        } else {
            this.deviceOrientation.heading = (360 - alpha) % 360;
        }

        this.deviceOrientation.alpha = alpha;
        this.deviceOrientation.beta = beta;
        this.deviceOrientation.gamma = gamma;

        this._computeTargetQuaternion();
    }

    _onScreenOrientationChange() {
        this.screenOrientation = getScreenOrientationAngle();
        this._computeTargetQuaternion();
    }

    _computeTargetQuaternion() {
        const alphaRad = THREE.MathUtils.degToRad(this.deviceOrientation.alpha || 0);
        const betaRad = THREE.MathUtils.degToRad(this.deviceOrientation.beta || 0);
        const gammaRad = THREE.MathUtils.degToRad(this.deviceOrientation.gamma || 0);
        const orientRad = THREE.MathUtils.degToRad(this.screenOrientation || 0);

        // 'YXZ' rotation order aligns with Three.js camera conventions
        this._euler.set(betaRad, alphaRad, -gammaRad, 'YXZ');
        this.targetQuaternion.setFromEuler(this._euler);

        // Rotate -90 deg on X so camera looks through back of phone into real sky
        this.targetQuaternion.multiply(this._q1);

        // Compensate for screen orientation
        this.targetQuaternion.multiply(this._q0.setFromAxisAngle(this._zee, -orientRad));
    }

    lookAtObject(targetPosition, targetFov = 18) {
        if (this.isGyroscopeActive) {
            this.disableGyroscope();
            if (typeof updateGyroButtonUI === 'function') updateGyroButtonUI(false);
        }

        const dir = new THREE.Vector3().subVectors(targetPosition, this.observerPos).normalize();
        const targetPhi = Math.acos(THREE.MathUtils.clamp(dir.y, -1, 1));
        const targetTheta = Math.atan2(-dir.x, -dir.z);

        let dTheta = (targetTheta - this.theta) % (Math.PI * 2);
        if (dTheta > Math.PI) dTheta -= Math.PI * 2;
        if (dTheta < -Math.PI) dTheta += Math.PI * 2;

        this.targetTheta = this.theta + dTheta;
        this.targetPhi = THREE.MathUtils.clamp(targetPhi, this.minPolarAngle, this.maxPolarAngle);
        this.targetFov = targetFov;
    }

    resetView() {
        if (this.isGyroscopeActive) {
            this.disableGyroscope();
            if (typeof updateGyroButtonUI === 'function') updateGyroButtonUI(false);
        }
        this.targetPhi = Math.PI / 2 - THREE.MathUtils.degToRad(12);
        this.targetTheta = 0;
        this.targetFov = 60;
    }

    update(delta = 0.016) {
        if (Math.abs(this.camera.fov - this.targetFov) > 0.01) {
            this.camera.fov += (this.targetFov - this.camera.fov) * this.damping;
            this.camera.updateProjectionMatrix();
        }

        this.camera.position.copy(this.observerPos);

        if (this.isGyroscopeActive && this.hasSensorData) {
            // Smooth sensor slerp damping
            const dampFactor = 1 - Math.exp(-this.dampingSpeed * delta);
            this.camera.quaternion.slerp(this.targetQuaternion, dampFactor);
        } else {
            this.phi += (this.targetPhi - this.phi) * this.damping;
            this.theta += (this.targetTheta - this.theta) * this.damping;

            const lookDir = new THREE.Vector3(
                -Math.sin(this.phi) * Math.sin(this.theta),
                Math.cos(this.phi),
                -Math.sin(this.phi) * Math.cos(this.theta)
            );

            const lookTarget = new THREE.Vector3().addVectors(this.observerPos, lookDir);
            this.camera.lookAt(lookTarget);
        }
    }
}

// --- Sky Dome Shader for Deep Celestial Atmosphere ---
function createSkyDome() {
    const vertexShader = `
        varying vec3 vWorldPosition;
        void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `;

    const fragmentShader = `
        varying vec3 vWorldPosition;
        void main() {
            float h = normalize(vWorldPosition).y;
            vec3 zenithColor  = vec3(0.008, 0.015, 0.035); // Deep midnight cosmic navy (#020409)
            vec3 horizonColor = vec3(0.045, 0.075, 0.140); // Soft horizon airglow blue (#0b1324)
            vec3 groundColor  = vec3(0.010, 0.014, 0.024); // Sub-horizon dark terrain (#030406)
            
            vec3 color;
            if (h >= 0.0) {
                float factor = smoothstep(0.0, 0.7, h);
                color = mix(horizonColor, zenithColor, factor);
            } else {
                float factor = smoothstep(0.0, -0.3, h);
                color = mix(horizonColor, groundColor, factor);
            }
            gl_FragColor = vec4(color, 1.0);
        }
    `;

    const skyMat = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        side: THREE.BackSide,
        depthWrite: false
    });

    const skyGeo = new THREE.SphereGeometry(600, 32, 24);
    return new THREE.Mesh(skyGeo, skyMat);
}

// --- Twinkling Multi-Spectral Starfield (B-V Stellar Colors) ---
let starUniforms = { uTime: { value: 0 } };
function createRealisticTwinklingStars(count = 2200, radius = 550) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const twinklePhases = new Float32Array(count);

    const spectralColors = [
        new THREE.Color(0x9db4ff), // O/B Blue-white
        new THREE.Color(0xbbccff), // A White
        new THREE.Color(0xf8f9ff), // F Yellow-white
        new THREE.Color(0xfff4e8), // G Yellow (Solar)
        new THREE.Color(0xffd2a1), // K Orange
        new THREE.Color(0xffa07a)  // M Red-orange
    ];

    for (let i = 0; i < count; i++) {
        const u = Math.random();
        const v = Math.random() * 0.95 + 0.05;
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0) * 0.5;

        const x = radius * Math.sin(phi) * Math.sin(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * -Math.cos(theta);

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const colorIndex = Math.floor(Math.pow(Math.random(), 1.8) * spectralColors.length);
        const col = spectralColors[Math.min(colorIndex, spectralColors.length - 1)];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;

        sizes[i] = Math.random() < 0.06 ? THREE.MathUtils.randFloat(3.5, 6.0) : THREE.MathUtils.randFloat(1.4, 2.8);
        twinklePhases[i] = Math.random() * Math.PI * 2;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(twinklePhases, 1));

    const starVertexShader = `
        uniform float uTime;
        attribute float size;
        attribute float aPhase;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
            vColor = color;
            float twinkle = sin(uTime * 2.5 + aPhase) * 0.35 + 0.65;
            vAlpha = twinkle;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (260.0 / -mvPosition.z) * twinkle;
            gl_Position = projectionMatrix * mvPosition;
        }
    `;

    const starFragmentShader = `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float intensity = 1.0 - smoothstep(0.0, 0.5, dist);
            gl_FragColor = vec4(vColor, vAlpha * intensity);
        }
    `;

    const starMaterial = new THREE.ShaderMaterial({
        uniforms: starUniforms,
        vertexShader: starVertexShader,
        fragmentShader: starFragmentShader,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    return new THREE.Points(geometry, starMaterial);
}

// --- Elegant Horizon Ring & Cardinal Markers ---
function createHorizonCompassRing(radius = 120) {
    const group = new THREE.Group();

    // Glowing blue horizon line
    const ringGeo = new THREE.RingGeometry(radius - 0.2, radius + 0.2, 128);
    const ringMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0;
    group.add(ringMesh);

    // Sub-horizon dark ground disc
    const groundGeo = new THREE.CircleGeometry(radius, 64);
    const groundMat = new THREE.MeshBasicMaterial({
        color: 0x050914,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.rotation.x = Math.PI / 2;
    groundMesh.position.y = -0.05;
    group.add(groundMesh);

    // Cardinal & Intercardinal Sprites
    const points = [
        { label: 'N', angle: 0, primary: true },
        { label: 'NE', angle: Math.PI / 4, primary: false },
        { label: 'E', angle: Math.PI / 2, primary: true },
        { label: 'SE', angle: 3 * Math.PI / 4, primary: false },
        { label: 'S', angle: Math.PI, primary: true },
        { label: 'SW', angle: 5 * Math.PI / 4, primary: false },
        { label: 'W', angle: 3 * Math.PI / 2, primary: true },
        { label: 'NW', angle: 7 * Math.PI / 4, primary: false },
    ];

    points.forEach(({ label, angle, primary }) => {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');

        ctx.font = primary ? 'bold 54px system-ui, -apple-system, sans-serif' : '36px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = primary ? '#60a5fa' : '#94a3b8';
        ctx.shadowColor = primary ? 'rgba(59, 130, 246, 0.85)' : 'rgba(0, 0, 0, 0.85)';
        ctx.shadowBlur = primary ? 14 : 6;
        ctx.fillText(label, 64, 64);

        const tex = new THREE.CanvasTexture(canvas);
        const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
        const sprite = new THREE.Sprite(spriteMat);

        const dist = radius * 0.95;
        sprite.position.set(
            Math.sin(angle) * dist,
            0.8,
            -Math.cos(angle) * dist
        );
        const scale = primary ? 4.0 : 2.6;
        sprite.scale.set(scale, scale, 1);
        group.add(sprite);
    });

    return group;
}

// --- Photorealistic Lunar Shader Material (Lunar-Lambert, Crater Terminator Relief, Rich Earthshine) ---
function createLunarMaterial({ albedoTexture, bumpTexture }) {
    const vertexShader = `
        varying vec2 vUv;
        varying vec3 vWorldPosition;
        varying vec3 vWorldNormal;
        varying vec3 vViewPosition;

        void main() {
            vUv = uv;
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPos.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            vViewPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `;

    const fragmentShader = `
        uniform sampler2D uAlbedoMap;
        uniform sampler2D uBumpMap;
        uniform float uBumpScale;
        uniform float uCraterRelief;
        uniform float uTerminatorSmoothness;
        uniform float uLommelSeeliger;

        uniform vec3 uSunDirection;
        uniform vec3 uSunColor;
        uniform float uSunIntensity;

        uniform vec3 uEarthshineDirection;
        uniform vec3 uEarthshineColor;
        uniform float uEarthshineIntensity;

        uniform vec3 uRimColor;
        uniform float uRimIntensity;
        uniform float uRimPower;

        varying vec2 vUv;
        varying vec3 vWorldPosition;
        varying vec3 vWorldNormal;
        varying vec3 vViewPosition;

        void getTangentFrame(vec3 N, out vec3 T, out vec3 B) {
            vec3 up = abs(N.y) < 0.999 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
            T = normalize(cross(up, N));
            B = cross(N, T);
        }

        void main() {
            vec3 N_geom = normalize(vWorldNormal);
            vec3 V = normalize(cameraPosition - vWorldPosition);

            // 1. Tangent Space Bump Mapping via 4-Tap Finite Differences
            vec2 texelSize = vec2(1.0 / 1024.0, 1.0 / 512.0);
            float hC = texture2D(uBumpMap, vUv).r;
            float hR = texture2D(uBumpMap, vUv + vec2(texelSize.x, 0.0)).r;
            float hL = texture2D(uBumpMap, vUv - vec2(texelSize.x, 0.0)).r;
            float hU = texture2D(uBumpMap, vUv + vec2(0.0, texelSize.y)).r;
            float hD = texture2D(uBumpMap, vUv - vec2(0.0, texelSize.y)).r;

            float dU = (hR - hL) * uBumpScale * 25.0;
            float dV = (hU - hD) * uBumpScale * 25.0;

            vec3 T, B;
            getTangentFrame(N_geom, T, B);
            vec3 N_perturbed = normalize(N_geom - (dU * T + dV * B));

            // 2. Albedo Sample (Contrast-tuned for crisp Maria and Highlands)
            // 2. Albedo Sample (Contrast-tuned for crisp Maria and Highlands)
            vec4 albedoTex = texture2D(uAlbedoMap, vUv);
            vec3 albedo = pow(albedoTex.rgb, vec3(1.15));

            // 3. Sunlight Photometric Model (Lunar-Lambert with Balanced Sunlight Exposure)
            vec3 L_sun = normalize(uSunDirection);
            float NdotL_pert = max(dot(N_perturbed, L_sun), 0.0);
            float NdotV = max(dot(N_geom, V), 0.001);

            // Sunlight diffuse with smooth power curve to retain crater maria and highland contrast
            float sunLightCurve = pow(NdotL_pert, 0.80);
            float lommelSeeliger = (2.0 * NdotL_pert) / (NdotL_pert + NdotV + 0.04);
            float lunarLambert = mix(sunLightCurve, lommelSeeliger, 0.35);

            // Terminator micro-relief shadow & peak catching
            float geomTerminator = dot(N_geom, L_sun) + (hC - 0.5) * uCraterRelief;
            float sunTransition = smoothstep(-uTerminatorSmoothness, uTerminatorSmoothness, geomTerminator);

            // Balanced direct sunlight on lunar surface (crisp detail without blowout)
            vec3 sunDiffuse = albedo * uSunColor * (lunarLambert * sunTransition * uSunIntensity);

            // Subtle solar grazing limb boost
            float sunLimbBoost = pow(1.0 - max(dot(N_geom, V), 0.0), 3.0) * max(dot(N_geom, L_sun), 0.0);
            vec3 sunTotal = sunDiffuse + (uSunColor * sunLimbBoost * uSunIntensity * sunTransition * 0.15);

            // 4. Rich Celestial Earthshine (Night / Shadowed Side)
            vec3 L_earth = normalize(uEarthshineDirection);
            float NdotL_earth = max(dot(N_perturbed, L_earth), 0.0);
            
            float earthshineMask = (1.0 - sunTransition);
            float earthDiffuseFactor = mix(0.40, 1.0, NdotL_earth);
            vec3 earthshineLight = uEarthshineColor * (earthDiffuseFactor * uEarthshineIntensity);

            // Authentic albedo-modulated Earthshine (maria remain charcoal, highlands glow deep slate blue)
            vec3 earthshineTotal = albedo * earthshineLight * earthshineMask;

            // 5. Celestial Limb / Rim Glow
            float rimFresnel = pow(1.0 - max(dot(N_geom, V), 0.0), uRimPower);
            vec3 rimGlow = uRimColor * (rimFresnel * uRimIntensity * mix(0.35, 1.0, sunTransition));

            // 6. Composite
            vec3 finalColor = sunTotal + earthshineTotal + rimGlow;

            gl_FragColor = vec4(finalColor, 1.0);
        }
    `;

    const uniforms = {
        uAlbedoMap: { value: albedoTexture },
        uBumpMap: { value: bumpTexture },
        uBumpScale: { value: 0.09 },
        uCraterRelief: { value: 0.14 },
        uTerminatorSmoothness: { value: 0.05 },
        uLommelSeeliger: { value: 0.40 },

        uSunDirection: { value: new THREE.Vector3(1, 0.2, 0).normalize() },
        uSunColor: { value: new THREE.Color(0xfff8ea) },
        uSunIntensity: { value: 2.2 },

        uEarthshineDirection: { value: new THREE.Vector3(0, 0, 1).normalize() },
        uEarthshineColor: { value: new THREE.Color(0x354e72) }, // Deep celestial slate-blue
        uEarthshineIntensity: { value: 0.55 },

        uRimColor: { value: new THREE.Color(0x7aa2d8) },
        uRimIntensity: { value: 0.35 },
        uRimPower: { value: 3.5 }
    };

    return new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms
    });
}

// --- Sky Map Initialization ---
function initSkyMap() {
    if (skyMapInitialized) {
        onSkyMapResize();
        if (currentMoonPositionData) {
            updateSkyMapMoonPosition(currentMoonPositionData.altitude, currentMoonPositionData.azimuth);
            updateSunLightForScene();
        }
        if (!skyMapAnimationId) animateSkyMap();
        skyMapLoaderContainer.classList.add('hidden');
        return;
    }
    skyMapLoaderContainer.classList.remove('hidden');

    let loaderTimeout = setTimeout(() => {
        skyMapLoaderContainer.classList.add('hidden');
    }, 3500);

    try {
        skyScene = new THREE.Scene();

        // 1. Atmospheric Deep Sky Dome
        const skyDome = createSkyDome();
        skyScene.add(skyDome);

        // 2. Camera: anchored at human eye height (0, 1.7, 0)
        const aspect = skyMapCanvasContainer.clientWidth / skyMapCanvasContainer.clientHeight;
        skyCamera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1200);
        skyCamera.position.set(0, 1.7, 0);

        // 3. WebGL Renderer with sRGB and ACES Tone Mapping
        skyRenderer = new THREE.WebGLRenderer({ canvas: skyMapCanvas, antialias: true, alpha: true });
        skyRenderer.setSize(skyMapCanvasContainer.clientWidth, skyMapCanvasContainer.clientHeight);
        skyRenderer.setPixelRatio(window.devicePixelRatio);
        skyRenderer.outputEncoding = THREE.sRGBEncoding;
        skyRenderer.toneMapping = THREE.ACESFilmicToneMapping;
        skyRenderer.toneMappingExposure = 1.0;

        // 4. Lighting setup
        const ambientLight = new THREE.AmbientLight(0x1a2638, 0.45);
        skyScene.add(ambientLight);

        moonLight = new THREE.DirectionalLight(0xfffaed, 2.0);
        moonLight.position.set(0, 50, 80);
        skyScene.add(moonLight);

        // 5. First-person Ground Controller
        skyControls = new AstronomicalGroundControls(skyCamera, skyRenderer.domElement);

        // 6. Horizon Compass Ring
        const horizonGroup = createHorizonCompassRing(120);
        skyScene.add(horizonGroup);

        // 7. Twinkling Astronomical Starfield
        starsPoints = createRealisticTwinklingStars(2200, 550);
        skyScene.add(starsPoints);

        // 8. Moon Mesh with NASA 8-bit Bump Map, Color Albedo and Photorealistic Lunar Shader
        const moonRadius = 2.4;
        const moonGeometry = new THREE.SphereGeometry(moonRadius, 64, 64);

        const textureLoader = new THREE.TextureLoader();
        const moonAlbedo = textureLoader.load('lroc_color_poles_1k.jpg', () => {
            skyMapLoaderContainer.classList.add('hidden');
            clearTimeout(loaderTimeout);
            if (skyRenderer && skyScene && skyCamera) skyRenderer.render(skyScene, skyCamera);
        }, undefined, () => {
            skyMapLoaderContainer.classList.add('hidden');
            clearTimeout(loaderTimeout);
        });
        moonAlbedo.encoding = THREE.sRGBEncoding;
        moonAlbedo.wrapS = THREE.RepeatWrapping;
        moonAlbedo.wrapT = THREE.ClampToEdgeWrapping;

        const moonBumpMap = textureLoader.load('ldem_3_8bit.jpg');
        moonBumpMap.wrapS = THREE.RepeatWrapping;
        moonBumpMap.wrapT = THREE.ClampToEdgeWrapping;

        if (skyRenderer.capabilities) {
            const maxAniso = skyRenderer.capabilities.getMaxAnisotropy();
            moonAlbedo.anisotropy = maxAniso;
            moonBumpMap.anisotropy = maxAniso;
        }

        const moonMaterial = createLunarMaterial({
            albedoTexture: moonAlbedo,
            bumpTexture: moonBumpMap
        });
        moonMesh = new THREE.Mesh(moonGeometry, moonMaterial);
        moonMesh.rotation.y = -Math.PI / 2;
        skyScene.add(moonMesh);

        moonLight.target = moonMesh;
        skyScene.add(moonLight.target);

        // 9. Ambient Glow Sprite behind Moon
        const glowCanvas = document.createElement('canvas');
        glowCanvas.width = 128;
        glowCanvas.height = 128;
        const gCtx = glowCanvas.getContext('2d');
        const grad = gCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
        grad.addColorStop(0, 'rgba(215, 235, 255, 0.85)');
        grad.addColorStop(0.3, 'rgba(140, 190, 255, 0.30)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        gCtx.fillStyle = grad;
        gCtx.fillRect(0, 0, 128, 128);

        const glowTex = new THREE.CanvasTexture(glowCanvas);
        const glowMat = new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.40, blending: THREE.AdditiveBlending });
        window.moonGlowSprite = new THREE.Sprite(glowMat);
        window.moonGlowSprite.scale.set(8.5, 8.5, 1);
        skyScene.add(window.moonGlowSprite);

        skyMapInitialized = true;
    } catch (error) {
        console.error("Error initializing Sky Map:", error);
        skyMapLoaderContainer.innerHTML = `<p class="text-red-400 text-sm">Error loading 3D view.</p>`;
        clearTimeout(loaderTimeout);
        return;
    }

    skyMapLoaderContainer.classList.add('hidden');
    clearTimeout(loaderTimeout);

    if (!skyMapAnimationId) {
        animateSkyMap();
    }
    if (currentMoonPositionData) {
        updateSkyMapMoonPosition(currentMoonPositionData.altitude, currentMoonPositionData.azimuth);
    }
    window.addEventListener('resize', onSkyMapResize);
}

let isSkyMapFocusedOnMoon = false;
let horizonAlertTimeout = null;

function showHorizonAlert(text) {
    const alertEl = document.getElementById('sky-map-horizon-alert');
    const alertTextEl = document.getElementById('sky-map-horizon-alert-text');
    if (!alertEl || !alertTextEl) return;
    alertTextEl.textContent = text;
    alertEl.classList.remove('-translate-y-6', 'opacity-0', 'pointer-events-none');
    alertEl.classList.add('translate-y-0', 'opacity-100');

    if (horizonAlertTimeout) clearTimeout(horizonAlertTimeout);
    horizonAlertTimeout = setTimeout(() => {
        hideHorizonAlert();
    }, 4500);
}

function hideHorizonAlert() {
    const alertEl = document.getElementById('sky-map-horizon-alert');
    if (!alertEl) return;
    alertEl.classList.remove('translate-y-0', 'opacity-100');
    alertEl.classList.add('-translate-y-6', 'opacity-0', 'pointer-events-none');
}

function resetObserverGroundView() {
    if (!skyControls) return;
    skyControls.resetView();
}

async function toggleLiveCompass() {
    if (!skyControls) return;

    if (!skyControls.isGyroscopeActive) {
        // If focus Moon is active, turn it off so user can freely look around with phone
        if (isSkyMapFocusedOnMoon) {
            isSkyMapFocusedOnMoon = false;
            const focusBtn = document.getElementById('sky-map-focus-btn');
            const focusText = document.getElementById('sky-map-focus-btn-text');
            if (focusText) focusText.textContent = 'Focus Moon';
            if (focusBtn) {
                focusBtn.classList.remove('bg-indigo-700/90', 'hover:bg-indigo-600/90', 'border-indigo-400/40');
                focusBtn.classList.add('bg-blue-600/80', 'hover:bg-blue-500/90', 'border-blue-400/40');
            }
            hideHorizonAlert();
        }

        const success = await skyControls.enableGyroscope();
        if (success) {
            updateGyroButtonUI(true);
        } else {
            showHorizonAlert('Device orientation sensors not permitted or available on this device.');
            updateGyroButtonUI(false);
        }
    } else {
        skyControls.disableGyroscope();
        updateGyroButtonUI(false);
    }
}

function updateGyroButtonUI(isActive) {
    const gyroBtn = document.getElementById('sky-map-gyro-btn');
    const btnText = document.getElementById('sky-map-gyro-btn-text');
    const gyroIcon = document.getElementById('sky-map-gyro-icon');
    const pulseDot = document.getElementById('gyro-live-pulse-dot');

    if (isActive) {
        if (btnText) btnText.textContent = 'Live Active';
        if (pulseDot) pulseDot.classList.remove('hidden');
        if (gyroBtn) {
            gyroBtn.classList.remove('bg-white/[0.06]', 'hover:bg-white/[0.14]', 'border-white/10', 'text-gray-200');
            gyroBtn.classList.add('bg-cyan-500/30', 'hover:bg-cyan-500/40', 'border-cyan-400/70', 'shadow-[0_0_16px_rgba(6,182,212,0.45)]', 'text-cyan-100');
        }
        if (gyroIcon) gyroIcon.classList.add('text-cyan-200');
    } else {
        if (btnText) btnText.textContent = 'Live Compass';
        if (pulseDot) pulseDot.classList.add('hidden');
        if (gyroBtn) {
            gyroBtn.classList.remove('bg-cyan-500/30', 'hover:bg-cyan-500/40', 'border-cyan-400/70', 'shadow-[0_0_16px_rgba(6,182,212,0.45)]', 'text-cyan-100');
            gyroBtn.classList.add('bg-white/[0.06]', 'hover:bg-white/[0.14]', 'border-white/10', 'text-gray-200');
        }
        if (gyroIcon) gyroIcon.classList.remove('text-cyan-200');
    }
}

function focusSkyMapOnMoon() {
    if (!skyControls || !moonMesh) return;
    if (skyControls.isGyroscopeActive) {
        skyControls.disableGyroscope();
        updateGyroButtonUI(false);
    }
    skyControls.lookAtObject(moonMesh.position, 18);
}

function toggleFocusMoon() {
    const focusBtn = document.getElementById('sky-map-focus-btn');
    const btnText = document.getElementById('sky-map-focus-btn-text');

    if (!isSkyMapFocusedOnMoon) {
        isSkyMapFocusedOnMoon = true;
        if (btnText) btnText.textContent = 'Locked';
        if (focusBtn) {
            focusBtn.classList.remove('from-blue-600', 'via-indigo-600', 'to-blue-500');
            focusBtn.classList.add('from-indigo-600', 'via-purple-600', 'to-indigo-500', 'border-purple-400/60', 'shadow-[0_0_20px_rgba(168,85,247,0.5)]');
        }
        focusSkyMapOnMoon();

        if (currentMoonPositionData) {
            const altDeg = (currentMoonPositionData.altitude * 180 / Math.PI);
            if (altDeg < 0) {
                showHorizonAlert(`The Moon is currently below your horizon (${altDeg.toFixed(1)}°)`);
            } else {
                hideHorizonAlert();
            }
        }
    } else {
        isSkyMapFocusedOnMoon = false;
        if (btnText) btnText.textContent = 'Focus Moon';
        if (focusBtn) {
            focusBtn.classList.remove('from-indigo-600', 'via-purple-600', 'to-indigo-500', 'border-purple-400/60', 'shadow-[0_0_20px_rgba(168,85,247,0.5)]');
            focusBtn.classList.add('from-blue-600', 'via-indigo-600', 'to-blue-500');
        }
        hideHorizonAlert();
        resetObserverGroundView();
    }
}

function updateSkyMapMoonPosition(altitudeRad, azimuthRadSC) {
    if (!moonMesh) return;
    const azimuthRadThreeJS = (azimuthRadSC + Math.PI) % (2 * Math.PI);
    const x = VISUAL_MOON_DISTANCE_IN_SKY_MAP * Math.cos(altitudeRad) * Math.sin(azimuthRadThreeJS);
    const y = VISUAL_MOON_DISTANCE_IN_SKY_MAP * Math.sin(altitudeRad);
    const z = VISUAL_MOON_DISTANCE_IN_SKY_MAP * Math.cos(altitudeRad) * -Math.cos(azimuthRadThreeJS);
    moonMesh.position.set(x, y, z);

    // Orient moon mesh so near-side lunar surface (Mare Crisium, Mare Tranquillitatis, Tycho) faces observer
    moonMesh.lookAt(skyCamera ? skyCamera.position : new THREE.Vector3(0, 1.7, 0));
    moonMesh.rotateY(-Math.PI / 2);

    // Center radial glow halo sprite on moon mesh
    if (window.moonGlowSprite) {
        window.moonGlowSprite.position.set(x, y, z);
    }

    animateMoonPopIn();
    updateSkyMapInfoPanel();
    updateSunLightForScene();
    if (skyRenderer && skyScene && skyCamera && skyMapModal.classList.contains('visible')) {
        skyRenderer.render(skyScene, skyCamera);
    }
}

function updateSkyMapInfoPanel() {
    if (!currentMoonPositionData) return;
    const altDeg = (currentMoonPositionData.altitude * 180 / Math.PI);
    let azDeg = (currentMoonPositionData.azimuth * 180 / Math.PI + 180) % 360;
    const dir = azimuthToDirection(azDeg);
    const dist = Math.round(currentMoonPositionData.distance).toLocaleString() + " km";
    const visibilityStatus = altDeg > 0 ? "Visible now" : "Below horizon";

    if (skyMapAltitude) skyMapAltitude.textContent = altDeg.toFixed(1) + "°";
    if (skyMapAzimuth) skyMapAzimuth.textContent = azDeg.toFixed(1) + "°";
    if (skyMapDirection) skyMapDirection.textContent = dir;
    if (skyMapDistance) skyMapDistance.textContent = dist;
    if (skyMapVisibility) {
        skyMapVisibility.textContent = visibilityStatus;
        skyMapVisibility.className = altDeg > 0 ? "text-xs sm:text-sm font-semibold text-emerald-300 mt-0.5" : "text-xs sm:text-sm font-semibold text-amber-300 mt-0.5";
    }

    // Also update compact telemetry summary elements
    const summaryAlt = document.getElementById('sky-map-summary-alt');
    const summaryAz = document.getElementById('sky-map-summary-az');
    const summaryDir = document.getElementById('sky-map-summary-dir');
    const summaryDist = document.getElementById('sky-map-summary-dist');
    const summaryVis = document.getElementById('sky-map-summary-vis');
    const summaryVisDot = document.getElementById('sky-map-summary-vis-dot');

    if (summaryAlt) summaryAlt.textContent = altDeg.toFixed(1) + "°";
    if (summaryAz) summaryAz.textContent = azDeg.toFixed(1) + "°";
    if (summaryDir) summaryDir.textContent = dir;
    if (summaryDist) summaryDist.textContent = dist;
    if (summaryVis) {
        summaryVis.textContent = visibilityStatus;
        summaryVis.className = altDeg > 0 ? "text-xs font-semibold text-emerald-300 shrink-0 ml-2" : "text-xs font-semibold text-amber-300 shrink-0 ml-2";
    }
    if (summaryVisDot) {
        summaryVisDot.className = altDeg > 0 ? "w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" : "w-2 h-2 rounded-full bg-amber-400 shrink-0";
    }
}

function updateSkyMapWithCurrentData() {
    if (skyMapInitialized && currentMoonPositionData) {
        updateSkyMapMoonPosition(currentMoonPositionData.altitude, currentMoonPositionData.azimuth);
        updateSkyMapInfoPanel();
    }
}

// --- Update Sunlight Direction based on real phase illumination angle ---
function updateSunLightForScene() {
    if (!moonMesh || !skyScene) return;

    const phaseValue = (currentMoonPositionData && typeof currentMoonPositionData.phase === 'number')
        ? currentMoonPositionData.phase
        : 0.5;

    const obsPos = (skyCamera && skyCamera.position) ? skyCamera.position : new THREE.Vector3(0, 1.7, 0);

    const forward = new THREE.Vector3().subVectors(moonMesh.position, obsPos).normalize();
    const worldUp = new THREE.Vector3(0, 1, 0);
    let right = new THREE.Vector3().crossVectors(forward, worldUp).normalize();
    if (right.lengthSq() < 0.001) {
        right.set(1, 0, 0);
    }
    const camUp = new THREE.Vector3().crossVectors(right, forward).normalize();

    // Phase illumination angle
    const theta = phaseValue * Math.PI * 2;
    const sunDistance = 220;

    const sunDirection = new THREE.Vector3()
        .addScaledVector(right, Math.sin(theta))
        .addScaledVector(forward, Math.cos(theta))
        .addScaledVector(camUp, 0.08)
        .normalize();

    // Earthshine direction points from Earth to the Moon
    const earthshineDirection = new THREE.Vector3().subVectors(obsPos, moonMesh.position).normalize();

    // If moonMesh uses custom shader material, update uniforms directly
    if (moonMesh.material && moonMesh.material.uniforms) {
        if (moonMesh.material.uniforms.uSunDirection) {
            moonMesh.material.uniforms.uSunDirection.value.copy(sunDirection);
        }
        if (moonMesh.material.uniforms.uEarthshineDirection) {
            moonMesh.material.uniforms.uEarthshineDirection.value.copy(earthshineDirection);
        }
        // Dynamic Earthshine Intensity: Stronger during crescent moon ("Full Earth" in lunar sky)
        if (moonMesh.material.uniforms.uEarthshineIntensity) {
            const phaseFactor = Math.abs(phaseValue - 0.5) * 2.0; // 1.0 at New Moon, 0.0 at Full Moon
            moonMesh.material.uniforms.uEarthshineIntensity.value = 0.55 + phaseFactor * 0.35;
        }
    }

    if (moonLight) {
        moonLight.position.copy(moonMesh.position).addScaledVector(sunDirection, sunDistance);
        moonLight.intensity = 2.0;
        if (moonLight.target !== moonMesh) {
            moonLight.target = moonMesh;
            skyScene.add(moonLight.target);
        }
    }

    if (window.moonGlowSprite && window.moonGlowSprite.material) {
        const illumination = (currentMoonPositionData && typeof currentMoonPositionData.illumination === 'number')
            ? currentMoonPositionData.illumination
            : Math.sin(phaseValue * Math.PI);
        window.moonGlowSprite.material.opacity = Math.max(0.08, illumination * 0.25);
    }
}

let skyClock = new THREE.Clock();
function animateSkyMap() {
    if (!skyMapModal.classList.contains('visible')) {
        skyMapAnimationId = null;
        return;
    }
    const delta = skyClock.getDelta();
    const elapsedTime = skyClock.getElapsedTime();
    if (starUniforms) {
        starUniforms.uTime.value = elapsedTime;
    }
    updateSunLightForScene();
    skyMapAnimationId = requestAnimationFrame(animateSkyMap);
    if (skyControls) skyControls.update(delta);
    if (skyRenderer && skyScene && skyCamera) skyRenderer.render(skyScene, skyCamera);
}

function onSkyMapResize() {
    if (!skyMapInitialized || !skyMapCanvasContainer) return;
    const newWidth = skyMapCanvasContainer.clientWidth;
    const newHeight = skyMapCanvasContainer.clientHeight;

    if (skyCamera && skyRenderer) {
        skyCamera.aspect = newWidth / newHeight;
        skyCamera.updateProjectionMatrix();
        skyRenderer.setSize(newWidth, newHeight);
    }
}

// --- Hardened Multi-Tiered Location Engine ---
const locationNameText = document.getElementById('location-name-text');

async function resolveUserLocation() {
    // 1. Check LocalStorage cache first
    const cached = localStorage.getItem('moonAppSavedLocation');
    if (cached) {
        try {
            const loc = JSON.parse(cached);
            if (loc && typeof loc.lat === 'number' && typeof loc.lon === 'number') {
                return loc;
            }
        } catch { }
    }

    // 2. Fast Browser Geolocation (with 3.5s timeout)
    try {
        const gpsLoc = await fetchGpsLocation(false, 3500);
        if (gpsLoc) return gpsLoc;
    } catch (e) {
        console.warn("GPS timeout or permission block, falling back to IP Geolocation:", e);
    }

    // 3. Network IP Geolocation Fallback
    try {
        const ipLoc = await fetchIpLocation();
        if (ipLoc) return ipLoc;
    } catch (e) {
        console.warn("IP Geolocation fallback failed:", e);
    }

    // 4. Default Fallback (New York)
    return {
        lat: defaultLocation.latitude,
        lon: defaultLocation.longitude,
        name: 'New York (Default)',
        accuracy: 'Default',
        type: 'default'
    };
}

async function fetchGpsLocation(highAccuracy = false, timeoutMs = 8000) {
    if (!navigator.geolocation) throw new Error("Geolocation not supported");
    const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: highAccuracy,
            timeout: timeoutMs,
            maximumAge: 300000
        });
    });
    const gpsLoc = {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
        name: 'GPS Location',
        accuracy: pos.coords.accuracy ? `~${Math.round(pos.coords.accuracy)}m` : 'GPS',
        type: 'gps'
    };
    localStorage.setItem('moonAppSavedLocation', JSON.stringify(gpsLoc));
    return gpsLoc;
}

async function fetchIpLocation() {
    // Primary IP API: ipapi.co
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        clearTimeout(timeoutId);
        if (res.ok) {
            const data = await res.json();
            if (data && data.latitude && data.longitude) {
                const cityStr = data.city ? `${data.city}, ${data.country_code || data.country_name || ''}` : 'Network IP';
                const ipLoc = {
                    lat: parseFloat(data.latitude),
                    lon: parseFloat(data.longitude),
                    name: cityStr,
                    accuracy: 'IP Location',
                    type: 'ip'
                };
                localStorage.setItem('moonAppSavedLocation', JSON.stringify(ipLoc));
                return ipLoc;
            }
        }
    } catch (e) { }

    // Backup IP API: freeipapi.com
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        const res = await fetch('https://freeipapi.com/api/json', { signal: controller.signal });
        clearTimeout(timeoutId);
        if (res.ok) {
            const data = await res.json();
            if (data && data.latitude && data.longitude) {
                const cityStr = data.cityName ? `${data.cityName}, ${data.countryCode || ''}` : 'Network IP';
                const ipLoc = {
                    lat: parseFloat(data.latitude),
                    lon: parseFloat(data.longitude),
                    name: cityStr,
                    accuracy: 'IP Location',
                    type: 'ip'
                };
                localStorage.setItem('moonAppSavedLocation', JSON.stringify(ipLoc));
                return ipLoc;
            }
        }
    } catch (e) { }
    return null;
}

async function updateMoonInfo(isAutoRefresh = false, customDate = null) {
    if (!isAutoRefresh) {
        statusDiv.classList.remove('hidden');
        contentArea.classList.add('hidden');
        locationInfoDiv.classList.add('hidden');
        const sections = contentArea.querySelectorAll('.data-section');
        sections.forEach(section => section.style.opacity = '0');
        statusDiv.querySelector('p').textContent = 'Locating observer position...';
    }
    refreshButton.disabled = true;
    skyMapButton.disabled = true;
    if (refreshIconSvg) refreshIconSvg.classList.add('refreshing');

    try {
        const loc = await resolveUserLocation();
        if (!isAutoRefresh) statusDiv.querySelector('p').textContent = 'Calculating moon data...';
        await fetchDataWithLocation(loc.lat, loc.lon, loc.name, loc.accuracy, isAutoRefresh, customDate);
    } catch (error) {
        console.error("Location Engine Error:", error);
        await fetchDataWithLocation(defaultLocation.latitude, defaultLocation.longitude, 'New York (Default)', 'Default', isAutoRefresh, customDate);
    }

    if (!isAutoRefresh) {
        statusDiv.classList.add('hidden');
        contentArea.classList.remove('hidden');
    }
    refreshButton.disabled = false;
    skyMapButton.disabled = false;
    if (refreshIconSvg) refreshIconSvg.classList.remove('refreshing');

    if (skyMapModal.classList.contains('visible')) {
        updateSkyMapWithCurrentData();
    }
}

async function fetchDataWithLocation(lat, lon, locationName, accuracy = null, isAutoRefresh = false, customDate = null) {
    if (!isAutoRefresh) {
        latSpan.textContent = lat.toFixed(4);
        lonSpan.textContent = lon.toFixed(4);
        accSpan.textContent = typeof accuracy === 'number' ? `~${Math.round(accuracy)}m` : (accuracy || 'Auto');
        if (locationNameText) locationNameText.textContent = locationName || 'Your Location';
        locationInfoDiv.classList.remove('hidden');
    }

    const now = customDate instanceof Date ? customDate : new Date();
    const moonIlluminationData = SunCalc.getMoonIllumination(now);
    const moonTimesData = SunCalc.getMoonTimes(now, lat, lon);
    const moonPositionDataRaw = SunCalc.getMoonPosition(now, lat, lon);

    currentMoonPositionData = {
        altitude: moonPositionDataRaw.altitude,
        azimuth: moonPositionDataRaw.azimuth,
        distance: moonPositionDataRaw.distance,
        phase: moonIlluminationData.phase
    };

    let calculatedPhaseName = getPhaseName(moonIlluminationData.phase);
    if (typeof CELESTIAL_EVENTS !== 'undefined') {
        const eventMatch = CELESTIAL_EVENTS.find(ev => {
            return Math.abs(ev.date.getTime() - now.getTime()) <= (12 * 3600 * 1000);
        });
        if (eventMatch) {
            if (eventMatch.isTotality) {
                calculatedPhaseName = `${calculatedPhaseName} • Blood Moon`;
            } else if (eventMatch.category === 'supermoon') {
                calculatedPhaseName = `${calculatedPhaseName} • Supermoon`;
            }
        }
    }
    phaseNameSpan.textContent = calculatedPhaseName;
    const currentAnimationDuration = isAutoRefresh ? ANIMATION_DURATION / 2 : ANIMATION_DURATION;
    animateCountUp(illuminationValueSpan, moonIlluminationData.fraction * 100, currentAnimationDuration, 1);
    const moonAge = moonIlluminationData.phase * LUNAR_CYCLE_DAYS;
    animateCountUp(moonAgeValueSpan, moonAge, currentAnimationDuration, 1);

    await updateMoonVisualWithNasa(now);

    let riseTime = formatTime(moonTimesData.rise); let setTime = formatTime(moonTimesData.set); let timesMsg = '';
    if (moonTimesData.alwaysUp) { riseTime = 'Up All Day'; setTime = ' '; timesMsg = 'Moon is above horizon all day.'; }
    else if (moonTimesData.alwaysDown) { riseTime = 'Down All Day'; setTime = ' '; timesMsg = 'Moon is below horizon all day.'; }
    else if (isNaN(moonTimesData.rise?.getTime()) && !isNaN(moonTimesData.set?.getTime())) { riseTime = 'Rises Tomorrow'; }
    else if (!isNaN(moonTimesData.rise?.getTime()) && isNaN(moonTimesData.set?.getTime())) { setTime = 'Sets Tomorrow'; }
    else if (isNaN(moonTimesData.rise?.getTime()) && isNaN(moonTimesData.set?.getTime())) { riseTime = 'N/A'; setTime = 'N/A'; timesMsg = 'Rise/Set times unavailable.'; }
    moonriseSpan.textContent = riseTime; moonsetSpan.textContent = setTime; moonTimesMessage.textContent = timesMsg;

    const altitudeDeg = moonPositionDataRaw.altitude * 180 / Math.PI;
    animateCountUp(altitudeValueSpan, altitudeDeg, currentAnimationDuration, 1);
    let azimuthDegreesSC = moonPositionDataRaw.azimuth * 180 / Math.PI;
    let displayAzimuth = (azimuthDegreesSC + 180) % 360;
    animateCountUp(azimuthValueSpan, displayAzimuth, currentAnimationDuration, 1);

    animateCountUp(distanceValueSpan, Math.round(moonPositionDataRaw.distance), currentAnimationDuration, 0, true);
    zodiacSpan.textContent = getZodiacSign(moonPositionDataRaw.eclipticLon * 180 / Math.PI);

    const upcoming = calculateUpcomingPhases(moonIlluminationData.phase, now);
    nextNewMoonSpan.textContent = formatDate(upcoming.newMoon);
    nextFirstQuarterSpan.textContent = formatDate(upcoming.firstQuarter);
    nextFullMoonSpan.textContent = formatDate(upcoming.fullMoon);
    nextLastQuarterSpan.textContent = formatDate(upcoming.lastQuarter);

    if (typeof updateSkyMapWithCurrentData === "function" && skyMapModal.classList.contains('visible') && skyMapInitialized) {
        updateSkyMapWithCurrentData();
    }

    updateCelestialDateBar(now, moonIlluminationData.phase, customDate !== null);
}

function updateDateMiniLunarOrb(phaseFraction, illuminationPercent) {
    const shape = document.getElementById('date-lunar-mini-shape');
    if (!shape) return;

    const r = 10;
    const cx = 12;
    const cy = 12;
    const topY = cy - r;
    const botY = cy + r;

    const isWaxing = phaseFraction <= 0.5;
    const illum = Math.max(0, Math.min(1, illuminationPercent / 100));
    const rx = Math.max(0.1, r * Math.abs(2 * illum - 1));

    let pathData = '';
    if (illum < 0.01) {
        pathData = '';
    } else if (illum > 0.99) {
        pathData = `M ${cx} ${topY} A ${r} ${r} 0 1 1 ${cx} ${botY} A ${r} ${r} 0 1 1 ${cx} ${topY} Z`;
    } else if (isWaxing) {
        const innerSweep = illum < 0.5 ? 0 : 1;
        pathData = `M ${cx} ${topY} A ${r} ${r} 0 0 1 ${cx} ${botY} A ${rx.toFixed(2)} ${r} 0 0 ${innerSweep} ${cx} ${topY} Z`;
    } else {
        const innerSweep = illum < 0.5 ? 1 : 0;
        pathData = `M ${cx} ${topY} A ${r} ${r} 0 0 0 ${cx} ${botY} A ${rx.toFixed(2)} ${r} 0 0 ${innerSweep} ${cx} ${topY} Z`;
    }

    shape.setAttribute('d', pathData);
}

function updateCelestialDateBar(currentDate, phaseFraction, isCustom, animationDirection = 'none') {
    const displayText = document.getElementById('custom-date-display-text');
    const todayBtn = document.getElementById('moon-date-today-btn');
    const todayDot = document.getElementById('today-btn-dot');
    const todayLabel = document.getElementById('today-btn-label');

    const now = new Date();
    const isSameDay = (currentDate.getFullYear() === now.getFullYear() &&
                       currentDate.getMonth() === now.getMonth() &&
                       currentDate.getDate() === now.getDate());

    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const currentMid = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
    const diffDays = Math.round((currentMid.getTime() - todayMid.getTime()) / (1000 * 60 * 60 * 24));

    let formattedDateStr = '';
    const dateShort = currentDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    if (diffDays === 0) {
        formattedDateStr = `Today • ${dateShort}`;
    } else if (diffDays === -1) {
        formattedDateStr = `Yesterday • ${dateShort}`;
    } else if (diffDays === 1) {
        formattedDateStr = `Tomorrow • ${dateShort}`;
    } else {
        formattedDateStr = currentDate.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    }

    if (displayText) {
        displayText.textContent = formattedDateStr;
        displayText.classList.remove('animate-slide-right', 'animate-slide-left');
        if (animationDirection === 'right') {
            displayText.classList.add('animate-slide-right');
        } else if (animationDirection === 'left') {
            displayText.classList.add('animate-slide-left');
        }
    }

    if (moonDatePicker) {
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        const day = String(currentDate.getDate()).padStart(2, '0');
        moonDatePicker.value = `${year}-${month}-${day}`;
    }

    if (todayBtn && todayDot && todayLabel) {
        if (isSameDay && !isCustom) {
            todayBtn.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md transition active:scale-95 border border-white/10 bg-white/10 text-gray-200 hover:bg-white/20 focus:outline-none';
            todayDot.className = 'w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse';
            todayLabel.textContent = 'Today';
        } else {
            todayBtn.className = 'today-chip is-time-traveling flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md transition active:scale-95 border focus:outline-none';
            todayDot.className = 'w-1.5 h-1.5 rounded-full bg-cyan-300';
            const sign = diffDays > 0 ? `+${diffDays}d` : `${diffDays}d`;
            todayLabel.textContent = `Reset (${sign})`;
        }
    }

    let illumPercent = 0;
    if (typeof SunCalc !== 'undefined') {
        const illumData = SunCalc.getMoonIllumination(currentDate);
        illumPercent = Math.round(illumData.fraction * 100);
    }
    updateDateMiniLunarOrb(phaseFraction, illumPercent);
}

function setDatePickerToToday() {
    const today = new Date();
    if (moonDatePicker) moonDatePicker.value = today.toISOString().slice(0, 10);
    selectedDate = null;
}

function stepSelectedDay(deltaDays) {
    const base = selectedDate instanceof Date ? new Date(selectedDate) : new Date();
    base.setDate(base.getDate() + deltaDays);
    selectedDate = base;
    const direction = deltaDays > 0 ? 'right' : 'left';
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try { navigator.vibrate(6); } catch (e) {}
    }
    updateMoonInfo(false, base);
}

document.addEventListener('DOMContentLoaded', () => {
    setDatePickerToToday();
    createStarryBackground();
    updateMoonInfo(false);

    if (autoRefreshTimer) clearInterval(autoRefreshTimer);
    autoRefreshTimer = setInterval(() => { updateMoonInfo(true, selectedDate); }, AUTO_REFRESH_INTERVAL_MS);
});

const customDateTrigger = document.getElementById('custom-date-trigger');
if (customDateTrigger && moonDatePicker) {
    customDateTrigger.addEventListener('click', (e) => {
        if (e.target === moonDatePicker) return;
        if (typeof moonDatePicker.showPicker === 'function') {
            try {
                moonDatePicker.showPicker();
            } catch {
                moonDatePicker.focus();
            }
        } else {
            moonDatePicker.focus();
        }
    });
}

const datePrevDayBtn = document.getElementById('date-prev-day-btn');
if (datePrevDayBtn) {
    datePrevDayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stepSelectedDay(-1);
    });
}

const dateNextDayBtn = document.getElementById('date-next-day-btn');
if (dateNextDayBtn) {
    dateNextDayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stepSelectedDay(1);
    });
}

moonDatePicker.addEventListener('change', async (e) => {
    const val = moonDatePicker.value;
    if (val) {
        const picked = new Date(val + "T12:00:00");
        selectedDate = picked;
        await updateMoonInfo(false, picked);
    }
});

moonDateTodayBtn.addEventListener('click', async () => {
    setDatePickerToToday();
    selectedDate = null;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try { navigator.vibrate(10); } catch (e) {}
    }
    await updateMoonInfo(false, null);
});

refreshButton.addEventListener('click', () => { if (!refreshButton.disabled) { updateMoonInfo(false, selectedDate); } });

const skyMapFocusBtn = document.getElementById('sky-map-focus-btn');
if (skyMapFocusBtn) {
    skyMapFocusBtn.addEventListener('click', () => {
        toggleFocusMoon();
    });
}

const skyMapGyroBtn = document.getElementById('sky-map-gyro-btn');
if (skyMapGyroBtn) {
    skyMapGyroBtn.addEventListener('click', () => {
        toggleLiveCompass();
    });
}

// Telemetry Collapse / Expand Handler
const skyMapTelemetryToggleBtn = document.getElementById('sky-map-telemetry-toggle-btn');
const skyMapSummaryStrip = document.getElementById('sky-map-summary-strip');
const skyMapDetailsGrid = document.getElementById('sky-map-details-grid');
const skyMapTelemetryChevron = document.getElementById('sky-map-telemetry-chevron');

function toggleSkyMapTelemetry() {
    if (!skyMapDetailsGrid) return;
    const isCollapsed = skyMapDetailsGrid.classList.toggle('collapsed');
    if (skyMapTelemetryChevron) {
        if (isCollapsed) {
            skyMapTelemetryChevron.classList.remove('rotate-180');
        } else {
            skyMapTelemetryChevron.classList.add('rotate-180');
        }
    }
}

if (skyMapTelemetryToggleBtn) {
    skyMapTelemetryToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSkyMapTelemetry();
    });
}

if (skyMapSummaryStrip) {
    skyMapSummaryStrip.addEventListener('click', () => {
        toggleSkyMapTelemetry();
    });
}

// Desktop Fullscreen Toggle
const skyMapFullscreenToggle = document.getElementById('sky-map-fullscreen-toggle');
if (skyMapFullscreenToggle) {
    skyMapFullscreenToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        skyMapModal.classList.toggle('is-fullscreen');
        setTimeout(() => {
            onSkyMapResize();
        }, 100);
    });
}

skyMapButton.addEventListener('click', async () => {
    skyMapModal.classList.add('visible');
    document.body.style.overflow = 'hidden';
    skyMapLoaderContainer.classList.remove('hidden');
    hideHorizonAlert();
    isSkyMapFocusedOnMoon = false;
    if (skyControls && skyControls.isGyroscopeActive) {
        skyControls.disableGyroscope();
    }
    updateGyroButtonUI(false);

    // On narrow mobile devices (< 640px), collapse telemetry details by default to offer maximum sky immersion
    if (window.innerWidth < 640 && skyMapDetailsGrid) {
        skyMapDetailsGrid.classList.add('collapsed');
        if (skyMapTelemetryChevron) skyMapTelemetryChevron.classList.remove('rotate-180');
    } else if (skyMapDetailsGrid) {
        skyMapDetailsGrid.classList.remove('collapsed');
        if (skyMapTelemetryChevron) skyMapTelemetryChevron.classList.add('rotate-180');
    }

    const btnText = document.getElementById('sky-map-focus-btn-text');
    if (btnText) btnText.textContent = 'Focus Moon';
    if (skyMapFocusBtn) {
        skyMapFocusBtn.classList.remove('bg-indigo-700/90', 'hover:bg-indigo-600/90', 'border-indigo-400/40');
        skyMapFocusBtn.classList.add('bg-blue-600/80', 'hover:bg-blue-500/90', 'border-blue-400/40');
    }

    await updateMoonInfo(true, selectedDate);
    setTimeout(() => {
        initSkyMap();
        onSkyMapResize();
        updateSkyMapWithCurrentData();
        if (!skyMapAnimationId) animateSkyMap();
    }, 50);
});

modalCloseButton.addEventListener('click', () => {
    skyMapModal.classList.remove('visible', 'is-fullscreen');
    document.body.style.overflow = '';
    hideHorizonAlert();
    isSkyMapFocusedOnMoon = false;
    if (skyControls && skyControls.isGyroscopeActive) {
        skyControls.disableGyroscope();
    }
    updateGyroButtonUI(false);

    const btnText = document.getElementById('sky-map-focus-btn-text');
    if (btnText) btnText.textContent = 'Focus Moon';
    if (skyMapFocusBtn) {
        skyMapFocusBtn.classList.remove('bg-indigo-700/90', 'hover:bg-indigo-600/90', 'border-indigo-400/40');
        skyMapFocusBtn.classList.add('bg-blue-600/80', 'hover:bg-blue-500/90', 'border-blue-400/40');
    }
    if (skyMapAnimationId) {
        cancelAnimationFrame(skyMapAnimationId);
        skyMapAnimationId = null;
    }
    window.removeEventListener('resize', onSkyMapResize);
    window.removeEventListener('orientationchange', onSkyMapResize);
});

window.addEventListener('orientationchange', () => {
    if (skyMapModal.classList.contains('visible')) {
        setTimeout(onSkyMapResize, 200);
    }
});

skyMapModal.addEventListener('click', (event) => {
    if (event.target === skyMapModal) {
        modalCloseButton.click();
    }
});

// --- Location Picker Modal Event Handlers ---
const locationPickerBtn = document.getElementById('location-picker-btn');
const locationPickerModal = document.getElementById('location-picker-modal');
const locationPickerClose = document.getElementById('location-picker-close');
const locBtnGps = document.getElementById('loc-btn-gps');
const locBtnIp = document.getElementById('loc-btn-ip');
const citySearchInput = document.getElementById('city-search-input');
const citySearchBtn = document.getElementById('city-search-btn');
const citySearchFeedback = document.getElementById('city-search-feedback');
const quickCityChips = document.querySelectorAll('.quick-city-chip');

if (locationPickerBtn && locationPickerModal) {
    locationPickerBtn.addEventListener('click', () => {
        locationPickerModal.classList.add('visible');
        document.body.style.overflow = 'hidden';
    });
}

function closeLocationPickerModal() {
    if (locationPickerModal) {
        locationPickerModal.classList.remove('visible');
        document.body.style.overflow = '';
    }
}

if (locationPickerClose) locationPickerClose.addEventListener('click', closeLocationPickerModal);
if (locationPickerModal) {
    locationPickerModal.addEventListener('click', (e) => {
        if (e.target === locationPickerModal) closeLocationPickerModal();
    });
}

async function setManualLocation(lat, lon, name, acc = 'Manual') {
    const loc = { lat, lon, name, accuracy: acc, type: 'manual' };
    localStorage.setItem('moonAppSavedLocation', JSON.stringify(loc));
    closeLocationPickerModal();
    updateMoonInfo(false, selectedDate);
}

if (locBtnGps) {
    locBtnGps.addEventListener('click', async () => {
        if (citySearchFeedback) {
            citySearchFeedback.textContent = "Requesting GPS coordinates...";
            citySearchFeedback.className = "text-xs mt-1.5 text-blue-300 font-medium";
            citySearchFeedback.classList.remove('hidden');
        }
        try {
            const loc = await fetchGpsLocation(true, 10000);
            closeLocationPickerModal();
            updateMoonInfo(false, selectedDate);
        } catch (e) {
            if (citySearchFeedback) {
                citySearchFeedback.textContent = "GPS permission denied or timed out. Switched to Auto-IP Location.";
                citySearchFeedback.className = "text-xs mt-1.5 text-yellow-400 font-medium";
            }
            const ipLoc = await fetchIpLocation();
            if (ipLoc) {
                closeLocationPickerModal();
                updateMoonInfo(false, selectedDate);
            }
        }
    });
}

if (locBtnIp) {
    locBtnIp.addEventListener('click', async () => {
        if (citySearchFeedback) {
            citySearchFeedback.textContent = "Fetching Auto-IP location...";
            citySearchFeedback.className = "text-xs mt-1.5 text-purple-300 font-medium";
            citySearchFeedback.classList.remove('hidden');
        }
        const loc = await fetchIpLocation();
        if (loc) {
            closeLocationPickerModal();
            updateMoonInfo(false, selectedDate);
        } else if (citySearchFeedback) {
            citySearchFeedback.textContent = "Could not fetch IP location. Please search city manually.";
            citySearchFeedback.className = "text-xs mt-1.5 text-red-400 font-medium";
        }
    });
}

quickCityChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const lat = parseFloat(chip.getAttribute('data-lat'));
        const lon = parseFloat(chip.getAttribute('data-lon'));
        const name = chip.getAttribute('data-name');
        if (!isNaN(lat) && !isNaN(lon)) {
            setManualLocation(lat, lon, name, 'City Preset');
        }
    });
});

async function handleCitySearch() {
    const query = (citySearchInput ? citySearchInput.value : '').trim();
    if (!query) return;

    const coordMatch = query.match(/^([-+]?\d+(?:\.\d+)?)\s*,\s*([-+]?\d+(?:\.\d+)?)$/);
    if (coordMatch) {
        const lat = parseFloat(coordMatch[1]);
        const lon = parseFloat(coordMatch[2]);
        if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
            setManualLocation(lat, lon, `Custom (${lat.toFixed(2)}, ${lon.toFixed(2)})`, 'Custom');
            return;
        }
    }

    if (citySearchFeedback) {
        citySearchFeedback.textContent = "Searching city...";
        citySearchFeedback.className = "text-xs mt-1.5 text-blue-300 font-medium";
        citySearchFeedback.classList.remove('hidden');
    }

    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                const lat = parseFloat(data[0].lat);
                const lon = parseFloat(data[0].lon);
                if (Number.isFinite(lat) && Number.isFinite(lon) && lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
                    const rawDisplay = typeof data[0].display_name === 'string' ? data[0].display_name : '';
                    const displayParts = rawDisplay.split(',');
                    const shortName = (displayParts.slice(0, 2).join(',').trim() || query).slice(0, 80);
                    setManualLocation(lat, lon, shortName, 'Search');
                    return;
                }
            }
        }
    } catch (e) { }

    if (citySearchFeedback) {
        citySearchFeedback.textContent = "City not found. Try entering Lat, Lon directly (e.g. 48.85, 2.35).";
        citySearchFeedback.className = "text-xs mt-1.5 text-red-400 font-medium";
    }
}

if (citySearchBtn) citySearchBtn.addEventListener('click', handleCitySearch);
if (citySearchInput) {
    citySearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleCitySearch();
        }
    });
}

// --- Customizable Data View Logic ---
const customizeViewBtn = document.getElementById('customize-view-btn');
const customizeViewModal = document.getElementById('customize-view-modal');
const customizeModalClose = document.getElementById('customize-modal-close');
const customizeViewForm = document.getElementById('customize-view-form');
const customizeApplyBtn = document.getElementById('customize-apply-btn');
const customizeResetBtn = document.getElementById('customize-reset-btn');
const activeSectionsCountEl = document.getElementById('active-sections-count');
const presetChips = document.querySelectorAll('.preset-chip');

const DATA_SECTIONS = [
    { key: "moon-visual", default: true },
    { key: "primary-details", default: true },
    { key: "secondary-details", default: true },
    { key: "celestial-viewer", default: true },
    { key: "upcoming-phases", default: true },
    { key: "celestial-events", default: true },
    { key: "date-picker", default: true }
];

const PRESETS = {
    all: ["moon-visual", "primary-details", "secondary-details", "celestial-viewer", "upcoming-phases", "celestial-events", "date-picker"],
    essential: ["moon-visual", "primary-details"],
    observer: ["moon-visual", "primary-details", "celestial-viewer", "celestial-events"],
    photo: ["moon-visual", "primary-details", "upcoming-phases", "celestial-events"]
};

function getSectionVisibility() {
    try {
        const stored = localStorage.getItem("moonAppSectionVisibility");
        if (stored) return JSON.parse(stored);
    } catch { }
    const defaults = {};
    DATA_SECTIONS.forEach(s => { defaults[s.key] = s.default; });
    return defaults;
}

function setSectionVisibility(visibility) {
    localStorage.setItem("moonAppSectionVisibility", JSON.stringify(visibility));
}

function updateActiveCounterAndPresets() {
    if (!customizeViewForm) return;
    const activeKeys = [];
    DATA_SECTIONS.forEach(s => {
        const input = customizeViewForm.querySelector(`input[data-section="${s.key}"]`);
        if (input && input.checked) activeKeys.push(s.key);
    });

    if (activeSectionsCountEl) {
        activeSectionsCountEl.textContent = `${activeKeys.length} of ${DATA_SECTIONS.length} active`;
    }

    presetChips.forEach(chip => {
        const presetKey = chip.getAttribute('data-preset');
        if (presetKey && PRESETS[presetKey]) {
            const presetList = PRESETS[presetKey];
            const isMatch = presetList.length === activeKeys.length && presetList.every(k => activeKeys.includes(k));
            chip.classList.toggle('active', isMatch);
        } else {
            chip.classList.remove('active');
        }
    });
}

function applySectionVisibility() {
    const visibility = getSectionVisibility();
    DATA_SECTIONS.forEach(s => {
        const els = document.querySelectorAll(`[data-section="${s.key}"]`);
        els.forEach(el => {
            el.style.display = visibility[s.key] ? "" : "none";
        });
    });
    if (customizeViewBtn) customizeViewBtn.style.display = "";
}

function updateCustomizeFormFromState() {
    const visibility = getSectionVisibility();
    if (!customizeViewForm) return;
    DATA_SECTIONS.forEach(s => {
        const input = customizeViewForm.querySelector(`input[data-section="${s.key}"]`);
        if (input) input.checked = !!visibility[s.key];
    });
    updateActiveCounterAndPresets();
}

function applyPreset(presetName) {
    if (!PRESETS[presetName] || !customizeViewForm) return;
    const activeSet = new Set(PRESETS[presetName]);
    DATA_SECTIONS.forEach(s => {
        const input = customizeViewForm.querySelector(`input[data-section="${s.key}"]`);
        if (input) input.checked = activeSet.has(s.key);
    });
    saveFormStateAndApply();
}

function saveFormStateAndApply() {
    const visibility = getSectionVisibility();
    DATA_SECTIONS.forEach(s => {
        const input = customizeViewForm.querySelector(`input[data-section="${s.key}"]`);
        if (input) visibility[s.key] = !!input.checked;
    });
    setSectionVisibility(visibility);
    applySectionVisibility();
    updateActiveCounterAndPresets();
}

// Modal open/close
if (customizeViewBtn && customizeViewModal) {
    customizeViewBtn.addEventListener("click", () => {
        updateCustomizeFormFromState();
        customizeViewModal.classList.add("visible");
        document.body.style.overflow = "hidden";
    });
}

function closeCustomizeModal() {
    if (customizeViewModal) {
        customizeViewModal.classList.remove("visible");
        document.body.style.overflow = "";
    }
}

if (customizeModalClose) customizeModalClose.addEventListener("click", closeCustomizeModal);
if (customizeApplyBtn) customizeApplyBtn.addEventListener("click", closeCustomizeModal);

if (customizeResetBtn) {
    customizeResetBtn.addEventListener("click", () => {
        applyPreset('all');
    });
}

if (customizeViewModal) {
    customizeViewModal.addEventListener("click", (e) => {
        if (e.target === customizeViewModal) {
            closeCustomizeModal();
        }
    });
}

// Handle preset chip clicks
presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const presetKey = chip.getAttribute('data-preset');
        if (presetKey) applyPreset(presetKey);
    });
});

// Handle checkbox changes
if (customizeViewForm) {
    customizeViewForm.addEventListener("change", () => {
        saveFormStateAndApply();
    });
}

// Apply on load
document.addEventListener('DOMContentLoaded', () => {
    applySectionVisibility();
});

// --- Notification Modal Logic ---
const setNotificationsBtn = document.getElementById('set-notifications-btn');
const notificationModal = document.getElementById('notification-modal');
const notificationModalClose = document.getElementById('notification-modal-close');
const notificationSettingsForm = document.getElementById('notification-settings-form');
const notificationPermissionMessage = document.getElementById('notification-permission-message');

// --- IndexedDB for settings and location ---
function openDb() {
    return new Promise((resolve, reject) => {
        const openRequest = indexedDB.open('moon-app-db', 1);
        openRequest.onupgradeneeded = () => {
            const db = openRequest.result;
            if (!db.objectStoreNames.contains('settings')) {
                db.createObjectStore('settings', { keyPath: 'key' });
            }
        };
        openRequest.onsuccess = () => resolve(openRequest.result);
        openRequest.onerror = () => reject(openRequest.error);
    });
}

async function saveToIdb(key, value) {
    const db = await openDb();
    const transaction = db.transaction('settings', 'readwrite');
    const store = transaction.objectStore('settings');
    store.put({ key, value });
    return transaction.complete;
}

// Save notification settings in localStorage and IndexedDB
function getNotificationSettings() {
    try {
        const stored = localStorage.getItem("moonAppNotificationSettings");
        if (stored) return JSON.parse(stored);
    } catch { }
    return {
        fullMoon: false,
        newMoon: false,
        firstQuarter: false,
        lastQuarter: false,
        eclipse: false,
        daysBefore: 1
    };
}
async function setNotificationSettings(settings) {
    localStorage.setItem("moonAppNotificationSettings", JSON.stringify(settings));
    await saveToIdb('notificationSettings', settings);
}

const reminderLabels = {
    '0': 'Trigger on event day (09:00 local)',
    '1': '1 day before event',
    '2': '2 days before event',
    '3': '3 days before event',
    '7': '1 week before event'
};

function setSegmentedDaysBefore(days) {
    const segButtons = document.querySelectorAll('#days-before-selector .seg-btn');
    const daysHiddenInput = document.getElementById('daysBefore');
    const previewText = document.getElementById('reminder-preview-text');
    const daysStr = String(days);

    segButtons.forEach(b => {
        const bDays = b.getAttribute('data-days');
        if (bDays === daysStr) {
            b.classList.add('active', 'text-white');
            b.classList.remove('text-gray-400');
        } else {
            b.classList.remove('active', 'text-white');
            b.classList.add('text-gray-400');
        }
    });

    if (daysHiddenInput) daysHiddenInput.value = daysStr;
    if (previewText) {
        previewText.textContent = reminderLabels[daysStr] || `${daysStr} days before event`;
    }
}

function initSegmentedReminderControl() {
    const segButtons = document.querySelectorAll('#days-before-selector .seg-btn');
    segButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const days = btn.getAttribute('data-days');
            setSegmentedDaysBefore(days);
        });
    });
}

function updateNotificationFormFromState() {
    const settings = getNotificationSettings();
    if (!notificationSettingsForm) return;
    notificationSettingsForm.fullMoon.checked = !!settings.fullMoon;
    notificationSettingsForm.newMoon.checked = !!settings.newMoon;
    notificationSettingsForm.firstQuarter.checked = !!settings.firstQuarter;
    notificationSettingsForm.lastQuarter.checked = !!settings.lastQuarter;
    notificationSettingsForm.eclipse.checked = !!settings.eclipse;
    const days = (typeof settings.daysBefore === 'number') ? settings.daysBefore : 1;
    setSegmentedDaysBefore(days);
}

// Modal open/close
if (setNotificationsBtn && notificationModal) {
    initSegmentedReminderControl();
    setNotificationsBtn.addEventListener("click", function (e) {
        e.preventDefault();
        updateNotificationFormFromState();
        notificationPermissionMessage.classList.add("hidden");
        notificationModal.classList.add("visible");
        document.body.style.overflow = "hidden";
    });
}
if (notificationModalClose && notificationModal) {
    notificationModalClose.addEventListener("click", () => {
        notificationModal.classList.remove("visible");
        document.body.style.overflow = "";

        // Reset success alert for next use
        const successAlert = document.getElementById('notification-success-alert');
        if (successAlert) {
            successAlert.classList.add('hidden');
            successAlert.style.transition = '';
            successAlert.style.opacity = '';
            successAlert.style.transform = '';
        }
    });
}
if (notificationModal) {
    notificationModal.addEventListener("click", (e) => {
        if (e.target === notificationModal) {
            notificationModalClose.click();
        }
    });
}

// Handle notification settings form
if (notificationSettingsForm) {
    notificationSettingsForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const form = notificationSettingsForm;
        const settings = {
            fullMoon: form.fullMoon.checked,
            newMoon: form.newMoon.checked,
            firstQuarter: form.firstQuarter.checked,
            lastQuarter: form.lastQuarter.checked,
            eclipse: form.eclipse.checked,
            daysBefore: Math.max(0, Math.min(7, parseInt(form.daysBefore.value) || 1))
        };
        await setNotificationSettings(settings);

        // Show success feedback
        const successAlert = document.getElementById('notification-success-alert');
        if (successAlert) {
            successAlert.classList.remove('hidden');
            successAlert.style.opacity = '0';
            successAlert.style.transform = 'translateY(10px)';

            // Animate in
            setTimeout(() => {
                successAlert.style.transition = 'all 0.3s ease-out';
                successAlert.style.opacity = '1';
                successAlert.style.transform = 'translateY(0)';
            }, 50);
        }

        // Request permission if needed
        if ("Notification" in window && "serviceWorker" in navigator) {
            const permission = await Notification.requestPermission();
            if (permission === "granted") {
                const registration = await navigator.serviceWorker.ready;
                if ('periodicSync' in registration) {
                    try {
                        await registration.periodicSync.register('check-moon-phases', {
                            minInterval: 24 * 60 * 60 * 1000, // 1 day
                        });
                        showNotificationBar("Background checks for moon phases are enabled!", "success");
                    } catch (error) {
                        console.error("Periodic Sync could not be registered!", error);
                        showNotificationBar("Background checks could not be enabled.", "error");
                    }
                } else {
                    showNotificationBar("Background checks are not supported in this browser.", "info");
                }
            } else {
                showNotificationBar("Notifications are blocked. Please enable them in your browser settings.", "error");
            }
        } else {
            showNotificationBar("Notifications or Service Workers are not supported in this browser.", "error");
        }
    });
}

function updateMoonMaterialForPhase(phaseValue) {
    if (!moonMesh) return;
    updateSunLightForScene();
}

// --- ICS Download Logic ---
// Helper: Find next date for a given phase
function getNextPhaseDate(phaseKey) {
    const now = new Date();
    const moonIllumination = SunCalc.getMoonIllumination(now);
    const currentPhase = moonIllumination.phase;
    const LUNAR_CYCLE_DAYS = 29.530588853;
    const targetPhases = {
        newMoon: 0,
        firstQuarter: 0.25,
        fullMoon: 0.5,
        lastQuarter: 0.75
    };
    if (phaseKey === "eclipse") {
        // For demo: just return next full moon (real eclipse calculation is complex)
        return getNextPhaseDate("fullMoon");
    }
    const targetPhase = targetPhases[phaseKey];
    if (typeof targetPhase === "undefined") return null;
    let phaseDifference = targetPhase - currentPhase;
    if (phaseDifference < -0.01) phaseDifference += 1;
    const daysUntilPhase = phaseDifference * LUNAR_CYCLE_DAYS;
    const phaseTimestamp = now.getTime() + daysUntilPhase * 24 * 60 * 60 * 1000;
    return new Date(phaseTimestamp);
}

// Helper: Generate ICS file content
function generateICS(title, description, date) {
    function pad(n) { return n.toString().padStart(2, "0"); }
    const dt = date;
    const dtStart = `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T120000Z`;
    const dtEnd = `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T130000Z`;
    const uid = `${title.replace(/\s/g, '')}-${dtStart}@moonphases.pro`;
    return [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Moon Phases Pro//EN",
        "BEGIN:VEVENT",
        `UID:${uid}`,
        `DTSTAMP:${dtStart}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");
}

// =========================================================================
// ASTRONOMICAL CELESTIAL EVENTS & ECLIPSES ENGINE (2025-2029)
// Verified NASA GSFC / Fred Espenak Ephemeris, Optical Stage & SVS Briefing
// =========================================================================
const CELESTIAL_EVENTS = [
    // --- 2025 ---
    {
        id: "le-2025-03-14",
        category: "lunar-eclipse",
        subtype: "total",
        title: "Total Lunar Eclipse",
        startDate: new Date("2025-03-14T03:57:00Z"),
        date: new Date("2025-03-14T06:58:42Z"),
        endDate: new Date("2025-03-14T10:00:00Z"),
        type: "Total Lunar Eclipse",
        badge: "LUNAR ECLIPSE • TOTAL",
        umbralMag: 1.178,
        magnitude: "1.18",
        saros: "123",
        duration: "65m Total",
        fullDuration: "3h 38m Umbral",
        visibility: "Americas, Pacific, Western Europe",
        summaryMeta: "Umbral 1.18 • Saros 123 • 65m Total",
        description: "Total lunar eclipse passing through Earth's northern umbra with 65 minutes of totality.",
        isTotality: true
    },
    {
        id: "cj-2025-08-12",
        category: "conjunction",
        subtype: "appulse",
        title: "Venus & Jupiter Conjunction",
        startDate: new Date("2025-08-12T01:00:00Z"),
        date: new Date("2025-08-12T03:00:00Z"),
        endDate: new Date("2025-08-12T06:00:00Z"),
        type: "Planetary Conjunction",
        badge: "CONJUNCTION • APPULSE",
        sepDeg: 0.80,
        magnitude: "0.80° (48′)",
        saros: "Morning Sky",
        duration: "Dawn Twilight",
        visibility: "Eastern Dawn Horizon",
        summaryMeta: "Sep 0.80° (48′) • Morning Sky",
        description: "Close pre-dawn pairing of Venus and Jupiter within 48 arcminutes.",
        isTotality: false
    },
    {
        id: "le-2025-09-07",
        category: "lunar-eclipse",
        subtype: "total",
        title: "Total Lunar Eclipse",
        startDate: new Date("2025-09-07T15:28:00Z"),
        date: new Date("2025-09-07T18:11:43Z"),
        endDate: new Date("2025-09-07T20:55:00Z"),
        type: "Total Lunar Eclipse",
        badge: "LUNAR ECLIPSE • TOTAL",
        umbralMag: 1.362,
        magnitude: "1.36",
        saros: "128",
        duration: "82m Total",
        fullDuration: "3h 29m Umbral",
        visibility: "Europe, Africa, Asia, Australia",
        summaryMeta: "Umbral 1.36 • Saros 128 • 82m Total",
        description: "Long-duration total lunar eclipse featuring 82 minutes of deep umbral totality.",
        isTotality: true
    },
    {
        id: "sm-2025-11-05",
        category: "supermoon",
        subtype: "perigee",
        title: "Beaver Supermoon",
        startDate: new Date("2025-11-05T07:00:00Z"),
        date: new Date("2025-11-05T13:19:00Z"),
        endDate: new Date("2025-11-06T06:00:00Z"),
        type: "Perigee Supermoon",
        badge: "PERIGEE SYZYGY • 2025 PEAK",
        distanceKm: 356980,
        sizeGainPct: 13.7,
        magnitude: "+13.7% Ø",
        saros: "356,980 km",
        duration: "Full Perigee",
        visibility: "Global Night Sky",
        summaryMeta: "356,980 km • +13.7% vs Apogee",
        description: "Closest Full Moon of 2025 at 356,980 km geocentric distance.",
        isTotality: false
    },

    // --- 2026 ---
    {
        id: "se-2026-02-17",
        category: "solar-eclipse",
        subtype: "annular",
        title: "Annular Solar Eclipse",
        startDate: new Date("2026-02-17T09:56:00Z"),
        date: new Date("2026-02-17T12:13:06Z"),
        endDate: new Date("2026-02-17T14:27:00Z"),
        type: "Annular Solar Eclipse",
        badge: "SOLAR ECLIPSE • ANNULAR",
        solarMag: 0.963,
        magnitude: "0.96",
        saros: "121",
        duration: "2m 20s",
        visibility: "Antarctica, South Atlantic",
        summaryMeta: "Mag 0.96 • Saros 121 • 2m 20s",
        description: "Annular eclipse track crossing East Antarctica and the Southern Ocean.",
        isTotality: false
    },
    {
        id: "le-2026-03-03",
        category: "lunar-eclipse",
        subtype: "total",
        title: "Total Lunar Eclipse",
        startDate: new Date("2026-03-03T08:44:00Z"),
        date: new Date("2026-03-03T11:33:37Z"),
        endDate: new Date("2026-03-03T14:23:00Z"),
        type: "Total Lunar Eclipse",
        badge: "LUNAR ECLIPSE • TOTAL",
        umbralMag: 1.151,
        magnitude: "1.15",
        saros: "133",
        duration: "58m Total",
        fullDuration: "3h 27m Umbral",
        visibility: "Asia, Australia, Pacific, Americas",
        summaryMeta: "Umbral 1.15 • Saros 133 • 58m Total",
        description: "Total lunar eclipse crossing the Pacific basin, western Americas, and eastern Asia.",
        isTotality: true
    },
    {
        id: "se-2026-08-12",
        category: "solar-eclipse",
        subtype: "total",
        title: "Total Solar Eclipse",
        startDate: new Date("2026-08-12T15:34:00Z"),
        date: new Date("2026-08-12T17:45:58Z"),
        endDate: new Date("2026-08-12T19:57:00Z"),
        type: "Total Solar Eclipse",
        badge: "SOLAR ECLIPSE • TOTAL",
        solarMag: 1.039,
        magnitude: "1.04",
        saros: "126",
        duration: "2m 18s",
        visibility: "Greenland, Iceland, Northern Spain",
        summaryMeta: "Mag 1.04 • Saros 126 • 2m 18s",
        description: "Path of totality sweeping across eastern Greenland, western Iceland, and northern Spain.",
        isTotality: false
    },
    {
        id: "cj-2026-08-27",
        category: "conjunction",
        subtype: "appulse",
        title: "Mercury & Jupiter Conjunction",
        startDate: new Date("2026-08-27T17:00:00Z"),
        date: new Date("2026-08-27T19:00:00Z"),
        endDate: new Date("2026-08-27T23:00:00Z"),
        type: "Planetary Conjunction",
        badge: "CONJUNCTION • APPULSE",
        sepDeg: 0.40,
        magnitude: "0.40° (24′)",
        saros: "Evening Sky",
        duration: "Dusk Twilight",
        visibility: "Western Horizon at Sunset",
        summaryMeta: "Sep 0.40° (24′) • Evening Sky",
        description: "Tight 24-arcminute dusk pairing of Mercury and Jupiter.",
        isTotality: false
    },
    {
        id: "le-2026-08-28",
        category: "lunar-eclipse",
        subtype: "partial",
        title: "Deep Partial Lunar Eclipse",
        startDate: new Date("2026-08-28T01:23:00Z"),
        date: new Date("2026-08-28T04:12:49Z"),
        endDate: new Date("2026-08-28T07:02:00Z"),
        type: "Partial Lunar Eclipse",
        badge: "LUNAR ECLIPSE • PARTIAL",
        umbralMag: 0.930,
        magnitude: "0.93",
        saros: "138",
        duration: "3h 18m Partial",
        fullDuration: "3h 18m Umbral",
        visibility: "Americas, Europe, Africa, Atlantic",
        summaryMeta: "Umbral 0.93 • Saros 138 • 3h 18m",
        description: "Near-total 93% partial lunar eclipse leaving only a narrow sunlit northern rim.",
        isTotality: false
    },
    {
        id: "sm-2026-12-24",
        category: "supermoon",
        subtype: "perigee",
        title: "Christmas Eve Supermoon",
        startDate: new Date("2026-12-23T19:00:00Z"),
        date: new Date("2026-12-24T01:28:00Z"),
        endDate: new Date("2026-12-24T18:00:00Z"),
        type: "Perigee Supermoon",
        badge: "PERIGEE SYZYGY • 2026 PEAK",
        distanceKm: 356740,
        sizeGainPct: 14.2,
        magnitude: "+14.2% Ø",
        saros: "356,740 km",
        duration: "Full Perigee",
        visibility: "Global Night Sky",
        summaryMeta: "356,740 km • +14.2% vs Apogee",
        description: "Closest and brightest Full Moon of 2026 reaching syzygy at 356,740 km.",
        isTotality: false
    },

    // --- 2027 ---
    {
        id: "sm-2027-01-22",
        category: "supermoon",
        subtype: "perigee",
        title: "Wolf Supermoon",
        startDate: new Date("2027-01-22T06:00:00Z"),
        date: new Date("2027-01-22T12:17:00Z"),
        endDate: new Date("2027-01-23T04:00:00Z"),
        type: "Perigee Supermoon",
        badge: "PERIGEE SYZYGY • 2027 PEAK",
        distanceKm: 357644,
        sizeGainPct: 13.5,
        magnitude: "+13.5% Ø",
        saros: "357,644 km",
        duration: "Full Perigee",
        visibility: "Global Night Sky",
        summaryMeta: "357,644 km • +13.5% vs Apogee",
        description: "Closest Full Moon of 2027 at 357,644 km geocentric distance.",
        isTotality: false
    },
    {
        id: "se-2027-02-06",
        category: "solar-eclipse",
        subtype: "annular",
        title: "Annular Solar Eclipse",
        startDate: new Date("2027-02-06T12:57:00Z"),
        date: new Date("2027-02-06T16:00:48Z"),
        endDate: new Date("2027-02-06T19:01:00Z"),
        type: "Annular Solar Eclipse",
        badge: "SOLAR ECLIPSE • ANNULAR",
        solarMag: 0.928,
        magnitude: "0.93",
        saros: "131",
        duration: "7m 51s",
        visibility: "Chile, Argentina, Atlantic, W. Africa",
        summaryMeta: "Mag 0.93 • Saros 131 • 7m 51s",
        description: "Long-duration annular eclipse sweeping from southern South America to West Africa.",
        isTotality: false
    },
    {
        id: "le-2027-02-20",
        category: "lunar-eclipse",
        subtype: "penumbral",
        title: "Deep Penumbral Lunar Eclipse",
        startDate: new Date("2027-02-20T21:12:00Z"),
        date: new Date("2027-02-20T23:12:51Z"),
        endDate: new Date("2027-02-21T01:13:00Z"),
        type: "Penumbral Lunar Eclipse",
        badge: "LUNAR ECLIPSE • PENUMBRAL",
        umbralMag: -0.057,
        penumbralMag: 0.927,
        magnitude: "0.93 Pen.",
        saros: "143",
        duration: "4h 01m",
        fullDuration: "4h 01m Penumbral",
        visibility: "Americas, Europe, Africa, W. Asia",
        summaryMeta: "Pen. 0.93 • Saros 143 • 4h 01m",
        description: "Deep penumbral eclipse grazing within 0.06 lunar diameters of Earth's umbral edge.",
        isTotality: false
    },
    {
        id: "cj-2027-05-08",
        category: "conjunction",
        subtype: "appulse",
        title: "Venus & Saturn Conjunction",
        startDate: new Date("2027-05-07T22:00:00Z"),
        date: new Date("2027-05-08T01:08:00Z"),
        endDate: new Date("2027-05-08T06:00:00Z"),
        type: "Planetary Conjunction",
        badge: "CONJUNCTION • APPULSE",
        sepDeg: 0.65,
        magnitude: "0.65° (39′)",
        saros: "Morning Sky",
        duration: "Dawn Twilight",
        visibility: "Eastern Dawn Horizon",
        summaryMeta: "Sep 0.65° (39′) • Morning Sky",
        description: "Venus passes 39 arcminutes north of Saturn low above the eastern pre-dawn horizon.",
        isTotality: false
    },
    {
        id: "se-2027-08-02",
        category: "solar-eclipse",
        subtype: "total",
        title: "Great North African Total Solar Eclipse",
        startDate: new Date("2027-08-02T07:30:00Z"),
        date: new Date("2027-08-02T10:07:50Z"),
        endDate: new Date("2027-08-02T12:44:00Z"),
        type: "Total Solar Eclipse",
        badge: "SOLAR ECLIPSE • TOTAL",
        solarMag: 1.079,
        magnitude: "1.08",
        saros: "136",
        duration: "6m 23s",
        visibility: "S. Spain, Morocco, Egypt (Luxor), Arabia",
        summaryMeta: "Mag 1.08 • Saros 136 • 6m 23s",
        description: "Longest land-accessible total solar eclipse of the 21st century (6m 23s near Luxor).",
        isTotality: false
    },
    {
        id: "cj-2027-11-25",
        category: "conjunction",
        subtype: "appulse",
        title: "Venus & Mars Close Conjunction",
        startDate: new Date("2027-11-24T22:00:00Z"),
        date: new Date("2027-11-25T01:41:00Z"),
        endDate: new Date("2027-11-25T06:00:00Z"),
        type: "Planetary Conjunction",
        badge: "CONJUNCTION • ULTRA-CLOSE",
        sepDeg: 0.30,
        magnitude: "0.30° (18′)",
        saros: "Evening Sky",
        duration: "Dusk Twilight",
        visibility: "Southwestern Dusk Horizon",
        summaryMeta: "Sep 0.30° (18′) • Evening Sky",
        description: "Exceptionally tight 18-arcminute conjunction of Venus and Mars visible in one binocular field.",
        isTotality: false
    },

    // --- 2028 ---
    {
        id: "le-2028-01-12",
        category: "lunar-eclipse",
        subtype: "partial",
        title: "Partial Lunar Eclipse",
        startDate: new Date("2028-01-12T02:07:00Z"),
        date: new Date("2028-01-12T04:12:57Z"),
        endDate: new Date("2028-01-12T06:18:00Z"),
        type: "Partial Lunar Eclipse",
        badge: "LUNAR ECLIPSE • PARTIAL",
        umbralMag: 0.066,
        magnitude: "0.07",
        saros: "115",
        duration: "56m Partial",
        fullDuration: "4h 10m Penumbral",
        visibility: "Americas, Europe, Africa",
        summaryMeta: "Umbral 0.07 • Saros 115 • 56m",
        description: "Subtle umbral graze clipping the southern lunar limb during January's Full Wolf Moon.",
        isTotality: false
    },
    {
        id: "se-2028-01-26",
        category: "solar-eclipse",
        subtype: "annular",
        title: "Annular Solar Eclipse",
        startDate: new Date("2028-01-26T12:04:00Z"),
        date: new Date("2028-01-26T15:08:59Z"),
        endDate: new Date("2028-01-26T18:10:00Z"),
        type: "Annular Solar Eclipse",
        badge: "SOLAR ECLIPSE • ANNULAR",
        solarMag: 0.921,
        magnitude: "0.92",
        saros: "141",
        duration: "10m 27s",
        visibility: "Ecuador, Peru, Brazil, Spain, Portugal",
        summaryMeta: "Mag 0.92 • Saros 141 • 10m 27s",
        description: "Remarkably long 10m 27s annular solar eclipse crossing South America and the Iberian sunset.",
        isTotality: false
    },
    {
        id: "sm-2028-02-10",
        category: "supermoon",
        subtype: "perigee",
        title: "Snow Supermoon",
        startDate: new Date("2028-02-10T09:00:00Z"),
        date: new Date("2028-02-10T15:04:00Z"),
        endDate: new Date("2028-02-11T08:00:00Z"),
        type: "Perigee Supermoon",
        badge: "PERIGEE SYZYGY • 2028 PEAK",
        distanceKm: 356720,
        sizeGainPct: 14.3,
        magnitude: "+14.3% Ø",
        saros: "356,720 km",
        duration: "Full Perigee",
        visibility: "Global Night Sky",
        summaryMeta: "356,720 km • +14.3% vs Apogee",
        description: "Closest Full Moon of 2028 and one of the closest perigee syzygies of the decade.",
        isTotality: false
    },
    {
        id: "sm-2028-03-11",
        category: "supermoon",
        subtype: "perigee",
        title: "Worm Supermoon",
        startDate: new Date("2028-03-10T19:00:00Z"),
        date: new Date("2028-03-11T01:06:00Z"),
        endDate: new Date("2028-03-11T16:00:00Z"),
        type: "Perigee Supermoon",
        badge: "PERIGEE SYZYGY • SUPERMOON",
        distanceKm: 358074,
        sizeGainPct: 13.4,
        magnitude: "+13.4% Ø",
        saros: "358,074 km",
        duration: "Full Perigee",
        visibility: "Global Night Sky",
        summaryMeta: "358,074 km • +13.4% vs Apogee",
        description: "Consecutive spring perigee Full Moon at 358,074 km from Earth's center.",
        isTotality: false
    },
    {
        id: "le-2028-07-06",
        category: "lunar-eclipse",
        subtype: "partial",
        title: "Partial Lunar Eclipse",
        startDate: new Date("2028-07-06T15:44:00Z"),
        date: new Date("2028-07-06T18:19:41Z"),
        endDate: new Date("2028-07-06T20:55:00Z"),
        type: "Partial Lunar Eclipse",
        badge: "LUNAR ECLIPSE • PARTIAL",
        umbralMag: 0.389,
        magnitude: "0.39",
        saros: "120",
        duration: "2h 21m Partial",
        fullDuration: "5h 10m Penumbral",
        visibility: "Europe, Africa, Asia, Australia",
        summaryMeta: "Umbral 0.39 • Saros 120 • 2h 21m",
        description: "Moderate partial lunar eclipse darkening 39% of the lunar diameter.",
        isTotality: false
    },
    {
        id: "se-2028-07-22",
        category: "solar-eclipse",
        subtype: "total",
        title: "Sydney Total Solar Eclipse",
        startDate: new Date("2028-07-22T00:28:00Z"),
        date: new Date("2028-07-22T02:56:40Z"),
        endDate: new Date("2028-07-22T05:25:00Z"),
        type: "Total Solar Eclipse",
        badge: "SOLAR ECLIPSE • TOTAL",
        solarMag: 1.056,
        magnitude: "1.06",
        saros: "146",
        duration: "5m 10s",
        visibility: "Australia (incl. Sydney), New Zealand",
        summaryMeta: "Mag 1.06 • Saros 146 • 5m 10s",
        description: "Spectacular total solar eclipse crossing the Australian continent directly over Sydney.",
        isTotality: false
    },
    {
        id: "cj-2028-11-09",
        category: "conjunction",
        subtype: "appulse",
        title: "Venus & Jupiter Conjunction",
        startDate: new Date("2028-11-09T15:00:00Z"),
        date: new Date("2028-11-09T19:03:00Z"),
        endDate: new Date("2028-11-10T03:00:00Z"),
        type: "Planetary Conjunction",
        badge: "CONJUNCTION • APPULSE",
        sepDeg: 0.62,
        magnitude: "0.62° (37′)",
        saros: "Morning Sky",
        duration: "Dawn Twilight",
        visibility: "Eastern Dawn Horizon",
        summaryMeta: "Sep 0.62° (37′) • Morning Sky",
        description: "Brilliant pairing of the two brightest planets within 37 arcminutes.",
        isTotality: false
    },
    {
        id: "le-2028-12-31",
        category: "lunar-eclipse",
        subtype: "total",
        title: "New Year's Eve Total Lunar Eclipse",
        startDate: new Date("2028-12-31T14:04:00Z"),
        date: new Date("2028-12-31T16:51:57Z"),
        endDate: new Date("2028-12-31T19:40:00Z"),
        type: "Total Lunar Eclipse",
        badge: "LUNAR ECLIPSE • TOTAL",
        umbralMag: 1.246,
        magnitude: "1.25",
        saros: "125",
        duration: "71m Total",
        fullDuration: "3h 29m Umbral",
        visibility: "Asia, Australia, Europe, Africa, Pacific",
        summaryMeta: "Umbral 1.25 • Saros 125 • 71m Total",
        description: "Rare New Year's Eve total lunar eclipse lasting 71 minutes in totality.",
        isTotality: true
    },

    // --- 2029 ---
    {
        id: "le-2029-06-26",
        category: "lunar-eclipse",
        subtype: "total",
        title: "Deepest Total Lunar Eclipse of Decade",
        startDate: new Date("2029-06-26T00:34:00Z"),
        date: new Date("2029-06-26T03:22:05Z"),
        endDate: new Date("2029-06-26T06:09:00Z"),
        type: "Total Lunar Eclipse",
        badge: "LUNAR ECLIPSE • CENTRAL TOTAL",
        umbralMag: 1.844,
        magnitude: "1.84",
        saros: "130",
        duration: "102m Total",
        fullDuration: "5h 35m Penumbral",
        visibility: "Americas, Atlantic, Europe, Africa",
        summaryMeta: "Umbral 1.84 • Saros 130 • 102m Total",
        description: "Near-central transit through Earth's umbral core delivering 102 minutes of totality.",
        isTotality: true
    },
    {
        id: "cj-2029-07-20",
        category: "conjunction",
        subtype: "appulse",
        title: "Mars & Jupiter Conjunction",
        startDate: new Date("2029-07-20T14:00:00Z"),
        date: new Date("2029-07-20T18:00:00Z"),
        endDate: new Date("2029-07-21T01:00:00Z"),
        type: "Planetary Conjunction",
        badge: "CONJUNCTION • APPULSE",
        sepDeg: 1.78,
        magnitude: "1.78° (1°47′)",
        saros: "Evening Sky",
        duration: "Dusk Twilight",
        visibility: "Southwestern Sky (Virgo)",
        summaryMeta: "Sep 1.78° (1°47′) • Evening Sky",
        description: "Evening pairing of Mars and Jupiter in the constellation Virgo.",
        isTotality: false
    },
    {
        id: "le-2029-12-20",
        category: "lunar-eclipse",
        subtype: "total",
        title: "Solstice Total Lunar Eclipse",
        startDate: new Date("2029-12-20T19:55:00Z"),
        date: new Date("2029-12-20T22:41:54Z"),
        endDate: new Date("2029-12-21T01:28:00Z"),
        type: "Total Lunar Eclipse",
        badge: "LUNAR ECLIPSE • TOTAL",
        umbralMag: 1.117,
        magnitude: "1.12",
        saros: "135",
        duration: "54m Total",
        fullDuration: "3h 33m Umbral",
        visibility: "Americas, Europe, Africa, W. Asia",
        summaryMeta: "Umbral 1.12 • Saros 135 • 54m Total",
        description: "December solstice-eve total lunar eclipse with 54 minutes of umbral totality.",
        isTotality: true
    }
];

const NASA_SVS_FULL_MOON_URL = (typeof moonPhaseImages !== 'undefined' && moonPhaseImages[14])
    ? moonPhaseImages[14]
    : 'https://svs.gsfc.nasa.gov/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/moon.3164.jpg';

const CELESTIAL_DEFAULT_VISIBLE_ROWS = 6;
let activeEventCategory = "all";
let activeFeaturedEvent = null;
let inspectedEventId = null;
let showArchiveEvents = false;
let showAllCategoryRows = false;
let lastStageEventId = null;
let lastSvsModalTrigger = null;
let countdownTickerInterval = null;

function escapeCelestialHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

function getEventStartTime(ev) {
    return (ev.startDate || ev.date).getTime();
}

function getEventEndTime(ev) {
    return (ev.endDate || new Date(ev.date.getTime() + 3 * 3600000)).getTime();
}

function isEventInProgress(ev, nowTime = Date.now()) {
    return nowTime >= getEventStartTime(ev) && nowTime <= getEventEndTime(ev);
}

function getNextCelestialEvent(category = "all", fromDate = new Date()) {
    const nowTime = fromDate.getTime();
    const pool = CELESTIAL_EVENTS.filter(ev => category === "all" || ev.category === category);
    const activeOrUpcoming = pool
        .filter(ev => getEventEndTime(ev) >= nowTime)
        .sort((a, b) => a.date.getTime() - b.date.getTime());
    if (activeOrUpcoming.length > 0) return activeOrUpcoming[0];
    // Fall back to the most recent event in the SAME category (never another category)
    const recentSameCat = pool.slice().sort((a, b) => b.date.getTime() - a.date.getTime());
    return recentSameCat[0] || CELESTIAL_EVENTS[0];
}

function getFilteredCelestialEvents(category = "all", fromDate = new Date(), mode = "upcoming") {
    const nowTime = fromDate.getTime();
    const pool = CELESTIAL_EVENTS.filter(ev => category === "all" || ev.category === category);
    if (mode === "archive") {
        return pool
            .filter(ev => getEventEndTime(ev) < nowTime)
            .sort((a, b) => b.date.getTime() - a.date.getTime());
    }
    return pool
        .filter(ev => getEventEndTime(ev) >= nowTime)
        .sort((a, b) => a.date.getTime() - b.date.getTime());
}

function downloadEventICS(event) {
    if (!event) return;
    const formatDate = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const nowStr = formatDate(new Date());
    const dtStart = formatDate(event.startDate || event.date);
    const dtEnd = formatDate(event.endDate || new Date(event.date.getTime() + 3 * 3600000));
    const uid = `celestial-${event.id}@moonphases.pro`;

    const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Moon Phases Pro//Celestial Events v2.0//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        `UID:${uid}`,
        `DTSTAMP:${nowStr}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        `SUMMARY:${event.title}`,
        `DESCRIPTION:${event.description}\\nPeak UTC: ${event.date.toISOString().slice(0, 16).replace("T", " ")} UTC\\nVisibility: ${event.visibility || 'Global Night Sky'}`,
        `LOCATION:${event.visibility || 'Global Night Sky'}`,
        "STATUS:CONFIRMED",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:Reminder: ${event.title} is tomorrow!`,
        "TRIGGER:-P1D",
        "END:VALARM",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:Reminder: ${event.title} begins in 1 hour!`,
        "TRIGGER:-PT1H",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${event.id}.ics`;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }, 150);
}

function timeTravelToCelestialEvent(event) {
    if (!event) return;
    selectedDate = new Date(event.date);
    if (typeof updateMoonInfo === 'function') {
        updateMoonInfo(false, selectedDate);
    }
    updateLiveCountdownTicker();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Precision NASA GSFC SVG Ephemeris Diagram Builder (used in Optical Stage & SVS Modal)
function buildNasaStageDiagramSvg(ev, scopePrefix = "stage") {
    const p = scopePrefix.replace(/[^a-zA-Z0-9_-]/g, "");
    if (!ev) return "";

    if (ev.category === "lunar-eclipse") {
        const umag = typeof ev.umbralMag === "number" ? ev.umbralMag : 1.15;
        // Scale: Earth umbra R=34, Moon r=12.5, Penumbra R=62
        const rPen = 62;
        const rUmb = 34;
        const rMoon = 12.5;
        // Greatest eclipse vertical offset from umbra center:
        // umbralMag = (rUmb + rMoon - |y|) / (2 * rMoon)
        const yOffsetRaw = (rUmb + rMoon) - (umag * 2 * rMoon);
        const moonY = Math.max(-52, Math.min(52, 88 - yOffsetRaw));
        const isTotal = ev.subtype === "total";
        const isPen = ev.subtype === "penumbral";
        const umbraFill = isTotal ? `url(#${p}-umbra-copper)` : "rgba(255,255,255,0.05)";
        return `
        <svg class="w-full h-full block" viewBox="0 0 176 176" fill="none" aria-hidden="true">
            <defs>
                <radialGradient id="${p}-umbra-copper" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#7c2d12" stop-opacity="0.62"/>
                    <stop offset="68%" stop-color="#451a14" stop-opacity="0.46"/>
                    <stop offset="100%" stop-color="#180a08" stop-opacity="0.22"/>
                </radialGradient>
                <clipPath id="${p}-moon-clip">
                    <circle cx="88" cy="${moonY.toFixed(1)}" r="${rMoon}"/>
                </clipPath>
                <radialGradient id="${p}-moon-shade" cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stop-color="${isTotal ? '#e7c2ad' : '#f4f4f5'}"/>
                    <stop offset="60%" stop-color="${isTotal ? '#a85038' : '#a1a1aa'}"/>
                    <stop offset="100%" stop-color="${isTotal ? '#3b150e' : '#3f3f46'}"/>
                </radialGradient>
            </defs>
            <line x1="16" y1="88" x2="160" y2="88" stroke="rgba(255,255,255,0.12)" stroke-width="0.75"/>
            <line x1="88" y1="18" x2="88" y2="158" stroke="rgba(255,255,255,0.12)" stroke-width="0.75"/>
            <circle cx="88" cy="88" r="${rPen}" stroke="rgba(255,255,255,0.30)" stroke-width="0.9" stroke-dasharray="3 3"/>
            <circle cx="88" cy="88" r="${rUmb}" fill="${umbraFill}" stroke="rgba(255,255,255,0.58)" stroke-width="1.1"/>
            <line x1="18" y1="${moonY.toFixed(1)}" x2="158" y2="${moonY.toFixed(1)}" stroke="rgba(255,255,255,0.36)" stroke-width="0.8" stroke-dasharray="2 3"/>
            <circle cx="88" cy="${moonY.toFixed(1)}" r="${rMoon}" fill="url(#${p}-moon-shade)" stroke="${isTotal ? 'rgba(248,113,113,0.45)' : 'rgba(245,245,247,0.72)'}" stroke-width="1"/>
            ${!isPen && !isTotal ? `<circle cx="88" cy="88" r="${rUmb}" fill="rgba(4,4,6,0.68)" clip-path="url(#${p}-moon-clip)"/>` : ''}
            <text x="88" y="21" text-anchor="middle" fill="#a1a1aa" font-size="7.5" font-family="ui-monospace, monospace" letter-spacing="0.08em">PENUMBRA</text>
            <text x="88" y="135" text-anchor="middle" fill="#d4d4d8" font-size="7" font-family="ui-monospace, monospace" letter-spacing="0.06em">UMBRA</text>
            <circle cx="28" cy="${moonY.toFixed(1)}" r="1.5" fill="#a1a1aa"/>
            <circle cx="148" cy="${moonY.toFixed(1)}" r="1.5" fill="#a1a1aa"/>
        </svg>`;
    }

    if (ev.category === "solar-eclipse") {
        const isAnnular = ev.subtype === "annular";
        const mag = typeof ev.solarMag === "number" ? ev.solarMag : (isAnnular ? 0.94 : 1.05);
        const rSun = 36;
        const rMoon = isAnnular ? Math.max(28, Math.min(34.5, rSun * mag)) : Math.min(40, Math.max(36.2, rSun * mag));
        return `
        <svg class="w-full h-full block" viewBox="0 0 176 176" fill="none" aria-hidden="true">
            <defs>
                <radialGradient id="${p}-corona" cx="50%" cy="50%" r="50%">
                    <stop offset="44%" stop-color="#f5f5f7" stop-opacity="${isAnnular ? '0.92' : '0.82'}"/>
                    <stop offset="56%" stop-color="#d4d4d8" stop-opacity="${isAnnular ? '0.28' : '0.36'}"/>
                    <stop offset="76%" stop-color="#a1a1aa" stop-opacity="0.10"/>
                    <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${p}-annulus" cx="50%" cy="50%" r="50%">
                    <stop offset="76%" stop-color="#fef3c7" stop-opacity="0.98"/>
                    <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.7"/>
                </radialGradient>
            </defs>
            <circle cx="88" cy="88" r="68" fill="url(#${p}-corona)"/>
            ${!isAnnular ? `
                <path d="M22 88 H46 M130 88 H154 M88 22 V46 M88 130 V154" stroke="rgba(255,255,255,0.22)" stroke-width="0.8"/>
                <path d="M40 50 C60 66 116 66 136 50" stroke="rgba(245,245,247,0.22)" stroke-width="0.8" fill="none"/>
                <path d="M40 126 C60 110 116 110 136 126" stroke="rgba(245,245,247,0.22)" stroke-width="0.8" fill="none"/>
            ` : `
                <circle cx="88" cy="88" r="${rSun}" fill="url(#${p}-annulus)"/>
            `}
            <circle cx="88" cy="88" r="${rMoon.toFixed(1)}" fill="#040406" stroke="${isAnnular ? 'rgba(255,255,255,0.28)' : 'rgba(245,245,247,0.85)'}" stroke-width="${isAnnular ? '0.8' : '1.1'}"/>
            <circle cx="88" cy="88" r="56" stroke="rgba(255,255,255,0.14)" stroke-width="0.75" stroke-dasharray="2 4"/>
            <text x="88" y="24" text-anchor="middle" fill="#a1a1aa" font-size="7.5" font-family="ui-monospace, monospace" letter-spacing="0.08em">${isAnnular ? 'ANTUMBRA RING' : 'SOLAR CORONA'}</text>
            <text x="23" y="85" text-anchor="middle" fill="#a1a1aa" font-size="6.5" font-family="ui-monospace, monospace">C1</text>
            <text x="153" y="85" text-anchor="middle" fill="#a1a1aa" font-size="6.5" font-family="ui-monospace, monospace">C4</text>
        </svg>`;
    }

    if (ev.category === "supermoon") {
        // Compare apogee (~405,500 km, angular dia 29.4') vs perigee distance
        const rPerigee = 48;
        const distRatio = (ev.distanceKm || 356740) / 405500;
        const rApogee = rPerigee * distRatio;
        const pct = typeof ev.sizeGainPct === "number" ? ev.sizeGainPct.toFixed(1) : "14.0";
        return `
        <svg class="w-full h-full block" viewBox="0 0 176 176" fill="none" aria-hidden="true">
            <defs>
                <radialGradient id="${p}-sm-fallback" cx="42%" cy="38%" r="62%">
                    <stop offset="0%" stop-color="#e4e4e7" stop-opacity="0.34"/>
                    <stop offset="65%" stop-color="#71717a" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="#18181b" stop-opacity="0.1"/>
                </radialGradient>
            </defs>
            <line x1="16" y1="88" x2="160" y2="88" stroke="rgba(255,255,255,0.12)" stroke-width="0.75"/>
            <line x1="88" y1="16" x2="88" y2="160" stroke="rgba(255,255,255,0.12)" stroke-width="0.75"/>
            <circle cx="88" cy="88" r="${rPerigee}" fill="url(#${p}-sm-fallback)" stroke="rgba(245,245,247,0.75)" stroke-width="1"/>
            <circle cx="88" cy="88" r="${rApogee.toFixed(1)}" stroke="rgba(255,255,255,0.42)" stroke-width="0.9" stroke-dasharray="3 3"/>
            <line x1="142" y1="${88 - rPerigee}" x2="142" y2="${88 + rPerigee}" stroke="rgba(255,255,255,0.35)" stroke-width="0.75"/>
            <line x1="138" y1="${88 - rPerigee}" x2="146" y2="${88 - rPerigee}" stroke="rgba(255,255,255,0.65)" stroke-width="0.8"/>
            <line x1="138" y1="${88 + rPerigee}" x2="146" y2="${88 + rPerigee}" stroke="rgba(255,255,255,0.65)" stroke-width="0.8"/>
            <text x="88" y="21" text-anchor="middle" fill="#a1a1aa" font-size="7.5" font-family="ui-monospace, monospace" letter-spacing="0.08em">PERIGEE +${pct}%</text>
            <text x="88" y="148" text-anchor="middle" fill="#a1a1aa" font-size="6.8" font-family="ui-monospace, monospace" letter-spacing="0.06em">APOGEE REF</text>
        </svg>`;
    }

    // Planetary Conjunction — telescope angular FOV reticle with 0.5° Moon scale benchmark
    const sep = typeof ev.sepDeg === "number" ? ev.sepDeg : 0.65;
    const maxFovDeg = Math.max(1.2, sep * 1.6);
    const pxPerDeg = 52 / maxFovDeg;
    const halfSepPx = Math.max(7, Math.min(44, (sep * pxPerDeg) / 2));
    const moonRefR = Math.max(6, (0.5 * pxPerDeg) / 2);
    const r05 = Math.min(58, Math.max(14, 0.5 * pxPerDeg));
    const r10 = Math.min(64, Math.max(28, 1.0 * pxPerDeg));
    const p1x = (88 - halfSepPx * 0.85).toFixed(1);
    const p1y = (88 + halfSepPx * 0.45).toFixed(1);
    const p2x = (88 + halfSepPx * 0.85).toFixed(1);
    const p2y = (88 - halfSepPx * 0.45).toFixed(1);
    return `
    <svg class="w-full h-full block" viewBox="0 0 176 176" fill="none" aria-hidden="true">
        <line x1="16" y1="88" x2="160" y2="88" stroke="rgba(255,255,255,0.10)" stroke-width="0.75"/>
        <line x1="88" y1="16" x2="88" y2="160" stroke="rgba(255,255,255,0.10)" stroke-width="0.75"/>
        <circle cx="88" cy="88" r="${r10.toFixed(1)}" stroke="rgba(255,255,255,0.18)" stroke-width="0.8"/>
        <circle cx="88" cy="88" r="${r05.toFixed(1)}" stroke="rgba(255,255,255,0.32)" stroke-width="0.8" stroke-dasharray="2.5 3"/>
        <path d="M22 116 L154 60" stroke="rgba(255,255,255,0.14)" stroke-width="0.8" stroke-dasharray="2 3"/>
        <!-- 0.5° Lunar apparent diameter benchmark -->
        <circle cx="38" cy="40" r="${Math.min(13, moonRefR).toFixed(1)}" stroke="rgba(255,255,255,0.28)" stroke-width="0.75" stroke-dasharray="2 2"/>
        <text x="38" y="${(40 + Math.min(13, moonRefR) + 9).toFixed(1)}" text-anchor="middle" fill="#a1a1aa" font-size="6.5" font-family="ui-monospace, monospace">0.5° Ø</text>
        <!-- Angular separation vector -->
        <line x1="${p1x}" y1="${p1y}" x2="${p2x}" y2="${p2y}" stroke="rgba(245,245,247,0.75)" stroke-width="0.9"/>
        <circle cx="${p1x}" cy="${p1y}" r="5" fill="#f5f5f7"/>
        <circle cx="${p1x}" cy="${p1y}" r="9" stroke="rgba(245,245,247,0.28)" stroke-width="0.8"/>
        <circle cx="${p2x}" cy="${p2y}" r="3.4" fill="#d4d4d8"/>
        <circle cx="${p2x}" cy="${p2y}" r="6.8" stroke="rgba(212,212,216,0.28)" stroke-width="0.8"/>
        <text x="88" y="23" text-anchor="middle" fill="#a1a1aa" font-size="7.5" font-family="ui-monospace, monospace" letter-spacing="0.08em">FOV ${maxFovDeg.toFixed(1)}°</text>
    </svg>`;
}

// Official monochrome 1.5px-stroke astronomical symbols for hairline list rows
function getEventListIconSvg(ev) {
    if (ev.category === "lunar-eclipse") {
        if (ev.subtype === "total") {
            return `<svg class="w-5 h-5 text-[#f5f5f7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <circle cx="12" cy="12" r="8" stroke-opacity="0.45"/>
                <circle cx="12" cy="12" r="4.5" fill="rgba(248,89,88,0.32)" stroke="rgba(248,89,88,0.9)"/>
            </svg>`;
        }
        return `<svg class="w-5 h-5 text-[#f5f5f7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="8"/>
            <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" fill-opacity="0.28" stroke="none"/>
        </svg>`;
    }
    if (ev.category === "solar-eclipse") {
        if (ev.subtype === "annular") {
            return `<svg class="w-5 h-5 text-[#f5f5f7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <circle cx="12" cy="12" r="8.2" stroke-width="1.75"/>
                <circle cx="12" cy="12" r="5.6" fill="#09090b" stroke="currentColor" stroke-width="1.1"/>
            </svg>`;
        }
        return `<svg class="w-5 h-5 text-[#f5f5f7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="6" fill="#09090b" stroke="currentColor"/>
            <path d="M12 2.5V4.5M12 19.5V21.5M2.5 12H4.5M19.5 12H21.5M5.3 5.3L6.7 6.7M17.3 17.3L18.7 18.7M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7" stroke-linecap="round" stroke-opacity="0.65"/>
        </svg>`;
    }
    if (ev.category === "supermoon") {
        return `<svg class="w-5 h-5 text-[#f5f5f7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke-dasharray="2 2" stroke-opacity="0.55"/>
            <circle cx="12" cy="12" r="5.5" fill="currentColor" fill-opacity="0.88" stroke="none"/>
        </svg>`;
    }
    // Astronomical Conjunction symbol (♂-style node pair on ecliptic)
    return `<svg class="w-5 h-5 text-[#f5f5f7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <line x1="4" y1="18" x2="20" y2="6" stroke-opacity="0.38" stroke-dasharray="2 2"/>
        <circle cx="9" cy="14.5" r="2.7" fill="currentColor"/>
        <circle cx="15.5" cy="9.5" r="2"/>
    </svg>`;
}

function getPlateCaption(ev) {
    if (ev.category === "lunar-eclipse") {
        const magLabel = ev.subtype === "penumbral" ? `PEN ${ev.magnitude.replace(" Pen.", "")}` : `UMB ${ev.magnitude}`;
        return `${magLabel} · SAROS ${ev.saros}`;
    }
    if (ev.category === "solar-eclipse") {
        return `MAG ${ev.magnitude} · SAROS ${ev.saros}`;
    }
    if (ev.category === "supermoon") {
        return `${ev.distanceKm ? ev.distanceKm.toLocaleString() : ''} KM`;
    }
    return `SEP ${typeof ev.sepDeg === "number" ? ev.sepDeg.toFixed(2) + "°" : ev.magnitude}`;
}

function getSvsBriefingContent(ev) {
    if (ev.category === "lunar-eclipse") {
        const stages = ev.subtype === "penumbral"
            ? [
                { code: "P1", label: "Pen. Start" },
                { code: "P2", label: "Ingress" },
                { code: "MAX", label: "Greatest" },
                { code: "P3", label: "Egress" },
                { code: "P4", label: "Pen. End" }
            ]
            : [
                { code: "P1", label: "Pen. Start" },
                { code: "U1", label: "Umbra Start" },
                { code: "MAX", label: "Greatest" },
                { code: "U4", label: "Umbra End" },
                { code: "P4", label: "Pen. End" }
            ];
        return {
            stages,
            cta: "Simulate Eclipse on Moon",
            physicsTitle: ev.subtype === "total" ? "Rayleigh Scattering in Earth's Umbra" : "Earth Shadow Geometry",
            physicsBody: ev.subtype === "total"
                ? "During totality, direct sunlight is blocked by Earth. Light refracted through Earth's atmosphere undergoes Rayleigh scattering (<em>&sigma; &prop; &lambda;<sup>&minus;4</sup></em>), filtering short blue wavelengths and projecting warm copper-red light across the lunar surface."
                : "The Moon passes through Earth's outer penumbra and partial umbral cone, producing a curved geometric shadow edge matching Earth's spherical limb."
        };
    }
    if (ev.category === "solar-eclipse") {
        const isAnnular = ev.subtype === "annular";
        return {
            stages: [
                { code: "C1", label: "First Contact" },
                { code: "C2", label: isAnnular ? "Ring Start" : "Totality" },
                { code: "MAX", label: "Greatest" },
                { code: "C3", label: isAnnular ? "Ring End" : "3rd Contact" },
                { code: "C4", label: "Last Contact" }
            ],
            cta: "Simulate Eclipse on Moon",
            physicsTitle: isAnnular ? "Antumbra & Annular Geometry" : "Lunar Occultation & Solar Corona",
            physicsBody: isAnnular
                ? "Because the Moon lies near apogee, its apparent angular diameter is slightly smaller than the Sun's. At greatest eclipse Earth intersects the lunar antumbra, revealing a symmetrical photospheric ring."
                : "At New Moon near an orbital node, the Moon's apparent diameter equals or exceeds the Sun's disk, briefly blocking the photosphere and exposing the faint solar corona."
        };
    }
    if (ev.category === "supermoon") {
        return {
            stages: [
                { code: "APO", label: "Ref. 405k km" },
                { code: "AVG", label: "Mean 384k" },
                { code: "PER", label: "Perigee" },
                { code: "FULL", label: "Syzygy Peak" },
                { code: "REC", label: "Receding" }
            ],
            cta: "Simulate Supermoon on Moon",
            physicsTitle: "Perigee-Syzygy Orbital Mechanics",
            physicsBody: "The Moon follows an elliptical orbit with eccentricity ~0.055. When Full Moon aligns closely with perigee, apparent lunar diameter grows up to ~14% and surface brightness increases roughly 30% relative to an apogee Full Moon."
        };
    }
    return {
        stages: [
            { code: "APR", label: "Approach" },
            { code: "FOV", label: "Binocular" },
            { code: "MIN", label: "Min. Sep." },
            { code: "REC", label: "Receding" },
            { code: "CLR", label: "Wide Field" }
        ],
        cta: "Simulate Date on Moon",
        physicsTitle: "Ecliptic Line-of-Sight Alignment",
        physicsBody: "A planetary conjunction occurs when two solar system bodies share nearly the same ecliptic longitude or right ascension from Earth's vantage point. Although physically hundreds of millions of kilometers apart, they appear tightly paired in the sky."
    };
}

function closeNasaSvsModal() {
    const modal = document.getElementById('nasa-svs-eclipse-modal');
    if (!modal || !modal.classList.contains('visible')) return;
    modal.classList.remove('visible');
    document.body.style.overflow = '';
    if (lastSvsModalTrigger && typeof lastSvsModalTrigger.focus === 'function') {
        lastSvsModalTrigger.focus();
    }
}

function openNasaSvsModal(event, triggerEl = null) {
    const modal = document.getElementById('nasa-svs-eclipse-modal');
    if (!modal) return;
    const targetEv = event || activeFeaturedEvent || getNextCelestialEvent("all");
    if (!targetEv) return;

    lastSvsModalTrigger = triggerEl || document.activeElement;
    const content = getSvsBriefingContent(targetEv);

    const titleEl = document.getElementById('svs-modal-title');
    const subEl = document.getElementById('svs-modal-subtitle');
    const tagEl = document.getElementById('svs-modal-tag');
    const visEl = document.getElementById('svs-visibility-text');
    const svgHost = document.getElementById('svs-modal-svg-host');
    const gridEl = document.getElementById('svs-contact-grid');
    const physTitleEl = document.getElementById('svs-physics-title');
    const physBodyEl = document.getElementById('svs-physics-body');
    const ctaLabelEl = document.getElementById('svs-time-travel-label');

    if (titleEl) titleEl.textContent = targetEv.title;
    if (subEl) subEl.textContent = `${targetEv.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} • ${targetEv.date.toISOString().slice(11, 16)} UTC Peak`;
    if (tagEl) tagEl.textContent = targetEv.badge;
    if (visEl) visEl.textContent = targetEv.visibility || "Global Night Sky";
    if (svgHost) svgHost.innerHTML = buildNasaStageDiagramSvg(targetEv, "svs-modal");
    if (gridEl) {
        gridEl.innerHTML = content.stages.map(s =>
            `<div class="min-w-0">
                <span class="font-mono text-[11px] font-semibold text-[#f5f5f7] block">${escapeCelestialHtml(s.code)}</span>
                <span class="text-[10.5px] text-[#a1a1aa] block leading-tight mt-0.5">${escapeCelestialHtml(s.label)}</span>
            </div>`
        ).join("");
    }
    if (physTitleEl) physTitleEl.textContent = content.physicsTitle;
    if (physBodyEl) physBodyEl.innerHTML = content.physicsBody;
    if (ctaLabelEl) ctaLabelEl.textContent = content.cta;

    const svsTravelBtn = document.getElementById('svs-time-travel-btn');
    if (svsTravelBtn) {
        svsTravelBtn.onclick = () => {
            closeNasaSvsModal();
            timeTravelToCelestialEvent(targetEv);
        };
    }

    modal.classList.add('visible');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('nasa-svs-modal-close');
    if (closeBtn) closeBtn.focus();
}

function updateStageVisual(ev) {
    if (!ev) return;
    const photoEl = document.getElementById('nasa-stage-moon-photo');
    const svgHost = document.getElementById('nasa-stage-svg-host');
    const captionEl = document.getElementById('nasa-stage-plate-caption');

    if (svgHost && lastStageEventId !== ev.id) {
        svgHost.innerHTML = buildNasaStageDiagramSvg(ev, "stage");
        lastStageEventId = ev.id;
    }
    if (captionEl) {
        captionEl.textContent = getPlateCaption(ev);
    }
    if (photoEl) {
        if (ev.category === "supermoon") {
            if (!photoEl.getAttribute('src')) {
                photoEl.src = NASA_SVS_FULL_MOON_URL;
                photoEl.onerror = () => photoEl.classList.add('hidden');
            }
            photoEl.classList.remove('hidden');
            photoEl.style.width = "54%";
            photoEl.style.height = "54%";
            photoEl.style.top = "50%";
            photoEl.style.opacity = "0.94";
            photoEl.style.filter = "contrast(1.06) brightness(1.02)";
        } else {
            photoEl.classList.add('hidden');
        }
    }
}

function renderCelestialEventsList() {
    const listEl = document.getElementById('celestial-events-list');
    const footerEl = document.getElementById('celestial-events-footer');
    const expandBtn = document.getElementById('celestial-events-expand-btn');
    const archiveToggle = document.getElementById('celestial-archive-toggle');
    if (!listEl) return;

    const now = new Date();
    const nowTime = now.getTime();
    const mode = showArchiveEvents ? "archive" : "upcoming";
    const allMatching = getFilteredCelestialEvents(activeEventCategory, now, mode);
    const archiveCount = getFilteredCelestialEvents(activeEventCategory, now, "archive").length;

    if (archiveToggle) {
        archiveToggle.setAttribute('aria-pressed', String(showArchiveEvents));
        archiveToggle.textContent = showArchiveEvents ? `Upcoming` : `Archive (${archiveCount})`;
    }

    listEl.innerHTML = '';

    if (allMatching.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'py-8 text-center text-xs text-[#a1a1aa]';
        empty.textContent = showArchiveEvents
            ? 'No archived events in this category yet.'
            : 'No upcoming events scheduled in this category.';
        listEl.appendChild(empty);
        if (footerEl) footerEl.classList.add('hidden');
        return;
    }

    const visibleEvents = showAllCategoryRows
        ? allMatching
        : allMatching.slice(0, CELESTIAL_DEFAULT_VISIBLE_ROWS);

    const activeId = activeFeaturedEvent ? activeFeaturedEvent.id : null;

    visibleEvents.forEach(ev => {
        const liveNow = isEventInProgress(ev, nowTime);
        const rawDiffMs = ev.date.getTime() - nowTime;
        const diffDaysFloor = Math.floor(Math.abs(rawDiffMs) / 86400000);
        let relativeLabel = "";
        if (liveNow) relativeLabel = "NOW";
        else if (rawDiffMs > 0) {
            relativeLabel = diffDaysFloor === 0 ? `<24h` : `in ${diffDaysFloor}d`;
        } else {
            relativeLabel = diffDaysFloor === 0 ? `today` : `${diffDaysFloor}d ago`;
        }

        const isSelected = ev.id === activeId;
        const dateFormatted = ev.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

        const row = document.createElement('div');
        row.className = 'celestial-event-row';
        row.setAttribute('data-selected', String(isSelected));
        row.setAttribute('data-event-id', ev.id);

        row.innerHTML = `
            <button type="button" class="celestial-row-select" aria-pressed="${isSelected}" aria-label="Preview ${escapeCelestialHtml(ev.title)}, ${escapeCelestialHtml(dateFormatted)}">
                <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] border border-white/[0.09] flex items-center justify-center shrink-0">
                    ${getEventListIconSvg(ev)}
                </span>
                <span class="min-w-0 flex-1">
                    <span class="flex items-start justify-between gap-2">
                        <span class="text-[13px] sm:text-sm font-medium text-[#f5f5f7] leading-snug">${escapeCelestialHtml(ev.title)}</span>
                        <span class="font-mono text-[11px] tabular-nums shrink-0 pt-0.5 ${liveNow ? 'text-[#F85958] font-semibold' : 'text-[#a1a1aa]'}">${escapeCelestialHtml(relativeLabel)}</span>
                    </span>
                    <span class="block text-xs text-[#a1a1aa] mt-0.5 leading-snug">
                        <span class="font-mono whitespace-nowrap">${escapeCelestialHtml(dateFormatted)}</span><span class="celestial-desktop-inline opacity-50 mx-1.5">&bull;</span><span class="block sm:inline text-[#a1a1aa]">${escapeCelestialHtml(ev.summaryMeta)}</span>
                    </span>
                </span>
            </button>
            <button type="button" class="celestial-row-ics" title="Export ${escapeCelestialHtml(ev.title)} to calendar (.ics)" aria-label="Export ${escapeCelestialHtml(ev.title)} to calendar">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2"/>
                    <path d="M16 2v4M8 2v4M3 10h18" stroke-linecap="round"/>
                </svg>
            </button>
        `;

        row.querySelector('.celestial-row-select').addEventListener('click', () => {
            const liveNext = getNextCelestialEvent(activeEventCategory, new Date());
            inspectedEventId = (ev.id === liveNext.id && !showArchiveEvents) ? null : ev.id;
            activeFeaturedEvent = ev;
            updateLiveCountdownTicker();
            renderCelestialEventsList();
        });

        row.querySelector('.celestial-row-ics').addEventListener('click', (e) => {
            e.stopPropagation();
            downloadEventICS(ev);
        });

        listEl.appendChild(row);
    });

    if (footerEl && expandBtn) {
        if (allMatching.length > CELESTIAL_DEFAULT_VISIBLE_ROWS) {
            footerEl.classList.remove('hidden');
            expandBtn.textContent = showAllCategoryRows
                ? 'Show fewer'
                : `Show all ${allMatching.length} ${showArchiveEvents ? 'archived' : 'upcoming'} events`;
        } else {
            footerEl.classList.add('hidden');
        }
    }
}

function updateLiveCountdownTicker() {
    const now = new Date();
    const nowTime = now.getTime();

    if (inspectedEventId) {
        const match = CELESTIAL_EVENTS.find(e => e.id === inspectedEventId);
        activeFeaturedEvent = match || getNextCelestialEvent(activeEventCategory, now);
        if (!match) inspectedEventId = null;
    } else {
        const liveCandidate = getNextCelestialEvent(activeEventCategory, now);
        if (!activeFeaturedEvent || activeFeaturedEvent.id !== liveCandidate.id) {
            activeFeaturedEvent = liveCandidate;
        }
    }

    if (!activeFeaturedEvent) return;

    const liveBtn = document.getElementById('celestial-live-btn');
    const isTimeTraveling = (typeof selectedDate !== 'undefined' && selectedDate !== null);
    const isLiveSynced = (inspectedEventId === null && !showArchiveEvents && !isTimeTraveling);
    if (liveBtn) {
        liveBtn.setAttribute('data-live-synced', String(isLiveSynced));
        liveBtn.setAttribute('aria-pressed', String(isLiveSynced));
        liveBtn.setAttribute(
            'aria-label',
            isLiveSynced
                ? 'Live real-time ephemeris telemetry — synced to now'
                : 'Return to live real-time ephemeris telemetry'
        );
        liveBtn.title = isLiveSynced
            ? 'Synced to live real-time telemetry'
            : 'Click to return to live real-time telemetry';
    }

    const modeChip = document.getElementById('featured-event-mode-chip');
    if (modeChip) {
        const inProgress = isEventInProgress(activeFeaturedEvent, nowTime);
        if (inProgress) {
            modeChip.textContent = "IN PROGRESS";
            modeChip.classList.remove('hidden');
        } else if (inspectedEventId !== null) {
            modeChip.textContent = getEventEndTime(activeFeaturedEvent) < nowTime ? "ARCHIVE" : "PREVIEW";
            modeChip.classList.remove('hidden');
        } else {
            modeChip.classList.add('hidden');
        }
    }

    updateStageVisual(activeFeaturedEvent);

    const badgeEl = document.getElementById('featured-event-badge');
    const titleEl = document.getElementById('featured-event-title');
    const dateStrEl = document.getElementById('featured-event-date-str');

    if (badgeEl) badgeEl.textContent = activeFeaturedEvent.badge;
    if (titleEl) titleEl.textContent = activeFeaturedEvent.title;
    if (dateStrEl) {
        dateStrEl.textContent = `${activeFeaturedEvent.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} • ${activeFeaturedEvent.date.toISOString().slice(11, 16)} UTC Peak`;
    }

    const s1Lbl = document.getElementById('hero-stat-1-lbl');
    const s1Val = document.getElementById('hero-stat-1-val');
    const s2Lbl = document.getElementById('hero-stat-2-lbl');
    const s2Val = document.getElementById('hero-stat-2-val');
    const s3Lbl = document.getElementById('hero-stat-3-lbl');
    const s3Val = document.getElementById('hero-stat-3-val');
    const s4Lbl = document.getElementById('hero-stat-4-lbl');
    const s4Val = document.getElementById('hero-stat-4-val');

    if (activeFeaturedEvent.category === 'lunar-eclipse') {
        if (s1Lbl) s1Lbl.textContent = activeFeaturedEvent.subtype === 'penumbral' ? 'PEN. MAG' : 'UMBRAL MAG';
        if (s2Lbl) s2Lbl.textContent = 'SAROS';
        if (s3Lbl) s3Lbl.textContent = 'DURATION';
        if (s4Lbl) s4Lbl.textContent = 'VISIBILITY';
    } else if (activeFeaturedEvent.category === 'supermoon') {
        if (s1Lbl) s1Lbl.textContent = 'VS APOGEE';
        if (s2Lbl) s2Lbl.textContent = 'DISTANCE';
        if (s3Lbl) s3Lbl.textContent = 'PHASE';
        if (s4Lbl) s4Lbl.textContent = 'VISIBILITY';
    } else if (activeFeaturedEvent.category === 'solar-eclipse') {
        if (s1Lbl) s1Lbl.textContent = 'MAGNITUDE';
        if (s2Lbl) s2Lbl.textContent = 'SAROS';
        if (s3Lbl) s3Lbl.textContent = 'CENTRAL';
        if (s4Lbl) s4Lbl.textContent = 'PATH';
    } else {
        if (s1Lbl) s1Lbl.textContent = 'SEPARATION';
        if (s2Lbl) s2Lbl.textContent = 'SKY';
        if (s3Lbl) s3Lbl.textContent = 'WINDOW';
        if (s4Lbl) s4Lbl.textContent = 'HORIZON';
    }

    if (s1Val) s1Val.textContent = activeFeaturedEvent.magnitude;
    if (s2Val) s2Val.textContent = activeFeaturedEvent.saros;
    if (s3Val) s3Val.textContent = activeFeaturedEvent.duration;
    if (s4Val) {
        s4Val.textContent = activeFeaturedEvent.visibility;
        s4Val.title = activeFeaturedEvent.visibility;
    }

    // Mission Clock: T-MINUS (upcoming), IN PROGRESS • ENDS IN, or T-PLUS (elapsed)
    const clockLabelEl = document.getElementById('mission-clock-label');
    const clockRegionEl = document.getElementById('mission-clock-region');
    const evStart = getEventStartTime(activeFeaturedEvent);
    const evEnd = getEventEndTime(activeFeaturedEvent);
    const evPeak = activeFeaturedEvent.date.getTime();
    let clockText = "T-MINUS";
    let diffMs = 0;

    if (nowTime >= evStart && nowTime <= evEnd) {
        clockText = "ENDS IN";
        diffMs = evEnd - nowTime;
    } else if (nowTime < evPeak) {
        clockText = "T-MINUS";
        diffMs = evPeak - nowTime;
    } else {
        clockText = "T-PLUS";
        diffMs = nowTime - evPeak;
    }

    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor((diffMs % 86400000) / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    const secs = Math.floor((diffMs % 60000) / 1000);

    if (clockLabelEl) clockLabelEl.textContent = clockText;
    if (clockRegionEl) {
        clockRegionEl.setAttribute(
            'aria-label',
            `${clockText} ${days} days, ${hours} hours, ${mins} minutes`
        );
    }

    const dEl = document.getElementById('cnt-days');
    const hEl = document.getElementById('cnt-hours');
    const mEl = document.getElementById('cnt-mins');
    const sEl = document.getElementById('cnt-secs');
    if (dEl) dEl.textContent = String(days);
    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(mins).padStart(2, '0');
    if (sEl) sEl.textContent = String(secs).padStart(2, '0');

    // Sync dynamic banner in Notification Modal (external contract)
    const notifBanner = document.getElementById('notification-eclipse-countdown-banner');
    const notifTitle = document.getElementById('notif-eclipse-banner-title');
    const notifDate = document.getElementById('notif-eclipse-banner-date');
    if (notifBanner && typeof notificationSettingsForm !== 'undefined' && notificationSettingsForm && notificationSettingsForm.eclipse) {
        if (notificationSettingsForm.eclipse.checked) {
            notifBanner.classList.remove('hidden');
            notifBanner.classList.add('flex');
            const nextEclipse = getNextCelestialEvent("lunar-eclipse", now);
            const eDiff = Math.max(0, nextEclipse.date.getTime() - nowTime);
            const eDays = Math.floor(eDiff / 86400000);
            const eHours = Math.floor((eDiff % 86400000) / 3600000);
            if (notifTitle) notifTitle.textContent = `${nextEclipse.title} in ${eDays}d ${eHours}h`;
            if (notifDate) notifDate.textContent = `${nextEclipse.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} • Peak ${nextEclipse.date.toISOString().slice(11, 16)} UTC`;
        } else {
            notifBanner.classList.add('hidden');
            notifBanner.classList.remove('flex');
        }
    }
}

function initCelestialEventsEngine() {
    activeFeaturedEvent = getNextCelestialEvent("all");
    updateLiveCountdownTicker();
    renderCelestialEventsList();

    if (countdownTickerInterval) clearInterval(countdownTickerInterval);
    countdownTickerInterval = setInterval(updateLiveCountdownTicker, 1000);

    // Signature LIVE button: return stage & main app to real-time NOW
    const liveBtn = document.getElementById('celestial-live-btn');
    if (liveBtn) {
        liveBtn.addEventListener('click', () => {
            inspectedEventId = null;
            showArchiveEvents = false;
            showAllCategoryRows = false;
            activeFeaturedEvent = getNextCelestialEvent(activeEventCategory, new Date());
            if (typeof selectedDate !== 'undefined' && selectedDate !== null) {
                if (typeof setDatePickerToToday === 'function') setDatePickerToToday();
                selectedDate = null;
                if (typeof updateMoonInfo === 'function') updateMoonInfo(false, null);
            }
            updateLiveCountdownTicker();
            renderCelestialEventsList();
        });
    }

    // Hero stage action buttons
    const heroTravelBtn = document.getElementById('hero-time-travel-btn');
    if (heroTravelBtn) {
        heroTravelBtn.onclick = () => timeTravelToCelestialEvent(activeFeaturedEvent);
    }
    const heroIcsBtn = document.getElementById('hero-ics-btn');
    if (heroIcsBtn) {
        heroIcsBtn.onclick = () => downloadEventICS(activeFeaturedEvent);
    }

    // NASA SVS Technical Briefing modal + accessible focus & Escape handling
    const nasaSvsBtn = document.getElementById('nasa-svs-preview-btn');
    if (nasaSvsBtn) {
        nasaSvsBtn.onclick = () => openNasaSvsModal(activeFeaturedEvent, nasaSvsBtn);
    }
    const nasaSvsCloseBtn = document.getElementById('nasa-svs-modal-close');
    const nasaSvsModal = document.getElementById('nasa-svs-eclipse-modal');
    if (nasaSvsCloseBtn && nasaSvsModal) {
        nasaSvsCloseBtn.onclick = closeNasaSvsModal;
        nasaSvsModal.addEventListener('click', (e) => {
            if (e.target === nasaSvsModal) closeNasaSvsModal();
        });
        document.addEventListener('keydown', (e) => {
            if (!nasaSvsModal.classList.contains('visible')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeNasaSvsModal();
                return;
            }
            if (e.key === 'Tab') {
                const focusables = Array.from(nasaSvsModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    // Notification banner jump button (external contract)
    const notifJumpBtn = document.getElementById('notif-eclipse-jump-btn');
    if (notifJumpBtn) {
        notifJumpBtn.onclick = () => {
            const nextEclipse = getNextCelestialEvent("lunar-eclipse");
            if (notificationModal) {
                notificationModal.classList.remove('visible');
                document.body.style.overflow = '';
            }
            timeTravelToCelestialEvent(nextEclipse);
        };
    }

    // Archive toggle
    const archiveToggle = document.getElementById('celestial-archive-toggle');
    if (archiveToggle) {
        archiveToggle.addEventListener('click', () => {
            showArchiveEvents = !showArchiveEvents;
            showAllCategoryRows = false;
            if (!showArchiveEvents) inspectedEventId = null;
            updateLiveCountdownTicker();
            renderCelestialEventsList();
        });
    }

    // Expand/Collapse list button
    const expandBtn = document.getElementById('celestial-events-expand-btn');
    if (expandBtn) {
        expandBtn.addEventListener('click', () => {
            showAllCategoryRows = !showAllCategoryRows;
            renderCelestialEventsList();
        });
    }

    // Accessible category filter tabs (click + roving ArrowLeft/ArrowRight/Home/End)
    const filterBtns = Array.from(document.querySelectorAll('.event-filter-btn'));
    function selectCategoryTab(targetBtn) {
        filterBtns.forEach(b => {
            const isTarget = b === targetBtn;
            b.classList.toggle('active', isTarget);
            b.setAttribute('aria-selected', String(isTarget));
            b.setAttribute('tabindex', isTarget ? '0' : '-1');
        });
        activeEventCategory = targetBtn.getAttribute('data-category') || 'all';
        inspectedEventId = null;
        showAllCategoryRows = false;
        activeFeaturedEvent = getNextCelestialEvent(activeEventCategory);
        updateLiveCountdownTicker();
        renderCelestialEventsList();
    }

    filterBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => selectCategoryTab(btn));
        btn.addEventListener('keydown', (e) => {
            let nextIdx = -1;
            if (e.key === 'ArrowRight') nextIdx = (idx + 1) % filterBtns.length;
            else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + filterBtns.length) % filterBtns.length;
            else if (e.key === 'Home') nextIdx = 0;
            else if (e.key === 'End') nextIdx = filterBtns.length - 1;
            if (nextIdx >= 0) {
                e.preventDefault();
                filterBtns[nextIdx].focus();
                selectCategoryTab(filterBtns[nextIdx]);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initCelestialEventsEngine();
});

// Download ICS when button clicked
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".ics-download-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            const phase = btn.getAttribute("data-phase");
            let title, desc, date;
            switch (phase) {
                case "fullMoon":
                    title = "Full Moon";
                    desc = "The next Full Moon occurs on this date.";
                    date = getNextPhaseDate("fullMoon");
                    break;
                case "newMoon":
                    title = "New Moon";
                    desc = "The next New Moon occurs on this date.";
                    date = getNextPhaseDate("newMoon");
                    break;
                case "firstQuarter":
                    title = "First Quarter Moon";
                    desc = "The next First Quarter Moon occurs on this date.";
                    date = getNextPhaseDate("firstQuarter");
                    break;
                case "lastQuarter":
                    title = "Last Quarter Moon";
                    desc = "The next Last Quarter Moon occurs on this date.";
                    date = getNextPhaseDate("lastQuarter");
                    break;
                case "eclipse":
                    title = "Lunar Eclipse";
                    desc = "The next lunar eclipse occurs on this date.";
                    const nextEclipse = getNextCelestialEvent("lunar-eclipse");
                    if (nextEclipse) {
                        downloadEventICS(nextEclipse);
                        return;
                    }
                    date = getNextPhaseDate("eclipse");
                    break;
                default:
                    return;
            }
            if (!date) return;
            const ics = generateICS(title, desc, date);
            const blob = new Blob([ics], { type: "text/calendar" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${title.replace(/\s/g, "_")}_${date.toISOString().slice(0, 10)}.ics`;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 100);
        });
    });
});

// --- Modern Notification Bar Logic ---
const notificationBar = document.getElementById('notification-bar');
let notificationBarTimeout = null;

function showNotificationBar(message, type = "info", duration = 5200) {
    if (!notificationBar) return;
    // Icon based on type
    let icon = "";
    if (type === "success") {
        icon = `<span class="notif-icon" aria-hidden="true">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="10" fill="#22c55e" stroke="none"/><path d="M8 12.5l2.5 2.5 5-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>`;
    } else if (type === "error") {
        icon = `<span class="notif-icon" aria-hidden="true">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="10" fill="#ef4444" stroke="none"/><path d="M9 9l6 6M15 9l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>`;
    } else if (type === "info") {
        icon = `<span class="notif-icon" aria-hidden="true">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="10" fill="#2563eb" stroke="none"/><path d="M12 8v4m0 4h.01" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
        </span>`;
    }
    notificationBar.textContent = "";
    if (icon) {
        const iconWrap = document.createElement("span");
        iconWrap.innerHTML = icon;
        while (iconWrap.firstChild) {
            notificationBar.appendChild(iconWrap.firstChild);
        }
    }
    const msgSpan = document.createElement("span");
    msgSpan.textContent = String(message ?? "");
    notificationBar.appendChild(msgSpan);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "notif-close";
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", hideNotificationBar);
    notificationBar.appendChild(closeBtn);
    notificationBar.className = `visible ${type}`;
    clearTimeout(notificationBarTimeout);
    notificationBarTimeout = setTimeout(hideNotificationBar, duration);
}
function hideNotificationBar() {
    if (!notificationBar) return;
    notificationBar.className = notificationBar.className.replace('visible', '');
}
window.hideNotificationBar = hideNotificationBar; // For close button

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('service-worker.js');
    });
}
