// ==================== main.js - ОРТАЛЫҚ ДЕРЕКТЕР ҚОРЫ ====================
// ==================== ДЕРЕКТЕР ҚОРЫ ====================
// Админдер
let admins = [
    { id: 1, name: "Басты Администратор", email: "admin@university.kz", password: "admin123", role: "super_admin", lastLogin: null },
    { id: 2, name: "Жүйе Администраторы", email: "system@university.kz", password: "system123", role: "admin", lastLogin: null }
];

// Мұғалімдер (4 мұғалім)
let teachers = [
    { id: 1, name: "Сыдыкова А.Е.", email: "a.sydykova@university.kz", password: "teacher123", subject: "Мобильді қосымша әзірлеу", cabinet: "904", phone: "+77772223344", status: "active" },
    { id: 2, name: "Смаилова А.М.", email: "a.smailova@university.kz", password: "teacher123", subject: "Web бағдарламалау", cabinet: "905", phone: "+77773334455", status: "active" },
    { id: 3, name: "Ізбасар Р.Б.", email: "r.izbasar@university.kz", password: "teacher123", subject: "Микроконтроллерлеу", cabinet: "903", phone: "+77771112233", status: "active" },
    { id: 4, name: "Аманкелді Д.Қ.", email: "d.amankeldi@university.kz", password: "teacher123", subject: "Бұлтты есептеу", cabinet: "906", phone: "+77774445566", status: "active" }
];

// Студенттер (24 студент)
let students = [
    { id: 1, name: "Айбек Серік", email: "aibek.serik@student.university.kz", course: "3", group: "301", password: "student123", status: "active", totalAttendance: 0 },
    { id: 2, name: "Нұрлан Болат", email: "nurlan.bolat@student.university.kz", course: "3", group: "301", password: "student123", status: "active", totalAttendance: 0 },
    { id: 3, name: "Аружан Мұрат", email: "aruzhan.murat@student.university.kz", course: "3", group: "301", password: "student123", status: "active", totalAttendance: 0 },
    { id: 4, name: "Иван Петров", email: "ivan.petrov@student.university.kz", course: "3", group: "302", password: "student123", status: "active", totalAttendance: 0 },
    { id: 5, name: "Сергей Иванов", email: "sergey.ivanov@student.university.kz", course: "3", group: "302", password: "student123", status: "active", totalAttendance: 0 },
    { id: 6, name: "Екатерина Смирнова", email: "ekaterina.smirnova@student.university.kz", course: "3", group: "302", password: "student123", status: "active", totalAttendance: 0 },
    { id: 7, name: "Динара Қайрат", email: "dinara.kairat@student.university.kz", course: "3", group: "303", password: "student123", status: "active", totalAttendance: 0 },
    { id: 8, name: "Бауыржан Сәкен", email: "bauyrzhan.saken@student.university.kz", course: "3", group: "303", password: "student123", status: "active", totalAttendance: 0 },
    { id: 9, name: "Гүлжайна Әлібек", email: "gulzhayna.alibek@student.university.kz", course: "3", group: "303", password: "student123", status: "active", totalAttendance: 0 },
    { id: 10, name: "Алексей Смирнов", email: "alexey.smirnov@student.university.kz", course: "3", group: "304", password: "student123", status: "active", totalAttendance: 0 },
    { id: 11, name: "Дмитрий Козлов", email: "dmitry.kozlov@student.university.kz", course: "3", group: "304", password: "student123", status: "active", totalAttendance: 0 },
    { id: 12, name: "Анна Попова", email: "anna.popova@student.university.kz", course: "3", group: "304", password: "student123", status: "active", totalAttendance: 0 },
    { id: 13, name: "Ерлан Сәкен", email: "erlan.saken@student.university.kz", course: "3", group: "305", password: "student123", status: "active", totalAttendance: 0 },
    { id: 14, name: "Мейіржан Нұрлан", email: "meirzhan.nurlan@student.university.kz", course: "3", group: "305", password: "student123", status: "active", totalAttendance: 0 },
    { id: 15, name: "Айгүл Серікбай", email: "aigul.serikbay@student.university.kz", course: "3", group: "305", password: "student123", status: "active", totalAttendance: 0 },
    { id: 16, name: "Ольга Ким", email: "olga.kim@student.university.kz", course: "3", group: "306", password: "student123", status: "active", totalAttendance: 0 },
    { id: 17, name: "Татьяна Сокол", email: "tatiana.sokol@student.university.kz", course: "3", group: "306", password: "student123", status: "active", totalAttendance: 0 },
    { id: 18, name: "Владимир Морозов", email: "vladimir.morozov@student.university.kz", course: "3", group: "306", password: "student123", status: "active", totalAttendance: 0 },
    { id: 19, name: "Мөлдір Асқар", email: "moldir.askar@student.university.kz", course: "3", group: "307", password: "student123", status: "active", totalAttendance: 0 },
    { id: 20, name: "Самал Ержан", email: "samal.erzhan@student.university.kz", course: "3", group: "307", password: "student123", status: "active", totalAttendance: 0 },
    { id: 21, name: "Данияр Мұрат", email: "daniyar.murat@student.university.kz", course: "3", group: "307", password: "student123", status: "active", totalAttendance: 0 },
    { id: 22, name: "Мария Соколова", email: "maria.sokolova@student.university.kz", course: "3", group: "308", password: "student123", status: "active", totalAttendance: 0 },
    { id: 23, name: "Елена Волкова", email: "elena.volkova@student.university.kz", course: "3", group: "308", password: "student123", status: "active", totalAttendance: 0 },
    { id: 24, name: "Павел Степанов", email: "pavel.stepanov@student.university.kz", course: "3", group: "308", password: "student123", status: "active", totalAttendance: 0 }
];

