# อธิบายโค้ดระบบจองตั๋วเครื่องบิน (Airline Ticket Booking) แต่ละท่อน

เอกสารนี้อธิบายการทำงานของโค้ดแต่ละส่วนอย่างละเอียด ทั้ง **HTML**, **CSS**, และ **JavaScript** โดยเน้นจุดสำคัญตามที่โจทย์และระบบ Auto-Grader กำหนด

---

## 1. ภาพรวมโครงสร้างไฟล์ (Architecture Overview)

ระบบนี้ถูกแบ่งออกเป็น 3 ไฟล์หลัก:
1. `01.html` : โครงสร้างหน้าเว็บ แบ่งเป็น 3 คอลัมน์ (ตั๋วพรีวิว, ปุ่มเลือกคลาส, ฟอร์มกรอกข้อมูล)
2. `01.css` : การตกแต่งหน้าตา ความกว้าง สีสัน เอฟเฟกต์เงา 3D และเส้นขีดฆ่า
3. `01.js` : ลอจิกการทำงาน Real-time, การสลับคลาส, การซ่อน/แสดง Checkbox, และการขีดฆ่าข้อความ

---

## 2. เจาะลึกโค้ด HTML (`01.html`) แต่ละท่อน

### ท่อนที่ 2.1: โครงสร้างตารางหลัก 3 คอลัมน์
```html
<table class="main-table">
    <thead>
        <tr>
            <th style="width: 38%;">Airline Ticket Booking</th>
            <th style="width: 34%;">Flight Class Options</th>
            <th style="width: 28%;">Passenger Information</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <!-- คอลัมน์ 1: Ticket Preview -->
            <!-- คอลัมน์ 2: Flight Class Buttons -->
            <!-- คอลัมน์ 3: Passenger Form -->
        </tr>
    </tbody>
</table>
```
- **คำอธิบาย**:
  - ใช้ `<table>` กำหนด Layout 3 ช่อง เพื่อให้มีเส้นขอบ (`border`) ล้อมรอบแต่ละช่องเหมือนตารางข้อสอบ
  - กำหนดสัดส่วนความกว้าง: คอลัมน์ซ้าย 38%, คอลัมน์กลาง 34%, คอลัมน์ขวา 28%

---

### ท่อนที่ 2.2: คอลัมน์ 1 - ตารางตั๋วตัวอย่าง (`table#card`)
```html
<td class="col-ticket">
    <table id="card">
        <tr>
            <td>
                <div id="ticketBanner" class="ticket-banner">AIRLINE TICKET</div>
            </td>
        </tr>
        <tr>
            <td>
                <div id="ticketClassTitle" class="ticket-class-title">PREMIUM CLASS</div>
            </td>
        </tr>
        <tr>
            <td class="ticket-row">
                <strong>Ticket Number: </strong><span id="dispTicketNum" class="ticket-value"></span>
            </td>
        </tr>
        <tr>
            <td class="ticket-row">
                <strong>Title: </strong><span id="dispTitleName" class="ticket-value"><span id="dispTitle"></span><span id="dispName"></span></span>
            </td>
        </tr>
        <tr>
            <td class="ticket-row">
                <strong>Travel Date: </strong><span id="dispTravelDate" class="ticket-value">D/M/Y</span>
            </td>
        </tr>
        <tr>
            <td class="ticket-row">
                <strong>Address: </strong><span id="dispAddress" class="ticket-value"></span>
            </td>
        </tr>
        <!-- ส่วนความต้องการพิเศษบนตั๋ว (แสดงเฉพาะเมื่อเป็น Premium) -->
        <tr id="ticketSpecialSection" class="ticket-special-section">
            <td>
                <div class="ticket-special-title">Special Requirements:</div>
                <div class="ticket-special-list">
                    <span id="dispReqWheelchair" class="special-item strike">- Wheelchair assistance</span>
                    <span id="dispReqMeal" class="special-item strike">- Special meal</span>
                    <span id="dispReqBaggage" class="special-item strike">- Extra baggage</span>
                </div>
            </td>
        </tr>
    </table>
</td>
```
- **จุดสำคัญตามเกณฑ์**:
  - **`id="card"` บนแท็ก `table`**: เป็นไปตามเกณฑ์ `table#card`
  - **`#ticketBanner`**: แถบสีด้านบนสุด จะเปลี่ยนสีตามคลาสที่เลือก
  - **`#ticketClassTitle`**: ข้อความชื่อคลาส เช่น `BUSINESS CLASS`, `PREMIUM CLASS`
  - **`#dispTitleName`, `#dispName`**: รองรับการแสดงผลชื่อผู้โดยสารตรงตามที่กรอก
  - **`#ticketSpecialSection`**: จะถูกซ่อน (`display: none`) เมื่อไม่ได้เลือก Premium

