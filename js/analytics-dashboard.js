// Set new default font family and font color to mimic Bootstrap's default styling
Chart.defaults.global.defaultFontFamily = 'Nunito', '-apple-system,system-ui,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
Chart.defaults.global.defaultFontColor = '#858796';

// Global Chart Instances
var myAreaChart;
var myPieChart;
var myBarChart;

function number_format(number, decimals, dec_point, thousands_sep) {
    // *     example: number_format(1234.56, 2, ',', ' ');
    // *     return: '1 234,56'
    number = (number + '').replace(',', '').replace(' ', '');
    var n = !isFinite(+number) ? 0 : +number,
        prec = !isFinite(+decimals) ? 0 : Math.abs(decimals),
        sep = (typeof thousands_sep === 'undefined') ? ',' : thousands_sep,
        dec = (typeof dec_point === 'undefined') ? '.' : dec_point,
        s = '',
        toFixedFix = function (n, prec) {
            var k = Math.pow(10, prec);
            return '' + Math.round(n * k) / k;
        };
    // Fix for IE parseFloat(0.55).toFixed(0) = 0;
    s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.');
    if (s[0].length > 3) {
        s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
    }
    if ((s[1] || '').length < prec) {
        s[1] = s[1] || '';
        s[1] += new Array(prec - s[1].length + 1).join('0');
    }
    return s.join(dec);
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", function () {
    initDashboard();

    // Attach Reload Event
    document.getElementById("reloadAnalytics").addEventListener("click", reloadDashboard);
});

function initDashboard() {
    initAreaChart();
    initPieChart();
    initBarChart();
}

// --- CHART GENERATORS ---

function initAreaChart() {
    var ctx = document.getElementById("myAreaChart");
    myAreaChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: [{
                label: "Earnings",
                lineTension: 0.3,
                backgroundColor: "rgba(161, 124, 107, 0.05)",
                borderColor: "#A17C6B",
                pointRadius: 3,
                pointBackgroundColor: "#A17C6B",
                pointBorderColor: "#A17C6B",
                pointHoverRadius: 3,
                pointHoverBackgroundColor: "#A17C6B",
                pointHoverBorderColor: "#A17C6B",
                pointHitRadius: 10,
                pointBorderWidth: 2,
                data: [0, 10000, 5000, 15000, 10000, 20000, 15000, 25000, 20000, 30000, 25000, 40000],
            }],
        },
        options: {
            maintainAspectRatio: false,
            layout: { padding: { left: 10, right: 25, top: 25, bottom: 0 } },
            scales: {
                xAxes: [{
                    time: { unit: 'date' },
                    gridLines: { display: false, drawBorder: false },
                    ticks: { maxTicksLimit: 7 }
                }],
                yAxes: [{
                    ticks: {
                        maxTicksLimit: 5,
                        padding: 10,
                        callback: function (value, index, values) { return '$' + number_format(value); }
                    },
                    gridLines: {
                        color: "rgb(234, 236, 244)",
                        zeroLineColor: "rgb(234, 236, 244)",
                        drawBorder: false,
                        borderDash: [2],
                        zeroLineBorderDash: [2]
                    }
                }],
            },
            legend: { display: false },
            tooltips: {
                backgroundColor: "rgb(255,255,255)",
                bodyFontColor: "#858796",
                titleMarginBottom: 10,
                titleFontColor: '#6e707e',
                titleFontSize: 14,
                borderColor: '#dddfeb',
                borderWidth: 1,
                xPadding: 15,
                yPadding: 15,
                displayColors: false,
                intersect: false,
                mode: 'index',
                caretPadding: 10,
                callbacks: {
                    label: function (tooltipItem, chart) {
                        var datasetLabel = chart.datasets[tooltipItem.datasetIndex].label || '';
                        return datasetLabel + ': $' + number_format(tooltipItem.yLabel);
                    }
                }
            }
        }
    });
}

