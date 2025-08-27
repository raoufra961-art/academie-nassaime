// بيانات مسؤول افتراضي
const adminCredentials = {
    username: "admin",
    password: localStorage.getItem("adminPass") || "1234"
};
const paymentInfo = {
    phone: localStorage.getItem("paymentPhone") || "",
    account: localStorage.getItem("paymentAccount") || ""
};
let users = [];
let lessons = [];
let videos = [];
let lives = [];
let currentUser = null;
let liveRequests = [];

const loginSection = document.getElementById("login-section");
const loginForm = document.getElementById("login-form");
const platformContent = document.getElementById("platform-content");
const clubsSection = document.getElementById("clubs-section");
const sidebar = document.getElementById("sidebar");
const addUserBtn = document.getElementById("add-user-btn");
const addUserForm = document.getElementById("add-user-form");
const usersSection = document.getElementById("users-section");
const usersTableBody = document.querySelector("#users-table tbody");
const addLessonBtn = document.getElementById("add-lesson-btn");
const lessonUpload = document.getElementById("lesson-upload");
const lessonsList = document.getElementById("lessons-list");
const addVideoBtn = document.getElementById("add-video-btn");
const videoUpload = document.getElementById("video-upload");
const videosList = document.getElementById("videos-list");
const showUsersBtn = document.getElementById("show-users-btn");
const logoutBtn = document.getElementById("logout-btn");
const addLiveBtn = document.getElementById("add-live-btn");
const addLiveForm = document.getElementById("add-live-form");
const liveSection = document.getElementById("live-section");
const liveList = document.getElementById("live-list");
const settingsBtn = document.getElementById("settings-btn");
const adminPanelBtn = document.getElementById("admin-panel-btn");
const adminPanel = document.getElementById("admin-panel");
const requestsTableBody = document.querySelector("#requests-table tbody");

const meetLinkArea = document.getElementById("meet-link-area");
const meetLink = document.getElementById("meet-link");

// نافذة الدفع المنبثقة
const livePayModal = document.getElementById("live-pay-modal");
const closePayModal = document.getElementById("close-pay-modal");
const payModalTitle = document.getElementById("pay-modal-title");
const paymentForm = document.getElementById("payment-form");
const paymentStatus = document.getElementById("payment-status");

// تعريف أقسام التنقل العلوي
const lessonsSection = document.getElementById("lessons-section");
const videosSection = document.getElementById("videos-section");
const liveSectionTab = document.getElementById("live-section");
const usersSectionTab = document.getElementById("users-section");
const addUserFormTab = document.getElementById("add-user-form");
const addLiveFormTab = document.getElementById("add-live-form");
const adminPanelTab = document.getElementById("admin-panel");

function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("lessons", JSON.stringify(lessons));
    localStorage.setItem("videos", JSON.stringify(videos));
    localStorage.setItem("lives", JSON.stringify(lives));
}
function loadData() {
    users = JSON.parse(localStorage.getItem("users")) || [];
    lessons = JSON.parse(localStorage.getItem("lessons")) || [];
    videos = JSON.parse(localStorage.getItem("videos")) || [];
    lives = JSON.parse(localStorage.getItem("lives")) || [];
}
function saveLiveRequests() {
    localStorage.setItem("liveRequests", JSON.stringify(liveRequests));
}
function loadLiveRequests() {
    liveRequests = JSON.parse(localStorage.getItem("liveRequests")) || [];
}

loadData();
loadLiveRequests();

// تسجيل الدخول
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("login-username").value.trim();
    const pass = document.getElementById("login-password").value.trim();
    if (user === adminCredentials.username && pass === adminCredentials.password) {
        currentUser = { username: user, role: "admin" };
        showPlatform();
        return;
    }
    const foundUser = users.find(u => u.username === user && u.password === pass && u.status === "مفعل");
    if (foundUser) {
        currentUser = { username: user, role: "user" };
        showPlatform();
        return;
    }
    alert("بيانات الدخول خاطئة أو الحساب محظور!");
});

