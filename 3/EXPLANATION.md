# อธิบายโค้ดระบบสะท้อนข้อมูลฟอร์มไปยังการ์ดแบบ Real-time (Form Mirroring & Live Card Preview)

เอกสารนี้อธิบายการทำงานของโค้ดในโฟลเดอร์ `3` (`03.html`, `03.css`, `03.js`) อย่างละเอียดครบทุกไฟล์ เพื่อให้เข้าใจหลักการ **Real-time Data Binding**, **Event 'input'**, และ **Dynamic Image Manipulation** บน DOM ด้วย Vanilla JavaScript

---

## 1. ภาพรวมสถาปัตยกรรมระบบ (Architecture Overview)

ระบบแบ่งออกเป็น 3 ไฟล์หลัก:
1. `03.html` : โครงสร้างแบบ 2 คอลัมน์ (ฝั่งซ้ายเป็นฟอร์มกรอกข้อมูล และฝั่งขวาเป็นการ์ดพรีวิว)
2. `03.css` : การจัดรูปแบบ Grid Layout, การ์ดแสดงผลที่มีเงา 3 มิติ, การควบคุมสัดส่วนรูปภาพด้วย `object-fit: cover`
3. `03.js` : ลอจิกการดักจับ Event `input` เพื่อสะท้อนค่าที่ผู้ใช้พิมพ์ไปยังการ์ดทันทีทุกตัวอักษร พร้อมระบบเปลี่ยนรูปภาพและ Fallback

---

## 2. เจาะลึกโค้ด HTML (`03.html`)

### ท่อนที่ 2.1: ฟอร์มเลือกรูปภาพและข้อมูล (ฝั่งซ้าย)
```html
<div class="form-group">
    <label>รูปภาพของการ์ด (Card Image):</label>
    
    <!-- 1. อัปโหลดจากไฟล์ในเครื่อง -->
    <div class="file-upload-box">
        <label for="fileInput" class="btn-file-label">
            📂 เลือกไฟล์รูปภาพจากเครื่อง (Upload File)
        </label>
        <input type="file" id="fileInput" accept="image/*" class="file-hidden">
        <span id="fileNameDisplay" class="file-status-text">ยังไม่ได้เลือกไฟล์</span>
    </div>

    <!-- 2. ปุ่มเลือกรูปตัวอย่างด่วน -->
    <small class="form-hint">หรือคลิกเลือกตัวอย่างด่วน: </small>
    <div class="preset-buttons">
        <button type="button" class="btn-chip" data-img="cat">🐱 Cat</button>
        <button type="button" class="btn-chip" data-img="nature">🌲 Nature</button>
        <button type="button" class="btn-chip" data-img="developer">💻 Developer</button>
        <button type="button" class="btn-chip" data-img="coffee">☕ Coffee</button>
        <button type="button" class="btn-chip" data-img="city">🏙️ City</button>
    </div>
</div>
```
- **คำอธิบาย**:
  - `id="fileInput"` : แท็ก `<input type="file" accept="image/*">` สำหรับรับไฟล์รูปภาพจากเครื่องคอมพิวเตอร์ของผู้ใช้
  - `span#fileNameDisplay` : ข้อความแสดงชื่อไฟล์ที่เลือก
  - `button.btn-chip` : ปุ่มชิปลัดที่มี `data-img="..."` ให้ผู้ใช้คลิกเลือกภาพตัวอย่างได้อย่างรวดเร็ว

---

### ท่อนที่ 2.2: การ์ดแสดงผลพรีวิว (ฝั่งขวา)
```html
<article id="previewCard" class="display-card">
    <div class="card-image-wrapper">
        <img id="cardImage" src="" alt="Card Image Preview">
        <span id="cardTag" class="card-badge">PREVIEW</span>
        <div class="image-overlay-info">
            <span class="image-label">ชื่อรูป:</span>
            <span id="cardImageName" class="image-name-val">ยังไม่ได้เลือกรูปภาพ</span>
        </div>
    </div>

    <div class="card-body">
        <h3 id="cardName" class="card-title">ชื่อการ์ดจะปรากฏที่นี่</h3>
        <p id="cardRole" class="card-subtitle">ตำแหน่งหรือข้อย่อย</p>
        <p id="cardDesc" class="card-description">
            ข้อความคำอธิบายที่คุณพิมพ์ในช่องซ้ายมือ จะถูกส่งต่อมายังตำแหน่งนี้แบบ Real-time ทันที
        </p>
    </div>
</article>
```
- **คำอธิบาย**:
  - `<img id="cardImage">` : จุดแสดงผลรูปภาพที่จะเปลี่ยนตามค่าที่พิมพ์ใน `#imageInput`
  - `<span id="cardImageName">` : บรรทัดแสดงชื่อรูปภาพที่ป้อนเข้ามา
  - `<h3 id="cardName">`, `<p id="cardRole">`, `<p id="cardDesc">` : ข้อความบนการ์ดที่จะอัปเดตแบบตัวต่อตัวทันทีที่ผู้ใช้พิมพ์ในฟอร์ม

---

## 3. เจาะลึกโค้ด CSS (`03.css`)

### ท่อนที่ 3.1: การจัดสัดส่วนภาพไม่ให้บิดเบี้ยว (`object-fit`)
```css
.card-image-wrapper {
    position: relative;
    width: 100%;
    height: 220px;
    background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
    overflow: hidden;
}

.card-image-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* สำคัญมาก: ครอปภาพให้เต็มพื้นที่โดยคงสัดส่วนเดิม ภาพไม่เบี้ยว */
    display: block;
    transition: transform 0.35s ease;
}
```
- **หัวใจสำคัญ**:
  - `object-fit: cover` : ช่วยให้รูปภาพที่มีขนาด กว้าง-ยาว ไม่เท่ากัน สามารถแสดงผลได้สวยงามเต็มกล่องโดยไม่ยืดหรือหดตัวจนเสียสัดส่วน

