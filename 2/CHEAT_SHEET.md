# สรุปสูตรลับเตรียมสอบ Front-End: Real-time Search & DOM Filtering (Cheat Sheet)

รวบรวมคำสั่ง เทคนิค และรูปแบบโค้ดสำเร็จรูปที่ออกสอบบ่อยที่สุดในเรื่อง **การค้นหาข้อความแบบ Real-time, Autocomplete Dropdown และการกรองข้อมูลบน DOM**

---

## 1. สูตรสำเร็จ: การทำ Real-time Search & Filter บน DOM

```javascript
// 1. ดึง Elements
const input = document.getElementById('searchInput');
const dropdown = document.getElementById('dropdownList');
const items = dropdown.querySelectorAll('li');

// 2. ฟังก์ชันกรองข้อมูล
function filterItems() {
    const filter = input.value.trim().toLowerCase(); // ตัดช่องว่าง + แปลงเป็นพิมพ์เล็ก

    // ถ้าช่องค้นหาว่าง -> ซ่อน Dropdown ทันที
    if (filter === '') {
        dropdown.style.display = 'none';
        return;
    }

    let matchCount = 0;

    // วนลูปตรวจทุกรายการ
    items.forEach(item => {
        const text = item.textContent.toLowerCase();

        if (text.includes(filter)) {
            item.style.display = 'block'; // เจอคำค้นหา -> แสดง
            matchCount++;
        } else {
            item.style.display = 'none';  // ไม่เจอคำค้นหา -> ซ่อน
        }
    });

    // แสดง dropdown ถ้ามีอย่างน้อย 1 รายการที่ตรง
    dropdown.style.display = matchCount > 0 ? 'block' : 'none';
}

// 3. ผูก Event การพิมพ์
input.addEventListener('input', filterItems);

// 4. ผูก Event การคลิกเลือก
items.forEach(item => {
    item.addEventListener('click', function() {
        input.value = this.textContent.trim(); // ใส่ค่าลง input
        dropdown.style.display = 'none';        // ซ่อน dropdown
    });
});
```

---

## 2. รวม String Methods ที่ต้องจำเข้าห้องสอบ

| คำสั่ง | ตัวอย่างการใช้ | ผลลัพธ์ | ประโยชน์ในข้อสอบ |
|---|---|---|---|
| `.toLowerCase()` | `"NRT - Tokyo".toLowerCase()` | `"nrt - tokyo"` | ป้องกันปัญหาพิมพ์ตัวเล็กตัวใหญ่ไม่ตรงกัน (Case-insensitive) |
| `.toUpperCase()` | `"tokyo".toUpperCase()` | `"TOKYO"` | แปลงเป็นตัวพิมพ์ใหญ่ |
| `.trim()` | `"  tokyo  ".trim()` | `"tokyo"` | ตัดช่องว่างหน้าและหลังข้อความทิ้ง |
| `.includes(str)` | `"Tokyo, Japan".includes("tok")` | `false` (เพราะเป็น 'T' ใหญ่)<br>แนะให้แปลง toLowerCase() ก่อน | ตรวจว่ามีข้อความย่อยอยู่หรือไม่ คืนค่า `true`/`false` |
| `.indexOf(str)` | `"Tokyo".indexOf("kyo")` | คืน index เริ่มต้น (เช่น `2`) หรือ `-1` ถ้าไม่เจอ | ตรวจสอบว่าเจอหรือไม่: `if (str.indexOf(query) !== -1)` |
| `.startsWith(str)`| `"Tokyo".startsWith("Tok")` | `true` | ตรวจสอบว่าขึ้นต้นด้วยคำนี้หรือไม่ |

---

## 3. เปรียบเทียบ Events สำหรับช่อง Input (สำคัญมาก!)

| Event | จังหวะที่ทำงาน | แนะนำสำหรับ |
|---|---|---|
| **`input`** ⭐ | ทำงานทันทีเมื่อค่าในช่องเปลี่ยน (พิมพ์, ลบ, Paste) | **Real-time Search (ดีที่สุด!)** |
| **`keyup`** | ทำงานเมื่อปล่อยนิ้วออกจากปุ่มคีย์บอร์ด | ตรวจสอบการกดปุ่ม เช่น Enter หรือปุ่มลูกศร |
| **`change`** | ทำงานเมื่อผู้ใช้กด Enter หรือคลิกออกจากช่อง (Focus lost) | ฟอร์มทั่วไป แต่ไม่เหมาะกับ Real-time |
| **`focus`** | ทำงานเมื่อคลิกเข้าไปในช่อง Input | ใช้เปิด Dropdown แสดงผลอีกครั้ง |
| **`blur`** | ทำงานเมื่อคลิกออกจากช่อง Input | ใช้ปิด Dropdown เมื่อผู้ใช้เปลี่ยนไปทำอย่างอื่น |

---

## 4. โครงสร้าง CSS สำหรับกล่อง Dropdown ลอยตัว (Autocomplete Layout)

```html
<!-- HTML Structure -->
<div class="search-container">
    <input type="text" id="searchInput" placeholder="Search...">
    <ul id="dropdownList" class="dropdown-list">
        <li>Item 1</li>
        <li>Item 2</li>
    </ul>
</div>
```

```css
/* CSS Styling */
.search-container {
    position: relative; /* กล่องแม่ต้องเป็น relative เสมอ */
    width: 200px;
}

.dropdown-list {
    position: absolute;       /* ลอยใต้ input */
    top: 100%;                /* วางตำแหน่งใต้แม่พอดี */
    left: 0;
    width: 100%;              /* กว้างเท่ากับ input */
    background-color: #fff;   /* พื้นหลังขาวทึบ */
    border: 1px solid #ccc;
    box-shadow: 0 4px 8px rgba(0,0,0,0.15); /* เงาลอยตัว */
    list-style: none;         /* ไม่มี bullet */
    padding: 0;
    margin: 0;
    max-height: 150px;
    overflow-y: auto;         /* มี scrollbar ถ้าข้อความยาว */
    z-index: 1000;            /* ไม่โดนปุ่มหรือตารางอื่นทับ */
    display: none;            /* เริ่มต้นซ่อนไว้ */
}

.dropdown-list li {
    padding: 8px 12px;
    cursor: pointer;          /* เปลี่ยนเมาส์เป็นรูปมือ */
    border-bottom: 1px solid #eee;
}

.dropdown-list li:hover {
    background-color: #f0f7ff; /* สีไฮไลต์เมื่อวางเมาส์ */
}
```

---

## 5. ทริคเสริม: การปิด Dropdown เมื่อคลิกนอกกล่อง (Outside Click Detection)

```javascript
document.addEventListener('click', function(event) {
    // ถ้าจุดที่คลิก ไม่ได้อยู่ในช่อง input และไม่ได้อยู่ใน dropdown
    if (!input.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.style.display = 'none'; // ปิด dropdown
    }
});
```