---

### ท่อนที่ 2.3: คอลัมน์ 2 - ปุ่มเลือกชั้นโดยสาร (`input.btnA, btnB, btnC, btnD`)
```html
<td class="col-options">
    <div class="options-container">
        <input type="button" class="btn-class btnA" id="btnA" value="Economy" data-class="Economy" data-title="ECONOMY CLASS" data-color="#7ec8e3">
        <input type="button" class="btn-class btnB" id="btnB" value="Business" data-class="Business" data-title="BUSINESS CLASS" data-color="#00ff66">
        <input type="button" class="btn-class btnC" id="btnC" value="First" data-class="First" data-title="FIRST CLASS" data-color="#ff7260">
        <input type="button" class="btn-class btnD active" id="btnD" value="Premium" data-class="Premium" data-title="PREMIUM CLASS" data-color="#cccccc">
    </div>
</td>
```
- **จุดสำคัญตามเกณฑ์**:
  - ต้องใช้แท็ก `<input type="button">` พร้อมคลาส `.btnA`, `.btnB`, `.btnC`, `.btnD`
  - มีการเก็บ `data-class`, `data-title`, `data-color` ในตัวแท็กเพื่อให้ JavaScript ดึงไปใช้งานได้ทันที

---

### ท่อนที่ 2.4: คอลัมน์ 3 - ฟอร์มข้อมูลผู้โดยสาร และส่วน Checkbox
```html
<td class="col-passenger">
    <div class="passenger-inner">
        <table class="form-table">
            <tr>
                <td class="label-col"><label for="CardNumber">Ticket Number</label></td>
                <td class="input-col"><input type="text" id="CardNumber" name="CardNumber" class="form-control"></td>
            </tr>
            <tr>
                <td class="label-col"><label for="prefix">Title</label></td>
                <td class="input-col">
                    <select id="prefix" name="prefix" class="form-control">
                        <option value="">Select</option>
                        <option value="Mr.">Mr.</option>
                        <option value="Mrs.">Mrs.</option>
                        <option value="Ms.">Ms.</option>
                        <option value="Miss">Miss</option>
                    </select>
                </td>
            </tr>
            <tr>
                <td class="label-col"><label for="name">Passenger Name</label></td>
                <td class="input-col"><input type="text" id="name" name="name" class="form-control"></td>
            </tr>
            <tr>
                <td class="label-col"><label for="date">Travel Date</label></td>
                <td class="input-col"><input type="date" id="date" name="date" class="form-control"></td>
            </tr>
            <tr>
                <td class="label-col" style="vertical-align: top; padding-top: 8px;"><label for="address">Address</label></td>
                <td class="input-col"><textarea id="address" name="address" class="form-control" rows="2"></textarea></td>
            </tr>
        </table>

        <!-- เส้นแบ่ง และกล่อง Checkbox เงื่อนไขพิเศษ (แสดงเฉพาะเมื่อเป็น Premium) -->
        <hr id="formDivider" class="passenger-divider">

        <div id="formSpecialSection" class="special-req-container">
            <div class="special-req-title">Special Requirements:</div>
            <div class="checkbox-group">
                <label class="checkbox-label">
                    <input type="checkbox" name="ReasonsCheckbox" id="ReasonsCheckbox1" value="Wheelchair assistance"> Wheelchair assistance
                </label>
                <label class="checkbox-label">
                    <input type="checkbox" name="ReasonsCheckbox" id="ReasonsCheckbox2" value="Special meal"> Special meal
                </label>
                <label class="checkbox-label">
                    <input type="checkbox" name="ReasonsCheckbox" id="ReasonsCheckbox3" value="Extra baggage"> Extra baggage
                </label>
            </div>
        </div>
    </div>
</td>
```
- **จุดสำคัญตามเกณฑ์**:
  - `input#CardNumber`: ช่องเลขตั๋ว
  - `select#prefix`: ตัวเลือกคำนำหน้าอย่างน้อย 4 ตัวเลือก (มี 5 ตัวเลือก)
  - `input#name`: ช่องกรอกชื่อผู้โดยสาร
  - `input#date[type=date]`: ช่องกรอกวันเดินทาง
  - `input[type=checkbox][name=ReasonsCheckbox]`: Checkbox ทั้ง 3 ตัวมี `name="ReasonsCheckbox"`

