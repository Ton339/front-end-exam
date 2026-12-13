# คู่มือคำสั่ง HTML, CSS, JavaScript ที่ต้องใช้บ่อย (Front-End Cheat Sheet)

รวบรวมคำสั่ง แท็ก แอตทริบิวต์ และฟังก์ชันที่พบบ่อยที่สุดในการทำเว็บ สอบแล็บ และการพัฒนา Front-End

---

## 1. คำสั่ง HTML ที่ใช้บ่อย (HTML Cheatsheet)

### 1.1 โครงสร้างพื้นฐาน & การเชื่อมไฟล์
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ชื่อหน้าเว็บ</title>
    
    <!-- ดึงไฟล์ CSS ภายนอก -->
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- เนื้อหาหน้าเว็บ -->

    <!-- ดึงไฟล์ JS ภายนอก (นิยมวางไว้ล่างสุดก่อนปิด body) -->
    <script src="script.js"></script>
</body>
</html>
```

### 1.2 ฟอร์มและ Input (Forms & Controls)
```html
<!-- ช่องกรอกข้อความทั่วไป -->
<input type="text" id="username" name="username" placeholder="กรอกชื่อผู้ใช้">

<!-- ช่องกรอกตัวเลข -->
<input type="number" id="age" min="1" max="100">

<!-- ช่องกรอกวันที่ (มีปฏิทินให้เลือก) -->
<input type="date" id="birthDate">

<!-- ปุ่มกดแบบ input (โจทย์สอบชอบใช้) -->
<input type="button" class="btnA" value="กดที่นี่">
<input type="submit" value="ส่งข้อมูล">

<!-- ปุ่มกดแบบแท็ก button -->
<button type="button" class="btn-primary">บันทึก</button>

<!-- ตัวเลือกแบบ Dropdown (Select) -->
<select id="prefix" name="prefix">
    <option value="">-- เลือกคำนำหน้า --</option>
    <option value="Mr.">Mr.</option>
    <option value="Mrs.">Mrs.</option>
    <option value="Ms.">Ms.</option>
</select>

<!-- ช่องกรอกข้อความยาวหลายบรรทัด (Textarea) -->
<textarea id="address" rows="3" cols="30" placeholder="ที่อยู่..."></textarea>

<!-- กล่องติ๊กเลือกได้หลายอัน (Checkbox) -->
<label><input type="checkbox" name="skills" value="HTML"> HTML</label>
<label><input type="checkbox" name="skills" value="CSS"> CSS</label>

<!-- ปุ่มเลือกได้แค่อันเดียวในกลุ่ม (Radio) -->
<label><input type="radio" name="gender" value="male"> ชาย</label>
<label><input type="radio" name="gender" value="female"> หญิง</label>
```

### 1.3 แท็กตาราง (Table)
```html
<table border="1">
    <thead>
        <tr>
            <th>ลำดับ</th>
            <th>ชื่อ</th>
            <th>ตำแหน่ง</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>1</td>
            <td>สมชาย</td>
            <td colspan="2">ผสาน 2 คอลัมน์ (colspan)</td>
        </tr>
        <tr>
            <td rowspan="2">ผสาน 2 แถว (rowspan)</td>
            <td>สมศรี</td>
            <td>โปรแกรมเมอร์</td>
        </tr>
    </tbody>
</table>
```

---

## 2. คำสั่ง CSS ที่ใช้บ่อย (CSS Cheatsheet)

### 2.1 ตัวเลือก (Selectors)
```css
/* เลือกทุกอย่าง */
* { box-sizing: border-box; margin: 0; padding: 0; }

