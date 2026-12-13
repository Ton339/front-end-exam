/**
 * 05.js - Comprehensive Form Validation
 * ระบบตรวจสอบความถูกต้องของฟอร์มลงทะเบียนแบบครบวงจร
 * ครอบคลุม: Real-time Feedback, Regex Patterns, Password Matching, Checkbox & Error Handling
 */

// ==========================================================================
// 1. DOM Elements Selection
// ==========================================================================
// Form & Inputs
const regForm = document.getElementById('regForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const phone = document.getElementById('phone');
const age = document.getElementById('age');
const termsCheck = document.getElementById('termsCheck');

// Error Elements
const errorFullName = document.getElementById('errorFullName');
const errorEmail = document.getElementById('errorEmail');
const errorPassword = document.getElementById('errorPassword');
const errorConfirmPassword = document.getElementById('errorConfirmPassword');
const errorPhone = document.getElementById('errorPhone');
const errorAge = document.getElementById('errorAge');
const errorTerms = document.getElementById('errorTerms');

// Interactive & Buttons
const btnSubmit = document.getElementById('btnSubmit');
const btnReset = document.getElementById('btnReset');
const btnSample = document.getElementById('btnSample');
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

// Password Strength
const passStrengthIndicator = document.getElementById('passStrengthIndicator');
const passStrengthText = document.getElementById('passStrengthText');

// Checklist Items
const chkFullName = document.getElementById('chkFullName');
const chkEmail = document.getElementById('chkEmail');
const chkPassword = document.getElementById('chkPassword');
const chkConfirmPassword = document.getElementById('chkConfirmPassword');
const chkPhone = document.getElementById('chkPhone');
const chkAge = document.getElementById('chkAge');
const chkTerms = document.getElementById('chkTerms');
const overallBadge = document.getElementById('overallBadge');

// Modal Elements
const successModal = document.getElementById('successModal');
const modalSummaryContent = document.getElementById('modalSummaryContent');
const btnCloseModal = document.getElementById('btnCloseModal');

// ==========================================================================
// 2. Regular Expressions (Regex) สำหรับตรวจสอบรูปแบบ
// ==========================================================================
// อีเมล: ต้องมี @ และชื่อโดเมนพร้อมจุด
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// เบอร์โทรศัพท์: 10 หลัก ขึ้นต้นด้วย 0
const PHONE_REGEX = /^0[0-9]{9}$/;

// รหัสผ่าน: อย่างน้อย 8 ตัวอักษร มีทั้งตัวอักษรและตัวเลข
const PASS_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

// ==========================================================================
// 3. Helper Functions สำหรับจัดการสถานะความถูกต้อง (Validation States)
// ==========================================================================

/**
 * ตั้งค่าสถานะ Valid / Invalid ให้กับ Input และแสดง/ซ่อนข้อความ Error
 */
function setFieldStatus(inputEl, errorEl, checkItemEl, isValid, errorMessage) {
    if (isValid) {
        inputEl.classList.remove('is-invalid');
        inputEl.classList.add('is-valid');
        errorEl.textContent = '';
        errorEl.classList.remove('visible');

        if (checkItemEl) {
            checkItemEl.className = 'check-item valid';
        }
    } else {
        inputEl.classList.remove('is-valid');
        inputEl.classList.add('is-invalid');
        errorEl.textContent = errorMessage;
        errorEl.classList.add('visible');

        if (checkItemEl) {
            checkItemEl.className = 'check-item invalid';
        }
    }

    updateOverallProgress();
    return isValid;
}

/**
 * รีเซ็ตสถานะของฟิลด์กลับสู่ค่าเริ่มต้น (Pending)
 */
function resetFieldStatus(inputEl, errorEl, checkItemEl) {
    inputEl.classList.remove('is-valid', 'is-invalid');
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
    if (checkItemEl) {
        checkItemEl.className = 'check-item pending';
    }
}

// ==========================================================================
// 4. Individual Validation Functions (ฟังก์ชันตรวจสอบรายช่อง)
// ==========================================================================

// 1. ตรวจสอบชื่อ-นามสกุล: ห้ามว่าง และต้องมีอย่างน้อย 3 ตัวอักษร
function validateFullName() {
    const val = fullName.value.trim();
    if (val === '') {
        return setFieldStatus(fullName, errorFullName, chkFullName, false, 'กรุณากรอกชื่อ-นามสกุล');
    }
    if (val.length < 3) {
        return setFieldStatus(fullName, errorFullName, chkFullName, false, 'กรุณากรอกชื่อ-นามสกุลอย่างน้อย 3 ตัวอักษร');
    }
    return setFieldStatus(fullName, errorFullName, chkFullName, true, '');
}

// 2. ตรวจสอบอีเมล: ตรงตามรูปแบบ Regex
function validateEmail() {
    const val = email.value.trim();
    if (val === '') {
        return setFieldStatus(email, errorEmail, chkEmail, false, 'กรุณากรอกอีเมล');
    }
    const isValid = EMAIL_REGEX.test(val);
    return setFieldStatus(email, errorEmail, chkEmail, isValid, 'รูปแบบอีเมลไม่ถูกต้อง (เช่น user@example.com)');
}

// 3. ตรวจสอบรหัสผ่าน: 8 ตัวขึ้นไป และมีทั้งตัวอักษร+ตัวเลข
function validatePassword() {
    const val = password.value;
    updatePasswordStrength(val);

    if (val === '') {
        return setFieldStatus(password, errorPassword, chkPassword, false, 'กรุณากรอกรหัสผ่าน');
    }
    const isValid = PASS_REGEX.test(val);
    const result = setFieldStatus(password, errorPassword, chkPassword, isValid, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และมีทั้งตัวอักษร+ตัวเลข');

    // เมื่อรหัสผ่านเปลี่ยน ให้ตรวจสอบยืนยันรหัสผ่านซ้ำอีกครั้งด้วย
    if (confirmPassword.value !== '') {
        validateConfirmPassword();
    }
    return result;
}

// 4. ตรวจสอบยืนยันรหัสผ่าน: ต้องตรงกับช่องรหัสผ่าน 100%
function validateConfirmPassword() {
    const val = confirmPassword.value;
    const originalPass = password.value;

    if (val === '') {
        return setFieldStatus(confirmPassword, errorConfirmPassword, chkConfirmPassword, false, 'กรุณากรอกยืนยันรหัสผ่าน');
    }
    const isMatch = (val === originalPass);
    return setFieldStatus(confirmPassword, errorConfirmPassword, chkConfirmPassword, isMatch, 'รหัสผ่านทั้งสองช่องไม่ตรงกัน');
}

// 5. ตรวจสอบเบอร์โทรศัพท์: 10 หลัก ขึ้นต้นด้วย 0
function validatePhone() {
    const val = phone.value.trim();
    if (val === '') {
        return setFieldStatus(phone, errorPhone, chkPhone, false, 'กรุณากรอกเบอร์โทรศัพท์');
    }
    const isValid = PHONE_REGEX.test(val);
    return setFieldStatus(phone, errorPhone, chkPhone, isValid, 'เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลักขึ้นต้นด้วย 0');
}

// 6. ตรวจสอบอายุ: 18 - 99 ปี
function validateAge() {
    const val = age.value.trim();
    if (val === '') {
        return setFieldStatus(age, errorAge, chkAge, false, 'กรุณากรอกอายุ');
    }
    const ageNum = parseInt(val, 10);
    const isValid = !isNaN(ageNum) && ageNum >= 18 && ageNum <= 99;
    return setFieldStatus(age, errorAge, chkAge, isValid, 'ผู้สมัครต้องมีอายุระหว่าง 18 ถึง 99 ปี');
}

// 7. ตรวจสอบการยอมรับเงื่อนไข: ต้องติ๊กถูก
function validateTerms() {
    const isChecked = termsCheck.checked;
    if (isChecked) {
        errorTerms.textContent = '';
        errorTerms.classList.remove('visible');
        chkTerms.className = 'check-item valid';
    } else {
        errorTerms.textContent = 'กรุณายอมรับเงื่อนไขและข้อตกลงก่อนลงทะเบียน';
        errorTerms.classList.add('visible');
        chkTerms.className = 'check-item invalid';
    }
    updateOverallProgress();
    return isChecked;
}

// ==========================================
// 5. Password Strength Meter Calculation
// ==========================================
function updatePasswordStrength(val) {
    if (!val) {
        passStrengthIndicator.className = 'pass-strength-fill';
        passStrengthIndicator.style.width = '0%';
        passStrengthText.textContent = 'ระดับความปลอดภัยรหัสผ่าน';
        passStrengthText.style.color = '#64748b';
        return;
    }

    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++; // มีสัญลักษณ์พิเศษ

    if (score <= 1) {
        passStrengthIndicator.className = 'pass-strength-fill weak';
        passStrengthText.textContent = 'ความปลอดภัย: ต่ำ (Weak) 🔴';
        passStrengthText.style.color = '#ef4444';
    } else if (score === 2 || score === 3) {
        passStrengthIndicator.className = 'pass-strength-fill medium';
        passStrengthText.textContent = 'ความปลอดภัย: ปานกลาง (Medium) 🟡';
        passStrengthText.style.color = '#f59e0b';
    } else {
        passStrengthIndicator.className = 'pass-strength-fill strong';
        passStrengthText.textContent = 'ความปลอดภัย: สูงมาก (Strong) 🟢';
        passStrengthText.style.color = '#10b981';
    }
}

// ==========================================
// 6. Overall Progress Checklist Tracker
// ==========================================
function updateOverallProgress() {
    const validItems = document.querySelectorAll('.checklist .check-item.valid').length;
    const totalItems = 7;

    if (validItems === totalItems) {
        overallBadge.className = 'status-badge badge-success';
        overallBadge.textContent = 'พร้อมส่งข้อมูล (7/7) ✅';
    } else {
        overallBadge.className = 'status-badge badge-pending';
        overallBadge.textContent = `รอดำเนินการ (${validItems}/${totalItems})`;
    }
}

// ==========================================================================
// 7. Event Listeners: Real-time & On Blur Checking
// ==========================================================================

// ชื่อ-นามสกุล
fullName.addEventListener('input', validateFullName);
fullName.addEventListener('blur', validateFullName);

// อีเมล
email.addEventListener('input', validateEmail);
email.addEventListener('blur', validateEmail);

// รหัสผ่าน
password.addEventListener('input', validatePassword);
password.addEventListener('blur', validatePassword);

// ยืนยันรหัสผ่าน
confirmPassword.addEventListener('input', validateConfirmPassword);
confirmPassword.addEventListener('blur', validateConfirmPassword);

// เบอร์โทรศัพท์
phone.addEventListener('input', function() {
    // กรองให้รับเฉพาะตัวเลข
    this.value = this.value.replace(/[^0-9]/g, '');
    validatePhone();
});
phone.addEventListener('blur', validatePhone);

// อายุ
age.addEventListener('input', validateAge);
age.addEventListener('blur', validateAge);

// ข้อตกลง
termsCheck.addEventListener('change', validateTerms);

// ==========================================================================
// 8. Form Submission Handling (ตรวจสอบทุกช่องเมื่อกด Submit)
// ==========================================================================
regForm.addEventListener('submit', function(e) {
    e.preventDefault(); // สำคัญมาก: ระงับการ Reload หน้าเว็บ

    // ตรวจสอบครบทั้ง 7 เงื่อนไข
    const isNameOk = validateFullName();
    const isEmailOk = validateEmail();
    const isPassOk = validatePassword();
    const isConfirmOk = validateConfirmPassword();
    const isPhoneOk = validatePhone();
    const isAgeOk = validateAge();
    const isTermsOk = validateTerms();

    const isAllValid = isNameOk && isEmailOk && isPassOk && isConfirmOk && isPhoneOk && isAgeOk && isTermsOk;

    if (!isAllValid) {
        // หาฟิลด์แรกที่ผิดพลาดแล้วเลื่อนไปโฟกัสที่ช่องนั้นทันที
        const firstInvalid = regForm.querySelector('.form-control.is-invalid') || (termsCheck.checked ? null : termsCheck);
        if (firstInvalid) {
            firstInvalid.focus();
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    // ผ่านการตรวจสอบครบทุกช่อง -> แสดงผลใน Modal สำเร็จ
    showSuccessModal();
});

// ==========================================
// 9. Show / Hide Password Toggles
// ==========================================
function setupPasswordToggle(button, input) {
    button.addEventListener('click', function() {
        const isPassword = input.getAttribute('type') === 'password';
        input.setAttribute('type', isPassword ? 'text' : 'password');
        this.textContent = isPassword ? '🔒' : '👁️';
        this.title = isPassword ? 'ซ่อนรหัสผ่าน' : 'ดูรหัสผ่าน';
    });
}

setupPasswordToggle(togglePassword, password);
setupPasswordToggle(toggleConfirmPassword, confirmPassword);

// ==========================================
// 10. Sample Data & Reset Handlers
// ==========================================

// เติมข้อมูลตัวอย่างที่ถูกต้องทั้งหมดเพื่ออำนวยความสะดวกในการตรวจ
btnSample.addEventListener('click', function() {
    fullName.value = 'ก้องเกียรติ วิจิตรศิลป์';
    email.value = 'kongkiat.dev@example.com';
    password.value = 'Passw0rd123';
    confirmPassword.value = 'Passw0rd123';
    phone.value = '0891234567';
    age.value = '24';
    termsCheck.checked = true;

    // ตรวจสอบทุกช่องทันที
    validateFullName();
    validateEmail();
    validatePassword();
    validateConfirmPassword();
    validatePhone();
    validateAge();
    validateTerms();
});

// ล้างข้อมูลฟอร์มกลับเป็นสถานะเริ่มต้น
btnReset.addEventListener('click', function() {
    regForm.reset();
    resetFieldStatus(fullName, errorFullName, chkFullName);
    resetFieldStatus(email, errorEmail, chkEmail);
    resetFieldStatus(password, errorPassword, chkPassword);
    resetFieldStatus(confirmPassword, errorConfirmPassword, chkConfirmPassword);
    resetFieldStatus(phone, errorPhone, chkPhone);
    resetFieldStatus(age, errorAge, chkAge);
    
    errorTerms.textContent = '';
    errorTerms.classList.remove('visible');
    chkTerms.className = 'check-item pending';

    updatePasswordStrength('');
    updateOverallProgress();
    fullName.focus();
});

// ==========================================
// 11. Modal Popup Functions
// ==========================================
function showSuccessModal() {
    modalSummaryContent.innerHTML = `
        <div class="summary-row">
            <span class="summary-label">ชื่อ-นามสกุล:</span>
            <span class="summary-val">${escapeHtml(fullName.value)}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">อีเมล:</span>
            <span class="summary-val">${escapeHtml(email.value)}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">เบอร์โทรศัพท์:</span>
            <span class="summary-val">${escapeHtml(phone.value)}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">อายุ:</span>
            <span class="summary-val">${escapeHtml(age.value)} ปี</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">สถานะเงื่อนไข:</span>
            <span class="summary-val" style="color:#10b981;">ยินยอมเรียบร้อย ✅</span>
        </div>
    `;

    successModal.style.display = 'flex';
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

btnCloseModal.addEventListener('click', function() {
    successModal.style.display = 'none';
});

// ปิด Modal เมื่อคลิกพื้นหลัง
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        successModal.style.display = 'none';
    }
});

// เริ่มต้นหน้าเว็บ
updateOverallProgress();