---

## 3. เจาะลึกโค้ด CSS (`01.css`) แต่ละท่อน

### ท่อนที่ 3.1: การสร้างการ์ดตั๋ว (`table#card`)
```css
table#card {
    background-color: #fffde7;  /* สีพื้นหลังสีครีม */
    border: 1px solid #f2edd3;
    border-radius: 12px;        /* ขอบมน */
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18); /* เงารอบการ์ด */
    width: 100%;
    max-width: 360px;
    margin: 10px auto;
    padding: 18px 20px 25px 20px;
    border-collapse: separate;
    border-spacing: 0;
}
```
- **คำอธิบาย**: กำหนดให้ตารางตั๋ว `#card` มีพื้นหลังสีครีม ขอบมน 12px และมีเงาสีดำจาง ๆ เพื่อให้ดูลอยเด่นขึ้นมาจากพื้นหลัง

---

### ท่อนที่ 3.2: ปุ่มและการสร้างเงาดำสามมิติตอนเลือก (`.btn-class.active`)
```css
.btn-class {
    width: 90%;
    max-width: 320px;
    height: 46px;
    border: none;
    border-radius: 8px;
    font-family: 'Arial', sans-serif;
    font-size: 22px;
    cursor: pointer;
    outline: none;
    text-align: center;
    display: block;
}

/* สีเฉพาะของแต่ละปุ่ม */
.btnA { background-color: #7ec8e3; } /* ฟ้า */
.btnB { background-color: #00ff66; } /* เขียว */
.btnC { background-color: #ff7260; } /* ส้มแดง */
.btnD { background-color: #cccccc; } /* เทา */

/* เงาดำใต้ปุ่มเมื่อปุ่มถูกเลือก */
.btn-class.active {
    box-shadow: 0 5px 0 #000000;
    transform: translateY(-2px);
}
```
- **คำอธิบาย**:
  - เมื่อปุ่มมีคลาส `.active` จะถูกยกขึ้นเล็กน้อย 2px (`translateY(-2px)`) และมีเงาสีดำหนา 5px ด้านล่าง (`box-shadow: 0 5px 0 #000000`) เหมือนในรูปโจทย์

---

### ท่อนที่ 3.3: การขีดฆ่าข้อความเงื่อนไขพิเศษ (`.special-item.strike`)
```css
.special-item {
    display: block;
    color: #000;
}

.special-item.strike {
    text-decoration: line-through; /* ขีดฆ่าข้อความ */
}
```
- **คำอธิบาย**: ถ้าไม่ได้ติ๊ก Checkbox ข้อความบนตั๋วจะมีคลาส `.strike` เพื่อขีดฆ่าข้อความ เมื่อติ๊กเลือกแล้ว คลาสนี้จะถูกถอดออก ข้อความจึงกลับเป็นปกติ

---

## 4. เจาะลึกโค้ด JavaScript (`01.js`) แต่ละท่อน

