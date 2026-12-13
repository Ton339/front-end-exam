# อธิบายโค้ดระบบค้นหาสนามบินปลายทางแบบ Real-time (Destination Search) แต่ละท่อน

เอกสารนี้จัดทำขึ้นเพื่ออธิบายการทำงานของโค้ด **โจทย์ข้อที่ 3: ระบบค้นหาสนามบินปลายทางแบบ Real-time (Destination Search)** ในโฟลเดอร์ `2` อย่างละเอียดครบทุกไฟล์ ทั้ง `02.html`, `02.css`, และ `02.js` โดยเป็นโค้ดเฉพาะสำหรับโจทย์ข้อ 3 โดยตรง (ไม่มีส่วนของ Special Requirements จากโจทย์แรกมาปะปน)

---

## 1. ภาพรวมโครงสร้างของระบบ (System Architecture)

ระบบประกอบด้วย 3 ไฟล์หลัก:
1. `02.html` : โครงสร้างหน้าเว็บ 3 คอลัมน์ (ตั๋วพรีวิว, ปุ่มเลือกคลาส, ฟอร์มข้อมูลผู้โดยสารที่มีช่องค้นหาและ Dropdown List)
2. `02.css` : การตกแต่งสไตล์ ตาราง ตั๋ว บัตรโดยสาร ปุ่มกด และการจัดวาง Dropdown ให้อยู่ใต้ช่อง Input แบบลอยตัว (`position: absolute`)
3. `02.js` : ลอจิกการทำงาน Real-time Filtering ด้วย String Methods (`toLowerCase()`, `includes()`), การจัดการ Event (`input`, `keyup`, `click`), และการอัปเดตข้อมูลบนตั๋วทันที (Data Binding)

---

## 2. เจาะลึกโค้ด HTML (`02.html`)

### ท่อนที่ 2.1: บรรทัด Destination บนบัตรโดยสาร (ฝั่งซ้ายมือ)
```html
<tr>
    <td class="ticket-row">
        <strong>Destination: </strong><span id="dispDestination" class="ticket-value"></span>
    </td>
</tr>
```
- **คำอธิบาย**:
  - สร้างแถว `<tr>` ภายในตารางตั๋ว (`table#card`)
  - ใช้ `<strong>Destination: </strong>` เพื่อแสดงหัวข้อตัวหนา
  - ใช้ `<span id="dispDestination" class="ticket-value"></span>` เป็นพื้นที่รับค่าชื่อสนามบินที่เลือกจาก Dropdown มาแสดงผล โดยตั้ง `id="dispDestination"` เพื่อให้ JavaScript อ้างอิงได้ง่าย

---

### ท่อนที่ 2.2: ช่องค้นหาและรายการตัวเลือก (Dropdown List) ในฟอร์มผู้โดยสาร (ฝั่งขวามือ)
```html
<tr>
    <td class="label-col"><label for="searchInput">Destination</label></td>
    <td class="input-col">
        <!-- กล่องครอบสำหรับการจัดตำแหน่งสัมพัทธ์ (Relative Position) -->
        <div class="search-container">
            <input type="text" id="searchInput" name="destination" class="form-control" 
                   placeholder="Search destination..." autocomplete="off">
            
            <ul id="destinationList" class="dropdown-list">
                <li>BKK - Bangkok, Thailand</li>
                <li>HKT - Phuket, Thailand</li>
                <li>NRT - Tokyo, Japan</li>
                <li>KIX - Osaka, Japan</li>
                <li>ICN - Seoul, South Korea</li>
                <li>SIN - Singapore, Singapore</li>
                <li>LHR - London, United Kingdom</li>
                <li>SYD - Sydney, Australia</li>
            </ul>
        </div>
    </td>
</tr>
```
- **คำอธิบาย**:
  - `<div class="search-container">`: ทำหน้าที่เป็น Wrapper กำหนด `position: relative;` เพื่อเป็นจุดอ้างอิงพิกัดให้กับกล่อง Dropdown ที่จะลอยอยู่ด้านล่าง
  - `<input type="text" id="searchInput" placeholder="Search destination..." autocomplete="off">`:
    - `id="searchInput"`: เป็น ID ที่โจทย์กำหนด สำหรับให้ JavaScript ดักจับ Event เมื่อผู้ใช้พิมพ์ข้อความ
    - `autocomplete="off"`: ปิดการแนะนำคำในอดีตของ Browser เพื่อไม่ให้ Dropdown ของ Browser มาบัง Dropdown ที่เราสร้างขึ้น
  - `<ul id="destinationList" class="dropdown-list">`:
    - แท็ก `<ul>` บรรจุรายการตัวเลือกสนามบินทั้งหมด
    - ภายในมีแท็ก `<li>` เก็บรายชื่อสนามบินเริ่มต้นตามโจทย์ เช่น `BKK - Bangkok, Thailand`, `NRT - Tokyo, Japan` เป็นต้น

