/**
 * 03.js - Real-time Form Mirroring & Card Preview using Vanilla JavaScript
 * สาธิตการดักจับ Event 'input' และการอัปโหลดไฟล์รูปภาพจากเครื่อง (File Upload / FileReader)
 */

// ==========================================
// 1. DOM Elements Selection
// ==========================================
// ฟอร์มฝั่งซ้าย (Input Elements)
const fileInput = document.getElementById('fileInput');
const fileNameDisplay = document.getElementById('fileNameDisplay');
const imageInput = document.getElementById('imageInput'); // Fallback ถ้ามี
const nameInput = document.getElementById('nameInput');
const roleInput = document.getElementById('roleInput');
const tagInput = document.getElementById('tagInput');
const descInput = document.getElementById('descInput');

// การ์ดฝั่งขวา (Display Elements)
const cardImage = document.getElementById('cardImage');
const cardImageName = document.getElementById('cardImageName');
const cardName = document.getElementById('cardName');
const cardRole = document.getElementById('cardRole');
const cardTag = document.getElementById('cardTag');
const cardDesc = document.getElementById('cardDesc');

// ปุ่มควบคุมและคีย์ลัด
const btnReset = document.getElementById('btnReset');
const btnSample = document.getElementById('btnSample');
const chipButtons = document.querySelectorAll('.btn-chip');
const btnLike = document.getElementById('btnLike');

// ==========================================
// 2. Preset & Placeholder Images (ทำงานได้แม้ออฟไลน์)
// ==========================================
// รูป Placeholder พื้นฐานแบบ SVG Data URI
const DEFAULT_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='220' viewBox='0 0 400 220'%3E%3Crect width='400' height='220' fill='%23e2e8f0'/%3E%3Ccircle cx='200' cy='90' r='36' fill='%23cbd5e1'/%3E%3Cpath d='M140 170c0-33 27-60 60-60s60 27 60 60' fill='%23cbd5e1'/%3E%3Ctext x='50%25' y='195' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='bold' fill='%2364748b'%3E%E0%B8%A3%E0%B8%B9%E0%B8%9B%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%88%E0%B8%B0%E0%B9%81%E0%B8%AA%E0%B8%94%E0%B8%87%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B5%E0%B9%88 (No Image)%3C/text%3E%3C/svg%3E";

// คลังภาพตัวอย่างตามคีย์เวิร์ด
const PRESET_IMAGES = {
    cat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    nature: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    developer: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
    coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    city: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80'
};

// ==========================================
// 3. Image Handling (File Upload & Presets)
// ==========================================

// 1. รับรูปจากไฟล์ที่ผู้ใช้เลือก (FileReader)
if (fileInput) {
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files && e.target.files[0];
        if (file) {
            // ตรวจสอบว่าต้องเป็นไฟล์รูปภาพ
            if (!file.type.startsWith('image/')) {
                alert('กรุณาเลือกไฟล์รูปภาพเท่านั้น (เช่น JPG, PNG, GIF, WebP)');
                return;
            }

            // ใช้ FileReader อ่านไฟล์เป็น Base64 Data URL เพื่อแสดงผลทันที
            const reader = new FileReader();
            reader.onload = function(event) {
                cardImage.src = event.target.result;
                if (cardImageName) cardImageName.textContent = file.name;
                if (fileNameDisplay) fileNameDisplay.textContent = `📁 ${file.name}`;
                if (imageInput) imageInput.value = file.name;
            };
            reader.readAsDataURL(file);
        }
    });
}

// 2. ฟังก์ชันตั้งค่ารูปภาพจาก Preset
function setPresetImage(key) {
    if (PRESET_IMAGES[key]) {
        cardImage.src = PRESET_IMAGES[key];
        if (cardImageName) cardImageName.textContent = key;
        if (fileNameDisplay) fileNameDisplay.textContent = `ตัวอย่าง: ${key}`;
        if (fileInput) fileInput.value = '';
        if (imageInput) imageInput.value = key;
    }
}

// ฟังก์ชันรีเซ็ตรูปภาพกลับเป็นค่าเริ่มต้น
function resetImage() {
    cardImage.src = DEFAULT_PLACEHOLDER;
    if (cardImageName) cardImageName.textContent = 'ยังไม่ได้เลือกรูปภาพ';
    if (fileNameDisplay) fileNameDisplay.textContent = 'ยังไม่ได้เลือกไฟล์';
    if (fileInput) fileInput.value = '';
    if (imageInput) imageInput.value = '';
}

