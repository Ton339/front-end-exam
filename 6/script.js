// ==========================================================================
// 1. ดึง Elements ทั้งหมดมารวมไว้ด้านบน
// ==========================================================================
// ฟอร์มและปุ่ม
const registerForm = document.getElementById("registerForm");
const btnSubmit = document.getElementById("btnSubmit");
const btnReset = document.getElementById("btnReset");

// กล่อง Input
const teamName = document.getElementById("teamName");
const studentId = document.getElementById("studentId");
const contactEmail = document.getElementById("contactEmail");
const githubUrl = document.getElementById("githubUrl");
const teamSize = document.getElementById("teamSize");
const trackSelect = document.getElementById("trackSelect");
const proposalFile = document.getElementById("proposalFile");
const agreeCheck = document.getElementById("agreeCheck");

// กล่องข้อความ Error
const errorTeamName = document.getElementById("errorTeamName");
const errorStudentId = document.getElementById("errorStudentId");
const errorContactEmail = document.getElementById("errorContactEmail");
const errorGithubUrl = document.getElementById("errorGithubUrl");
const errorTeamSize = document.getElementById("errorTeamSize");
const errorTrackSelect = document.getElementById("errorTrackSelect");
const errorProposalFile = document.getElementById("errorProposalFile");
const errorAgreeCheck = document.getElementById("errorAgreeCheck");

// การ์ดพรีวิวบัตรประจำทีม (ฝั่งขวา)
const previewTeamName = document.getElementById("previewTeamName");
const previewStudentId = document.getElementById("previewStudentId");
const previewContactEmail = document.getElementById("previewContactEmail");
const previewGithubUrl = document.getElementById("previewGithubUrl");
const previewTeamSize = document.getElementById("previewTeamSize");
const previewTrackSelect = document.getElementById("previewTrackSelect");
const previewProposalFile = document.getElementById("previewProposalFile");
const previewAgreeCheck = document.getElementById("previewAgreeCheck");


// ==========================================================================
// 2. ส่วนการตรวจ (Validation Logic) - มีหน้าที่เช็คเงื่อนไขแล้วคืนค่า true / false
// ==========================================================================
function checkTeamName() {
    const val = teamName.value.trim();
    return val.length >= 3 && val.length <= 30;
}

function checkStudentId() {
    const val = studentId.value.trim();
    return /^\d{10}$/.test(val); // ตัวเลข 10 หลัก
}

function checkEmail() {
    const val = contactEmail.value.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val); // รูปแบบ user@domain.com
}

function checkGithub() {
    const val = githubUrl.value.trim();
    return /^https:\/\/.+/.test(val); // ขึ้นต้นด้วย https://
}

function checkTeamSize() {
    const val = parseInt(teamSize.value, 10);
    return !isNaN(val) && val >= 2 && val <= 5; // ระหว่าง 2 - 5 คน
}

function checkTrack() {
    return trackSelect.value !== ""; // ต้องเลือก ไม่เป็นค่าว่าง
}

function checkFile() {
    return proposalFile.files.length > 0; // ต้องมีการเลือกไฟล์
}

function checkAgree() {
    return agreeCheck.checked; // ต้องติ๊กถูก
}


// ==========================================================================
// 3. ส่วนการแสดงผล (Display / UI Rendering) - มีหน้าที่เปลี่ยน UI เท่านั้น
// ==========================================================================

// 3.1 ฟังก์ชันแสดง หรือ ซ่อนข้อความ Error
function renderError(errorEl, isValid) {
    if (isValid) {
        errorEl.style.display = "none";  // ผ่าน -> ซ่อน Error
    } else {
        errorEl.style.display = "block"; // ไม่ผ่าน -> แสดง Error
    }
}