// Кабинеттер (QR кодтармен)
let classrooms = [
    { id: 903, name: "Кабинет 903", qrCode: "ROOM_903_2026", subject: "Микроконтроллерлеу", teacher: "Ізбасар Р.Б.", teacherId: 3, latitude: 43.224388, longitude: 76.845870, status: "active", type: "Кабинет" },
    { id: 904, name: "Кабинет 904", qrCode: "ROOM_904_2026", subject: "Мобильді қосымша әзірлеу", teacher: "Сыдыкова А.Е.", teacherId: 1, latitude: 43.224388, longitude: 76.845870, status: "active", type: "Кабинет" },
    { id: 905, name: "Кабинет 905", qrCode: "ROOM_905_2026", subject: "Web бағдарламалау", teacher: "Смаилова А.М.", teacherId: 2, latitude: 43.224388, longitude: 76.845870, status: "active", type: "Кабинет" },
    { id: 906, name: "Кабинет 906", qrCode: "ROOM_906_2026", subject: "Бұлтты есептеу", teacher: "Аманкелді Д.Қ.", teacherId: 4, latitude: 43.224388, longitude: 76.845870, status: "active", type: "Кабинет" }
];

// Қатысулар (ОРТАЛЫҚ)
let attendanceRecords = [];

// Журнал
let systemLogs = [];

// Жойылған QR кодтар
let deletedQRs = {};

// ==================== LOCALSTORAGE ====================
function saveData() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('teachers', JSON.stringify(teachers));
    localStorage.setItem('admins', JSON.stringify(admins));
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
    localStorage.setItem('systemLogs', JSON.stringify(systemLogs));
    localStorage.setItem('deletedQRs', JSON.stringify(deletedQRs));
}

function loadData() {
    const savedStudents = localStorage.getItem('students');
    const savedTeachers = localStorage.getItem('teachers');
    const savedAdmins = localStorage.getItem('admins');
    const savedClassrooms = localStorage.getItem('classrooms');
    const savedAttendance = localStorage.getItem('attendanceRecords');
    const savedLogs = localStorage.getItem('systemLogs');
    const savedDeletedQRs = localStorage.getItem('deletedQRs');
    
    if (savedStudents) students = JSON.parse(savedStudents);
    if (savedTeachers) teachers = JSON.parse(savedTeachers);
    if (savedAdmins) admins = JSON.parse(savedAdmins);
    if (savedClassrooms) classrooms = JSON.parse(savedClassrooms);
    if (savedAttendance) attendanceRecords = JSON.parse(savedAttendance);
    if (savedLogs) systemLogs = JSON.parse(savedLogs);
    if (savedDeletedQRs) deletedQRs = JSON.parse(savedDeletedQRs);
}