function initPieChart() {
    var ctx = document.getElementById("myPieChart");
    myPieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ["Fiction", "Non-Fiction", "Children"],
            datasets: [{
                data: [50, 35, 15],
                backgroundColor: ['#4E3629', '#A17C6B', '#C28E8E'],
                hoverBackgroundColor: ['#3d2a20', '#8c6b5d', '#a87a7a'],
                hoverBorderColor: "rgba(234, 236, 244, 1)",
            }],
        },
        options: {
            maintainAspectRatio: false,
            tooltips: {
                backgroundColor: "rgb(255,255,255)",
                bodyFontColor: "#858796",
                borderColor: '#dddfeb',
                borderWidth: 1,
                xPadding: 15,
                yPadding: 15,
                displayColors: false,
                caretPadding: 10,
            },
            legend: {
                display: true,
                position: 'bottom'
            },
            cutoutPercentage: 80,
        },
    });
}

function initBarChart() {
    var ctx = document.getElementById("myBarChart");
    myBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["January", "February", "March", "April", "May", "June"],
            datasets: [{
                label: "Revenue",
                backgroundColor: "#C28E8E",
                hoverBackgroundColor: "#A17C6B",
                borderColor: "#C28E8E",
                data: [4215, 5312, 6251, 7841, 9821, 14984],
            }],
        },
        options: {
            maintainAspectRatio: false,
            layout: { padding: { left: 10, right: 25, top: 25, bottom: 0 } },
            scales: {
                xAxes: [{
                    time: { unit: 'month' },
                    gridLines: { display: false, drawBorder: false },
                    ticks: { maxTicksLimit: 6 },
                    maxBarThickness: 25,
                }],
                yAxes: [{
                    ticks: {
                        min: 0,
                        max: 15000,
                        maxTicksLimit: 5,
                        padding: 10,
                        callback: function (value, index, values) { return '$' + number_format(value); }
                    },
                    gridLines: {
                        color: "rgb(234, 236, 244)",
                        zeroLineColor: "rgb(234, 236, 244)",
                        drawBorder: false,
                        borderDash: [2],
                        zeroLineBorderDash: [2]
                    }
                }],
            },
            legend: { display: false },
            tooltips: {
                titleMarginBottom: 10,
                titleFontColor: '#6e707e',
                titleFontSize: 14,
                backgroundColor: "rgb(255,255,255)",
                bodyFontColor: "#858796",
                borderColor: '#dddfeb',
                borderWidth: 1,
                xPadding: 15,
                yPadding: 15,
                displayColors: false,
                caretPadding: 10,
                callbacks: {
                    label: function (tooltipItem, chart) {
                        var datasetLabel = chart.datasets[tooltipItem.datasetIndex].label || '';
                        return datasetLabel + ': $' + number_format(tooltipItem.yLabel);
                    }
                }
            },
        }
    });
}

// --- RELOAD LOGIC ---

function reloadDashboard() {
    var btn = document.getElementById("reloadAnalytics");
    var icon = btn.querySelector("i");

    // Add spin animation
    icon.classList.add("fa-spin");
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-sync-alt fa-spin mr-2"></i> Updating...';

    // Simulate API Delay
    setTimeout(function () {

        // 1. Randomize Area Chart Data
        var newDataArea = [];
        for (var i = 0; i < 12; i++) {
            newDataArea.push(Math.floor(Math.random() * 40000) + 5000);
        }
        myAreaChart.data.datasets[0].data = newDataArea;
        myAreaChart.update();

        // 2. Randomize Pie Chart Data
        var val1 = Math.floor(Math.random() * 60) + 20;
        var val2 = Math.floor(Math.random() * (100 - val1));
        var val3 = 100 - val1 - val2;
        myPieChart.data.datasets[0].data = [val1, val2, val3];
        myPieChart.update();

        // 3. Randomize Bar Chart Data
        var newDataBar = [];
        for (var i = 0; i < 6; i++) {
            newDataBar.push(Math.floor(Math.random() * 10000) + 2000);
        }
        myBarChart.data.datasets[0].data = newDataBar;
        myBarChart.update();

        // Stop spin animation
        icon.classList.remove("fa-spin");
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-sync-alt mr-2"></i> Refresh Data';

    }, 1500); // 1.5 second delay
}