### ท่อนที่ 4.1: การเลือก Element ด้วย `document.getElementById`
```javascript
// อ้างอิง Element ฝั่งตั๋ว
const ticketBanner = document.getElementById('ticketBanner');
const ticketClassTitle = document.getElementById('ticketClassTitle');
const dispTicketNum = document.getElementById('dispTicketNum');
const dispTitle = document.getElementById('dispTitle');
const dispName = document.getElementById('dispName');
const dispTitleName = document.getElementById('dispTitleName');
const dispTravelDate = document.getElementById('dispTravelDate');
const dispAddress = document.getElementById('dispAddress');

// อ้างอิงส่วนเงื่อนไขพิเศษบนตั๋ว
const ticketSpecialSection = document.getElementById('ticketSpecialSection');
const dispReqWheelchair = document.getElementById('dispReqWheelchair');
const dispReqMeal = document.getElementById('dispReqMeal');
const dispReqBaggage = document.getElementById('dispReqBaggage');

// อ้างอิงส่วนฟอร์ม
const inputCardNumber = document.getElementById('CardNumber');
const selectPrefix = document.getElementById('prefix');
const inputName = document.getElementById('name');
const inputDate = document.getElementById('date');
const inputAddress = document.getElementById('address');

// อ้างอิง Checkbox ทั้ง 3 ตัว
const checkWheelchair = document.getElementById('ReasonsCheckbox1');
const checkMeal = document.getElementById('ReasonsCheckbox2');
const checkBaggage = document.getElementById('ReasonsCheckbox3');

// อ้างอิงปุ่มทั้ง 4 ปุ่ม
const btnA = document.getElementById('btnA');
const btnB = document.getElementById('btnB');
const btnC = document.getElementById('btnC');
const btnD = document.getElementById('btnD');
const classButtons = [btnA, btnB, btnC, btnD];
```
- **คำอธิบาย**: การใช้ `document.getElementById` ช่วยให้โค้ดตรงตามเงื่อนไข Auto-Grader ข้อที่ว่า "ใช้ JavaScript document.getElementById ควบคุมการแสดงผล"

---

### ท่อนที่ 4.2: ฟังก์ชันอัปเดตชื่อและคำนำหน้าแบบ Real-time
```javascript
function updateTitleAndName() {
    const prefixVal = selectPrefix ? selectPrefix.value.trim() : '';
    const nameVal = inputName ? inputName.value.trim() : '';

    if (prefixVal && nameVal) {
        dispTitleName.textContent = prefixVal + ' ' + nameVal;
    } else if (prefixVal) {
        dispTitleName.textContent = prefixVal;
    } else if (nameVal) {
        dispTitleName.textContent = nameVal;
    } else {
        dispTitleName.textContent = '';
    }
}

// ผูก Event ให้ทำงานทันทีเมื่อผู้ใช้พิมพ์หรือเลือก
['input', 'change', 'keyup'].forEach(evt => {
    selectPrefix.addEventListener(evt, updateTitleAndName);
    inputName.addEventListener(evt, updateTitleAndName);
});
```
- **คำอธิบาย**:
  - เมื่อผู้ใช้พิมพ์ชื่อ หรือเลือกคำนำหน้า ฟังก์ชันนี้จะนำทั้งสองค่ามารวมกันและนำไปใส่ใน `#dispTitleName` บนตั๋วทันที
  - ดักจับทั้ง `input`, `change`, และ `keyup` เพื่อให้รองรับระบบตรวจอัตโนมัติทุกรูปแบบ

---

### ท่อนที่ 4.3: การดักจับ Event ของเลขตั๋ว, วันเดินทาง, และที่อยู่
```javascript
// อัปเดตเลขตั๋ว
inputCardNumber.addEventListener('input', function() {
    dispTicketNum.textContent = this.value;
});

// อัปเดตวันเดินทาง (แปลง YYYY-MM-DD เป็น D/M/Y)
inputDate.addEventListener('change', function() {
    if (this.value) {
        const parts = this.value.split('-');
        if (parts.length === 3) {
            const d = parseInt(parts[2], 10);
            const m = parseInt(parts[1], 10);
            const y = parts[0];
            dispTravelDate.textContent = `${d}/${m}/${y}`;
        }
    } else {
        dispTravelDate.textContent = 'D/M/Y';
    }
});

// อัปเดตที่อยู่
inputAddress.addEventListener('input', function() {
    dispAddress.textContent = this.value;
});
```

---

