// Elite Gym - Push Pull Leg Program
// JavaScript for interactive features

// ============ SMOOTH SCROLLING ============
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============ HAMBURGER MENU ============
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        if (navMenu) navMenu.classList.toggle('open');
        hamburger.classList.toggle('active');
    });
}

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('open');
        if (hamburger) hamburger.classList.remove('active');
    });
});

// ============ DAY CARD INTERACTIONS ============
const dayCards = document.querySelectorAll('.day-card');

dayCards.forEach(card => {
    card.addEventListener('click', function() {
        const day = this.getAttribute('data-day');
        const header = this.querySelector('.day-header h3').textContent;
        console.log(`Clicked on: ${header}`);
        
        // Add animation effect
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'pulse 0.5s ease';
        }, 10);
    });

    // Add hover sound effect (visual only)
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
});

// ============ EXERCISE TRACKING ============
class ExerciseTracker {
    constructor() {
        this.workouts = JSON.parse(localStorage.getItem('workouts')) || {};
        this.currentDay = null;
    }

    setCurrentDay(day) {
        this.currentDay = day;
        console.log(`Today's workout: ${day}`);
    }

    logExercise(exerciseName, sets, reps, weight) {
        const today = new Date().toISOString().split('T')[0];
        
        if (!this.workouts[today]) {
            this.workouts[today] = [];
        }

        this.workouts[today].push({
            exercise: exerciseName,
            sets: sets,
            reps: reps,
            weight: weight,
            timestamp: new Date().toLocaleTimeString()
        });

        this.saveWorkouts();
        console.log(`Logged: ${exerciseName} - ${sets}x${reps} @ ${weight}lbs`);
    }

    saveWorkouts() {
        localStorage.setItem('workouts', JSON.stringify(this.workouts));
    }

    getWorkouts(date) {
        return this.workouts[date] || [];
    }

    getTodaysWorkouts() {
        const today = new Date().toISOString().split('T')[0];
        return this.getWorkouts(today);
    }
}

const tracker = new ExerciseTracker();

// ============ PULSE ANIMATION ============
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-15px) scale(1.02); }
    }

    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .exercise:nth-child(1) { animation: slideInLeft 0.5s ease 0.1s both; }
    .exercise:nth-child(2) { animation: slideInLeft 0.5s ease 0.2s both; }
    .exercise:nth-child(3) { animation: slideInLeft 0.5s ease 0.3s both; }
    .exercise:nth-child(4) { animation: slideInLeft 0.5s ease 0.4s both; }
    .exercise:nth-child(5) { animation: slideInLeft 0.5s ease 0.5s both; }
    .exercise:nth-child(6) { animation: slideInLeft 0.5s ease 0.6s both; }
    .exercise:nth-child(7) { animation: slideInLeft 0.5s ease 0.7s both; }