// ==================== СТУДЕНТТІҢ ҚАТЫСУ САНЫН ЖАҢАРТУ ====================
function updateStudentTotalAttendance() {
    students.forEach(student => {
        const count = attendanceRecords.filter(r => r.studentId === student.id).length;
        student.totalAttendance = count;
    });
    saveData();
}

// ==================== LOGIN ФУНКЦИЯСЫ ====================
window.handleLogin = function(email, password, userType) {
    console.log("Login attempt:", { email, userType });
    
    if (userType === 'student') {
        const user = students.find(s => s.email === email && s.password === password && s.status === 'active');
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({ 
                type: 'student', id: user.id, name: user.name, email: user.email, 
                course: user.course, group: user.group 
            }));
            window.location.href = 'pages/student-dashboard.html';
            return { success: true, message: 'Сәтті кірдіңіз!' };
        }
    } 
    else if (userType === 'teacher') {
        const user = teachers.find(t => t.email === email && t.password === password && t.status === 'active');
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({ 
                type: 'teacher', id: user.id, name: user.name, email: user.email, 
                subject: user.subject, cabinet: user.cabinet 
            }));
            window.location.href = 'pages/teacher-dashboard.html';
            return { success: true, message: 'Сәтті кірдіңіз!' };
        }
    } 
    else if (userType === 'admin') {
        const user = admins.find(a => a.email === email && a.password === password);
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({ 
                type: 'admin', id: user.id, name: user.name, email: user.email, role: user.role 
            }));
            window.location.href = 'pages/admin-dashboard.html';
            return { success: true, message: 'Сәтті кірдіңіз!' };
        }
    }
    
    return { success: false, message: 'Қате email немесе пароль' };
};

// ==================== ТІРКЕЛУ ФУНКЦИЯСЫ ====================
window.handleRegister = function(data) {
    if (students.find(s => s.email === data.email)) {
        return { success: false, message: 'Бұл email тіркелген' };
    }
    if (data.password !== data.confirmPassword) {
        return { success: false, message: 'Құпия сөздер сәйкес емес' };
    }
    
    const newId = Math.max(...students.map(s => s.id), 0) + 1;
    const newUser = {
        id: newId,
        name: data.name,
        email: data.email,
        course: data.course,
        group: data.group,
        password: data.password,
        status: 'active',
        totalAttendance: 0
    };
    students.push(newUser);
    saveData();
    
    sessionStorage.setItem('currentUser', JSON.stringify({ 
        type: 'student', id: newUser.id, name: newUser.name, email: newUser.email, 
        course: newUser.course, group: newUser.group 
    }));
    window.location.href = 'pages/student-dashboard.html';
    return { success: true, message: 'Сәтті тіркелдіңіз!' };
};

// ==================== ШЫҒУ ФУНКЦИЯСЫ ====================
window.handleLogout = function() {
    sessionStorage.removeItem('currentUser');
    window.location.href = '../index.html';
};

// ==================== ҚОЛДАНУШЫ АЛУ ====================
window.getCurrentUser = function() {
    return JSON.parse(sessionStorage.getItem('currentUser'));
};

// ==================== ҚАШЫҚТЫҚТЫ ЕСЕПТЕУ ====================
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // метрмен
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;
    
    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// ==================== QR КОДТЫ ТЕКСЕРУ ====================
window.checkQRCodeWithLocation = function(qrCode, userLocation) {
    const room = classrooms.find(r => r.qrCode === qrCode && !deletedQRs[r.id]);
    if (!room) {
        return { success: false, message: 'Жарамсыз QR код' };
    }
    
    if (!userLocation) {
        return { success: false, message: 'Орналасқан жер анықталмады', room: room };
    }
    
    const distance = calculateDistance(
        userLocation.latitude, userLocation.longitude,
        room.latitude, room.longitude
    );
    
    const MAX_DISTANCE = 100;
    
    if (distance > MAX_DISTANCE) {
        return { success: false, message: `Сіз аудиториядан тым алыссыз (${Math.round(distance)} м)`, room: room, distance: Math.round(distance) };
    }
    
    return { success: true, message: `Қатысу тіркелді! ${Math.round(distance)} м`, room: room, distance: Math.round(distance) };
};