function showSidebarButtons() {
    // أولاً: إخفاء كل شيء
    [
        addUserBtn, addLessonBtn, addVideoBtn, showUsersBtn, addLiveBtn, settingsBtn, adminPanelBtn, logoutBtn
    ].forEach(btn => btn.style.display = "none");
    // ثم إظهار المناسب
    if (!currentUser) return;
    if (currentUser.role === "admin") {
        addUserBtn.style.display = "";
        addLessonBtn.style.display = "";
        addVideoBtn.style.display = "";
        showUsersBtn.style.display = "";
        addLiveBtn.style.display = "";
        settingsBtn.style.display = "";
        adminPanelBtn.style.display = "";
        logoutBtn.style.display = "";
    } else if (currentUser.role === "user") {
        logoutBtn.style.display = "";
    }
}

function showPlatform() {
    loginSection.style.display = "none";
    platformContent.style.display = "block";
    clubsSection.style.display = "none";
    showSidebarButtons();
    renderUsers();
    renderLessons();
    renderVideos();
    renderLives();
    lessonsSection.style.display = "block";
    videosSection.style.display = "block";
    liveSectionTab.style.display = "none";
    usersSectionTab.style.display = "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
}

// تسجيل الخروج
logoutBtn.onclick = function() {
    currentUser = null;
    loginForm.reset();
    loginSection.style.display = "block";
    platformContent.style.display = "none";
    clubsSection.style.display = "block";
    [
        addUserBtn, addLessonBtn, addVideoBtn, showUsersBtn, addLiveBtn, settingsBtn, adminPanelBtn, logoutBtn
    ].forEach(btn => btn.style.display = "none");
};

// إظهار وإخفاء النماذج
addUserBtn.onclick = () => {
    addUserFormTab.style.display = addUserFormTab.style.display === "none" ? "block" : "none";
    usersSectionTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
};
addLessonBtn.onclick = () => {
    lessonUpload.click();
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
};
addVideoBtn.onclick = () => {
    videoUpload.click();
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
};
showUsersBtn.onclick = () => {
    usersSectionTab.style.display = usersSectionTab.style.display === "none" ? "block" : "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
};
addLiveBtn.onclick = () => {
    addLiveFormTab.style.display = addLiveFormTab.style.display === "none" ? "block" : "none";
    addUserFormTab.style.display = "none";
    usersSectionTab.style.display = "none";
    adminPanelTab.style.display = "none";
};
adminPanelBtn.onclick = () => {
    adminPanelTab.style.display = adminPanelTab.style.display === "none" ? "block" : "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    usersSectionTab.style.display = "none";
    renderRequests();
};

// إضافة مستخدم
addUserForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("new-username").value.trim();
    const password = document.getElementById("new-password").value.trim();
    if (!username || !password) return;
    if (users.some(u => u.username === username)) {
        alert("اسم المستخدم مستخدم سابقًا!");
        return;
    }
    users.push({ username, password, status: "مفعل" });
    saveData();
    renderUsers();
    addUserForm.reset();
    addUserFormTab.style.display = "none";
});
function renderUsers() {
    usersTableBody.innerHTML = "";
    users.forEach((user, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${user.username}</td>
            <td>${user.password}</td>
            <td>${user.status}</td>
            <td>
                <button onclick="toggleBan(${i})">${user.status === "مفعل" ? "حظر" : "رفع الحظر"}</button>
            </td>
        `;
        usersTableBody.appendChild(tr);
    });
}
window.toggleBan = function(index) {
    users[index].status = users[index].status === "مفعل" ? "محظور" : "مفعل";
    saveData();
    renderUsers();
};

// رفع درس جديد
lessonUpload.addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(ev) {
            lessons.push({ name: file.name, url: ev.target.result });
            saveData();
            renderLessons();
        }
        reader.readAsDataURL(file);
    }
    lessonUpload.value = "";
});
function renderLessons() {
    lessonsList.innerHTML = "";
    lessons.forEach((lesson, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${lesson.name}</span>
            <span>
                <a class="lesson-download" href="${lesson.url}" download="${lesson.name}">تحميل</a>
                <a class="lesson-open" href="${lesson.url}" target="_blank">فتح الملف</a>
                <button class="delete-lesson-btn" style="margin-right:8px;background:#d74444;color:#fff;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;" onclick="deleteLesson(${i})">حذف</button>
            </span>
        `;
        lessonsList.appendChild(li);
    });
}
window.deleteLesson = function(index) {
    if(confirm("هل أنت متأكد من حذف هذا الدرس؟")) {
        lessons.splice(index, 1);
        saveData();
        renderLessons();
    }
};

