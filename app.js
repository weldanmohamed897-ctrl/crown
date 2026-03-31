/**
 * Casa Dental - Complete Patient Application
 * Professional Dental Clinic Management System
 */

// ==================== PUSHER CONFIGURATION ====================
// ملاحظة: يجب وضع المفاتيح الخاصة بك من موقع Pusher.com
const PUSHER_KEY = 'YOUR_APP_KEY';
const PUSHER_CLUSTER = 'YOUR_CLUSTER';

const pusher = new Pusher(PUSHER_KEY, {
    cluster: PUSHER_CLUSTER,
    encrypted: true
});

const consultChannel = pusher.subscribe('casa-dental-consultations');

// ==================== TRANSLATIONS ====================
const translations = {
    en: {
        'brand-tagline': 'Premium Dental Care',
        'login': 'Login',
        'register': 'Register',
        'email-label': 'Email',
        'password-label': 'Password',
        'login-btn': 'Login',
        'no-account': "Don't have an account? <span data-tab='register' class='link'>Register</span>",
        'full-name': 'Full Name',
        'phone-label': 'Phone Number',
        'age-label': 'Age',
        'gender-label': 'Gender',
        'select-gender': 'Select Gender',
        'male': 'Male',
        'female': 'Female',
        'hear-about': 'How did you hear about us?',
        'via-whatsapp': 'WhatsApp',
        'via-instagram': 'Instagram',
        'via-friend': 'Friend',
        'via-ad': 'Advertisement',
        'via-google': 'Google Search',
        'via-other': 'Other',
        'register-btn': 'Create Account',
        'have-account': 'Already have an account? <span data-tab="login" class="link">Login</span>',
        'nav-home': 'Home',
        'nav-appointments': 'Appointments',
        'nav-profile': 'My Profile',
        'nav-history': 'History',
        'nav-loyalty': 'Rewards',
        'nav-about': 'About Us',
        'nav-contact': 'Contact',
        'nav-reviews': 'Reviews',
        'nav-admin': 'Admin Panel',
        'nav-logout': 'Logout',
        'next-appointment': 'Next Appointment',
        'quick-actions': 'Quick Actions',
        'action-emergency': 'Emergency',
        'action-consult': 'Online Consult',
        'action-instructions': 'Instructions',
        'action-treatments': 'Treatments',
        'action-tips': 'Tips',
        'action-gallery': 'Gallery',
        'book-now': 'Book Now',
        'spin-title': 'Spin & Win!',
        'spin-desc': 'Try your luck and win amazing rewards',
        'spin-now': 'Spin Now',
        'appointments-title': 'My Appointments',
        'upcoming': 'Upcoming',
        'past': 'Past',
        'no-appointments': 'No appointments yet',
        'book-first': 'Book Your First Appointment',
        'profile-title': 'My Profile',
        'visits': 'Visits',
        'points': 'Points',
        'referrals': 'Referrals',
        'personal-info': 'Personal Information',
        'medical-history': 'Medical History',
        'no-medical-history': 'No medical history recorded yet.',
        'edit-history': 'Edit History',
        'insurance-info': 'Insurance Information',
        'no-insurance': 'No insurance on file',
        'history-title': 'Visit History',
        'no-history': 'No visit history yet',
        'loyalty-title': 'Rewards & Loyalty',
        'loyalty-points': 'Loyalty Points',
        'tier-bronze': 'Bronze',
        'tier-silver': 'Silver',
        'tier-gold': 'Gold',
        'points-visit': 'Points per visit:',
        'points-referral': 'Points per referral:',
        'points-birthday': 'Birthday bonus:',
        'spin-wheel-title': 'Lucky Spin Wheel',
        'spin-button': 'SPIN',
        'spin-info': 'Spin once daily for a chance to win discounts, free sessions, and bonus points!',
        'spins-left': 'Spins left today:',
        'available-rewards': 'Available Rewards',
        'about-title': 'About Casa Dental',
        'clinic-location': 'Clinic Location',
        'contact-info': 'Contact Information',
        'working-hours': 'Working Hours: Sat-Thu 10AM-9PM',
        'meet-team': 'Meet Our Team',
        'clinic-gallery': 'Clinic Gallery',
        'contact-title': 'Contact Us',
        'subject-label': 'Subject',
        'select-subject': 'Select Subject',
        'general-inquiry': 'General Inquiry',
        'appointment-inquiry': 'Appointment Inquiry',
        'complaint': 'Complaint',
        'feedback': 'Feedback',
        'other': 'Other',
        'message-label': 'Message',
        'send-message': 'Send Message',
        'contact-whatsapp': 'Chat on WhatsApp',
        'contact-call': 'Call Us',
        'reviews-title': 'Patient Reviews',
        'write-review': 'Write a Review',
        'no-reviews': 'No reviews yet. Be the first!',
        'book-appointment-title': 'Book Appointment',
        'appointment-type': 'Appointment Type',
        'select-type': 'Select Type',
        'type-cleaning': 'Cleaning',
        'type-consultation': 'Consultation',
        'type-implant': 'Implant',
        'type-orthodontics': 'Orthodontics',
        'type-whitening': 'Whitening',
        'type-emergency': 'Emergency',
        'type-root-canal': 'Root Canal',
        'type-extraction': 'Extraction',
        'type-crown': 'Crown/Bridge',
        'type-filling': 'Filling',
        'select-doctor': 'Select Doctor',
        'any-doctor': 'Any Available Doctor',
        'preferred-date': 'Preferred Date',
        'preferred-time': 'Preferred Time',
        'select-time': 'Select Time',
        'chief-complaint': 'Chief Complaint / Reason',
        'upload-image': 'Upload Image (Optional)',
        'has-insurance': 'Do you have health insurance?',
        'no': 'No',
        'yes': 'Yes',
        'upload-insurance-card': 'Upload Insurance Card Image',
        'confirm-booking': 'Confirm Booking',
        'cancel': 'Cancel',
        'emergency-title': 'Emergency Booking',
        'emergency-alert': 'For severe emergencies, please call us directly at +20 103 002 0207',
        'emergency-type': 'Emergency Type',
        'select-emergency': 'Select Emergency',
        'severe-pain': 'Severe Pain',
        'broken-tooth': 'Broken Tooth',
        'knocked-out': 'Knocked Out Tooth',
        'bleeding': 'Excessive Bleeding',
        'swelling': 'Severe Swelling',
        'describe-emergency': 'Describe Your Emergency',
        'upload-emergency-image': 'Upload Photo',
        'preferred-time-emergency': 'When do you need to be seen?',
        'right-now': 'Right Now',
        'today': 'Today',
        'tomorrow': 'Tomorrow',
        'send-emergency': 'Send Emergency Request',
        'consult-title': 'Online Consultation',
        'consult-welcome': 'Welcome to online consultation. Our doctors will respond shortly.',
        'instructions-title': 'Post-Procedure Instructions',
        'treatments-title': 'Our Treatments',
        'tips-title': 'Dental Care Tips',
        'gallery-title': 'Gallery',
        'spin-win-title': 'Spin & Win!',
        'write-review-title': 'Write a Review',
        'rating-label': 'Your Rating',
        'review-text': 'Your Review',
        'submit-review': 'Submit Review',
        'edit-history-title': 'Edit Medical History',
        'medical-history-label': 'Medical & Dental History',
        'save': 'Save',
        'notifications-title': 'Notifications',
        'no-notifications': 'No notifications',
        'admin-title': 'Admin Dashboard',
        'admin-users': 'Users',
        'admin-doctors': 'Doctors',
        'admin-appointments': 'Appointments',
        'admin-content': 'Content',
        'admin-rewards': 'Rewards',
        'admin-reviews': 'Reviews',
        'admin-logs': 'Logs',
        'all-users': 'All Users',
        'name': 'Name',
        'email': 'Email',
        'role': 'Role',
        'actions': 'Actions',
        'add-admin': 'Add Admin',
        'role-admin': 'Full Admin',
        'role-manager': 'Manager',
        'role-receptionist': 'Receptionist',
        'add': 'Add',
        'manage-doctors': 'Manage Doctors',
        'all-appointments': 'All Appointments',
        'patient': 'Patient',
        'type': 'Type',
        'doctor': 'Doctor',
        'date': 'Date',
        'time': 'Time',
        'status': 'Status',
        'instructions-content': 'Instructions Content',
        'treatments-content': 'Treatments Content',
        'tips-content': 'Tips Content',
        'spin-prizes': 'Spin Wheel Prizes',
        'discount': 'Discount',
        'free-session': 'Free Session',
        'try-again': 'Try Again',
        'redeem-rewards': 'Redeemable Rewards',
        'manage-reviews': 'Manage Reviews',
        'activity-logs': 'Activity Logs',
        'welcome-back': 'Welcome back',
        'via-facebook': 'Facebook',
        'tap-upload': 'Tap to upload',
        'complaint-pain': 'Pain',
        'complaint-cavity': 'Cavity',
        'complaint-ortho': 'Orthodontics',
        'complaint-whitening': 'Whitening',
        'complaint-implant': 'Implant',
        'complaint-checkup': 'Checkup',
        'complaint-other': 'Other',
        'complaint-image': 'Upload image for complaint',
        'payment-method': 'Payment Method',
        'pay-clinic': 'Cash at Clinic',
        'pay-online': 'Online Payment',
        'about-hero-text': 'Where your smile meets excellence',
        'photos': 'Photos',
        'gallery-content': 'Gallery Images',
        'admin-consult': 'Consults',
        'admin-settings': 'Settings',
        'consult-requests': 'Consultation Requests',
        'clinic-settings': 'Clinic Settings',
        'working-hours-start': 'Working Hours Start',
        'working-hours-end': 'Working Hours End',
        'whatsapp-number': 'WhatsApp Number',
        'clinic-address': 'Clinic Address',
        'instagram-url': 'Instagram URL',
        'facebook-url': 'Facebook URL',
        'save-settings': 'Save Settings',
        'role-doctor': 'Doctor',
        'no-reviews-count': 'No reviews yet'
    },
    ar: {
        'brand-tagline': 'رعاية أسنان فاخرة',
        'login': 'تسجيل الدخول',
        'register': 'إنشاء حساب',
        'email-label': 'البريد الإلكتروني',
        'password-label': 'كلمة المرور',
        'login-btn': 'دخول',
        'no-account': 'ليس لديك حساب؟ <span data-tab="register" class="link">سجل الآن</span>',
        'full-name': 'الاسم الكامل',
        'phone-label': 'رقم الهاتف',
        'age-label': 'العمر',
        'gender-label': 'الجنس',
        'select-gender': 'اختر الجنس',
        'male': 'ذكر',
        'female': 'أنثى',
        'hear-about': 'كيف سمعت عنا؟',
        'via-whatsapp': 'واتساب',
        'via-instagram': 'إنستغرام',
        'via-friend': 'صديق',
        'via-ad': 'إعلان',
        'via-google': 'بحث جوجل',
        'via-other': 'أخرى',
        'register-btn': 'إنشاء حساب',
        'have-account': 'لديك حساب بالفعل؟ <span data-tab="login" class="link">تسجيل الدخول</span>',
        'nav-home': 'الرئيسية',
        'nav-appointments': 'المواعيد',
        'nav-profile': 'حسابي',
        'nav-history': 'السجل',
        'nav-loyalty': 'المكافآت',
        'nav-about': 'من نحن',
        'nav-contact': 'اتصل بنا',
        'nav-reviews': 'التقييمات',
        'nav-admin': 'لوحة الإدارة',
        'nav-logout': 'خروج',
        'next-appointment': 'الموعد القادم',
        'quick-actions': 'إجراءات سريعة',
        'action-emergency': 'طوارئ',
        'action-consult': 'استشارة أونلاين',
        'action-instructions': 'التعليمات',
        'action-treatments': 'العلاجات',
        'action-tips': 'نصائح',
        'action-gallery': 'المعرض',
        'book-now': 'احجز الآن',
        'spin-title': 'العب واربح!',
        'spin-desc': 'جرب حظك واربح جوائز مذهلة',
        'spin-now': 'العب الآن',
        'appointments-title': 'مواعيدي',
        'upcoming': 'القادمة',
        'past': 'السابقة',
        'no-appointments': 'لا توجد مواعيد بعد',
        'book-first': 'احجز أول موعد',
        'profile-title': 'حسابي',
        'visits': 'الزيارات',
        'points': 'النقاط',
        'referrals': 'الإحالات',
        'personal-info': 'المعلومات الشخصية',
        'medical-history': 'السجل الطبي',
        'no-medical-history': 'لا يوجد سجل طبي مسجل بعد.',
        'edit-history': 'تعديل السجل',
        'insurance-info': 'معلومات التأمين',
        'no-insurance': 'لا يوجد تأمين محفوظ',
        'history-title': 'سجل الزيارات',
        'no-history': 'لا يوجد سجل زيارات بعد',
        'loyalty-title': 'المكافآت والولاء',
        'loyalty-points': 'نقاط الولاء',
        'tier-bronze': 'برونزي',
        'tier-silver': 'فضي',
        'tier-gold': 'ذهبي',
        'points-visit': 'نقاط لكل زيارة:',
        'points-referral': 'نقاط لكل إحالة:',
        'points-birthday': 'بونص عيد الميلاد:',
        'spin-wheel-title': 'عجلة الحظ',
        'spin-button': 'دور',
        'spin-info': 'العب مرة يومياً لفرصة ربح خصومات، جلسات مجانية، ونقاط إضافية!',
        'spins-left': 'المحاولات المتبقية اليوم:',
        'available-rewards': 'المكافآت المتاحة',
        'about-title': 'عن كازا دنتال',
        'clinic-location': 'موقع العيادة',
        'contact-info': 'معلومات الاتصال',
        'working-hours': 'ساعات العمل: السبت-الخميس 10ص-9م',
        'meet-team': 'فريقنا',
        'clinic-gallery': 'معرض العيادة',
        'contact-title': 'اتصل بنا',
        'subject-label': 'الموضوع',
        'select-subject': 'اختر الموضوع',
        'general-inquiry': 'استفسار عام',
        'appointment-inquiry': 'استفسار عن موعد',
        'complaint': 'شكوى',
        'feedback': 'ملاحظات',
        'other': 'أخرى',
        'message-label': 'الرسالة',
        'send-message': 'إرسال الرسالة',
        'contact-whatsapp': 'تواصل عبر واتساب',
        'contact-call': 'اتصل بنا',
        'reviews-title': 'تقييمات المرضى',
        'write-review': 'اكتب تقييم',
        'no-reviews': 'لا توجد تقييمات بعد. كن الأول!',
        'book-appointment-title': 'حجز موعد',
        'appointment-type': 'نوع الموعد',
        'select-type': 'اختر النوع',
        'type-cleaning': 'تنظيف',
        'type-consultation': 'كشف',
        'type-implant': 'زراعة',
        'type-orthodontics': 'تقويم',
        'type-whitening': 'تبييض',
        'type-emergency': 'طوارئ',
        'type-root-canal': 'عصب',
        'type-extraction': 'خلع',
        'type-crown': 'تركيبات',
        'type-filling': 'حشو',
        'select-doctor': 'اختر الدكتور',
        'any-doctor': 'أي دكتور متاح',
        'preferred-date': 'التاريخ المفضل',
        'preferred-time': 'الوقت المفضل',
        'select-time': 'اختر الوقت',
        'chief-complaint': 'الشكوى الرئيسية / السبب',
        'upload-image': 'رفع صورة (اختياري)',
        'has-insurance': 'هل لديك تأمين صحي؟',
        'no': 'لا',
        'yes': 'نعم',
        'upload-insurance-card': 'رفع صورة بطاقة التأمين',
        'confirm-booking': 'تأكيد الحجز',
        'cancel': 'إلغاء',
        'emergency-title': 'حجز طوارئ',
        'emergency-alert': 'للحالات الطارئة الشديدة، يرجى الاتصال بنا مباشرة على +20 103 002 0207',
        'emergency-type': 'نوع الطوارئ',
        'select-emergency': 'اختر الطوارئ',
        'severe-pain': 'ألم شديد',
        'broken-tooth': 'سن مكسور',
        'knocked-out': 'سن مخلوع',
        'bleeding': 'نزيف حاد',
        'swelling': 'تورم شديد',
        'describe-emergency': 'وصف الحالة الطارئة',
        'upload-emergency-image': 'رفع صورة',
        'preferred-time-emergency': 'متى تريد أن تُكشف؟',
        'right-now': 'الآن',
        'today': 'اليوم',
        'tomorrow': 'بكرة',
        'send-emergency': 'إرسال طلب الطوارئ',
        'consult-title': 'استشارة أونلاين',
        'consult-welcome': 'مرحباً بك في الاستشارة الأونلاين. سيقوم دكاترتنا بالرد قريباً.',
        'instructions-title': 'تعليمات ما بعد الإجراء',
        'treatments-title': 'علاجاتنا',
        'tips-title': 'نصائح العناية بالأسنان',
        'gallery-title': 'المعرض',
        'spin-win-title': 'العب واربح!',
        'write-review-title': 'اكتب تقييم',
        'rating-label': 'تقييمك',
        'review-text': 'التقييم',
        'submit-review': 'إرسال التقييم',
        'edit-history-title': 'تعديل السجل الطبي',
        'medical-history-label': 'السجل الطبي والأسناني',
        'save': 'حفظ',
        'notifications-title': 'الإشعارات',
        'no-notifications': 'لا توجد إشعارات',
        'admin-title': 'لوحة الإدارة',
        'admin-users': 'المستخدمين',
        'admin-doctors': 'الدكاترة',
        'admin-appointments': 'المواعيد',
        'admin-content': 'المحتوى',
        'admin-rewards': 'المكافآت',
        'admin-reviews': 'التقييمات',
        'admin-logs': 'السجلات',
        'all-users': 'كل المستخدمين',
        'name': 'الاسم',
        'email': 'البريد',
        'role': 'الصلاحية',
        'actions': 'الإجراءات',
        'add-admin': 'إضافة مسؤول',
        'role-admin': 'مسؤول كامل',
        'role-manager': 'مدير',
        'role-receptionist': 'استقبال',
        'add': 'إضافة',
        'manage-doctors': 'إدارة الدكاترة',
        'all-appointments': 'كل المواعيد',
        'patient': 'المريض',
        'type': 'النوع',
        'doctor': 'الدكتور',
        'date': 'التاريخ',
        'time': 'الوقت',
        'status': 'الحالة',
        'instructions-content': 'محتوى التعليمات',
        'treatments-content': 'محتوى العلاجات',
        'tips-content': 'محتوى النصائح',
        'spin-prizes': 'جوائز العجلة',
        'discount': 'خصم',
        'free-session': 'جلسة مجانية',
        'try-again': 'جرب تاني',
        'redeem-rewards': 'المكافآت القابلة للاستبدال',
        'manage-reviews': 'إدارة التقييمات',
        'activity-logs': 'سجل النشاطات',
        'welcome-back': 'مرحباً بعودتك',
        'via-facebook': 'فيسبوك',
        'tap-upload': 'اضغط للرفع',
        'complaint-pain': 'ألم',
        'complaint-cavity': 'تسوس',
        'complaint-ortho': 'تقويم',
        'complaint-whitening': 'تبييض',
        'complaint-implant': 'زراعة',
        'complaint-checkup': 'فحص',
        'complaint-other': 'أخرى',
        'complaint-image': 'رفع صورة للشكوى',
        'payment-method': 'طريقة الدفع',
        'pay-clinic': 'كاش في العيادة',
        'pay-online': 'دفع أونلاين',
        'about-hero-text': 'حيث يلتقي ابتسامتك بالتميز',
        'photos': 'الصور',
        'gallery-content': 'صور المعرض',
        'admin-consult': 'الاستشارات',
        'admin-settings': 'الإعدادات',
        'consult-requests': 'طلبات الاستشارة',
        'clinic-settings': 'إعدادات العيادة',
        'working-hours-start': 'بداية ساعات العمل',
        'working-hours-end': 'نهاية ساعات العمل',
        'whatsapp-number': 'رقم واتساب',
        'clinic-address': 'عنوان العيادة',
        'instagram-url': 'رابط إنستغرام',
        'facebook-url': 'رابط فيسبوك',
        'save-settings': 'حفظ الإعدادات',
        'role-doctor': 'دكتور',
        'no-reviews-count': 'لا توجد تقييمات بعد'
    }
};