// ==================== QR СКАНЕРЛЕУ (СТУДЕНТ ПАНЕЛІ) ====================
window.scanQRCode = function(qrCode, userLocation) {
    const currentUser = window.getCurrentUser();
    if (!currentUser || currentUser.type !== 'student') {
        return { success: false, message: 'Студент ретінде кіріңіз' };
    }
    
    const room = classrooms.find(r => r.qrCode === qrCode && !deletedQRs[r.id]);
    if (!room) {
        return { success: false, message: 'Жарамсыз QR код' };
    }
    
    const today = new Date().toLocaleDateString('kk-KZ');
    const existing = attendanceRecords.find(r => r.studentId === currentUser.id && r.roomId === room.id && r.date === today);
    
    if (existing) {
        return { success: false, message: 'Сіз бүгін бұл сабаққа тіркелгенсіз' };
    }
    
    if (!userLocation) {
        return { success: false, message: 'Орналасқан жер анықталмады. "Орналасқан жерімді тексеру" батырмасын басыңыз' };
    }
    
    const distance = calculateDistance(
        userLocation.latitude, userLocation.longitude,
        room.latitude, room.longitude
    );
    
    const MAX_DISTANCE = 100;
    
    if (distance > MAX_DISTANCE) {
        return { success: false, message: `Сіз аудиториядан тым алыссыз (${Math.round(distance)} м)` };
    }
    
    const now = new Date();
    const record = {
        id: Date.now(),
        studentId: currentUser.id,
        studentName: currentUser.name,
        room: room.name,
        roomId: room.id,
        subject: room.subject,
        teacher: room.teacher,
        teacherId: room.teacherId,
        group: currentUser.group,
        date: today,
        time: now.toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit' }),
        timestamp: now.getTime(),
        distance: Math.round(distance)
    };
    
    attendanceRecords.unshift(record);
    saveData();
    updateStudentTotalAttendance();
    
    // Журналға жазу
    systemLogs.unshift({
        id: Date.now(),
        timestamp: now.toISOString(),
        user: currentUser.name,
        action: 'Қатысу тіркелді',
        details: `${room.name} (${room.subject}) - ${Math.round(distance)} м`
    });
    saveData();
    
    return { success: true, message: `Қатысу тіркелді: ${room.name} (${Math.round(distance)} м)`, record: record };
};

// ==================== ҚОЛМЕН ЕНГІЗУ ====================
window.manualQRScan = function(qrCode, userLocation) {
    return window.scanQRCode(qrCode, userLocation);
};

// ==================== ДЕРЕКТЕР ҚОРЫНЫҢ ФУНКЦИЯЛАРЫ ====================

// Студенттер
window.studentsDB = {
    getAllUsers: () => students,
    getUserById: (id) => students.find(s => s.id === id),
    addUser: (data) => { 
        const newId = Math.max(...students.map(s => s.id), 0) + 1;
        const newUser = { id: newId, ...data, status: 'active', totalAttendance: 0 }; 
        students.push(newUser); 
        saveData(); 
        return newUser; 
    },
    updateUser: (id, updates) => { 
        const index = students.findIndex(s => s.id === id); 
        if (index !== -1) { 
            students[index] = { ...students[index], ...updates }; 
            saveData(); 
            return true; 
        } 
        return false; 
    },
    deleteUser: (id) => { 
        students = students.filter(s => s.id !== id); 
        saveData(); 
    },
    blockUser: (id) => { 
        const s = students.find(s => s.id === id); 
        if (s) { s.status = 'blocked'; saveData(); } 
    },
    unblockUser: (id) => { 
        const s = students.find(s => s.id === id); 
        if (s) { s.status = 'active'; saveData(); } 
    }
};