// رفع فيديو
videoUpload.addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(ev) {
            videos.push({ name: file.name, url: ev.target.result });
            saveData();
            renderVideos();
        }
        reader.readAsDataURL(file);
    }
    videoUpload.value = "";
});
function renderVideos() {
    videosList.innerHTML = "";
    videos.forEach((video, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${video.name}</strong>
            <span>
                <a class="video-download" href="${video.url}" download="${video.name}">تحميل</a>
                <a class="video-open" href="${video.url}" target="_blank">فتح الفيديو</a>
                <button class="delete-video-btn" style="margin-right:8px;background:#d74444;color:#fff;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;" onclick="deleteVideo(${i})">حذف</button>
            </span>
            <br>
            <video controls width="250">
                <source src="${video.url}">
                متصفحك لا يدعم تشغيل الفيديو.
            </video>
        `;
        videosList.appendChild(li);
    });
}
window.deleteVideo = function(index) {
    if(confirm("هل أنت متأكد من حذف هذا الفيديو؟")) {
        videos.splice(index, 1);
        saveData();
        renderVideos();
    }
};

// الدروس المباشرة
addLiveForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const title = document.getElementById("live-title").value.trim();
    const link = document.getElementById("live-link-input").value.trim();
    if (!title || !link) return;
    lives.push({ title, link });
    saveData();
    renderLives();
    addLiveForm.reset();
    addLiveFormTab.style.display = "none";
    meetLink.href = link;
});
function renderLives() {
    liveList.innerHTML = "";
    if (lives.length === 0) {
        liveList.innerHTML = "<li>لا يوجد دروس مباشرة حاليا</li>";
    } else {
        lives.forEach((live, idx) => {
            let btns = '';
            if (currentUser && currentUser.role === "admin") {
                btns = `<button class="delete-live-btn" onclick="deleteLive(${idx})">حذف</button>`;
            }
            let userAction = '';
            if (currentUser && currentUser.role === "user") {
                // استخدم البريد من sessionStorage إن وُجد (وهو البريد الذي أرسله الطالب في الطلب) وليس اسم المستخدم
                let storedEmail = window.sessionStorage.getItem("lastPayUserEmail") || "";
                let liveTitle = live.title;
                let req = liveRequests.find(
                    r => r.email === storedEmail && r.liveTitle === liveTitle
                );
                if (req) {
                    if (req.status === "مقبول") {
                        userAction = `<a href="${live.link}" class="live-link-enabled" target="_blank">✅ يمكنك الانضمام الآن</a>`;
                    } else if (req.status === "مرفوض") {
                        userAction = `<span style="color:#d74444; font-weight:bold;">❌ تم رفض طلبك من الإدارة</span>`;
                    } else {
                        userAction = `<span style="color:#888;">بانتظار موافقة الإدارة...</span>`;
                    }
                } else {
                    userAction = `<button class="live-join" onclick="showPayModal('${encodeURIComponent(live.title)}')">طلب الحضور</button>`;
                }
            }
            liveList.innerHTML += `
                <li>
                    <span class="live-title">${live.title}</span>
                    <span>
                        <span class="live-link-disabled">${live.link}</span>
                        ${userAction}
                        ${btns}
                    </span>
                </li>
            `;
        });
    }
    meetLinkArea.style.display = "none";
}
window.deleteLive = function(idx) {
    if(confirm("هل أنت متأكد من حذف هذا الدرس المباشر؟")) {
        lives.splice(idx, 1);
        saveData();
        renderLives();
    }
};

// نافذة الدفع المنبثقة
function showPayModal(title) {
    document.getElementById("pay-modal-title").textContent = "الدفع لحضور الدرس: " + decodeURIComponent(title);
    document.getElementById("pay-live-title").value = decodeURIComponent(title);
    document.getElementById("pay-user-name").value = "";
    document.getElementById("pay-user-email").value = "";
    document.getElementById("pay-account-number").value = "";
    document.getElementById("pay-transfer-img").value = "";
    paymentStatus.style.display = "none";
    livePayModal.style.display = "flex";
}
document.getElementById("close-pay-modal").onclick = function() {
    livePayModal.style.display = "none";
};
window.onclick = function(e){
    if(e.target === livePayModal) livePayModal.style.display = "none";
};

// نموذج الدفع
paymentForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("pay-user-name").value.trim();
    const email = document.getElementById("pay-user-email").value.trim();
    const accountNumber = document.getElementById("pay-account-number").value.trim();
    const liveTitle = document.getElementById("pay-live-title").value.trim();
    const fileInput = document.getElementById("pay-transfer-img");
    const file = fileInput.files[0];
    if (name.length < 3 || email.length < 6) {
        showPayStatus("يرجى إدخال اسم وبريد صحيح.", "error");
        return;
    }
    if (!accountNumber) {
        showPayStatus("يرجى إدخال رقم الحساب الذي أرسلت منه.", "error");
        return;
    }
    if (!file) {
        showPayStatus("يرجى رفع صورة عن وصل التحويل.", "error");
        return;
    }
    const reader = new FileReader();
    reader.onload = function(ev) {
        liveRequests.push({
            liveTitle,
            name,
            email,
            accountNumber,
            status: "بانتظار القبول",
            img: ev.target.result
        });
        saveLiveRequests();
        paymentForm.reset();
        showPayStatus("تم إرسال طلبك إلى الإدارة، سيتم الرد بعد المراجعة.", "success");
        // احفظ البريد والدرس لكي نبحث بهما لاحقاً حتى عند تحديث الصفحة
        window.sessionStorage.setItem("lastPayUserEmail", email);
        window.sessionStorage.setItem("lastPayLiveTitle", liveTitle);
        setTimeout(()=>{
            livePayModal.style.display = "none";
            renderLives();
        }, 1500);
    };
    reader.readAsDataURL(file);
});

function showPayStatus(msg, type) {
    paymentStatus.style.display = "block";
    paymentStatus.textContent = msg;
    paymentStatus.className = "";
    paymentStatus.classList.add(type);
}

// لوحة الإدارة: مراجعة الطلبات
function renderRequests() {
    loadLiveRequests();
    requestsTableBody.innerHTML = "";
    liveRequests.forEach((req, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${req.liveTitle || ""}</td>
            <td>${req.name}</td>
            <td>${req.email}</td>
            <td>${req.accountNumber || ""}</td>
            <td>
                ${req.img ? `<a href="${req.img}" target="_blank"><img src="${req.img}" alt="وصل التحويل"></a>` : ""}
            </td>
            <td>${req.status}</td>
            <td>
                <button onclick="acceptRequest(${i})" ${req.status!=="بانتظار القبول"?'disabled':''}>قبول</button>
                <button onclick="rejectRequest(${i})" ${req.status!=="بانتظار القبول"?'disabled':''}>رفض</button>
            </td>
        `;
        requestsTableBody.appendChild(tr);
    });
}
window.acceptRequest = function(i) {
    liveRequests[i].status = "مقبول";
    saveLiveRequests();
    renderRequests();
    renderLives();
};
window.rejectRequest = function(i) {
    liveRequests[i].status = "مرفوض";
    saveLiveRequests();
    renderRequests();
    renderLives();
};

