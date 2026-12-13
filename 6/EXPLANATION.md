# อธิบายการทำงานและเทคนิคที่ใช้ในแบบฝึกหัดที่ 6
**ระบบฟอร์มลงทะเบียนทีมแข่งขันและพรีวิวบัตรประจำทีมแบบ Real-time**  
*(ไฟล์: `index.html`, `style.css`, `script.js`)*

---

## 1. ภาพรวมระบบและแนวคิดหลัก (Architecture & Concept)

แบบฝึกหัดนี้ออกแบบหน้าเว็บเป็น **2 คอลัมน์ (Flexbox)**:
- **ฝั่งซ้าย (ฟอร์มลงทะเบียน)**: รับข้อมูล 8 ฟิลด์ที่มีชนิดของข้อมูลแตกต่างกัน พร้อมแสดงข้อความเตือน Error สีแดงใต้ช่อง
- **ฝั่งขวา (การ์ดพรีวิว)**: สะท้อนข้อมูลที่ผู้ใช้พิมพ์หรือเลือกไปแสดงบนบัตรประจำทีมแบบ Real-time ทันที

### 💡 หัวใจสำคัญ: การแยกส่วนการตรวจ ออกจากการแสดงผล (Separation of Concerns)
โค้ดในข้อนี้ไม่ได้เขียนการตรวจและการแสดงผลปนกันมั่ว แต่แบ่งออกเป็น 3 เลเยอร์ชัดเจน:
1. **ส่วนการตรวจ (Validation Logic)**: มีหน้าที่คิดคำนวณและตรวจสอบเงื่อนไขอย่างเดียว แล้วคืนค่าจริง/เท็จ (`true` หรือ `false`) **โดยไม่ยุ่งเกี่ยวกับหน้าจอ UI**
2. **ส่วนการแสดงผล (Display / UI Rendering)**: มีหน้าที่รับค่าไปเปลี่ยนหน้าจอ UI (แสดง/ซ่อน Error และอัปเดตการ์ดพรีวิว) **โดยไม่คิดคำนวณเงื่อนไขเอง**
3. **ส่วนควบคุม (Controller / Event Listeners)**: ทำหน้าที่ประสานงานระหว่าง "การตรวจ" และ "การแสดงผล" เมื่อผู้ใช้พิมพ์หรือกดปุ่ม Submit

---

## 2. เจาะลึกโครงสร้าง HTML (`index.html`)

### 2.1 การตั้งชื่อ ID ให้เป็นเอกลักษณ์ (Unique IDs)
ใน HTML ค่า `id` **ห้ามซ้ำกันเด็ดขาด** เพื่อให้ JavaScript สามารถใช้ `document.getElementById()` ชี้เป้าได้อย่างแม่นยำ:
- กล่อง Input แต่ละช่องจะมี ID เฉพาะ เช่น `id="teamName"`, `id="studentId"`, `id="contactEmail"`
- ใต้แต่ละช่องจะมีแท็ก `<span id="error..." class="is-invalid">` สำหรับเป็นกล่องข้อความ Error
- ฝั่งการ์ดพรีวิวจะมีแท็ก `<div id="preview...">` เตรียมไว้รับข้อความจากฝั่งซ้าย

### 2.2 การวางตำแหน่ง `<script>`
แท็ก `<script src="script.js"></script>` จะต้องวางไว้ **ก่อนปิด `</body>` เสมอ** เพื่อให้เบราว์เซอร์โหลดโครงสร้างหน้าเว็บ (DOM) ให้เสร็จสมบูรณ์ก่อนที่ JavaScript จะเริ่มทำงาน ป้องกันปัญหาดึง Element ไม่เจอ (`null`)

---

## 3. เจาะลึกการตกแต่งและเทคนิค CSS (`style.css`)

### 3.1 เทคนิคการกำหนดเส้นขอบ (Border Shorthand)
```css
.card {
  border: 1px solid black; /* หนา 1px, ชนิดเส้นทึบ (solid), สีดำ */
  padding: 15px;
  background-color: antiquewhite;
  width: 100%;
}
```
- **ข้อควรระวัง**: หากเขียนแค่ `border: 1px;` หรือ `border-color: black;` โดยไม่ระบุ `border-style` เส้นจะไม่แสดงผล เพราะค่าเริ่มต้นของเบราว์เซอร์คือ `border-style: none`

### 3.2 เทคนิคการซ่อนข้อความ Error เริ่มต้น
```css
span {
  display: none; /* ซ่อนข้อความ error ทั้งหมดเป็นค่าเริ่มต้น */
}

.is-invalid {
  color: #ef4444; /* กำหนดสีข้อความเตือนเป็นสีแดง */
}
```
- แท็ก `<span>` ข้อความ Error จะถูกซ่อนไว้ก่อนด้วย `display: none`
- เมื่อ JavaScript ตรวจพบว่าผิดเงื่อนไข จะสั่งเปลี่ยนเป็น `display: block` เพื่อแสดงข้อความขึ้นมา

---