`;
document.head.appendChild(style);

// ============ GET TODAYS WORKOUT TYPE ============
function getTodaysWorkoutType() {
    const days = ['Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Legs', 'Push'];
    // Index: 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday
    const today = new Date().getDay();
    return days[today];
}

// ============ WEEKLY REPORT FUNCTION ============
function generateWeeklyReport() {
    const today = new Date();
    let report = 'Weekly Workout Report:\n\n';

    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()];
        
        const workouts = tracker.getWorkouts(dateStr);
        if (workouts.length > 0) {
            report += `${dayName} (${dateStr}): ${workouts.length} exercises logged\n`;
        }
    }

    return report;
}

// ============ SCHEDULE DATA - 6 Days PPL ============
const scheduleData = {
    saturday: { type: 'Push', ar_name: 'السبت', ar_type: 'يوم الدفع', emoji: '💪' },
    sunday: { type: 'Pull', ar_name: 'الأحد', ar_type: 'يوم السحب', emoji: '🔙' },
    monday: { type: 'Legs', ar_name: 'الاثنين', ar_type: 'يوم الأرجل', emoji: '🦵' },
    tuesday: { type: 'Rest', ar_name: 'الثلاثاء', ar_type: 'راحة', emoji: '😴' },
    wednesday: { type: 'Push', ar_name: 'الأربعاء', ar_type: 'يوم الدفع', emoji: '💪' },
    thursday: { type: 'Pull', ar_name: 'الخميس', ar_type: 'يوم السحب', emoji: '🔙' },
    friday: { type: 'Legs', ar_name: 'الجمعة', ar_type: 'يوم الأرجل', emoji: '🦵' }
};

// PPL Program Details
const pplProgram = {
    Push: {
        ar_name: 'يوم الدفع',
        exercises: [
            { name: 'Bench Press', sets: 4, reps: '8-10', muscle: 'الصدر' },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '10', muscle: 'الصدر العلوي' },
            { name: 'Shoulder Press', sets: 3, reps: '10', muscle: 'الأكتاف' },
            { name: 'Lateral Raises', sets: 3, reps: '12-15', muscle: 'الكتف الجانبي' },
            { name: 'Triceps Pushdown', sets: 3, reps: '12', muscle: 'التراي' }
        ]
    },
    Pull: {
        ar_name: 'يوم السحب',
        exercises: [
            { name: 'Lat Pulldown', sets: 4, reps: '10', muscle: 'الظهر' },
            { name: 'Seated Cable Row', sets: 3, reps: '10', muscle: 'الظهر الأوسط' },
            { name: 'Barbell Row', sets: 3, reps: '8', muscle: 'الظهر السفلي' },
            { name: 'Dumbbell Curl', sets: 3, reps: '12', muscle: 'البايسبس' },
            { name: 'Hammer Curl', sets: 3, reps: '12', muscle: 'البايسبس' }
        ]
    },
    Legs: {
        ar_name: 'يوم الأرجل',
        exercises: [
            { name: 'Squat', sets: 4, reps: '8-10', muscle: 'الأرجل' },
            { name: 'Leg Press', sets: 3, reps: '10', muscle: 'الأرجل' },
            { name: 'Leg Curl', sets: 3, reps: '12', muscle: 'الفخذ الخلفي' },
            { name: 'Leg Extension', sets: 3, reps: '12', muscle: 'الفخذ الأمامي' },
            { name: 'Calf Raises', sets: 4, reps: '15', muscle: 'السمانة' }
        ]
    }
};

// Nutrition Plan
const nutritionPlan = {
    breakfast: {
        name: 'الفطار',
        meals: [ 'بيضتين', 'رغيف سن', 'خيار/طماطم' ],
        calories: 350
    },
    lunch: {
        name: 'الغداء',
        meals: [ 'صدر فراخ أو تونة', 'رز قليل أو بطاطس مسلوقة', 'سلطة خضراء' ],
        calories: 450
    },
    dinner: {
        name: 'العشاء',
        meals: [ 'زبادي قليل الدسم', 'فاكهة' ],
        calories: 200
    }
};

// ============ PROGRAM TIPS ============
const tips = {
    technique: 'متشيلش تقيل - ركز على الحركة الصح وتحس بالعضلة',
    warmup: 'اعمل إحماء 5–10 دقايق خفيفة قبل التمرين',
    sleep: 'نام 7–8 ساعات يومياً - وقت بناء العضلات',
    progression: 'زود الأوزان تدريجياً كل أسبوع - ده مفتاح النتيجة',
    hydration: 'اشرب 2–3 لتر ماء يومياً',
    nutrition: 'البروتين مهم لبناء العضلات والكربوهيدرات للطاقة'
};

// ============ EXERCISE FORMULAS ============
class MaxWeightCalculator {
    // Estimate 1RM using Epley formula
    static epley(weight, reps) {
        return weight * (1 + reps / 30);
    }

    // Calculate working weight for target reps
    static workingWeight(oneRepMax, targetReps) {
        return oneRepMax / (1 + targetReps / 30);
    }

    // Progressive overload suggestion
    static nextWorkingWeight(currentWeight, currentReps, targetIncrease = 5) {
        return currentWeight + targetIncrease;
    }
}

// ============ ANIMATION ON SCROLL ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all section headers
document.querySelectorAll('.section-header').forEach(el => {
    observer.observe(el);
});

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    console.log('╔════════════════════════════════════╗');
    console.log('║  Elite Gym - Push Pull Leg Program ║');
    console.log('║        6 Days PPL Schedule          ║');
    console.log('╚════════════════════════════════════╝');
    console.log('');
    console.log('Today\'s Workout:', getCurrentDayProgram());
    console.log('Tracker initialized:', tracker);
    console.log('');
    showDailyReminder();
    
    // Additional initialization
    initializeResponsiveMenu();
    initializeLoggerUI();
    initializeTimer();
    renderProgressChart();
    loadProfile();
    initThemeToggle();
    applySavedTheme();
    // initialize Firebase only if user configured firebaseConfig
    try { if (firebaseConfig && Object.keys(firebaseConfig).length) initializeFirebase(); } catch(e){}
});

// ============ RESPONSIVE MENU INITIALIZATION ============
function initializeResponsiveMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.style.position = 'absolute';
        navMenu.style.flexDirection = 'column';
        navMenu.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        navMenu.classList.remove('open');
    }

    // close mobile menu when resizing to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu) {
            navMenu.classList.remove('open');
            hamburger && hamburger.classList.remove('active');
        }
    });
}

function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const root = document.documentElement;
        const isLight = root.classList.toggle('theme-light');
        localStorage.setItem('site-theme', isLight ? 'light' : 'dark');
        btn.innerText = isLight ? '🌞' : '🌙';
    });
}

function applySavedTheme() {
    const pref = localStorage.getItem('site-theme');
    if (!pref) return;
    if (pref === 'light') document.documentElement.classList.add('theme-light');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.innerText = pref === 'light' ? '🌞' : '🌙';
}

// ============ UTILITY FUNCTIONS ============
function getCurrentDayProgram() {
    const dayOfWeek = new Date().getDay();
    // 0=Sunday, 1=Monday... 6=Saturday
    // But in our schedule: Saturday=Push, Sunday=Pull, Monday=Legs, Tuesday=Rest, etc.
    const programs = {
        0: 'Pull',    // Sunday
        1: 'Legs',    // Monday
        2: 'Rest',    // Tuesday
        3: 'Push',    // Wednesday
        4: 'Pull',    // Thursday
        5: 'Legs',    // Friday
        6: 'Push'     // Saturday
    };
    return programs[dayOfWeek];
}

// Event listener for exercise cards
document.querySelectorAll('.exercise').forEach(exercise => {
    exercise.addEventListener('click', function() {
        const name = this.querySelector('.exercise-name').textContent;
        console.log('Selected exercise:', name);
    });
});

// ============ EXPORT FUNCTIONS ============
// These can be called from console for testing
window.gymTools = {
    tracker: tracker,
    maxCalc: MaxWeightCalculator,
    getTodaysProgram: getCurrentDayProgram,
    getWeeklyReport: generateWeeklyReport,
    logExercise: (name, sets, reps, weight) => {
        tracker.logExercise(name, sets, reps, weight);
    },
    getTodaysWorkouts: () => tracker.getTodaysWorkouts(),
    getPPLProgram: (day) => pplProgram[day],
    getNutritionPlan: () => nutritionPlan,
    getTips: () => tips,
    getSchedule: () => scheduleData
};

console.log('Gym tools available at: window.gymTools');

// ============ DAILY REMINDER ============
function showDailyReminder() {
    const today = getCurrentDayProgram();
    const isRestDay = today === 'Rest';
    
    if (!isRestDay) {
        const program = pplProgram[today];
        console.log(`
        🔥 TODAY'S WORKOUT: ${today} - ${program.ar_name}
        ━━━━━━━━━━━━━━━━━━━━━━
        Exercises: ${program.exercises.length}
        ⏱️ Rest Time: 60–90 seconds between sets
        🔥 Push yourself but maintain proper form!
        `);
    } else {
        console.log('😴 Today is REST DAY - Recover well! 💪');
    }
}

// ============ LOGGER / TIMER / PROFILE UI ============
function initializeLoggerUI() {
    const form = document.getElementById('loggerForm');
    const exportBtn = document.getElementById('exportCsv');
    const nameInput = document.getElementById('exerciseName');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const exercise = document.getElementById('exerciseName').value.trim();
        const sets = parseInt(document.getElementById('sets').value, 10) || 0;
        const reps = document.getElementById('reps').value.trim();
        const weight = parseFloat(document.getElementById('weight').value) || 0;

        if (!exercise) return alert('ادخل اسم التمرين');

        tracker.logExercise(exercise, sets, reps, weight);
        alert('تم تسجيل التمرين');
        form.reset();
        renderProgressChart();
    });

    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            exportWorkoutsCSV();
        });
    }
}

function exportWorkoutsCSV() {
    const data = JSON.parse(localStorage.getItem('workouts')) || {};
    let csv = 'date,exercise,sets,reps,weight,timestamp\n';
    Object.keys(data).forEach(date => {
        data[date].forEach(row => {
            csv += `${date},"${row.exercise}",${row.sets},"${row.reps}",${row.weight},"${row.timestamp}"\n`;
        });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workouts.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

// ============ REST TIMER ============
let timerInterval = null;
let timerRemaining = 0;

function initializeTimer() {
    const startBtn = document.getElementById('startTimer');
    const stopBtn = document.getElementById('stopTimer');
    const display = document.getElementById('timerDisplay');

    function updateDisplay(sec) {
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        if (display) display.textContent = `${m}:${s}`;
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        if (timerInterval) clearInterval(timerInterval);
        timerRemaining = 60; // default 60s
        updateDisplay(timerRemaining);
        timerInterval = setInterval(() => {
            timerRemaining -= 1;
            if (timerRemaining <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                updateDisplay(0);
                alert('انتهت فترة الراحة');
                return;
            }
            updateDisplay(timerRemaining);
        }, 1000);
    });

    if (stopBtn) stopBtn.addEventListener('click', () => {
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = null;
        updateDisplay(0);
    });
}

// ============ PROFILE (localStorage) ============
function loadProfile() {
    const p = JSON.parse(localStorage.getItem('gym_profile') || 'null');
    if (!p) return;
    const profileName = document.getElementById('profileName');
    if (profileName) profileName.value = p.name || '';
}

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'saveProfile') {
        const name = document.getElementById('profileName').value.trim();
        localStorage.setItem('gym_profile', JSON.stringify({ name }));
        alert('تم حفظ الملف الشخصي');
    }
});

// ============ PROGRESS CHART (Chart.js) ============
function renderProgressChart() {
    const ctx = document.getElementById('progressChart');
    if (!ctx) return;
    const data = JSON.parse(localStorage.getItem('workouts')) || {};
    const labels = Object.keys(data).slice(-7).reverse();
    const counts = labels.map(d => (data[d] || []).length);

    // destroy existing chart instance if present
    if (window._progressChartInstance) {
        window._progressChartInstance.destroy();
    }

    window._progressChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels.length ? labels : ['no-data'],
            datasets: [{
                label: 'عدد التمارين',
                data: counts.length ? counts : [0],
                backgroundColor: 'rgba(0,255,0,0.4)',
                borderColor: 'rgba(0,255,0,1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true, precision: 0 } }
        }
    });
}

// ============ VIDEO MODAL & CONTACT FORM HANDLERS ============
function initializeVideoModal() {
    document.querySelectorAll('.video-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const src = btn.getAttribute('data-video');
            openVideo(src);
        });
    });

    const closeBtn = document.getElementById('closeVideo');
    const modal = document.getElementById('videoModal');
    if (closeBtn) closeBtn.addEventListener('click', closeVideo);
    if (modal) modal.addEventListener('click', (ev)=>{ if(ev.target===modal) closeVideo(); });
}

// ============ FIREBASE (optional) - paste your config below ==========
// To enable: create a Firebase project, enable Firestore + Authentication,
// then replace the empty object with your firebaseConfig and the SDK will initialize.
const firebaseConfig = {};

async function initializeFirebase() {
    if (!firebaseConfig || Object.keys(firebaseConfig).length === 0) return console.log('Firebase not configured. Paste your firebaseConfig in joo.js to enable sync.');

    // load firebase scripts dynamically
    if (!window.firebase) {
        await loadScript('https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/9.22.2/firebase-auth-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore-compat.js');
    }

    firebase.initializeApp(firebaseConfig);
    window._firestore = firebase.firestore();

    // sign in anonymously by default
    try {
        await firebase.auth().signInAnonymously();
        console.log('Signed in anonymously to Firebase');
    } catch (err) {
        console.warn('Firebase auth error', err);
    }

    firebase.auth().onAuthStateChanged(async (user) => {
        if (user) {
            window._firebaseUser = user;
            console.log('Firebase user:', user.uid);
            // sync local workouts to Firestore (once)
            await syncLocalWorkoutsToFirestore();
            // fetch and render workouts from Firestore
            fetchAndRenderWorkouts();
        } else {
            window._firebaseUser = null;
        }
    });

    // wire up connect/sign out buttons
    const connectBtn = document.getElementById('connectFirebase');
    const signOutBtn = document.getElementById('signOutFirebase');
    if (connectBtn) connectBtn.addEventListener('click', () => initializeFirebase());
    if (signOutBtn) signOutBtn.addEventListener('click', async () => { if (firebase.auth) await firebase.auth().signOut(); alert('Signed out'); });
}

// Register / Login with Email & Password
async function registerWithEmail() {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPassword').value;
    if (!email || !pass) return alert('ادخل البريد وكلمة المرور');
    try {
        await firebase.auth().createUserWithEmailAndPassword(email, pass);
        alert('تم التسجيل والدخول');
    } catch (err) { alert('خطأ في التسجيل: ' + err.message); }
}

async function loginWithEmail() {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPassword').value;
    if (!email || !pass) return alert('ادخل البريد وكلمة المرور');
    try {
        await firebase.auth().signInWithEmailAndPassword(email, pass);
        alert('تم تسجيل الدخول');
    } catch (err) { alert('خطأ في تسجيل الدخول: ' + err.message); }
}

// Fetch workouts from Firestore for the current user and render into sidebar
async function fetchAndRenderWorkouts() {
    const container = document.getElementById('firestoreWorkouts');
    if (!container || !window._firestore || !window._firebaseUser) return;
    container.innerHTML = '<em>تحميل التمارين...</em>';
    try {
        const doc = await window._firestore.collection('workouts').doc(window._firebaseUser.uid).get();
        if (!doc.exists) { container.innerHTML = '<p>لا توجد بيانات مزامنة بعد.</p>'; return; }
        const data = doc.data().workouts || {};
        const dates = Object.keys(data).sort().reverse();
        let html = '<h5>التمارين المتزامنة</h5>';
        dates.slice(0,7).forEach(d => {
            html += `<div class="fs-day"><strong>${d}</strong><ul>`;
            (data[d]||[]).forEach(e=> html += `<li>${e.exercise} • ${e.sets} x ${e.reps} • ${e.weight}kg</li>`);
            html += '</ul></div>';
        });
        container.innerHTML = html;
    } catch (err) { container.innerHTML = '<p>خطأ في جلب البيانات</p>'; console.warn(err); }
}

// Wire up register/login buttons after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('registerFirebase')?.addEventListener('click', registerWithEmail);
    document.getElementById('loginFirebase')?.addEventListener('click', loginWithEmail);
});

function loadScript(src) {
    return new Promise((res, rej) => {
        const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
}

async function syncLocalWorkoutsToFirestore() {
    if (!window._firestore || !window._firebaseUser) return;
    const uid = window._firebaseUser.uid;
    const data = JSON.parse(localStorage.getItem('workouts') || '{}');
    const batch = window._firestore.batch ? window._firestore.batch() : null;

    try {
        const col = window._firestore.collection('workouts').doc(uid);
        // simple strategy: overwrite user's workouts document
        await col.set({ syncedAt: new Date().toISOString(), workouts: data });
        console.log('Local workouts synced to Firestore');
    } catch (err) {
        console.warn('Failed syncing to Firestore', err);
    }
}

// expose a function to push a single workout entry to Firestore as well
async function pushWorkoutToFirestore(date, entry) {
    if (!window._firestore || !window._firebaseUser) return;
    try {
        const uid = window._firebaseUser.uid;
        const doc = window._firestore.collection('workouts').doc(uid);
        const snap = await doc.get();
        const data = snap.exists ? snap.data().workouts || {} : {};
        if (!data[date]) data[date] = [];
        data[date].push(entry);
        await doc.set({ syncedAt: new Date().toISOString(), workouts: data });
    } catch (err) {
        console.warn('pushWorkoutToFirestore error', err);
    }
}

// Hook tracker.logExercise to also push to Firestore when available
const _origLog = tracker.logExercise.bind(tracker);
tracker.logExercise = function(exerciseName, sets, reps, weight) {
    _origLog(exerciseName, sets, reps, weight);
    const today = new Date().toISOString().split('T')[0];
    const entry = { exercise: exerciseName, sets, reps, weight, timestamp: new Date().toLocaleTimeString() };
    if (window._firestore && window._firebaseUser) {
        pushWorkoutToFirestore(today, entry);
    }
};

// initialize firebase if user provided config
document.addEventListener('DOMContentLoaded', () => {
    initializeFirebase();
});

function openVideo(src) {
    const modal = document.getElementById('videoModal');
    const frame = document.getElementById('videoFrame');
    if (!modal || !frame) return;
    frame.src = src + '?rel=0&autoplay=1';
    modal.setAttribute('aria-hidden','false');
}

function closeVideo() {
    const modal = document.getElementById('videoModal');
    const frame = document.getElementById('videoFrame');
    if (!modal || !frame) return;
    frame.src = '';
    modal.setAttribute('aria-hidden','true');
}

// Contact form: submit via Formspree endpoint if configured, otherwise store locally
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        if (!name || !email || !message) return alert('املأ كل الحقول');

        // Default: save to localStorage as fallback
        const stored = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        stored.push({ name, email, message, time: new Date().toISOString() });
        localStorage.setItem('contact_messages', JSON.stringify(stored));

        // Try to send to Formspree if user configured endpoint in variable
        const FORMSPREE_ENDPOINT = '';
        if (FORMSPREE_ENDPOINT) {
            try {
                const res = await fetch(FORMSPREE_ENDPOINT, {
                    method: 'POST', headers: { 'Content-Type':'application/json' },
                    body: JSON.stringify({ name, email, message })
                });
                if (res.ok) alert('تم إرسال الرسالة');
                else alert('حدث خطأ أثناء إرسال الرسالة');
            } catch (err) {
                alert('تعذر إرسال الرسالة، تم حفظها محلياً');
            }
        } else {
            alert('تم حفظ الرسالة محلياً (لا توجد خدمة إرسال مُفعلة)');
        }

        form.reset();
    });
}

// Initialize video modal and contact form on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeVideoModal();
    initializeContactForm();
});
