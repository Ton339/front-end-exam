# อธิบายโค้ดระบบตรวจสอบฟอร์มลงทะเบียนแบบครบวงจร (Comprehensive Form Validation)

เอกสารนี้อธิบายหลักการทำงานของโค้ดในโฟลเดอร์ `5` (`05.html`, `05.css`, `05.js`) เพื่อสร้างความเข้าใจเชิงลึกสำหรับเตรียมสอบแล็บวิชา Web Programming

---

## 1. ภาพรวมสถาปัตยกรรม (Architecture Overview)

ระบบฟอร์มลงทะเบียนประกอบด้วย 3 ส่วนสำคัญ:
1. **05.html**: โครงสร้างฟอร์ม 7 ฟิลด์ (Text, Email, Password, Confirm Password, Phone, Age, Checkbox), รายการ Live Checklist ตรวจสอบสถานะ และ Success Modal
2. **05.css**: การกำหนดสไตล์สถานะความถูกต้อง `.is-valid` (สีเขียว), `.is-invalid` (สีแดง), แถบวัดความแข็งแกร่งรหัสผ่าน (Password Strength Bar) และหน้าต่าง Modal
3. **05.js**: การใช้ Regular Expressions (Regex), การคำนวณเงื่อนไข, การดักจับ Event `submit`, `input`, `blur` และการจัดการโฟกัสอัตโนมัติ

---

## 2. เจาะลึกกฎเกณฑ์และการตรวจสอบทั้ง 7 ฟิลด์ (Validation Rules)

| ฟิลด์ | เงื่อนไขตรวจสอบ | โค้ด JavaScript / Regex | ข้อความแจ้งเตือน Error |
|---|---|---|---|
| **ชื่อ-นามสกุล** | ห้ามว่าง และยาว 3 ตัวขึ้นไป | `val !== '' && val.length >= 3` | *กรุณากรอกชื่อ-นามสกุลอย่างน้อย 3 ตัวอักษร* |
| **อีเมล** | รูปแบบอีเมลมาตรฐาน | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)` | *รูปแบบอีเมลไม่ถูกต้อง (เช่น user@example.com)* |
| **รหัสผ่าน** | 8 ตัวขึ้นไป มีทั้งอักษรและตัวเลข | `/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(val)` | *รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และมีทั้งตัวอักษร+ตัวเลข* |
| **ยืนยันรหัสผ่าน** | ต้องตรงกับช่องรหัสผ่าน 100% | `val === password.value` | *รหัสผ่านทั้งสองช่องไม่ตรงกัน* |
| **เบอร์โทรศัพท์** | ตัวเลข 10 หลัก ขึ้นต้นด้วย 0 | `/^0[0-9]{9}$/.test(val)` | *เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลักขึ้นต้นด้วย 0* |
| **อายุ** | ตัวเลขจำนวนเต็ม 18 - 99 ปี | `!isNaN(num) && num >= 18 && num <= 99` | *ผู้สมัครต้องมีอายุระหว่าง 18 ถึง 99 ปี* |
| **ข้อตกลง** | ต้องติ๊กยอมรับเงื่อนไข | `termsCheck.checked === true` | *กรุณายอมรับเงื่อนไขและข้อตกลงก่อนลงทะเบียน* |

---

## 3. เจาะลึกเทคนิคสำคัญใน JavaScript (`05.js`)

### 3.1 การระงับการ Reload หน้าเว็บด้วย `e.preventDefault()`
```javascript
regForm.addEventListener('submit', function(e) {
    e.preventDefault(); // สำคัญที่สุด: ป้องกันเบราว์เซอร์รีเฟรชหน้าเว็บเมื่อกด Submit
    // ทำการตรวจสอบข้อมูลด้วย JavaScript...
});
```

### 3.2 การเปิด-ปิด Class สถานะความถูกต้อง
```javascript
function setFieldStatus(inputEl, errorEl, checkItemEl, isValid, errorMessage) {
    if (isValid) {
        inputEl.classList.remove('is-invalid');
        inputEl.classList.add('is-valid');      // กรอบเขียว
        errorEl.textContent = '';
        errorEl.classList.remove('visible');     // ซ่อนข้อความ Error
    } else {
        inputEl.classList.remove('is-valid');
        inputEl.classList.add('is-invalid');    // กรอบแดง
        errorEl.textContent = errorMessage;     // แสดงข้อความ Error
        errorEl.classList.add('visible');
    }
    return isValid;
}
```

### 3.3 การเลื่อนหน้าจอและโฟกัสช่องแรกที่ผิดอัตโนมัติ (Auto Focus First Error)
```javascript
const firstInvalid = regForm.querySelector('.form-control.is-invalid');
if (firstInvalid) {
    firstInvalid.focus();
    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
```

---

## 4. สรุปแนวข้อสอบแล็บ (Exam Q&A)

1. **ทำไมต้องใส่ `novalidate` ในแท็ก `<form>`?**
   - เพื่อปิดระบบ HTML5 Default Validation ของเบราว์เซอร์ ช่วยให้เราสามารถควบคุมสไตล์และข้อความแจ้งเตือนด้วย JavaScript และ CSS เองได้ 100%
2. **ความแตกต่างระหว่าง Event `input` กับ `blur` ในการทำ Form Validation?**
   - `input` : ตรวจสอบทันทีในทุกตัวอักษรที่พิมพ์ เหมาะสำหรับลบ Error ทันทีเมื่อผู้ใช้เริ่มแก้ไข
   - `blur` : ตรวจสอบเมื่อเคอร์เซอร์หลุดออกจากช่อง (Focus lost) เหมาะสำหรับตรวจสอบความสมบูรณ์หลังจากผู้ใช้พิมพ์ฟิลด์นั้นเสร็จ
3. **การตรวจสอบรหัสผ่านตรงกันควรเขียนอย่างไร?**
   - ดึงค่า `confirmPassword.value` มาเปรียบเทียบด้วย `===` กับ `password.value` และต้องผูกฟังก์ชันตรวจสอบเมื่อช่อง `password` มีการเปลี่ยนแปลงด้วย