// شريط التنقل العلوي
document.getElementById("home-link").onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "block";
    videosSection.style.display = "block";
    liveSectionTab.style.display = "none";
    usersSectionTab.style.display = "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
    setNavActive(this);
};
document.getElementById("lessons-link").onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "block";
    videosSection.style.display = "none";
    liveSectionTab.style.display = "none";
    usersSectionTab.style.display = "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
    setNavActive(this);
};
document.getElementById("videos-link").onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "none";
    videosSection.style.display = "block";
    liveSectionTab.style.display = "none";
    usersSectionTab.style.display = "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
    setNavActive(this);
};
document.getElementById("live-link").onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "none";
    videosSection.style.display = "none";
    liveSectionTab.style.display = "block";
    usersSectionTab.style.display = "none";
    addUserFormTab.style.display = "none";
    addLiveFormTab.style.display = "none";
    adminPanelTab.style.display = "none";
    renderLives();
    setNavActive(this);
};
function setNavActive(link) {
    document.querySelectorAll('.navbar ul li a').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
}

// نافذة الإعدادات للأدمن مع حماية بكلمة سر وحقول إضافية
const settingsModal = document.getElementById("settings-modal");
const closeSettings = document.getElementById("close-settings");
const saveSettings = document.getElementById("save-settings");
const settingsSaved = document.getElementById("settings-saved");
const settingsAdminPass = document.getElementById("settings-admin-pass");
const settingsPhone = document.getElementById("settings-phone");
const settingsAccount = document.getElementById("settings-account");
const settingsAuthArea = document.getElementById("settings-auth-area");
const settingsAuthPass = document.getElementById("settings-auth-pass");
const settingsAuthBtn = document.getElementById("settings-auth-btn");
const settingsAuthError = document.getElementById("settings-auth-error");
const settingsFormArea = document.getElementById("settings-form-area");