// Мұғалімдер
window.teachersDB = {
    getAllTeachers: () => teachers,
    getTeacherById: (id) => teachers.find(t => t.id === id),
    addTeacher: (data) => { 
        const newId = Math.max(...teachers.map(t => t.id), 0) + 1;
        const newTeacher = { id: newId, ...data, status: 'active' }; 
        teachers.push(newTeacher); 
        saveData(); 
        return newTeacher; 
    },
    updateTeacher: (id, updates) => { 
        const index = teachers.findIndex(t => t.id === id); 
        if (index !== -1) { 
            teachers[index] = { ...teachers[index], ...updates }; 
            saveData(); 
            return true; 
        } 
        return false; 
    },
    deleteTeacher: (id) => { 
        teachers = teachers.filter(t => t.id !== id); 
        saveData(); 
    },
    blockTeacher: (id) => { 
        const t = teachers.find(t => t.id === id); 
        if (t) { t.status = 'blocked'; saveData(); } 
    },
    unblockTeacher: (id) => { 
        const t = teachers.find(t => t.id === id); 
        if (t) { t.status = 'active'; saveData(); } 
    }
};

// Админдер
window.adminDB = {
    getAllAdmins: () => admins,
    addAdmin: (data) => { 
        const newId = Math.max(...admins.map(a => a.id), 0) + 1;
        const newAdmin = { id: newId, ...data }; 
        admins.push(newAdmin); 
        saveData(); 
        return newAdmin; 
    },
    updateAdmin: (id, updates) => { 
        const index = admins.findIndex(a => a.id === id); 
        if (index !== -1) { 
            admins[index] = { ...admins[index], ...updates }; 
            saveData(); 
            return true; 
        } 
        return false; 
    },
    deleteAdmin: (id) => { 
        admins = admins.filter(a => a.id !== id); 
        saveData(); 
    }
};

// Кабинеттер
window.classroomsDB = {
    getAllRooms: () => classrooms,
    getRoomById: (id) => classrooms.find(r => r.id === id),
    findRoomByQR: (qrCode) => classrooms.find(r => r.qrCode === qrCode && !deletedQRs[r.id]),
    addRoom: (data) => { 
        const newId = Math.max(...classrooms.map(r => r.id), 900) + 1;
        const newRoom = { id: newId, ...data, status: 'active', type: 'Кабинет' }; 
        classrooms.push(newRoom); 
        saveData(); 
        return newRoom; 
    },
    updateRoom: (id, updates) => { 
        const index = classrooms.findIndex(r => r.id === id); 
        if (index !== -1) { 
            classrooms[index] = { ...classrooms[index], ...updates }; 
            saveData(); 
            return true; 
        } 
        return false; 
    },
    deleteRoom: (id) => { 
        classrooms = classrooms.filter(r => r.id !== id); 
        saveData(); 
    },
    isQRDeleted: (id) => deletedQRs[id] === true,
    deleteQR: (id) => { deletedQRs[id] = true; saveData(); },
    restoreQR: (id) => { delete deletedQRs[id]; saveData(); },
    restoreAllQRs: () => { deletedQRs = {}; saveData(); },
    getDeletedQRs: () => deletedQRs
};

// Қатысулар
window.attendanceDB = {
    getAllRecords: () => attendanceRecords,
    getRecordsByStudent: (studentId) => attendanceRecords.filter(r => r.studentId === studentId),
    getRecordsByTeacher: (teacherName) => attendanceRecords.filter(r => r.teacher === teacherName),
    getRecordsByRoom: (roomId) => attendanceRecords.filter(r => r.roomId === roomId),
    getRecordsByGroup: (group) => attendanceRecords.filter(r => r.group === group),
    getRecordsByDate: (date) => attendanceRecords.filter(r => r.date === date),
    getTodayRecords: () => {
        const today = new Date().toLocaleDateString('kk-KZ');
        return attendanceRecords.filter(r => r.date === today);
    },
    addRecord: (record) => { 
        const newRecord = { id: Date.now(), ...record }; 
        attendanceRecords.unshift(newRecord); 
        saveData(); 
        updateStudentTotalAttendance();
        return newRecord; 
    },
    deleteRecord: (id) => { 
        attendanceRecords = attendanceRecords.filter(r => r.id !== id); 
        saveData(); 
        updateStudentTotalAttendance();
    },
    getStats: () => {
        const today = new Date().toLocaleDateString('kk-KZ');
        const todayRecords = attendanceRecords.filter(r => r.date === today);
        const uniqueStudents = new Set(attendanceRecords.map(r => r.studentId)).size;
        const totalClasses = new Set(attendanceRecords.map(r => `${r.roomId}_${r.date}`)).size;
        
        return {
            total: attendanceRecords.length,
            today: todayRecords.length,
            uniqueStudents: uniqueStudents,
            totalClasses: totalClasses,
            byGroup: {}
        };
    }
};