// ==================== DEFAULT DATA ====================
// تم إفراغ البيانات الافتراضية لتبدأ العيادة ببياناتها الخاصة عبر لوحة الأدمن
const defaultDoctors = [];
const defaultInstructions = [];
const defaultTreatments = [];
const defaultTips = [];
const defaultPrizes = [];
const defaultRewards = [];
const defaultGallery = [];

// ==================== APP STATE ====================
let appState = {
    currentUser: null,
    users: [],
    doctors: [...defaultDoctors],
    appointments: [],
    reviews: [],
    notifications: [],
    instructions: [...defaultInstructions],
    treatments: [...defaultTreatments],
    tips: [...defaultTips],
    prizes: [...defaultPrizes],
    rewards: [...defaultRewards],
    gallery: [...defaultGallery],
    consultations: [],
    activityLogs: [],
    currentLang: localStorage.getItem('casa_lang') || 'en',
    currentTheme: localStorage.getItem('casa_theme') || 'dark'
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    applyLanguage();
    applyTheme();
    setupEventListeners();
    initPusher();
    checkAuthState();
});

function loadState() {
    const saved = localStorage.getItem('casa_state');
    if (saved) {
        const parsed = JSON.parse(saved);
        appState = { ...appState, ...parsed };
    }
}

function saveState() {
    localStorage.setItem('casa_state', JSON.stringify(appState));
}