---

## 3. เจาะลึกโค้ด CSS (`02.css`)

หัวใจสำคัญของการทำ Autocomplete Dropdown คือเทคนิค **Relative / Absolute Positioning**:

```css
/* 1. จุดอ้างอิงสำหรับ Dropdown */
.search-container {
    position: relative; /* กล่องแม่ใช้ relative */
    width: 155px;
}

.search-container .form-control {
    width: 100%;
}

/* 2. กล่อง Dropdown ที่ลอยอยู่ใต้ช่อง Input */
.dropdown-list {
    position: absolute;       /* ลอยหลุดออกจาก Document flow ปกติ */
    top: calc(100% + 2px);     /* ลอยอยู่ใต้ช่อง input พอดี */
    left: 0;
    min-width: 220px;         /* กว้างพอที่จะแสดงชื่อสนามบินเต็มโดยไม่ล้น */
    max-width: 260px;
    background-color: #ffffff;/* พื้นหลังทึบสีขาว */
    border: 1px solid #777;   /* เส้นขอบสีเทาเข้ม */
    border-radius: 4px;       /* มุมโค้งมน */
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); /* เงาสร้างมิติความลึก (Elevation) */
    list-style: none;         /* เอาจุด bullet หน้า li ออก */
    padding: 0;
    margin: 0;
    max-height: 160px;        /* จำกัดความสูงสูงสุด ไม่ให้บังตารางด้านล่าง */
    overflow-y: auto;         /* มี Scrollbar อัตโนมัติเมื่อรายการเกิน */
    z-index: 1000;            /* อยู่ชั้นบนสุดเสมอ ไม่โดนองค์ประกอบอื่นทับ */
    display: none;            /* ซ่อนไว้เป็นค่าเริ่มต้นตามโจทย์ */
}

/* 3. สไตล์ของรายการ <li> แต่ละตัว */
.dropdown-list li {
    padding: 6px 10px;
    font-family: 'Times New Roman', Times, serif;
    font-size: 13px;
    color: #000;
    cursor: pointer;          /* เปลี่ยนรูปเคอร์เซอร์เป็นรูปมือบ่งบอกว่ากดได้ */
    border-bottom: 1px solid #eee; /* เส้นคั่นบางๆ */
    transition: background-color 0.15s ease, color 0.15s ease;
    white-space: nowrap;      /* ไม่ตัดขึ้นบรรทัดใหม่ */
    text-align: left;
}

.dropdown-list li:last-child {
    border-bottom: none;      /* ตัวสุดท้ายไม่ต้องมีเส้นคั่น */
}

/* 4. เอฟเฟกต์เมื่อวางเมาส์เหนือรายการ (Hover) */
.dropdown-list li:hover {
    background-color: #e2eeff; /* ไฮไลต์สีฟ้าอ่อน */
    color: #0056b3;            /* ตัวอักษรสีน้ำเงินเข้ม */
    font-weight: 500;
}
```

---

## 4. เจาะลึกโค้ด JavaScript (`02.js`)

### ท่อนที่ 4.1: การเลือก DOM Elements
```javascript
// Destination Search Elements
const searchInput = document.getElementById('searchInput');
const dropdownList = document.getElementById('destinationList');
const listItems = dropdownList ? dropdownList.querySelectorAll('li') : [];
const dispDestination = document.getElementById('dispDestination');
```

---

### ท่อนที่ 4.2: ฟังก์ชันการค้นหาและกรองข้อมูล Real-time
```javascript
function filterDestinations() {
    // 1. ดึงข้อความที่พิมพ์ และแปลงเป็นตัวพิมพ์เล็กทั้งหมดเพื่อค้นหาแบบไม่สนใจตัวพิมพ์เล็ก-ใหญ่ (Case-insensitive)
    const filter = searchInput.value.trim().toLowerCase();

    // Data Binding: ซิงค์ค่าที่พิมพ์ไปที่ตั๋วทันที
    if (dispDestination) {
        dispDestination.textContent = searchInput.value;
    }

    // 2. หากช่องค้นหาว่างเปล่า ให้ซ่อนกล่อง Dropdown ทั้งหมด
    if (filter === '') {
        dropdownList.style.display = 'none';
        listItems.forEach(li => {
            li.style.display = 'none';
        });
        if (dispDestination) {
            dispDestination.textContent = '';
        }
        return;
    }

    let hasMatch = false;

    // 3. สั่งวนลูป (Loop) ตรวจสอบข้อความในแท็ก <li> ทุกตัว
    listItems.forEach(li => {
        const itemText = li.textContent.toLowerCase();

        // 4. ตรวจสอบว่าข้อความมีคำค้นหาอยู่หรือไม่ โดยใช้ .includes()
        if (itemText.includes(filter)) {
            li.style.display = 'block'; // แสดง <li> ตัวที่ตรง
            hasMatch = true;
        } else {
            li.style.display = 'none';  // ซ่อน <li> ตัวที่ไม่ตรง
        }
    });

    // 5. แสดงกล่อง Dropdown ก็ต่อเมื่อมีรายการที่ตรงอย่างน้อย 1 รายการ
    if (hasMatch) {
        dropdownList.style.display = 'block';
    } else {
        dropdownList.style.display = 'none';
    }
}
```