// ดักจับเมื่อรูปโหลดไม่สำเร็จ (Error Fallback)
cardImage.addEventListener('error', function() {
    cardImage.src = DEFAULT_PLACEHOLDER;
    if (cardImageName) cardImageName.textContent = 'โหลดรูปไม่สำเร็จ';
});

// รองรับกรณีมี imageInput
if (imageInput) {
    imageInput.addEventListener('input', function() {
        const rawValue = this.value.trim();
        if (!rawValue) {
            resetImage();
            return;
        }
        if (cardImageName) cardImageName.textContent = rawValue;
        const key = rawValue.toLowerCase();
        cardImage.src = PRESET_IMAGES[key] || rawValue;
    });
}

// ==========================================
// 4. Real-time Text Mirroring (Event 'input')
// ==========================================

// เมื่อพิมพ์ชื่อการ์ด / ชื่อบุคคล
if (nameInput) {
    nameInput.addEventListener('input', function() {
        const val = this.value.trim();
        cardName.textContent = val !== '' ? val : 'ชื่อการ์ดจะปรากฏที่นี่';
    });
}

// เมื่อพิมพ์ตำแหน่ง / บทบาท
if (roleInput) {
    roleInput.addEventListener('input', function() {
        const val = this.value.trim();
        cardRole.textContent = val !== '' ? val : 'ตำแหน่งหรือข้อย่อย';
    });
}

// เมื่อพิมพ์ป้าย Tag
if (tagInput) {
    tagInput.addEventListener('input', function() {
        const val = this.value.trim();
        cardTag.textContent = val !== '' ? val.toUpperCase() : 'PREVIEW';
    });
}

// เมื่อพิมพ์คำอธิบาย (Textarea)
if (descInput) {
    descInput.addEventListener('input', function() {
        const val = this.value.trim();
        cardDesc.textContent = val !== '' ? val : 'ข้อความคำอธิบายที่คุณพิมพ์ในช่องซ้ายมือ จะถูกส่งต่อมายังตำแหน่งนี้แบบ Real-time ทันทีด้วย Event \'input\' ของ JavaScript';
    });
}

// ==========================================
// 5. Preset Chips & Utility Controls
// ==========================================
chipButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const imgKey = this.getAttribute('data-img');
        setPresetImage(imgKey);
    });
});

// ปุ่มล้างข้อมูล (Reset Form & Card)
if (btnReset) {
    btnReset.addEventListener('click', function() {
        resetImage();
        nameInput.value = '';
        roleInput.value = '';
        tagInput.value = '';
        descInput.value = '';

        cardName.textContent = 'ชื่อการ์ดจะปรากฏที่นี่';
        cardRole.textContent = 'ตำแหน่งหรือข้อย่อย';
        cardTag.textContent = 'PREVIEW';
        cardDesc.textContent = 'ข้อความคำอธิบายที่คุณพิมพ์ในช่องซ้ายมือ จะถูกส่งต่อมายังตำแหน่งนี้แบบ Real-time ทันทีด้วย Event \'input\' ของ JavaScript';
    });
}

// ปุ่มใส่ข้อมูลตัวอย่าง (Sample Data Generator)
if (btnSample) {
    btnSample.addEventListener('click', function() {
        setPresetImage('developer');
        nameInput.value = 'ธนกร สัจจวาณิชย์ (Dev Master)';
        roleInput.value = 'Senior Full-Stack & UI/UX Specialist';
        tagInput.value = 'VERIFIED';
        descInput.value = 'หลงใหลการสร้างสรรค์ประสบการณ์เว็บที่ลื่นไหล ทันสมัย และตอบโจทย์ผู้ใช้งาน เชี่ยวชาญ JavaScript, React, Node.js และ Cloud Architecture';

        cardName.textContent = nameInput.value;
        cardRole.textContent = roleInput.value;
        cardTag.textContent = tagInput.value.toUpperCase();
        cardDesc.textContent = descInput.value;
    });
}

// ปุ่มกด Like แบบมีโต้ตอบ
if (btnLike) {
    let likeCount = 0;
    let isLiked = false;
    btnLike.addEventListener('click', function() {
        isLiked = !isLiked;
        likeCount += isLiked ? 1 : -1;
        this.querySelector('span').textContent = likeCount;
        this.style.color = isLiked ? '#ef4444' : '#64748b';
        this.style.backgroundColor = isLiked ? '#fff1f2' : 'transparent';
        this.style.borderColor = isLiked ? '#fca5a5' : '#e2e8f0';
    });
}

// เริ่มต้นหน้าเว็บด้วยค่าเริ่มต้น
resetImage();