---

## 4. เจาะลึกโค้ด JavaScript (`03.js`)

### ท่อนที่ 4.1: การดักจับ Event 'input' เพื่อ Mirror ข้อความ
```javascript
// เมื่อพิมพ์ชื่อการ์ด / ชื่อบุคคล
nameInput.addEventListener('input', function() {
    const val = this.value.trim();
    // ถ้ามีข้อความให้แสดงข้อความนั้น ถ้าว่างเปล่าให้แสดงข้อความเริ่มต้น (Fallback)
    cardName.textContent = val !== '' ? val : 'ชื่อการ์ดจะปรากฏที่นี่';
});

// เมื่อพิมพ์ตำแหน่ง
roleInput.addEventListener('input', function() {
    const val = this.value.trim();
    cardRole.textContent = val !== '' ? val : 'ตำแหน่งหรือข้อย่อย';
});

// เมื่อพิมพ์ป้าย Tag (แปลงเป็นตัวพิมพ์ใหญ่)
tagInput.addEventListener('input', function() {
    const val = this.value.trim();
    cardTag.textContent = val !== '' ? val.toUpperCase() : 'PREVIEW';
});

// เมื่อพิมพ์คำอธิบาย
descInput.addEventListener('input', function() {
    const val = this.value.trim();
    cardDesc.textContent = val !== '' ? val : 'ข้อความคำอธิบายที่คุณพิมพ์ในช่องซ้ายมือ...';
});
```
- **ทำไมต้องใช้ `input` แทน `change`?**:
  - Event `input` จะทำงาน **ทันทีในทุกๆ ตัวอักษรที่พิมพ์หรือลบ** ทำให้เกิดการสะท้อนข้อมูลแบบ Real-time ที่แท้จริง
  - หากใช้ `change` จะทำงานก็ต่อเมื่อผู้ใช้พิมพ์เสร็จแล้วกด Enter หรือคลิกออกจากช่อง Input เท่านั้น (ไม่ Real-time)

---

### ท่อนที่ 4.2: การรับรูปภาพจากไฟล์ในเครื่อง (FileReader) และ Presets
```javascript
// 1. รับรูปจากไฟล์ที่ผู้ใช้เลือก (FileReader)
fileInput.addEventListener('change', function(e) {
    const file = e.target.files && e.target.files[0];
    if (file) {
        if (!file.type.startsWith('image/')) {
            alert('กรุณาเลือกไฟล์รูปภาพเท่านั้น');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            cardImage.src = event.target.result;               // แสดงผลรูปภาพบนการ์ด
            cardImageName.textContent = file.name;             // แสดงชื่อไฟล์บนการ์ด
            fileNameDisplay.textContent = `📁 ${file.name}`;    // อัปเดตข้อความสถานะไฟล์
        };
        reader.readAsDataURL(file);                            // แปลงไฟล์เป็น Base64 Data URL
    }
});

// 2. เลือกภาพตัวอย่างด่วน (Preset Chips)
chipButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const imgKey = this.getAttribute('data-img');
        cardImage.src = PRESET_IMAGES[imgKey];
        cardImageName.textContent = imgKey;
        fileNameDisplay.textContent = `ตัวอย่าง: ${imgKey}`;
    });
});

// 3. ดักจับกรณีโหลดรูปไม่สำเร็จ (Error Handling Fallback)
cardImage.addEventListener('error', function() {
    this.src = DEFAULT_PLACEHOLDER;
    cardImageName.textContent = 'โหลดรูปไม่สำเร็จ';
});
```
- **จุดเด่นสำคัญ**:
  - `FileReader.readAsDataURL(file)` : ทำหน้าที่อ่านไฟล์รูปภาพที่ผู้ใช้เลือกจากเครื่องแล้วแปลงเป็น Base64 Data URL ทำให้สามารถแสดงรูปในเบราว์เซอร์ได้ทันทีโดยไม่ต้องส่งไฟล์ขึ้น Web Server
  - มี `cardImage.addEventListener('error', ...)` ป้องกันปัญหาภาพแตก โดยจะสลับกลับมาใช้ภาพ Placeholder ทันที

---

## 5. สรุปคำถาม-คำตอบ สำหรับการสอบแล็บ

| หัวข้อ | คำอธิบายสั้นกระชับ |
|---|---|
| **Real-time Mirroring ทำงานอย่างไร?** | ใช้ `inputElement.addEventListener('input', callback)` แล้วดึงค่า `inputElement.value` ไปกำหนดให้กับ `targetElement.textContent` |
| **วิธีรับไฟล์รูปภาพจากเครื่องมาแสดงพรีวิว?** | ดักจับ Event `change` บน `<input type="file">` แล้วใช้ `FileReader` เมธอด `readAsDataURL(file)` เพื่อนำ `result` ไปใส่ใน `img.src` |
| **ความแตกต่างระหว่าง `input` กับ `change`?** | `input` ทำงานทุกครั้งที่ข้อความเปลี่ยนทันที (Real-time) ส่วน `change` ทำงานเมื่อสูญเสียโฟกัส หรือเมื่อมีการเลือกไฟล์ใหม่เสร็จสิ้น |
| **วิธีป้องกันภาพเสียสัดส่วนใน CSS?** | ใช้ `object-fit: cover;` คู่กับความกว้างและความสูงที่กำหนดแน่นอน |
| **วิธีจัดการรูปภาพที่โหลดไม่ขึ้น?** | ใช้ Event `error` บนแท็ก `<img>` เช่น `img.addEventListener('error', ...)` เพื่อเปลี่ยนไปใช้รูปสำรอง |