## 4. เจาะลึกกลไกและเทคนิค JavaScript (`script.js`)

---

### 4.1 ส่วนที่ 1: การตรวจเงื่อนไขทั้ง 8 รูปแบบ (Validation Logic)
ทุกฟังก์ชันในส่วนนี้มีหน้าที่เดียวคือ **คืนค่า `true` (ผ่าน) หรือ `false` (ไม่ผ่าน)**:

#### 1) ข้อความธรรมดาและความยาวตัวอักษร (String Length)
```javascript
function checkTeamName() {
    const val = teamName.value.trim();
    return val.length >= 3 && val.length <= 30;
}
```
- ใช้ `.trim()` ตัดช่องว่างหัวท้ายที่ผู้ใช้เคาะ space bar ทิ้ง
- ตรวจสอบความยาวตัวอักษรให้อยู่ระหว่าง 3 ถึง 30 ตัวอักษร

#### 2) ตัวเลข 10 หลักด้วย Regular Expression (Student ID)
```javascript
function checkStudentId() {
    const val = studentId.value.trim();
    return /^\d{10}$/.test(val);
}
```
- `^\d{10}$` : `^` คือเริ่มต้น, `\d` คือตัวเลข 0-9, `{10}` คือต้องมี 10 ตัวพอดี, `$` คือสิ้นสุดข้อความ

#### 3) รูปแบบอีเมลมาตรฐาน (Email Regex)
```javascript
function checkEmail() {
    const val = contactEmail.value.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}
```
- ตรวจสอบว่าต้องไม่มีช่องว่าง มีเครื่องหมาย `@` และตามด้วยชื่อโดเมนที่มีจุด `.`

#### 4) ตรวจสอบ URL ขึ้นต้นด้วย https (GitHub URL)
```javascript
function checkGithub() {
    const val = githubUrl.value.trim();
    return /^https:\/\/.+/.test(val);
}
```
- `^https:\/\/.+` : ตรวจสอบว่าข้อความต้องขึ้นต้นด้วย `https://` และมีข้อความตามหลังอย่างน้อย 1 ตัว

#### 5) ตัวเลขมีช่วงจำกัด (Number Range 2 - 5 คน)
```javascript
function checkTeamSize() {
    const val = parseInt(teamSize.value, 10);
    return !isNaN(val) && val >= 2 && val <= 5;
}
```
- ใช้ `parseInt(..., 10)` แปลงข้อความเป็นเลขจำนวนเต็มฐาน 10
- เช็ค `!isNaN(val)` เพื่อป้องกันกรณีที่ไม่ได้พิมพ์ตัวเลข แล้วตรวจช่วง `val >= 2 && val <= 5`

#### 6) การเลือกค่าจาก Dropdown (`<select>`)
```javascript
function checkTrack() {
    return trackSelect.value !== "";
}
```
- ตรวจสอบว่าผู้ใช้เลือกตัวเลือกที่มีค่าแล้วหรือยัง (ต้องไม่ตรงกับตัวเลือกแรกที่เป็น `value=""`)

#### 7) การตรวจสอบการเลือกไฟล์ (File Upload)
```javascript
function checkFile() {
    return proposalFile.files.length > 0;
}
```
- `<input type="file">` จะเก็บรายการไฟล์ไว้ในคุณสมบัติ `.files`
- ถ้ามีไฟล์ถูกเลือก ค่า `files.length` จะมากกว่า `0`

#### 8) การตรวจสอบ Checkbox ยินยอมเงื่อนไข
```javascript
function checkAgree() {
    return agreeCheck.checked;
}
```
- ใช้คุณสมบัติ `.checked` ซึ่งจะคืนค่าเป็น `true` เมื่อมีการติ๊กถูก และ `false` เมื่อไม่ได้ติ๊ก

---

### 4.2 ส่วนที่ 2: ส่วนการแสดงผล (Display / UI Rendering)

#### 1) ฟังก์ชันควบคุมการแสดง/ซ่อน Error
```javascript
function renderError(errorEl, isValid) {
    if (isValid) {
        errorEl.style.display = "none";  // ผ่านเงื่อนไข -> ซ่อน Error
    } else {
        errorEl.style.display = "block"; // ไม่ผ่านเงื่อนไข -> แสดง Error
    }
}
```
- รับ Element ข้อความ Error และผลการตรวจ (`isValid`) เข้ามา
- ถ้าถูกต้องจะสั่ง `display = "none"`, ถ้าผิดจะสั่ง `display = "block"`

#### 2) ฟังก์ชันอัปเดตการ์ดพรีวิวแบบ Real-time
```javascript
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
```
- ดึงค่าจากฟอร์มฝั่งซ้ายไปใส่ใน `.textContent` ของการ์ดฝั่งขวา
- สำหรับไฟล์: ดึงชื่อไฟล์จาก `proposalFile.files[0].name`
- สำหรับ Checkbox: ใช้ Ternary Operator `agreeCheck.checked ? "ยินยอมแล้ว ✅" : "ยังไม่ยินยอม ❌"`

---

