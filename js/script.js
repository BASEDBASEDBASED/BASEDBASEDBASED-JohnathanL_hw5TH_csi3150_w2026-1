// run everything once page loads
window.onload = function() {
    loadCheckboxes();
    showCars(usedCars);

    document.getElementById('apply-filters-btn').addEventListener('click', applyFilters);
    document.getElementById('reset-btn').addEventListener('click', resetFilters);
}

// adds checkboxes for make and color
function loadCheckboxes() {
    var makeContainer = document.getElementById('make-filters');
    var colorContainer = document.getElementById('color-filters');

    // get all unique makes
    var allMakes = [];
    for (var i = 0; i < usedCars.length; i++) {
        if (!allMakes.includes(usedCars[i].make)) {
            allMakes.push(usedCars[i].make);
        }
    }

    // get all unique colors
    var allColors = [];
    for (var i = 0; i < usedCars.length; i++) {
        if (!allColors.includes(usedCars[i].color)) {
            allColors.push(usedCars[i].color);
        }
    }

    allMakes.sort();
    allColors.sort();

    // loop through and add make checkboxes
    allMakes.forEach(function(make) {
        var id = 'make-' + make.toLowerCase().replace(/\s+/g, '-');
        makeContainer.innerHTML += `
            <div class="checkbox-item">
                <input type="checkbox" id="${id}" value="${make}" class="make-checkbox filter-checkbox">
                <label for="${id}" class="checkbox-label">${make}</label>
            </div>
        `;
    });

    // loop through and add color checkboxes
    allColors.forEach(function(color) {
        var id = 'color-' + color.toLowerCase().replace(/\s+/g, '-');
        colorContainer.innerHTML += `
            <div class="checkbox-item">
                <input type="checkbox" id="${id}" value="${color}" class="color-checkbox filter-checkbox">
                <label for="${id}" class="checkbox-label">${color}</label>
            </div>
        `;
    });
}

// shows the car cards on the page
function showCars(cars) {
    var grid = document.getElementById('car-grid');
    var noResults = document.getElementById('no-results');
    var resultsCount = document.getElementById('results-count');

    // clear the grid first
    grid.innerHTML = '';

    console.log('rendering ' + cars.length + ' cars');

    if (cars.length == 0) {
        grid.style.display = 'none';
        noResults.style.display = 'flex';
        noResults.classList.remove('hidden');
        resultsCount.textContent = '0 results';
        return;
    } else {
        grid.style.display = '';
        noResults.style.display = 'none';
        noResults.classList.add('hidden');
    }

    if (cars.length == 1) {
        resultsCount.textContent = 'Showing 1 vehicle';
    } else {
        resultsCount.textContent = 'Showing ' + cars.length + ' vehicles';
    }

    var carSvg = `<svg class="car-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
    </svg>`;

    for (let i = 0; i < cars.length; i++) {
        let car = cars[i];
        let price = '$' + car.price.toLocaleString();
        let mileage = car.mileage.toLocaleString() + ' mi';

        grid.innerHTML += `
            <div class="car-card">
                <div class="car-image">
                    ${carSvg}
                </div>
                <div class="car-body">
                    <h3 class="car-title">${car.year} ${car.make} ${car.model}</h3>
                    <p class="car-price">${price}</p>
                    <div class="car-details">
                        <div class="car-detail-row"><span class="detail-label">Mileage</span><span>${mileage}</span></div>
                        <div class="car-detail-row"><span class="detail-label">Color</span><span>${car.color}</span></div>
                        <div class="car-detail-economy"><span class="detail-label">Economy</span><span class="detail-economy-value">${car.gasMileage}</span></div>
                    </div>
                </div>
            </div>
        `;
    }
}

// filter button click
function applyFilters() {
    var minYear = document.getElementById('min-year').value;
    var maxYear = document.getElementById('max-year').value;
    var minPrice = document.getElementById('min-price').value;
    var maxPrice = document.getElementById('max-price').value;
    var maxMileage = document.getElementById('max-mileage').value;

    // convert to numbers, use 0 or a big number if empty
    if (minYear == '') minYear = 0;
    if (maxYear == '') maxYear = 9999;
    if (minPrice == '') minPrice = 0;
    if (maxPrice == '') maxPrice = 9999999;
    if (maxMileage == '') maxMileage = 9999999;

    minYear = parseInt(minYear);
    maxYear = parseInt(maxYear);
    minPrice = parseInt(minPrice);
    maxPrice = parseInt(maxPrice);
    maxMileage = parseInt(maxMileage);

    var selectedMakes = [];
    var makeCheckboxes = document.querySelectorAll('.make-checkbox:checked');
    makeCheckboxes.forEach(function(cb) {
        selectedMakes.push(cb.value);
    });

    var selectedColors = [];
    var colorCheckboxes = document.querySelectorAll('.color-checkbox:checked');
    colorCheckboxes.forEach(function(cb) {
        selectedColors.push(cb.value);
    });

    var filteredCars = [];

    for (var i = 0; i < usedCars.length; i++) {
        var car = usedCars[i];
        var include = true;

        if (car.year < minYear || car.year > maxYear) include = false;
        if (car.price < minPrice || car.price > maxPrice) include = false;
        if (car.mileage > maxMileage) include = false;
        if (selectedMakes.length > 0 && !selectedMakes.includes(car.make)) include = false;
        if (selectedColors.length > 0 && !selectedColors.includes(car.color)) include = false;

        if (include == true) {
            filteredCars.push(car);
        }
    }

    console.log(filteredCars);
    showCars(filteredCars);
}

// reset everything back to default
function resetFilters() {
    document.getElementById('filter-form').reset();
    showCars(usedCars);
}