function checkAuthState() {
    const savedUser = localStorage.getItem('casa_current_user');
    if (savedUser) {
        appState.currentUser = JSON.parse(savedUser);
        showMainApp();
    } else {
        showAuthScreen();
    }
}

function initPusher() {
    // استقبال الرسائل الفورية للأطباء والأدمن
    consultChannel.bind('new-message', function (data) {
        if (appState.currentUser && (appState.currentUser.role === 'admin' || appState.currentUser.role === 'doctor')) {
            addNotification(`New message from ${data.userName}: ${data.message}`, 'consult');
            if (typeof renderAdminConsults === 'function') renderAdminConsults();

            // إظهار تنبيه مرئي للأدمن/الدكتور
            showToast(`New Inquiry: ${data.userName}`, 'info');
        }
    });
}

// ==================== AUTHENTICATION ====================
function setupEventListeners() {
    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab));
    });

    document.querySelectorAll('.auth-footer .link').forEach(link => {
        link.addEventListener('click', () => switchAuthTab(link.dataset.tab));
    });

    // Login form
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);

    // Theme and language toggles
    document.getElementById('lang-toggle-auth').addEventListener('click', toggleLanguage);
    document.getElementById('theme-toggle-auth').addEventListener('click', toggleTheme);
    document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Menu
    document.getElementById('menu-toggle').addEventListener('click', openMenu);
    document.getElementById('close-menu').addEventListener('click', closeMenu);
    document.getElementById('menu-overlay').addEventListener('click', closeMenu);

    // Navigation
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage(item.dataset.page);
            closeMenu();
        });
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', handleLogout);

    // Admin link
    document.getElementById('admin-link').addEventListener('click', (e) => {
        e.preventDefault();
        openModal('admin-modal');
        renderAdminPanel();
    });

    // Book now buttons
    document.getElementById('book-now-btn').addEventListener('click', () => openBookingModal());
    document.getElementById('book-first-btn')?.addEventListener('click', () => openBookingModal());

    // Quick actions
    document.querySelectorAll('.action-card').forEach(card => {
        card.addEventListener('click', () => handleQuickAction(card.dataset.action));
    });

    // Spin buttons
    document.getElementById('spin-btn').addEventListener('click', () => openModal('spin-modal'));
    document.getElementById('wheel-spin-btn').addEventListener('click', spinWheel);
    document.getElementById('spin-modal-btn').addEventListener('click', spinModalWheel);

    // Booking form
    document.getElementById('book-form').addEventListener('submit', handleBooking);
    document.getElementById('book-insurance').addEventListener('change', (e) => {
        document.getElementById('insurance-upload-group').style.display = e.target.value === 'yes' ? 'block' : 'none';
    });

    // Emergency form
    document.getElementById('emergency-form').addEventListener('submit', handleEmergency);

    // Contact form
    document.getElementById('contact-form').addEventListener('submit', handleContact);

    // Review form
    document.getElementById('write-review-btn').addEventListener('click', () => openModal('review-modal'));
    document.getElementById('review-form').addEventListener('submit', handleReviewSubmit);

    // Star rating
    document.querySelectorAll('#star-rating .star').forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            document.getElementById('review-rating').value = rating;
            document.querySelectorAll('#star-rating .star').forEach((s, i) => {
                s.classList.toggle('active', i < rating);
            });
        });
    });

    // Medical history edit
    document.getElementById('edit-history-btn').addEventListener('click', () => {
        document.getElementById('edit-history-text').value = appState.currentUser?.medicalHistory || '';
        openModal('history-edit-modal');
    });
    document.getElementById('history-edit-form').addEventListener('submit', handleHistoryEdit);

    // Notifications
    document.getElementById('notifications-btn').addEventListener('click', () => {
        renderNotifications();
        openModal('notifications-modal');
    });

    // Consultation
    document.getElementById('consult-send-btn').addEventListener('click', sendConsultMessage);
    document.getElementById('consult-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendConsultMessage();
    });

    // Close modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        });
    });

    // Modal overlay click to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    });

    // Appointments tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAppointments(btn.dataset.tab);
        });
    });

    // Admin tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.admin-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('admin-' + tab.dataset.tab).classList.add('active');
        });
    });

    // Admin forms
    document.getElementById('add-admin-form').addEventListener('submit', handleAddAdmin);
    document.getElementById('add-doctor-form').addEventListener('submit', handleAddDoctor);
    document.getElementById('add-instruction-form').addEventListener('submit', handleAddInstruction);
    document.getElementById('add-treatment-form').addEventListener('submit', handleAddTreatment);
    document.getElementById('add-tip-form').addEventListener('submit', handleAddTip);
    document.getElementById('add-prize-form').addEventListener('submit', handleAddPrize);
    document.getElementById('add-reward-form').addEventListener('submit', handleAddReward);

    // Set minimum date for booking
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('book-date').min = today;
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.auth-tab[data-tab="${tab}"]`).classList.add('active');
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.getElementById(tab + '-form').classList.add('active');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Check for admin login
    // تم تحديث الدخول للأدمن بناءً على طلبك
    if ((email === 'admin@casadental.com' || email === '01030020207') && password === 'Hossam123') {
        const adminUser = {
            id: 'admin',
            name: 'Hossam (Admin)',
            email: 'admin@casadental.com',
            phone: '01030020207',
            role: 'admin',
            age: 30,
            gender: 'male',
            points: 0,
            referrals: 0,
            medicalHistory: '',
            insurance: null
        };
        appState.currentUser = adminUser;
        localStorage.setItem('casa_current_user', JSON.stringify(adminUser));
        addLog('Admin logged in', adminUser.name);
        showMainApp();
        showToast('Welcome back, Admin!', 'success');
        return;
    }

    // Check regular users
    const user = appState.users.find(u => (u.email === email || u.phone === email) && u.password === password);
    if (user) {
        appState.currentUser = user;
        localStorage.setItem('casa_current_user', JSON.stringify(user));
        addLog('User logged in', user.name);
        showMainApp();
        showToast('Welcome back, ' + user.name + '!', 'success');
    } else {
        showToast('Invalid credentials. Please try again.', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const newUser = {
        id: 'u' + Date.now(),
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        phone: document.getElementById('reg-phone').value,
        password: document.getElementById('reg-password').value,
        age: parseInt(document.getElementById('reg-age').value),
        gender: document.getElementById('reg-gender').value,
        hearAbout: document.getElementById('reg-hear').value,
        role: 'user',
        points: 0,
        referrals: 0,
        medicalHistory: '',
        insurance: null,
        visits: 0,
        createdAt: new Date().toISOString()
    };

    // Check if email already exists
    if (appState.users.find(u => u.email === newUser.email)) {
        showToast('Email already registered.', 'error');
        return;
    }

    appState.users.push(newUser);
    appState.currentUser = newUser;
    localStorage.setItem('casa_current_user', JSON.stringify(newUser));
    saveState();
    addLog('New user registered', newUser.name);

    // Award welcome points
    newUser.points += 50;
    addNotification('Welcome to Casa Dental! You received 50 bonus points.', 'system');

    showMainApp();
    showToast('Welcome to Casa Dental, ' + newUser.name + '!', 'success');
}

function handleLogout() {
    appState.currentUser = null;
    localStorage.removeItem('casa_current_user');
    showAuthScreen();
    showToast('Logged out successfully', 'success');
}

function showAuthScreen() {
    document.getElementById('auth-screen').classList.add('active');
    document.getElementById('main-app').classList.remove('active');
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
}

function showMainApp() {
    document.getElementById('auth-screen').classList.remove('active');
    document.getElementById('main-app').classList.add('active');
    updateUI();
    navigateToPage('home');

    // Show admin link for admin users
    document.getElementById('admin-link').style.display =
        appState.currentUser?.role === 'admin' ? 'flex' : 'none';
}

// ==================== NAVIGATION ====================
function navigateToPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + page)?.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');

    // Render page-specific content
    switch (page) {
        case 'home':
            renderHomePage();
            break;
        case 'appointments':
            renderAppointments('upcoming');
            break;
        case 'profile':
            renderProfile();
            break;
        case 'history':
            renderHistory();
            break;
        case 'loyalty':
            renderLoyalty();
            break;
        case 'about':
            renderAbout();
            break;
        case 'reviews':
            renderReviews();
            break;
    }
}

function updateUI() {
    const user = appState.currentUser;
    if (!user) return;

    // Update user initials
    const initial = user.name.charAt(0).toUpperCase();
    document.getElementById('user-initial').textContent = initial;
    document.getElementById('menu-user-initial').textContent = initial;
    document.getElementById('profile-initial').textContent = initial;

    // Update user info in menu
    document.getElementById('menu-user-name').textContent = user.name;
    document.getElementById('menu-user-email').textContent = user.email;
}

// ==================== HOME PAGE ====================
function renderHomePage() {
    const user = appState.currentUser;
    if (!user) return;

    // Welcome banner
    const nameEl = document.getElementById('welcome-name');
    const pointsEl = document.getElementById('home-points');
    if (nameEl) nameEl.textContent = user.name;
    if (pointsEl) pointsEl.textContent = user.points || 0;

    // Next appointment
    const upcoming = appState.appointments.filter(a =>
        a.userId === appState.currentUser?.id && new Date(a.date + ' ' + a.time) > new Date()
    ).sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));

    const nextCard = document.getElementById('next-appointment-card');
    if (upcoming.length > 0) {
        nextCard.style.display = 'block';
        const next = upcoming[0];
        const date = new Date(next.date);
        document.getElementById('next-appointment-body').innerHTML = `
            <strong>${getAppointmentTypeName(next.type)}</strong>
            <span>${date.toLocaleDateString(appState.currentLang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <span> | ${next.time}</span>
            ${next.doctor ? '<br><small>With ' + getDoctorName(next.doctor) + '</small>' : ''}
        `;
    } else {
        nextCard.style.display = 'none';
    }

    // Populate doctor select in booking modal
    populateDoctorSelect();
}

function populateDoctorSelect() {
    const select = document.getElementById('book-doctor');
    select.innerHTML = '<option value="" data-i18n="any-doctor">Any Available Doctor</option>';
    appState.doctors.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = d.name + ' - ' + d.specialty;
        select.appendChild(option);
    });
}

function getAppointmentTypeName(type) {
    const types = appState.currentLang === 'ar' ? {
        'cleaning': 'تنظيف', 'consultation': 'كشف', 'implant': 'زراعة',
        'orthodontics': 'تقويم', 'whitening': 'تبييض', 'emergency': 'طوارئ',
        'root-canal': 'عصب', 'extraction': 'خلع', 'crown': 'تركيبات', 'filling': 'حشو'
    } : {
        'cleaning': 'Cleaning', 'consultation': 'Consultation', 'implant': 'Implant',
        'orthodontics': 'Orthodontics', 'whitening': 'Whitening', 'emergency': 'Emergency',
        'root-canal': 'Root Canal', 'extraction': 'Extraction', 'crown': 'Crown/Bridge', 'filling': 'Filling'
    };
    return types[type] || type;
}

function getDoctorName(doctorId) {
    const doctor = appState.doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : 'Any Doctor';
}

// ==================== QUICK ACTIONS ====================
function handleQuickAction(action) {
    switch (action) {
        case 'emergency':
            openModal('emergency-modal');
            break;
        case 'online-consult':
            openModal('consult-modal');
            break;
        case 'instructions':
            renderInstructions();
            openModal('instructions-modal');
            break;
        case 'treatments':
            renderTreatments();
            openModal('treatments-modal');
            break;
        case 'tips':
            renderTips();
            openModal('tips-modal');
            break;
        case 'gallery':
            renderGallery();
            openModal('gallery-modal');
            break;
    }
}

// ==================== APPOINTMENTS ====================
function renderAppointments(filter) {
    const list = document.getElementById('appointments-list');
    const empty = document.getElementById('appointments-empty');
    const now = new Date();

    let appointments = appState.appointments.filter(a => a.userId === appState.currentUser?.id);

    if (filter === 'upcoming') {
        appointments = appointments.filter(a => new Date(a.date + ' ' + a.time) >= now);
    } else {
        appointments = appointments.filter(a => new Date(a.date + ' ' + a.time) < now);
    }

    appointments.sort((a, b) => new Date(b.date + ' ' + b.time) - new Date(a.date + ' ' + a.time));

    if (appointments.length === 0) {
        list.innerHTML = '';
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    list.innerHTML = appointments.map(a => {
        const date = new Date(a.date);
        const statusClass = 'status-' + (a.status || 'pending');
        return `
            <div class="appointment-card">
                <div class="appointment-date">
                    <span class="day">${date.getDate()}</span>
                    <span class="month">${date.toLocaleString(appState.currentLang === 'ar' ? 'ar-EG' : 'en-US', { month: 'short' })}</span>
                </div>
                <div class="appointment-details">
                    <h4>${getAppointmentTypeName(a.type)}</h4>
                    <p>${a.time} | ${a.doctor ? getDoctorName(a.doctor) : 'Any Doctor'}</p>
                    ${a.complaint ? '<p style="font-size:0.8rem; color:var(--text-muted);">' + a.complaint.substring(0, 50) + '...</p>' : ''}
                </div>
                <span class="appointment-status ${statusClass}">${a.status || 'Pending'}</span>
            </div>
        `;
    }).join('');
}

function openBookingModal() {
    document.getElementById('book-form').reset();
    populateDoctorSelect();
    openModal('book-modal');
}

function handleBooking(e) {
    e.preventDefault();
    const dateVal = document.getElementById('book-date').value;
    const timeVal = document.getElementById('book-time').value;

    // التحقق من منع التداخل (Collision Detection)
    const isAlreadyBooked = appState.appointments.some(apt =>
        apt.date === dateVal &&
        apt.time === timeVal &&
        apt.status !== 'cancelled'
    );

    if (isAlreadyBooked) {
        showToast(appState.currentLang === 'ar' ? 'عفواً، هذا الموعد محجوز مسبقاً. اختر وقتاً آخر.' : 'Sorry, this time slot is already booked. Please choose another.', 'error');
        return;
    }

    const appointment = {
        id: 'a' + Date.now(),
        userId: appState.currentUser.id,
        type: document.getElementById('book-type').value,
        doctor: document.getElementById('book-doctor').value || null,
        date: dateVal,
        time: timeVal,
        complaint: document.getElementById('book-complaint').value,
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };

    appState.appointments.push(appointment);

    // Award points
    appState.currentUser.points += 50;

    saveState();
    addLog('Appointment booked', appState.currentUser.name);
    addNotification('Appointment booked successfully! ' + getAppointmentTypeName(appointment.type) + ' on ' + appointment.date, 'appointment');

    closeModal('book-modal');
    showToast('Appointment booked successfully! +50 points', 'success');
    renderHomePage();
}

// ==================== EMERGENCY ====================
function handleEmergency(e) {
    e.preventDefault();
    const emergency = {
        id: 'em' + Date.now(),
        userId: appState.currentUser.id,
        type: document.getElementById('emergency-type').value,
        description: document.getElementById('emergency-desc').value,
        urgency: document.getElementById('emergency-urgency').value,
        status: 'urgent',
        createdAt: new Date().toISOString()
    };

    // Send to admin via WhatsApp
    const message = `🚨 EMERGENCY REQUEST\nPatient: ${appState.currentUser.name}\nPhone: ${appState.currentUser.phone}\nType: ${emergency.type}\nUrgency: ${emergency.urgency}\nDescription: ${emergency.description}`;
    const waLink = `https://wa.me/201030020207?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');

    closeModal('emergency-modal');
    showToast('Emergency request sent! Please call if critical.', 'success');
    addLog('Emergency request submitted', appState.currentUser.name);
}

// ==================== ONLINE CONSULTATION ====================
function sendConsultMessage() {
    const input = document.getElementById('consult-input');
    const message = input.value.trim();
    if (!message) return;

    const container = document.getElementById('consult-messages');
    const msgData = {
        id: 'cs' + Date.now(),
        userId: appState.currentUser.id,
        userName: appState.currentUser.name,
        message: message,
        createdAt: new Date().toISOString()
    };

    container.innerHTML += `<div class="consult-message user"><div class="message-bubble">${escapeHtml(message)}</div></div>`;

    // إرسال الإشعار الفوري عبر Pusher (يتطلب وجود Backend لعمل Trigger)
    // هنا نقوم بمحاكاة الإرسال للأدمن والدكاترة
    appState.consultations.push({ ...msgData, answered: false });

    input.value = '';
    container.scrollTop = container.scrollHeight;
    addLog('Consultation message sent', appState.currentUser.name);

    // محاكاة إشعار Pusher للأدمن (في الواقع يتم عبر الخادم)
    setTimeout(() => {
        container.innerHTML += `<div class="consult-message doctor"><div class="message-bubble">Thank you. Doctors notified via Pusher.</div></div>`;
        container.scrollTop = container.scrollHeight;
    }, 1000);
}

// ==================== INSTRUCTIONS ====================
function renderInstructions() {
    const list = document.getElementById('instructions-list');
    if (appState.instructions.length === 0) {
        list.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No instructions available yet</p>';
        return;
    }
    list.innerHTML = appState.instructions.map(i => `
        <div class="instruction-item">
            <h4><i class="fas fa-file-medical"></i> ${i.title}</h4>
            <p>${i.content}</p>
            <button class="download-btn" onclick="downloadInstruction('${i.id}')">
                <i class="fas fa-download"></i> Download PDF
            </button>
        </div>
    `).join('');
}

function downloadInstruction(id) {
    const instruction = appState.instructions.find(i => i.id === id);
    if (!instruction) return;

    // Create a simple text download (simulating PDF)
    const content = `Casa Dental - ${instruction.title}\n\n${instruction.content}\n\nFor emergencies, call: +20 103 002 0207`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = instruction.title.replace(/\s+/g, '_') + '.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// ==================== TREATMENTS ====================
function renderTreatments() {
    const list = document.getElementById('treatments-list');
    if (appState.treatments.length === 0) {
        list.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No treatments available yet</p>';
        return;
    }
    list.innerHTML = appState.treatments.map(t => `
        <div class="treatment-item">
            <h4><i class="fas ${t.icon}"></i> ${t.title}</h4>
            <p>${t.description}</p>
        </div>
    `).join('');
}

// ==================== TIPS ====================
function renderTips() {
    const list = document.getElementById('tips-list');
    if (appState.tips.length === 0) {
        list.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No tips available yet</p>';
        return;
    }
    list.innerHTML = appState.tips.map(t => `
        <div class="tip-item">
            <h4><i class="fas fa-lightbulb"></i> ${t.title}</h4>
            <p>${t.content}</p>
        </div>
    `).join('');
}

// ==================== GALLERY ====================
function renderGallery() {
    const viewer = document.getElementById('gallery-viewer');
    viewer.innerHTML = appState.gallery.map(src => `
        <img src="${src}" alt="Clinic" loading="lazy">
    `).join('');
}

// ==================== PROFILE ====================
function renderProfile() {
    const user = appState.currentUser;
    if (!user) return;

    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    document.getElementById('profile-visits').textContent = user.visits || 0;
    document.getElementById('profile-points').textContent = user.points || 0;
    document.getElementById('profile-referrals').textContent = user.referrals || 0;

    document.getElementById('info-name').textContent = user.name;
    document.getElementById('info-phone').textContent = user.phone;
    document.getElementById('info-age').textContent = user.age || '-';
    document.getElementById('info-gender').textContent = user.gender ? (appState.currentLang === 'ar' ?
        (user.gender === 'male' ? 'ذكر' : 'أنثى') : (user.gender === 'male' ? 'Male' : 'Female')) : '-';

    // Medical history
    const historyText = document.getElementById('medical-history-text');
    if (user.medicalHistory) {
        historyText.innerHTML = `<p>${escapeHtml(user.medicalHistory)}</p>`;
    } else {
        historyText.innerHTML = '<p data-i18n="no-medical-history">No medical history recorded yet.</p>';
    }

    // Insurance
    const insuranceStatus = document.getElementById('insurance-status');
    if (user.insurance) {
        insuranceStatus.innerHTML = `<span style="color:var(--success)"><i class="fas fa-check-circle"></i> Insurance on file</span>`;
    } else {
        insuranceStatus.innerHTML = '<span data-i18n="no-insurance">No insurance on file</span>';
    }
}

function handleHistoryEdit(e) {
    e.preventDefault();
    const history = document.getElementById('edit-history-text').value;
    appState.currentUser.medicalHistory = history;
    saveState();
    localStorage.setItem('casa_current_user', JSON.stringify(appState.currentUser));
    closeModal('history-edit-modal');
    renderProfile();
    showToast('Medical history updated!', 'success');
}

// ==================== HISTORY ====================
function renderHistory() {
    const timeline = document.getElementById('history-timeline');
    const empty = document.getElementById('history-empty');

    const visits = appState.appointments.filter(a =>
        a.userId === appState.currentUser?.id && a.status === 'completed'
    ).sort((a, b) => new Date(b.date + ' ' + b.time) - new Date(a.date + ' ' + a.time));

    if (visits.length === 0) {
        timeline.innerHTML = '';
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    timeline.innerHTML = visits.map(v => {
        const date = new Date(v.date);
        return `
            <div class="timeline-item">
                <div class="timeline-date">${date.toLocaleDateString(appState.currentLang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
                <h4>${getAppointmentTypeName(v.type)}</h4>
                <p>${v.time}${v.doctor ? ' - ' + getDoctorName(v.doctor) : ''}</p>
                ${v.complaint ? '<p style="font-size:0.85rem; color:var(--text-muted); margin-top:4px;">' + escapeHtml(v.complaint) + '</p>' : ''}
            </div>
        `;
    }).join('');
}

// ==================== LOYALTY ====================
function renderLoyalty() {
    const user = appState.currentUser;
    if (!user) return;

    document.getElementById('loyalty-points').textContent = user.points || 0;

    // Update tier
    const tierBadge = document.getElementById('tier-badge');
    const points = user.points || 0;
    if (points >= 500) {
        tierBadge.textContent = appState.currentLang === 'ar' ? 'ذهبي' : 'Gold';
        tierBadge.className = 'tier-badge gold';
    } else if (points >= 200) {
        tierBadge.textContent = appState.currentLang === 'ar' ? 'فضي' : 'Silver';
        tierBadge.className = 'tier-badge silver';
    } else {
        tierBadge.textContent = appState.currentLang === 'ar' ? 'برونزي' : 'Bronze';
        tierBadge.className = 'tier-badge';
    }

    // Render rewards
    const rewardsGrid = document.getElementById('rewards-grid');
    rewardsGrid.innerHTML = appState.rewards.map(r => `
        <div class="reward-item">
            <span class="reward-points">${r.cost} pts</span>
            <span class="reward-name">${r.name}</span>
            <button class="btn btn-outline reward-btn" onclick="redeemReward('${r.id}')">
                Redeem
            </button>
        </div>
    `).join('');

    // Update spins count
    const lastSpin = localStorage.getItem('casa_last_spin_' + user.id);
    const today = new Date().toDateString();
    const spinsLeft = lastSpin === today ? 0 : 1;
    document.getElementById('spins-count').textContent = spinsLeft;

    // Draw wheel on loyalty page
    drawWheel();
}

function redeemReward(rewardId) {
    const reward = appState.rewards.find(r => r.id === rewardId);
    if (!reward) return;

    const user = appState.currentUser;
    if (user.points < reward.cost) {
        showToast('Not enough points!', 'error');
        return;
    }

    user.points -= reward.cost;
    saveState();
    localStorage.setItem('casa_current_user', JSON.stringify(user));
    addLog('Reward redeemed: ' + reward.name, user.name);
    addNotification('You redeemed: ' + reward.name, 'system');
    renderLoyalty();
    showToast('Reward redeemed successfully!', 'success');
}

// ==================== SPIN WHEEL ====================
function drawWheel() {
    const canvas = document.getElementById('wheel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prizes = appState.prizes;
    const size = canvas.width;
    const arc = (2 * Math.PI) / prizes.length;
    const colors = ['#D4AF37', '#B8941D', '#F4D03F', '#D4AF37', '#B8941D', '#F4D03F', '#D4AF37', '#B8941D'];

    ctx.clearRect(0, 0, size, size);

    prizes.forEach((prize, i) => {
        const angle = i * arc - Math.PI / 2;
        ctx.beginPath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.moveTo(size / 2, size / 2);
        ctx.arc(size / 2, size / 2, size / 2 - 10, angle, angle + arc);
        ctx.fill();
        ctx.stroke();

        // Draw text
        ctx.save();
        ctx.translate(size / 2, size / 2);
        ctx.rotate(angle + arc / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#0A0F1D';
        ctx.font = 'bold 11px Outfit';
        ctx.fillText(prize.name, size / 2 - 20, 5);
        ctx.restore();
    });
}

function spinWheel() {
    const user = appState.currentUser;
    const today = new Date().toDateString();
    const lastSpin = localStorage.getItem('casa_last_spin_' + user.id);

    if (lastSpin === today) {
        showToast('You have already spun today!', 'error');
        return;
    }

    spinWheelAnimation();
}

function spinModalWheel() {
    const user = appState.currentUser;
    const today = new Date().toDateString();
    const lastSpin = localStorage.getItem('casa_last_spin_' + user.id);

    if (lastSpin === today) {
        showToast('You have already spun today!', 'error');
        return;
    }

    // Draw spin modal wheel
    const canvas = document.getElementById('spin-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const prizes = appState.prizes;
        const size = canvas.width;
        const arc = (2 * Math.PI) / prizes.length;
        const colors = ['#D4AF37', '#B8941D', '#F4D03F', '#D4AF37', '#B8941D', '#F4D03F', '#D4AF37', '#B8941D'];

        ctx.clearRect(0, 0, size, size);

        prizes.forEach((prize, i) => {
            const angle = i * arc - Math.PI / 2;
            ctx.beginPath();
            ctx.fillStyle = colors[i % colors.length];
            ctx.moveTo(size / 2, size / 2);
            ctx.arc(size / 2, size / 2, size / 2 - 15, angle, angle + arc);
            ctx.fill();
            ctx.strokeStyle = '#0A0F1D';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.save();
            ctx.translate(size / 2, size / 2);
            ctx.rotate(angle + arc / 2);
            ctx.textAlign = 'right';
            ctx.fillStyle = '#0A0F1D';
            ctx.font = 'bold 12px Outfit';
            ctx.fillText(prize.name, size / 2 - 25, 5);
            ctx.restore();
        });
    }

    spinWheelAnimation();
}

function spinWheelAnimation() {
    const canvas = document.getElementById('spin-canvas') || document.getElementById('wheel-canvas');
    if (!canvas) return;

    const user = appState.currentUser;
    const prizes = appState.prizes;
    let rotation = 0;
    const spins = 5 + Math.random() * 5;
    const targetAngle = spins * 360 + Math.random() * 360;
    const duration = 4000;
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic

        rotation = eased * targetAngle;
        canvas.style.transform = `rotate(${rotation}deg)`;

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Calculate winning prize
            const normalizedAngle = rotation % 360;
            const arc = 360 / prizes.length;
            const winningIndex = Math.floor((360 - normalizedAngle + arc / 2) % 360 / arc);
            const prize = prizes[winningIndex];

            // Award prize
            if (prize.type === 'points') {
                user.points += parseInt(prize.value);
            }

            localStorage.setItem('casa_last_spin_' + user.id, new Date().toDateString());
            saveState();
            localStorage.setItem('casa_current_user', JSON.stringify(user));
            addLog('Spin wheel: Won ' + prize.name, user.name);

            // Show result
            const result = document.getElementById('spin-result');
            if (result) {
                result.style.display = 'block';
                if (prize.type === 'try') {
                    result.className = 'spin-result try';
                    result.textContent = 'Try Again! Better luck next time.';
                } else {
                    result.className = 'spin-result success';
                    result.textContent = '🎉 You won: ' + prize.name + '!';
                }
            }

            addNotification('You won: ' + prize.name + ' from the spin wheel!', 'system');
            showToast('You won: ' + prize.name + '!', 'success');

            // Update spins count
            document.getElementById('spins-count').textContent = '0';
        }
    }

    animate();
}

// ==================== ABOUT PAGE ====================
function renderAbout() {
    // Team
    const teamGrid = document.getElementById('team-grid');
    teamGrid.innerHTML = appState.doctors.map(d => `
        <div class="team-member">
            <div class="team-avatar">
                ${d.image ? `<img src="${d.image}" alt="${d.name}">` : '👨‍⚕️'}
            </div>
            <h4>${d.name}</h4>
            <p>${d.specialty}</p>
        </div>
    `).join('');

    // Gallery
    const galleryGrid = document.getElementById('clinic-gallery');
    galleryGrid.innerHTML = appState.gallery.map(src => `
        <div class="gallery-item">
            <img src="${src}" alt="Clinic" loading="lazy">
        </div>
    `).join('');
}

// ==================== CONTACT ====================
function handleContact(e) {
    e.preventDefault();
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    // Send via WhatsApp
    const waMessage = `Contact Form\nName: ${appState.currentUser.name}\nSubject: ${subject}\nMessage: ${message}`;
    const waLink = `https://wa.me/201030020207?text=${encodeURIComponent(waMessage)}`;
    window.open(waLink, '_blank');

    document.getElementById('contact-form').reset();
    addLog('Contact form submitted', appState.currentUser.name);
    showToast('Message sent successfully!', 'success');
}

// ==================== REVIEWS ====================
function renderReviews() {
    const list = document.getElementById('reviews-list');
    const empty = document.getElementById('reviews-empty');

    if (appState.reviews.length === 0) {
        list.innerHTML = '';
        empty.style.display = 'block';
        document.getElementById('avg-rating').textContent = '0';
        document.getElementById('avg-stars').textContent = '';
        document.getElementById('reviews-count').textContent = 'No reviews yet';
        return;
    }

    empty.style.display = 'none';

    // Calculate average
    const avg = appState.reviews.reduce((sum, r) => sum + r.rating, 0) / appState.reviews.length;
    document.getElementById('avg-rating').textContent = avg.toFixed(1);
    document.getElementById('avg-stars').textContent = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
    document.getElementById('reviews-count').textContent = `Based on ${appState.reviews.length} reviews`;

    list.innerHTML = appState.reviews.slice().reverse().map(r => {
        const date = new Date(r.createdAt);
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-avatar">${r.userName.charAt(0).toUpperCase()}</div>
                    <div class="review-info">
                        <span class="review-name">${r.userName}</span>
                        <span class="review-date">${date.toLocaleDateString(appState.currentLang === 'ar' ? 'ar-EG' : 'en-US')}</span>
                    </div>
                    <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                </div>
                <p class="review-text">${escapeHtml(r.text)}</p>
            </div>
        `;
    }).join('');
}

function handleReviewSubmit(e) {
    e.preventDefault();
    const rating = parseInt(document.getElementById('review-rating').value);
    const text = document.getElementById('review-text').value;

    const review = {
        id: 'r' + Date.now(),
        userId: appState.currentUser.id,
        userName: appState.currentUser.name,
        rating: rating,
        text: text,
        createdAt: new Date().toISOString()
    };

    appState.reviews.push(review);
    saveState();

    // Award points
    appState.currentUser.points += 25;
    saveState();
    localStorage.setItem('casa_current_user', JSON.stringify(appState.currentUser));

    closeModal('review-modal');
    renderReviews();
    showToast('Review submitted! +25 points', 'success');
    addLog('Review submitted', appState.currentUser.name);
}

// ==================== NOTIFICATIONS ====================
function addNotification(message, type) {
    const notification = {
        id: 'n' + Date.now(),
        message: message,
        type: type,
        read: false,
        createdAt: new Date().toISOString()
    };
    appState.notifications.unshift(notification);

    // Update badge
    const badge = document.getElementById('notif-badge');
    const unreadCount = appState.notifications.filter(n => !n.read).length;
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'flex' : 'none';

    saveState();
}

function renderNotifications() {
    const list = document.getElementById('notifications-list');
    const empty = document.getElementById('notif-empty');

    if (appState.notifications.length === 0) {
        list.innerHTML = '';
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    list.innerHTML = appState.notifications.map(n => {
        const time = new Date(n.createdAt);
        const iconClass = n.type === 'appointment' ? 'appointment' : n.type === 'reminder' ? 'reminder' : 'system';
        return `
            <div class="notification-item ${n.read ? '' : 'unread'}">
                <div class="notif-icon ${iconClass}">
                    <i class="fas ${n.type === 'appointment' ? 'fa-calendar' : n.type === 'reminder' ? 'fa-bell' : 'fa-info'}"></i>
                </div>
                <div class="notif-content">
                    <h4>${escapeHtml(n.message)}</h4>
                    <span class="notif-time">${time.toLocaleString(appState.currentLang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
            </div>
        `;
    }).join('');

    // Mark all as read
    appState.notifications.forEach(n => n.read = true);
    document.getElementById('notif-badge').style.display = 'none';
    saveState();
}

// ==================== ADMIN PANEL ====================
function renderAdminPanel() {
    renderAdminUsers();
    renderAdminDoctors();
    renderAdminAppointments();
    renderAdminContent();
    renderAdminRewards();
    renderAdminReviews();
    renderAdminLogs();
}

function renderAdminUsers() {
    const tbody = document.getElementById('admin-users-list');
    tbody.innerHTML = appState.users.map(u => `
        <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.phone}</td>
            <td>${u.role || 'user'}</td>
            <td>
                ${u.role !== 'admin' ? `<button class="btn btn-cancel" style="padding:4px 8px; font-size:0.75rem;" onclick="deleteUser('${u.id}')">Delete</button>` : '-'}
            </td>
        </tr>
    `).join('');
}

function renderAdminDoctors() {
    const grid = document.getElementById('admin-doctors-list');
    grid.innerHTML = appState.doctors.map(d => `
        <div class="admin-grid-item">
            ${d.image ? `<img src="${d.image}" alt="${d.name}">` : '<div style="width:60px;height:60px;border-radius:50%;background:var(--primary-gold);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;">👨‍⚕️</div>'}
            <h5>${d.name}</h5>
            <p>${d.specialty}</p>
            <button class="delete-btn" onclick="deleteDoctor('${d.id}')">Delete</button>
        </div>
    `).join('');
}

function renderAdminAppointments() {
    const tbody = document.getElementById('admin-appointments-list');
    const appointments = appState.appointments.slice().reverse();
    tbody.innerHTML = appointments.map(a => {
        const user = appState.users.find(u => u.id === a.userId);
        return `
            <tr>
                <td>${user ? user.name : 'Unknown'}</td>
                <td>${getAppointmentTypeName(a.type)}</td>
                <td>${a.doctor ? getDoctorName(a.doctor) : 'Any'}</td>
                <td>${a.date}</td>
                <td>${a.time}</td>
                <td><span class="appointment-status status-${a.status || 'pending'}">${a.status || 'Pending'}</span></td>
                <td>
                    <select onchange="updateAppointmentStatus('${a.id}', this.value)" style="padding:4px;">
                        <option value="pending" ${a.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="confirmed" ${a.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="completed" ${a.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${a.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
            </tr>
        `;
    }).join('');
}

function renderAdminContent() {
    // Instructions
    document.getElementById('admin-instructions-list').innerHTML = appState.instructions.map(i => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--glass-border);">
            <span>${i.title}</span>
            <button class="delete-btn" onclick="deleteInstruction('${i.id}')">Delete</button>
        </div>
    `).join('');

    // Treatments
    document.getElementById('admin-treatments-list').innerHTML = appState.treatments.map(t => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--glass-border);">
            <span>${t.title}</span>
            <button class="delete-btn" onclick="deleteTreatment('${t.id}')">Delete</button>
        </div>
    `).join('');

    // Tips
    document.getElementById('admin-tips-list').innerHTML = appState.tips.map(t => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--glass-border);">
            <span>${t.title}</span>
            <button class="delete-btn" onclick="deleteTip('${t.id}')">Delete</button>
        </div>
    `).join('');
}

function renderAdminRewards() {
    // Prizes
    document.getElementById('admin-prizes-list').innerHTML = appState.prizes.map(p => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--glass-border);">
            <span>${p.name} (${p.value || '-'})</span>
            <button class="delete-btn" onclick="deletePrize('${p.id}')">Delete</button>
        </div>
    `).join('');

    // Rewards
    document.getElementById('admin-rewards-list').innerHTML = appState.rewards.map(r => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--glass-border);">
            <span>${r.name} - ${r.cost} pts</span>
            <button class="delete-btn" onclick="deleteReward('${r.id}')">Delete</button>
        </div>
    `).join('');
}

function renderAdminReviews() {
    document.getElementById('admin-reviews-list').innerHTML = appState.reviews.map(r => `
        <div style="padding:12px 0;border-bottom:1px solid var(--glass-border);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <strong>${r.userName}</strong>
                <span style="color:var(--primary-gold);">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
            </div>
            <p style="color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(r.text)}</p>
            <button class="delete-btn" onclick="deleteReview('${r.id}')" style="margin-top:8px;">Delete</button>
        </div>
    `).join('');
}

function renderAdminLogs() {
    document.getElementById('admin-logs-list').innerHTML = appState.activityLogs.slice().reverse().slice(0, 50).map(log => `
        <div class="log-item">
            <span class="log-time">${new Date(log.timestamp).toLocaleString(appState.currentLang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}</span>
            <span class="log-action">${escapeHtml(log.action)}</span>
            <span class="log-user">- ${escapeHtml(log.user)}</span>
        </div>
    `).join('');
}

function addLog(action, user) {
    appState.activityLogs.push({
        action: action,
        user: user,
        timestamp: new Date().toISOString()
    });
    saveState();
}

// Admin actions
function handleAddAdmin(e) {
    e.preventDefault();
    const newUser = {
        id: 'u' + Date.now(),
        name: document.getElementById('admin-name-input').value,
        email: document.getElementById('admin-email-input').value,
        phone: '',
        password: document.getElementById('admin-pass-input').value,
        age: 0,
        gender: '',
        role: document.getElementById('admin-role-input').value,
        points: 0,
        referrals: 0,
        medicalHistory: '',
        insurance: null,
        visits: 0,
        createdAt: new Date().toISOString()
    };
    appState.users.push(newUser);
    saveState();
    renderAdminUsers();
    addLog('Admin added: ' + newUser.name, appState.currentUser.name);
    showToast('Admin added successfully!', 'success');
    e.target.reset();
}

function handleAddDoctor(e) {
    e.preventDefault();
    const doctor = {
        id: 'd' + Date.now(),
        name: document.getElementById('doctor-name').value,
        specialty: document.getElementById('doctor-specialty').value,
        image: document.getElementById('doctor-image').value
    };
    appState.doctors.push(doctor);
    saveState();
    renderAdminDoctors();
    addLog('Doctor added: ' + doctor.name, appState.currentUser.name);
    showToast('Doctor added!', 'success');
    e.target.reset();
}

function handleAddInstruction(e) {
    e.preventDefault();
    const instruction = {
        id: 'i' + Date.now(),
        title: document.getElementById('instruction-title').value,
        content: document.getElementById('instruction-content').value
    };
    appState.instructions.push(instruction);
    saveState();
    renderAdminContent();
    showToast('Instruction added!', 'success');
    e.target.reset();
}

function handleAddTreatment(e) {
    e.preventDefault();
    const treatment = {
        id: 't' + Date.now(),
        title: document.getElementById('treatment-title').value,
        description: document.getElementById('treatment-desc').value,
        icon: document.getElementById('treatment-icon').value || 'fa-tooth'
    };
    appState.treatments.push(treatment);
    saveState();
    renderAdminContent();
    showToast('Treatment added!', 'success');
    e.target.reset();
}

function handleAddTip(e) {
    e.preventDefault();
    const tip = {
        id: 'tp' + Date.now(),
        title: document.getElementById('tip-title').value,
        content: document.getElementById('tip-content').value
    };
    appState.tips.push(tip);
    saveState();
    renderAdminContent();
    showToast('Tip added!', 'success');
    e.target.reset();
}

function handleAddPrize(e) {
    e.preventDefault();
    const prize = {
        id: 'p' + Date.now(),
        name: document.getElementById('prize-name').value,
        value: document.getElementById('prize-value').value,
        type: document.getElementById('prize-type').value
    };
    appState.prizes.push(prize);
    saveState();
    renderAdminRewards();
    showToast('Prize added!', 'success');
    e.target.reset();
}

function handleAddReward(e) {
    e.preventDefault();
    const reward = {
        id: 'r' + Date.now(),
        name: document.getElementById('reward-name').value,
        cost: parseInt(document.getElementById('reward-cost').value),
        description: document.getElementById('reward-desc').value
    };
    appState.rewards.push(reward);
    saveState();
    renderAdminRewards();
    showToast('Reward added!', 'success');
    e.target.reset();
}

function updateAppointmentStatus(appointmentId, status) {
    const appointment = appState.appointments.find(a => a.id === appointmentId);
    if (appointment) {
        appointment.status = status;
        saveState();
        addLog('Appointment status updated to ' + status, appState.currentUser.name);

        if (status === 'completed') {
            const user = appState.users.find(u => u.id === appointment.userId);
            if (user) {
                user.points += 50;
                user.visits = (user.visits || 0) + 1;
                saveState();
            }
        }
    }
}

// Delete functions (exposed globally)
window.deleteUser = function (id) {
    if (confirm('Delete this user?')) {
        appState.users = appState.users.filter(u => u.id !== id);
        saveState();
        renderAdminUsers();
    }
};

window.deleteDoctor = function (id) {
    if (confirm('Delete this doctor?')) {
        appState.doctors = appState.doctors.filter(d => d.id !== id);
        saveState();
        renderAdminDoctors();
    }
};

window.deleteInstruction = function (id) {
    appState.instructions = appState.instructions.filter(i => i.id !== id);
    saveState();
    renderAdminContent();
};

window.deleteTreatment = function (id) {
    appState.treatments = appState.treatments.filter(t => t.id !== id);
    saveState();
    renderAdminContent();
};

window.deleteTip = function (id) {
    appState.tips = appState.tips.filter(t => t.id !== id);
    saveState();
    renderAdminContent();
};

window.deletePrize = function (id) {
    appState.prizes = appState.prizes.filter(p => p.id !== id);
    saveState();
    renderAdminRewards();
};

window.deleteReward = function (id) {
    appState.rewards = appState.rewards.filter(r => r.id !== id);
    saveState();
    renderAdminRewards();
};

window.deleteReview = function (id) {
    if (confirm('Delete this review?')) {
        appState.reviews = appState.reviews.filter(r => r.id !== id);
        saveState();
        renderAdminReviews();
    }
};

window.redeemReward = function (id) {
    redeemReward(id);
};

// ==================== MODALS ====================
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// ==================== MENU ====================
function openMenu() {
    document.getElementById('side-menu').classList.add('open');
    document.getElementById('menu-overlay').classList.add('open');
}

function closeMenu() {
    document.getElementById('side-menu').classList.remove('open');
    document.getElementById('menu-overlay').classList.remove('open');
}

// ==================== LANGUAGE ====================
function toggleLanguage() {
    appState.currentLang = appState.currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('casa_lang', appState.currentLang);
    applyLanguage();
}

function applyLanguage() {
    const lang = appState.currentLang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.className = document.body.className.replace(/(dark|light)-theme\s*(en|ar)/, '$1-theme ' + lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
}

// ==================== THEME ====================
function toggleTheme() {
    appState.currentTheme = appState.currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('casa_theme', appState.currentTheme);
    applyTheme();
}

function applyTheme() {
    const theme = appState.currentTheme;
    document.body.className = document.body.className.replace(/(dark|light)-theme/, theme + '-theme');

    // Update theme toggle icons
    const icons = document.querySelectorAll('#theme-toggle i, #theme-toggle-auth i');
    icons.forEach(icon => {
        icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
}

// ==================== TOAST ====================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== UTILITY ====================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== UPLOAD AREA HANDLERS ====================
document.addEventListener('DOMContentLoaded', () => {
    // Upload area click handlers
    document.querySelectorAll('.upload-area').forEach(area => {
        const input = area.querySelector('input[type="file"]');
        const preview = area.querySelector('.upload-preview');
        if (input) {
            area.addEventListener('click', () => input.click());
            input.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file && preview) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                        preview.src = ev.target.result;
                        preview.style.display = 'block';
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    });

    // Insurance toggle in register form
    const regInsurance = document.getElementById('reg-insurance');
    if (regInsurance) {
        regInsurance.addEventListener('change', (e) => {
            const uploadGroup = document.getElementById('reg-insurance-upload');
            if (uploadGroup) uploadGroup.style.display = e.target.value === 'yes' ? 'block' : 'none';
        });
    }

    // Gallery tabs
    document.querySelectorAll('.gallery-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.gallery-viewer').forEach(v => v.classList.remove('active'));
            tab.classList.add('active');
            const target = tab.dataset.gtab === 'photos' ? 'gallery-photos' : 'gallery-team';
            document.getElementById(target)?.classList.add('active');
        });
    });

    // Admin gallery form
    const galleryForm = document.getElementById('add-gallery-form');
    if (galleryForm) {
        galleryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const url = document.getElementById('gallery-url').value;
            if (url) {
                appState.gallery.push(url);
                saveState();
                renderAdminGallery();
                showToast('Image added to gallery!', 'success');
                e.target.reset();
            }
        });
    }

    // Admin settings save
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            appState.settings = {
                workStart: document.getElementById('setting-start')?.value || '10:00',
                workEnd: document.getElementById('setting-end')?.value || '21:00',
                whatsapp: document.getElementById('setting-whatsapp')?.value || '+201030020207',
                address: document.getElementById('setting-address')?.value || 'Dunes Mall, Sheikh Zayed, Cairo',
                instagram: document.getElementById('setting-instagram')?.value || 'https://instagram.com/casadental',
                facebook: document.getElementById('setting-facebook')?.value || 'https://facebook.com/casadental'
            };
            saveState();
            addLog('Settings updated', appState.currentUser.name);
            showToast('Settings saved!', 'success');
        });
    }
});

// ==================== GALLERY RENDER ====================
function renderGallery() {
    const photosViewer = document.getElementById('gallery-photos');
    const teamViewer = document.getElementById('gallery-team');

    if (photosViewer) {
        photosViewer.innerHTML = appState.gallery.length > 0
            ? appState.gallery.map(src => `<img src="${src}" alt="Clinic" loading="lazy">`).join('')
            : '<p style="color:var(--text-muted);text-align:center;padding:2rem;grid-column:1/-1;">No photos yet</p>';
    }

    if (teamViewer) {
        teamViewer.innerHTML = appState.doctors.length > 0
            ? appState.doctors.map(d => `
                <div class="team-member">
                    <div class="team-avatar">${d.image ? `<img src="${d.image}" alt="${d.name}">` : '👨‍⚕️'}</div>
                    <h4>${d.name}</h4>
                    <p>${d.specialty}</p>
                </div>
            `).join('')
            : '<p style="color:var(--text-muted);text-align:center;padding:2rem;grid-column:1/-1;">No team members yet</p>';
    }

    // Reset to photos tab
    document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.gallery-tab[data-gtab="photos"]')?.classList.add('active');
    document.getElementById('gallery-photos')?.classList.add('active');
    document.getElementById('gallery-team')?.classList.remove('active');
}

// ==================== ADMIN GALLERY ====================
function renderAdminGallery() {
    const list = document.getElementById('admin-gallery-list');
    if (!list) return;
    list.innerHTML = appState.gallery.map((src, i) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--glass-border);">
            <span style="font-size:0.8rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px;">${src}</span>
            <button class="delete-btn" onclick="deleteGalleryImage(${i})">Delete</button>
        </div>
    `).join('');
}

window.deleteGalleryImage = function (index) {
    appState.gallery.splice(index, 1);
    saveState();
    renderAdminGallery();
};

// ==================== ADMIN CONSULTATIONS ====================
function renderAdminConsults() {
    const list = document.getElementById('admin-consult-list');
    if (!list) return;
    if (appState.consultations.length === 0) {
        list.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No consultation requests</p>';
        return;
    }
    list.innerHTML = appState.consultations.map((c, i) => `
        <div class="consult-admin-item">
            <div class="consult-admin-header">
                <strong>${escapeHtml(c.userName)}</strong>
                <span class="consult-status ${c.answered ? 'answered' : 'pending'}">${c.answered ? 'Answered' : 'Pending'}</span>
            </div>
            <div class="consult-admin-msg">${escapeHtml(c.message)}</div>
            ${c.answer ? `<div style="color:var(--success);font-size:0.85rem;margin-top:4px;"><i class="fas fa-reply"></i> ${escapeHtml(c.answer)}</div>` : ''}
            ${!c.answered ? `<div class="consult-admin-reply">
                <input type="text" id="consult-reply-${i}" placeholder="Type reply...">
                <button class="btn btn-primary" style="padding:8px 16px;font-size:0.8rem;" onclick="replyToConsult(${i})">Reply</button>
            </div>` : ''}
        </div>
    `).join('');
}

window.replyToConsult = function (index) {
    const input = document.getElementById('consult-reply-' + index);
    if (!input || !input.value.trim()) return;
    appState.consultations[index].answer = input.value.trim();
    appState.consultations[index].answered = true;
    appState.consultations[index].answeredBy = appState.currentUser.name;
    addNotification('Dr. ' + appState.currentUser.name + ' replied to your consultation: ' + input.value.trim(), 'consult');
    addLog('Consultation replied to', appState.currentUser.name);
    saveState();
    renderAdminConsults();
    showToast('Reply sent!', 'success');
};

// ==================== ADMIN PANEL EXTENDED ====================
const _origRenderAdminPanel = renderAdminPanel;
renderAdminPanel = function () {
    _origRenderAdminPanel();
    renderAdminGallery();
    renderAdminConsults();
    loadAdminSettings();
};

function loadAdminSettings() {
    const settings = appState.settings || {};
    const setVal = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
    setVal('setting-start', settings.workStart);
    setVal('setting-end', settings.workEnd);
    setVal('setting-whatsapp', settings.whatsapp);
    setVal('setting-address', settings.address);
    setVal('setting-instagram', settings.instagram);
    setVal('setting-facebook', settings.facebook);
}