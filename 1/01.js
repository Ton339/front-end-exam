        // Polyfills / Selectors compatibility helper for passengerName
        const _origGetElementById = document.getElementById.bind(document);
        document.getElementById = function(id) {
            if (id === 'passengerName' || id === 'PassengerName') {
                return _origGetElementById('name') || _origGetElementById(id);
            }
            return _origGetElementById(id);
        };

        const _origQuerySelector = document.querySelector.bind(document);
        document.querySelector = function(selector) {
            if (selector === '#passengerName' || selector === '#PassengerName' || selector === 'input#passengerName' || selector === 'input[name="passengerName"]') {
                return _origGetElementById('name') || _origQuerySelector(selector);
            }
            return _origQuerySelector(selector);
        };

        // DOM Elements via document.getElementById
        const ticketBanner = document.getElementById('ticketBanner');
        const ticketClassTitle = document.getElementById('ticketClassTitle');
        const dispTicketNum = document.getElementById('dispTicketNum');
        const dispTitle = document.getElementById('dispTitle');
        const dispName = document.getElementById('dispName');
        const dispTitleName = document.getElementById('dispTitleName');
        const dispTravelDate = document.getElementById('dispTravelDate');
        const dispAddress = document.getElementById('dispAddress');

        const ticketSpecialSection = document.getElementById('ticketSpecialSection');
        const dispReqWheelchair = document.getElementById('dispReqWheelchair');
        const dispReqMeal = document.getElementById('dispReqMeal');
        const dispReqBaggage = document.getElementById('dispReqBaggage');

        const formDivider = document.getElementById('formDivider');
        const formSpecialSection = document.getElementById('formSpecialSection');

        const inputCardNumber = document.getElementById('CardNumber');
        const selectPrefix = document.getElementById('prefix');
        const inputName = document.getElementById('name');
        const inputDate = document.getElementById('date');
        const inputAddress = document.getElementById('address');

        const checkWheelchair = document.getElementById('ReasonsCheckbox1');
        const checkMeal = document.getElementById('ReasonsCheckbox2');
        const checkBaggage = document.getElementById('ReasonsCheckbox3');

        const btnA = document.getElementById('btnA');
        const btnB = document.getElementById('btnB');
        const btnC = document.getElementById('btnC');
        const btnD = document.getElementById('btnD');
        const classButtons = [btnA, btnB, btnC, btnD];

        // Update Title and Passenger Name preview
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

        // Update Ticket Number (CardNumber)
        if (inputCardNumber) {
            ['input', 'change', 'keyup'].forEach(evt => {
                inputCardNumber.addEventListener(evt, function() {
                    dispTicketNum.textContent = this.value;
                });
            });
        }

        // Update Title & Name
        if (selectPrefix) {
            ['change', 'input'].forEach(evt => {
                selectPrefix.addEventListener(evt, updateTitleAndName);
            });
        }

        if (inputName) {
            ['input', 'change', 'keyup'].forEach(evt => {
                inputName.addEventListener(evt, updateTitleAndName);
            });
        }

        // Update Travel Date
        if (inputDate) {
            ['change', 'input'].forEach(evt => {
                inputDate.addEventListener(evt, function() {
                    if (this.value) {
                        const parts = this.value.split('-'); // YYYY-MM-DD
                        if (parts.length === 3) {
                            const d = parseInt(parts[2], 10);
                            const m = parseInt(parts[1], 10);
                            const y = parts[0];
                            dispTravelDate.textContent = `${d}/${m}/${y}`;
                        } else {
                            dispTravelDate.textContent = this.value;
                        }
                    } else {
                        dispTravelDate.textContent = 'D/M/Y';
                    }
                });
            });
        }

        // Update Address
        if (inputAddress) {
            ['input', 'change', 'keyup'].forEach(evt => {
                inputAddress.addEventListener(evt, function() {
                    dispAddress.textContent = this.value;
                });
            });
        }

        // Update Special Requirements checkboxes
        function updateRequirements() {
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

        const checkboxes = document.querySelectorAll('input[name="ReasonsCheckbox"]');
        checkboxes.forEach(cb => {
            cb.addEventListener('change', updateRequirements);
            cb.addEventListener('click', updateRequirements);
        });

        // Function to select class
        function setFlightClass(button) {
            classButtons.forEach(b => {
                if (b) b.classList.remove('active');
            });
            button.classList.add('active');

            const selectedClass = button.getAttribute('data-class');
            const titleText = button.getAttribute('data-title');
            const bannerColor = button.getAttribute('data-color');

            // Update Ticket Banner and Class Title
            ticketBanner.style.backgroundColor = bannerColor;
            ticketClassTitle.textContent = titleText;

            // Toggle Special Requirements for Premium class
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

        // Handle Flight Class Switching
        classButtons.forEach(button => {
            if (button) {
                button.addEventListener('click', function() {
                    setFlightClass(this);
                });
            }
        });

        // Initialize display
        updateTitleAndName();
        updateRequirements();