// Журнал
window.systemLogDB = {
    getAllLogs: () => systemLogs,
    addLog: (user, action, details) => { 
        const newLog = { 
            id: Date.now(), 
            timestamp: new Date().toISOString(), 
            user, 
            action, 
            details 
        }; 
        systemLogs.unshift(newLog); 
        saveData(); 
    },
    clearLogs: () => { 
        systemLogs = []; 
        saveData(); 
    },
    getLogsByUser: (user) => systemLogs.filter(l => l.user === user)
};

// ==================== ЕСЕПТЕР ====================
window.reportsDB = {
    getAttendanceByGroup: (group) => {
        return attendanceRecords.filter(r => r.group === group);
    },
    getAttendanceByDateRange: (startDate, endDate) => {
        return attendanceRecords.filter(r => {
            const recordDate = r.date.split('.').reverse().join('-');
            return recordDate >= startDate && recordDate <= endDate;
        });
    },
    getStudentAttendanceRate: (studentId) => {
        const student = students.find(s => s.id === studentId);
        if (!student) return 0;
        const totalClasses = new Set(attendanceRecords.map(r => `${r.roomId}_${r.date}`)).size;
        const studentAttended = attendanceRecords.filter(r => r.studentId === studentId).length;
        return totalClasses > 0 ? Math.round((studentAttended / totalClasses) * 100) : 0;
    },
    getTopStudents: (limit = 10) => {
        return [...students]
            .sort((a, b) => b.totalAttendance - a.totalAttendance)
            .slice(0, limit);
    }
};

// ==================== QR КОДТАР ====================
window.qrDB = {
    getAllActiveQRCodes: () => {
        return classrooms
            .filter(r => !deletedQRs[r.id])
            .map(r => ({ id: r.id, name: r.name, qrCode: r.qrCode, subject: r.subject, teacher: r.teacher }));
    },
    getAllDeletedQRCodes: () => {
        return classrooms
            .filter(r => deletedQRs[r.id])
            .map(r => ({ id: r.id, name: r.name, qrCode: r.qrCode, subject: r.subject, teacher: r.teacher }));
    },
    generateQRCodeText: (roomId) => {
        const room = classrooms.find(r => r.id === roomId);
        if (!room) return null;
        return `ROOM_${roomId}_${new Date().getFullYear()}`;
    }
};

// ==================== ИНИЦИАЛИЗАЦИЯ ====================
loadData();
updateStudentTotalAttendance();
saveData();

// Егер деректер бос болса, демо қатысулар қосу
if (attendanceRecords.length === 0) {
    // Демо қатысулар (тест үшін)
    const demoRecords = [
        {
            id: 1001,
            studentId: 1,
            studentName: "Айбек Серік",
            room: "Кабинет 903",
            roomId: 903,
            subject: "Микроконтроллерлеу",
            teacher: "Ізбасар Р.Б.",
            teacherId: 3,
            group: "301",
            date: new Date().toLocaleDateString('kk-KZ'),
            time: "09:30",
            timestamp: Date.now() - 3600000,
            distance: 5
        },
        {
            id: 1002,
            studentId: 4,
            studentName: "Иван Петров",
            room: "Кабинет 904",
            roomId: 904,
            subject: "Мобильді қосымша әзірлеу",
            teacher: "Сыдыкова А.Е.",
            teacherId: 1,
            group: "302",
            date: new Date().toLocaleDateString('kk-KZ'),
            time: "11:00",
            timestamp: Date.now() - 7200000,
            distance: 8
        }
    ];
    attendanceRecords = demoRecords;
    saveData();
    updateStudentTotalAttendance();
}

console.log('✅ main.js loaded!');
console.log('📊 Statistics:');
console.log('   Students:', students.length);
console.log('   Teachers:', teachers.length);
console.log('   Admins:', admins.length);
console.log('   Classrooms:', classrooms.length);
console.log('   Attendance records:', attendanceRecords.length);
console.log('   QR Codes:', classrooms.map(r => ({ name: r.name, qrCode: r.qrCode })));