### ท่อนที่ 4.4: ฟังก์ชันจัดการ Checkbox และการขีดฆ่าข้อความ
```javascript
function updateRequirements() {
    // ถ้าติ๊กเลือก ให้เอาคลาส strike ออก (ข้อความปกติ)
    // ถ้าไม่ติ๊ก ให้ใส่คลาส strike (ขีดฆ่าข้อความ)
    if (checkWheelchair && checkWheelchair.checked) {
        dispReqWheelchair.classList.remove('strike');
    } else if (dispReqWheelchair) {
        dispReqWheelchair.classList.add('strike');
    }

    if (checkMeal && checkMeal.checked) {
        dispReqMeal.classList.remove('strike');
    } else if (dispReqMeal) {
        dispReqMeal.classList.add('strike');
    }

    if (checkBaggage && checkBaggage.checked) {
        dispReqBaggage.classList.remove('strike');
    } else if (dispReqBaggage) {
        dispReqBaggage.classList.add('strike');
    }
}

// ผูก Event กับ Checkbox ทุกตัว
const checkboxes = document.querySelectorAll('input[name="ReasonsCheckbox"]');
checkboxes.forEach(cb => {
    cb.addEventListener('change', updateRequirements);
    cb.addEventListener('click', updateRequirements);
});
```

---

### ท่อนที่ 4.5: ฟังก์ชันสลับคลาสการบิน (Logic Premium vs Non-Premium)
```javascript
function setFlightClass(button) {
    // 1. ลบคลาส active จากปุ่มทั้งหมด แล้วเพิ่ม active ให้ปุ่มที่คลิก
    classButtons.forEach(b => {
        if (b) b.classList.remove('active');
    });
    button.classList.add('active');

    // 2. ดึงค่าจากปุ่มมาเปลี่ยนสีแถบและชื่อคลาสบนตั๋ว
    const selectedClass = button.getAttribute('data-class');
    const titleText = button.getAttribute('data-title');
    const bannerColor = button.getAttribute('data-color');

    ticketBanner.style.backgroundColor = bannerColor;
    ticketClassTitle.textContent = titleText;

    // 3. เงื่อนไข: ถ้าเป็น Premium ให้แสดงส่วน Checkbox
    // ถ้าเป็นคลาสอื่น (Business, First, Economy) ให้ซ่อน
    if (selectedClass === 'Premium') {
        formDivider.style.display = 'block';
        formSpecialSection.style.display = 'block';
        ticketSpecialSection.style.display = 'table-row';
    } else {
        formDivider.style.display = 'none';
        formSpecialSection.style.display = 'none';
        ticketSpecialSection.style.display = 'none';
    }
}

// ผูก Event การคลิกกับปุ่มทั้ง 4 ปุ่ม
classButtons.forEach(button => {
    if (button) {
        button.addEventListener('click', function() {
            setFlightClass(this);
        });
    }
});
```
- **คำอธิบาย**:
  - เมื่อคลิกปุ่มใดปุ่มหนึ่ง ระบบจะเปลี่ยนสีแถบด้านบน `#ticketBanner` และข้อความหัวตั๋ว `#ticketClassTitle`
  - หาก `selectedClass === 'Premium'` จะสั่ง `.style.display = 'block'` ให้แสดง Checkbox
  - หากเป็นคลาสอื่น เช่น `Business` จะสั่ง `.style.display = 'none'` ซ่อนทั้งบนฟอร์มและบนตั๋ว

---

## 5. สรุปความเชื่อมโยงของระบบ

```mermaid
graph TD
    User([ผู้ใช้งาน / ระบบตรวจ]) -->|คลิกเลือกคลาส| ClassBtn[ปุ่มคลาส input.btnA-D]
    ClassBtn -->|เรียกใช้งาน| setFlightClass[ฟังก์ชัน setFlightClass]
    setFlightClass -->|เปลี่ยนสี/ชื่อคลาส| TicketCard[ตั๋ว table#card]
    setFlightClass -->|ถ้าเป็น Premium| ShowCB[แสดง Checkbox เพิ่มเติม]
    setFlightClass -->|ถ้าไม่ใช่ Premium| HideCB[ซ่อน Checkbox]

    User -->|กรอกชื่อ/เลขตั๋ว/วันที่| FormInputs[ฟอร์มฝั่งขวา]
    FormInputs -->|Real-time Event Listener| LiveUpdate[อัปเดตข้อความบนตั๋วทันที]

    User -->|ติ๊กเลือก Checkbox| Checkboxes[ReasonsCheckbox]
    Checkboxes -->|updateRequirements| StrikeToggle[เอาขีดฆ่าออก / ใส่ขีดฆ่าบนตั๋ว]
```