### 4.3 ส่วนที่ 3: การผูก Event และการส่งฟอร์ม (Controller)

#### 1) การตรวจและอัปเดตแบบ Real-time (`input` / `change`)
```javascript
// สำหรับช่องพิมพ์ข้อความ/ตัวเลข ใช้ Event 'input'
teamName.addEventListener("input", function () {
    updatePreview();
    renderError(errorTeamName, checkTeamName());
});

// สำหรับ Select, File, Checkbox ใช้ Event 'change'
trackSelect.addEventListener("change", function () {
    updatePreview();
    renderError(errorTrackSelect, checkTrack());
});
```

#### 2) การดักจับ Event `submit` และการป้องกันหน้ารีโหลด
```javascript
registerForm.addEventListener("submit", function (e) {
    e.preventDefault(); // สำคัญมาก: ป้องกันไม่ให้เบราว์เซอร์รีเฟรชหน้าเว็บ

    // 1. รันการตรวจครบทุกเงื่อนไข
    const isTeamOk = checkTeamName();
    const isIdOk = checkStudentId();
    const isEmailOk = checkEmail();
    const isGitOk = checkGithub();
    const isSizeOk = checkTeamSize();
    const isTrackOk = checkTrack();
    const isFileOk = checkFile();
    const isAgreeOk = checkAgree();

    // 2. สั่งแสดงผล Error ตามผลลัพธ์ของแต่ละช่อง
    renderError(errorTeamName, isTeamOk);
    renderError(errorStudentId, isIdOk);
    renderError(errorContactEmail, isEmailOk);
    renderError(errorGithubUrl, isGitOk);
    renderError(errorTeamSize, isSizeOk);
    renderError(errorTrackSelect, isTrackOk);
    renderError(errorProposalFile, isFileOk);
    renderError(errorAgreeCheck, isAgreeOk);

    // 3. ตรวจสอบว่าผ่านครบทุกช่องจริงหรือไม่
    const isAllValid = isTeamOk && isIdOk && isEmailOk && isGitOk && isSizeOk && isTrackOk && isFileOk && isAgreeOk;
    if (isAllValid) {
        alert("🎉 ลงทะเบียนทีมสำเร็จครบถ้วน!");
    }
});
```

#### 3) เทคนิคการ Reset ฟอร์มด้วย `setTimeout(..., 0)`
```javascript
registerForm.addEventListener("reset", function () {
    setTimeout(function () {
        // ซ่อน Error ทุกตัว
        [errorTeamName, errorStudentId, errorContactEmail, errorGithubUrl, errorTeamSize, errorTrackSelect, errorProposalFile, errorAgreeCheck]
            .forEach(el => el.style.display = "none");

        // อัปเดตการ์ดพรีวิวกลับเป็นค่าเริ่มต้น
        updatePreview();
    }, 0);
});
```
- **ทำไมต้องใช้ `setTimeout(..., 0)`?**: เพราะเมื่อกดปุ่ม Reset เบราว์เซอร์จะยังไม่ล้างค่าใน Input ทันทีในจังหวะ Event เกิดขึ้น การใช้ `setTimeout(..., 0)` จะรอให้เบราว์เซอร์เคลียร์ค่าฟอร์มจนว่างเปล่าก่อน แล้วจึงเรียก `updatePreview()` ทำให้การ์ดพรีวิวอัปเดตเป็นค่าว่างได้อย่างถูกต้อง

---

## 5. ตารางสรุปเทคนิคและคำสั่งสำคัญที่ใช้ในข้อ 6

| คำสั่ง / เทคนิค | หน้าที่การทำงาน | ตัวอย่างที่ใช้ในโค้ด |
|---|---|---|
| **`e.preventDefault()`** | ระงับพฤติกรรมดั้งเดิมของเบราว์เซอร์ (ไม่ให้หน้าเว็บรีโหลด) | ใน `registerForm.addEventListener('submit', ...)` |
| **`.trim()`** | ตัดช่องว่างส่วนเกินที่หัวและท้ายข้อความ | `teamName.value.trim()` |
| **`RegExp.test(str)`** | ทดสอบว่าข้อความตรงกับ Pattern ที่กำหนดหรือไม่ (คืนค่า `true`/`false`) | `/^\d{10}$/.test(val)` |
| **`parseInt(str, 10)`** | แปลงข้อความเป็นเลขจำนวนเต็มฐาน 10 | `parseInt(teamSize.value, 10)` |
| **`!isNaN(num)`** | ตรวจสอบว่าตัวแปรเป็นตัวเลขจริงหรือไม่ | `!isNaN(val) && val >= 2` |
| **`.files`** | อาร์เรย์ของไฟล์ที่ถูกเลือกใน `<input type="file">` | `proposalFile.files[0].name` |
| **`.checked`** | ค่าสถานะ `true`/`false` ของ Checkbox | `agreeCheck.checked` |
| **`el.style.display`** | ควบคุมการซ่อน (`none`) หรือแสดงผล (`block`) บนหน้าเว็บ | `errorEl.style.display = "block"` |