// 3.2 ฟังก์ชันอัปเดตข้อมูลบนการ์ดพรีวิวแบบ Real-time
function updatePreview() {
    previewTeamName.textContent = "ชื่อทีม : " + teamName.value.trim();
    previewStudentId.textContent = "รหัสนักศึกษา (หัวหน้า) : " + studentId.value.trim();
    previewContactEmail.textContent = "อีเมลติดต่อ : " + contactEmail.value.trim();
    previewGithubUrl.textContent = "GitHub Repository URL : " + githubUrl.value.trim();
    previewTeamSize.textContent = "จำนวนสมาชิกในทีม : " + (teamSize.value ? teamSize.value + " คน" : "");
    previewTrackSelect.textContent = "หมวดหมู่การแข่งขัน (Track) : " + (trackSelect.value ? trackSelect.value : "");
    previewProposalFile.textContent = "ไฟล์ Proposal/Pitch Deck : " + (proposalFile.files[0] ? proposalFile.files[0].name : "ยังไม่ได้เลือกไฟล์");
    previewAgreeCheck.textContent = "ยินยอมตามกติกา : " + (agreeCheck.checked ? "ยินยอมแล้ว ✅" : "ยังไม่ยินยอม ❌");
}


// ==========================================================================
// 4. ส่วนเชื่อมโยง (Controller / Event Listeners)
// ==========================================================================

// ผูก Event ให้แต่ละ Input ทำงานทั้ง "แสดงผลพรีวิว" และ "ตรวจ Error" ทันทีที่พิมพ์
teamName.addEventListener("input", function () {
    updatePreview();
    renderError(errorTeamName, checkTeamName());
});

studentId.addEventListener("input", function () {
    updatePreview();
    renderError(errorStudentId, checkStudentId());
});

contactEmail.addEventListener("input", function () {
    updatePreview();
    renderError(errorContactEmail, checkEmail());
});

githubUrl.addEventListener("input", function () {
    updatePreview();
    renderError(errorGithubUrl, checkGithub());
});

teamSize.addEventListener("input", function () {
    updatePreview();
    renderError(errorTeamSize, checkTeamSize());
});

trackSelect.addEventListener("change", function () {
    updatePreview();
    renderError(errorTrackSelect, checkTrack());
});

proposalFile.addEventListener("change", function () {
    updatePreview();
    renderError(errorProposalFile, checkFile());
});

agreeCheck.addEventListener("change", function () {
    updatePreview();
    renderError(errorAgreeCheck, checkAgree());
});

// ดักจับเมื่อกดปุ่ม Submit ฟอร์ม
registerForm.addEventListener("submit", function (e) {
    e.preventDefault(); // ระงับการรีเฟรชหน้าเว็บ

    // 1. ตรวจสอบทุกเงื่อนไข
    const isTeamOk = checkTeamName();
    const isIdOk = checkStudentId();
    const isEmailOk = checkEmail();
    const isGitOk = checkGithub();
    const isSizeOk = checkTeamSize();
    const isTrackOk = checkTrack();
    const isFileOk = checkFile();
    const isAgreeOk = checkAgree();

    // 2. สั่งแสดงผล Error ตามผลการตรวจ
    renderError(errorTeamName, isTeamOk);
    renderError(errorStudentId, isIdOk);
    renderError(errorContactEmail, isEmailOk);
    renderError(errorGithubUrl, isGitOk);
    renderError(errorTeamSize, isSizeOk);
    renderError(errorTrackSelect, isTrackOk);
    renderError(errorProposalFile, isFileOk);
    renderError(errorAgreeCheck, isAgreeOk);

    // 3. ถ้าผ่านครบทุกช่อง
    const isAllValid = isTeamOk && isIdOk && isEmailOk && isGitOk && isSizeOk && isTrackOk && isFileOk && isAgreeOk;
    if (isAllValid) {
        alert("🎉 ลงทะเบียนทีมสำเร็จครบถ้วน!");
    }
});

// ดักจับเมื่อกดปุ่ม Reset
registerForm.addEventListener("reset", function () {
    setTimeout(function () {
        // ซ่อน Error ทุกตัว
        [errorTeamName, errorStudentId, errorContactEmail, errorGithubUrl, errorTeamSize, errorTrackSelect, errorProposalFile, errorAgreeCheck]
            .forEach(el => el.style.display = "none");
        // อัปเดตการ์ดพรีวิวกลับเป็นค่าเริ่มต้น
        updatePreview();
    }, 0);
});