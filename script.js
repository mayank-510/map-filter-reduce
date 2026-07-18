// Map ka code
function map() {
    let arr = [1, 2, 3, 4];

    let result = arr.map(function(x) {
        return x * 2;
    });

    document.getElementById("output").innerHTML = "Map: " + result;
}

// Filter ka code
function filter() {
    let arr = [1, 2, 3, 4, 5, 6];

    let result = arr.filter(function(x) {
        return x % 2 == 0;
    });

    document.getElementById("output").innerHTML = "Filter: " + result;
}

// Reduce  ka code
function reduce() {
    let arr = [1, 2, 3, 4];

    let result = arr.reduce(function(total, x) {
        return total + x;
    });

    document.getElementById("output").innerHTML = "Reduce: " + result;
}