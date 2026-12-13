# สรุปสูตรลับเตรียมสอบ Front-End: Real-time Form Mirroring & Image Binding (Cheat Sheet)

สรุปแนวทางโค้ดสั้น เข้าใจง่าย นำไปประยุกต์ใช้ในห้องสอบแล็บได้ทันที สำหรับการทำ **การสะท้อนข้อมูลฟอร์มแบบ Real-time และการเปลี่ยนรูปภาพผ่าน DOM**

---

## 1. แม่แบบโค้ด Real-time Text Mirroring (สูตรสำเร็จ)

```javascript
// 1. ดึงช่อง Input และกล่องเป้าหมายที่จะแสดงผล
const myInput = document.getElementById('myInput');
const myDisplay = document.getElementById('myDisplay');

// 2. ดักจับ Event 'input' (ทำงานทันทีทุกตัวอักษร)
myInput.addEventListener('input', function() {
    // นำค่าที่พิมพ์ไปใส่ในข้อความเป้าหมาย (มี Fallback ถ้าว่างเปล่า)
    myDisplay.textContent = this.value.trim() || 'ข้อความเริ่มต้น';
});
```

---

## 2. แม่แบบโค้ด Dynamic Image Update (เปลี่ยนรูปภาพตามที่พิมพ์)

```javascript
// 1. ดึงช่อง Input และแท็ก <img>
const imgInput = document.getElementById('imgInput');
const displayImg = document.getElementById('displayImg');

// 2. ฟังก์ชันอัปเดตรูปภาพ
function updateImg() {
    const url = imgInput.value.trim();
    
    if (url) {
        displayImg.src = url; // เปลี่ยนภาพตาม URL/Path ที่ผู้ใช้พิมพ์
    } else {
        displayImg.src = 'placeholder.jpg'; // ภาพเริ่มต้นกรณีไม่ได้พิมพ์
    }
}

// 3. ดักจับ Event เมื่อพิมพ์
imgInput.addEventListener('input', updateImg);

// 4. กรณีพิมพ์ลิงก์ผิด หรือภาพโหลดไม่ขึ้น ให้ใช้รูปสำรอง
displayImg.addEventListener('error', function() {
    this.src = 'placeholder.jpg';
});
```

---

## 3. สรุปความแตกต่างของ Event ชนิดต่างๆ ที่ต้องจำ

| Event Name | จังหวะการทำงาน | เหมาะสำหรับงาน |
|---|---|---|
| **`input`** ⭐ | ทำงานทันทีเมื่อค่าเปลี่ยน (พิมพ์, ลบ, Paste) | **Real-time Mirroring, Search, Live Preview** |
| **`change`** | ทำงานเมื่อผู้ใช้กด Enter หรือคลิกออกจากช่อง | บันทึกข้อมูลฟอร์ม, Dropdown Select |
| **`keyup`** | ทำงานเมื่อปล่อยนิ้วจากปุ่มคีย์บอร์ด | ตรวจจับปุ่มพิเศษ เช่น Enter, Escape |
| **`error`** | ทำงานเมื่อทรัพยากร (เช่น รูปภาพ) โหลดไม่สำเร็จ | Fallback รูปภาพสำรอง |

---

## 4. CSS จัดสัดส่วนรูปภาพไม่ให้เบี้ยว (Essential Image CSS)

```css
/* กล่องครอบรูป */
.img-container {
    width: 300px;
    height: 200px;
    overflow: hidden;
    border-radius: 8px;
}

/* แท็กรูปภาพข้างใน */
.img-container img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* บังคับให้ภาพเต็มกล่องโดยคงสัดส่วนเดิมเสมอ */
    display: block;
}
```

---

## 5. เทคนิคย่อโค้ดให้สั้นในห้องสอบ (Shortcuts)

```javascript
// เขียนแบบ Arrow Function บรรทัดเดียว
document.getElementById('nameIn').oninput = e => 
    document.getElementById('nameOut').textContent = e.target.value || 'Default';

// จัดการตัวพิมพ์ใหญ่ทันที
tagInput.oninput = () => cardTag.textContent = tagInput.value.toUpperCase();
```