settingsBtn.onclick = () => {
    settingsModal.style.display = "flex";
    settingsAuthArea.style.display = "block";
    settingsFormArea.style.display = "none";
    settingsAuthPass.value = "";
    settingsAuthError.style.display = "none";
};
settingsAuthBtn.onclick = function() {
    if(settingsAuthPass.value === adminCredentials.password) {
        settingsAuthArea.style.display = "none";
        settingsFormArea.style.display = "block";
        settingsAdminPass.value = adminCredentials.password;
        settingsPhone.value = paymentInfo.phone;
        settingsAccount.value = paymentInfo.account;
    } else {
        settingsAuthError.style.display = "block";
    }
};
closeSettings.onclick = function() {
    settingsModal.style.display = "none";
    settingsSaved.style.display = "none";
    settingsAuthError.style.display = "none";
    settingsAuthPass.value = "";
    settingsFormArea.style.display = "none";
    settingsAuthArea.style.display = "block";
};
saveSettings.onclick = function() {
    if(settingsAdminPass.value.length<3) return alert("كلمة المرور قصيرة!");
    adminCredentials.password = settingsAdminPass.value;
    paymentInfo.phone = settingsPhone.value.trim();
    paymentInfo.account = settingsAccount.value.trim();
    localStorage.setItem("adminPass", settingsAdminPass.value);
    localStorage.setItem("paymentPhone", paymentInfo.phone);
    localStorage.setItem("paymentAccount", paymentInfo.account);
    settingsSaved.style.display = "block";
    setTimeout(()=> {
        settingsSaved.style.display="none";
        settingsModal.style.display="none";
        settingsFormArea.style.display = "none";
        settingsAuthArea.style.display = "block";
    }, 1200);
};

// عند أول تحميل
if (!currentUser) {
    clubsSection.style.display = "block";
    [
        addUserBtn, addLessonBtn, addVideoBtn, showUsersBtn, addLiveBtn, settingsBtn, adminPanelBtn, logoutBtn
    ].forEach(btn => btn.style.display = "none");
}