#### เทคนิคสำคัญที่ใช้:
1. **`.trim()`** : ตัดช่องว่างหน้าและหลังข้อความออก
2. **`.toLowerCase()`** : แปลงทั้งคำค้นหา และข้อความในสนามบินให้เป็นตัวพิมพ์เล็ก เพื่อให้ค้นหา `"tok"`, `"TOK"`, หรือ `"Tok"` แล้วเจอ `"NRT - Tokyo, Japan"` เหมือนกันหมด
3. **`.includes(filter)`** : คืนค่า `true` ถ้ามีสตริงย่อยนั้นอยู่ภายในข้อความ
4. **`hasMatch`** : ตัวแปร Flag บันทึกว่ามีสนามบินตรงกับคำค้นหาหรือไม่ หากมีจึงเปิด Dropdown (`display: block`) หากไม่มีให้ซ่อน (`display: none`)

---

### ท่อนที่ 4.3: การผูก Event สำหรับการพิมพ์
```javascript
// ตรวจจับเมื่อผู้ใช้พิมพ์ข้อความ (ใช้ Event input และ keyup ตามคำแนะนำในโจทย์)
searchInput.addEventListener('input', filterDestinations);
searchInput.addEventListener('keyup', filterDestinations);

// เมื่อผู้ใช้คลิกกลับเข้ามาที่ช่อง Input หากมีข้อความค้างอยู่ ให้เปิด Dropdown แสดงผลอีกครั้ง
searchInput.addEventListener('focus', function() {
    if (this.value.trim() !== '') {
        filterDestinations();
    }
});
```

---

### ท่อนที่ 4.4: การเลือกข้อมูลเมื่อคลิก (Selection) และ Data Binding
```javascript
listItems.forEach(li => {
    li.addEventListener('click', function(e) {
        e.stopPropagation(); // ป้องกันไม่ให้ Event กระจายไปถึง document
        const selectedAirport = this.textContent.trim();

        // 1. นำข้อความของสนามบินนั้น ไปแทนที่ในช่อง Input ค้นหา
        searchInput.value = selectedAirport;

        // 2. นำชื่อสนามบินที่ถูกเลือก ไปแสดงผลในบรรทัด "Destination:" บนบัตรโดยสารทันที
        if (dispDestination) {
            dispDestination.textContent = selectedAirport;
        }

        // 3. ซ่อนกล่อง Dropdown รายการสนามบิน
        dropdownList.style.display = 'none';
    });
});
```

---

### ท่อนที่ 4.5: การปรับปรุง UX - ปิด Dropdown เมื่อคลิกข้างนอก
```javascript
// ปิด Dropdown เมื่อผู้ใช้คลิกพื้นที่ว่างภายนอก
document.addEventListener('click', function(e) {
    if (!searchInput.contains(e.target) && !dropdownList.contains(e.target)) {
        dropdownList.style.display = 'none';
    }
});
```

---

## 5. สรุปสิ่งที่โจทย์ใช้ประเมินและวิธีการตอบคำถามอาจารย์

| สิ่งที่ประเมิน | โค้ดที่ใช้ | คำตอบสั้นๆ สำหรับสอบสัมภาษณ์ |
|---|---|---|
| **String Methods** | `.toLowerCase()`, `.includes()`, `.trim()` | แปลงสตริงเป็นตัวพิมพ์เล็กทั้งสองฝั่งก่อนเปรียบเทียบด้วย `.includes()` เพื่อให้เป็นการค้นหาแบบไม่สนใจตัวพิมพ์เล็ก-ใหญ่ (Case-insensitive) |
| **Event Handling** | `input`, `keyup`, `click` | ใช้ `input` ตรวจจับการพิมพ์แบบ Real-time และใช้ `click` ที่แต่ละ `<li>` เมื่อผู้ใช้เลือกตัวเลือก |
| **DOM Manipulation** | `li.style.display = 'block'/'none'`<br>`dropdownList.style.display` | วนลูปอ่าน `textContent` ของ `<li>` ทุกตัว ถ้ามีคำค้นหาให้แสดงผล ถ้าไม่มีให้ซ่อน |
| **Data Binding** | `dispDestination.textContent = selectedAirport` | นำค่าที่เลือกไปแสดงบนบัตรโดยสารทันทีโดยไม่จำเป็นต้องกดปุ่ม Submit |