/* เลือกตาม Tag Name */
p { color: #333; }

/* เลือกตาม Class (ขึ้นต้นด้วยจุด .) */
.btn-primary { background-color: blue; }

/* เลือกตาม ID (ขึ้นต้นด้วยชาร์ป #) */
#card { border-radius: 10px; }

/* เลือกแบบระบุเงื่อนไข Attribute */
input[type="text"] { border: 1px solid #ccc; }
input[type="checkbox"] { cursor: pointer; }

/* สถานะเมื่อเมาส์ชี้ หรือคลิก (Pseudo-classes) */
button:hover { opacity: 0.8; }       /* ชี้เมาส์ */
button:active { transform: scale(0.98); } /* กดคลิก */
```

### 2.2 กล่อง ขนาด และระยะห่าง (Box Model)
```css
.box {
    width: 300px;           /* ความกว้าง */
    max-width: 100%;        /* กว้างไม่เกินขนาดหน้าจอ */
    height: 150px;          /* ความสูง */
    
    padding: 15px;          /* ระยะห่างด้านในกล่อง */
    margin: 20px auto;      /* ระยะห่างด้านนอกกล่อง (auto = กึ่งกลาง) */
    
    border: 1px solid #ddd; /* เส้นขอบ: หนา แบบ สี */
    border-radius: 8px;     /* ความโค้งมนของมุม */
}
```

### 2.3 การจัด Layout ยอดนิยม (Flexbox)
```css
.container {
    display: flex;                  /* เปิดโหมด Flex */
    flex-direction: row;           /* เรียงแนวนอน (column = แนวตั้ง) */
    justify-content: center;       /* จัดกึ่งกลางแนวนอน (space-between, flex-start) */
    align-items: center;           /* จัดกึ่งกลางแนวตั้ง */
    gap: 15px;                     /* ระยะห่างระหว่างลูก ๆ */
    flex-wrap: wrap;               /* ล้นแล้วปัดลงบรรทัดใหม่ */
}
```

### 2.4 สี ตัวอักษร และเงา (Visuals & Shadows)
```css
.card {
    background-color: #ffffff;     /* สีพื้นหลัง */
    color: #111111;                /* สีตัวอักษร */
    font-family: 'Segoe UI', sans-serif;
    font-size: 16px;               /* ขนาดตัวอักษร */
    font-weight: bold;             /* ตัวหนา (bold, normal, 600) */
    text-align: center;            /* จัดข้อความกึ่งกลาง */
    
    /* เงากล่อง: แนวนอน แนวตั้ง ความเบลอ การกระจาย สี */
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);

    /* เงา 3D ด้านล่างปุ่มแบบข้อสอบ */
    box-shadow: 0 5px 0 #000000;
}

/* ขีดฆ่าข้อความ */
.strike {
    text-decoration: line-through;
}
```

### 2.5 การซ่อนและการแสดงผล (Display)
```css
.hide {
    display: none;        /* ซ่อนไม่ให้เห็นและไม่กินพื้นที่ */
}
.show {
    display: block;       /* แสดงผลแบบบล็อก */
    /* หรือ display: flex; / display: table-row; */
}
```

---

## 3. คำสั่ง JavaScript ที่ใช้บ่อย (JavaScript Cheatsheet)

### 3.1 การเลือก Element จากหน้าเว็บ (DOM Selection)
```javascript
// 1. เลือกจาก ID (เร็วสุด นิยมในข้อสอบ)
const card = document.getElementById('card');
const nameInput = document.getElementById('name');

// 2. เลือกตัวแรกที่ตรงตาม CSS Selector
const btn = document.querySelector('.btnA');
const checkedBox = document.querySelector('input[name="gender"]:checked');

// 3. เลือกทุกตัวที่ตรงตามเงื่อนไข (ได้ NodeList คล้าย Array)
const allButtons = document.querySelectorAll('.btn-class');
const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
```

---

### 3.2 การอ่านและเปลี่ยนค่าใน Element (Read & Update)
```javascript
// เปลี่ยนข้อความข้างใน (Text)
element.textContent = 'ข้อความใหม่';
element.innerText = 'ข้อความใหม่';

// เปลี่ยนโครงสร้าง HTML ข้างใน
element.innerHTML = '<strong>ตัวหนา</strong>';

// อ่านค่าและตั้งค่าในช่อง Input / Select / Textarea
const myText = nameInput.value;      // อ่านค่าที่ผู้ใช้พิมพ์
nameInput.value = 'ค่าเริ่มต้นใหม่';  // กำหนดค่าลงไปในช่อง

// ตรวจสอบสถานะ Checkbox (ได้ค่า true/false)
if (checkbox.checked) {
    console.log('ติ๊กเลือกอยู่');
}
checkbox.checked = true; // สั่งให้ติ๊กเลือก
```

---

### 3.3 การเปลี่ยน CSS และ Class ด้วย JS
```javascript
// เปลี่ยน Style ตรง ๆ (Inline Style)
card.style.display = 'block';           // แสดงผล
card.style.display = 'none';            // ซ่อน
card.style.backgroundColor = '#00ff66'; // เปลี่ยนสีพื้นหลัง

// จัดการ Class (แนะนำ เพราะสะอาดและเป็นระเบียบ)
element.classList.add('active');        // เพิ่มคลาส
element.classList.remove('active');     // ลบคลาส
element.classList.toggle('strike');     // มีอยู่ให้ลบ ไม่มีให้ใส่
const hasClass = element.classList.contains('active'); // เช็คว่ามีคลาสนี้ไหม
```

---

### 3.4 การดักจับเหตุการณ์ (Event Listeners) ที่ใช้บ่อยที่สุด
```javascript
// 1. คลิกปุ่ม (click)
btn.addEventListener('click', function() {
    alert('คลิกแล้ว!');
});

// 2. พิมพ์ข้อความแล้วอัปเดตทันทีแบบ Real-time (input)
nameInput.addEventListener('input', function() {
    displayElement.textContent = this.value; // this.value คือค่าที่พิมพ์
});

// 3. เปลี่ยนค่าใน Dropdown หรือ Checkbox (change)
selectPrefix.addEventListener('change', function() {
    console.log('เลือกค่า:', this.value);
});

// 4. การผูก Event ทีละหลายปุ่ม (วนลูป forEach)
allButtons.forEach(button => {
    button.addEventListener('click', function() {
        // ลบ active จากทุกปุ่ม
        allButtons.forEach(b => b.classList.remove('active'));
        // ใส่ active ให้ปุ่มที่คลิก
        this.classList.add('active');
    });
});
```

---

### 3.5 เทคนิค JavaScript ยอดนิยมในข้อสอบ Front-End
```javascript
// 1. รวมข้อความด้วย Template Literals
const title = 'Mr.';
const name = 'Somchai';
const fullName = `${title} ${name}`; // ได้ "Mr. Somchai"

// 2. การแยกข้อความวันที่ YYYY-MM-DD
const dateStr = "2026-09-11";
const parts = dateStr.split('-'); // ได้ ["2026", "09", "11"]
const thaiDate = `${parts[2]}/${parts[1]}/${parts[0]}`; // 11/09/2026

// 3. เงื่อนไขแบบสั้น (Ternary Operator)
const status = isPremium ? 'แสดงตัวเลือก' : 'ซ่อนตัวเลือก';

// 4. ตัดช่องว่างหัวท้ายสตริง
const cleanText = input.value.trim();
```

---

## 4. แผ่นสรุป Mapping ไวยากรณ์ (Quick Lookup)

| สิ่งที่ต้องการทำ | คำสั่ง HTML / CSS / JS |
|---|---|
| ซ่อน Element | CSS: `display: none;` หรือ JS: `el.style.display = 'none';` |
| แสดง Element | CSS: `display: block;` หรือ JS: `el.style.display = 'block';` |
| ข้อความขีดฆ่า | CSS: `text-decoration: line-through;` |
| อ่านค่าจากช่องพิมพ์ | JS: `document.getElementById('inputId').value` |
| เปลี่ยนข้อความบนจอ | JS: `document.getElementById('dispId').textContent = '...'` |
| ตรวจว่า Checkbox ติ๊กไหม | JS: `document.getElementById('cbId').checked` (ได้ true/false) |
| ตรวจการพิมพ์สด | JS: `input.addEventListener('input', fn)` |
| คลิกแล้วทำฟังก์ชัน | JS: `button.addEventListener('click', fn)` |
| ขอบมน | CSS: `border-radius: 8px;` |
| ผสานตารางแนวนอน | HTML: `<td colspan="2">` |
| ผสานตารางแนวตั้ง | HTML: `<td rowspan="2">` |
| กำหนดให้เลือกได้อันเดียว | HTML: `<input type="radio" name="ชื่อเดียวกัน">` |
| เงาสามมิติ | CSS: `box-shadow: 0 5px 0 #000;` |
