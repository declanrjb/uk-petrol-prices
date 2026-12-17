$(function() {

    function getLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(showPosition);
        } else {
            x.innerHTML = "Geolocation is not supported by this browser.";
        }
    }

    function showPosition(position) {
        x.innerHTML = "Latitude: " + position.coords.latitude + 
        "<br>Longitude: " + position.coords.longitude; 
    }

    function drawClock(max_week, is_mobile) {
        var curr_week = parseInt($('#week-clock').attr('week'), 10);
        if (curr_week === max_week) {
            return NaN;
        } else {
            $('#week-clock').attr('week', max_week)
        }

        var max_width = Math.min(window.innerWidth, 600)
        if (is_mobile) {
            var max_height = window.innerHeight - 100
        } else {
            var max_height = Math.min(window.innerHeight, 900)
        }

        $('#week-clock').css('width', max_width)

        // set the dimensions and margins of the graph
        var margin = {top: 0, right: 0, bottom: 0, left: 0},
            width = max_width - margin.left - margin.right,
            height = max_height - margin.top - margin.bottom;

        // append the svg object to the body of the page
        var svg = d3.select("#week-clock")
        .append("svg")
            .attr("width", width + margin.left + margin.right)
            .attr("height", height + margin.top + margin.bottom)
        .append("g")
            .attr("transform",
                "translate(" + margin.left + "," + margin.top + ")");

        // Parse the Data
        d3.csv("data/price-by-week.csv", function(data) {

            max_price = Math.max.apply(Math, data.map(function(d) { return d.mean_price; }))

            data = data.filter(function(d) {return d.date >= 22})
            data = data.filter(function(d){ return d.date <= 274 })
            data = data.filter(function(d){ return d.date <= max_week })

            var nice_dates = data.map(function(d) { return d.nice_date; })
            var nice_date = nice_dates[nice_dates.length-1]
            
            var prices = data.map(function(d) { return d.mean_price; })
            var price = prices[prices.length-1]
            price = Math.round(price * 10) / 10

            if (Math.round(price) == price) {
                price = price.toString() + '.0'
            }

            $('#month').text(nice_date)
            $('#price-fill').text(price)

            // Add X axis
            var x = d3.scaleLinear()
                .domain([100, 200])
                .range([ 0, width]);
            svg.append("g")
                // .attr("transform", "translate(0, 0)")
                .selectAll("text")
                // .attr("transform", "translate(0,0)rotate(-45)")
                .style("text-anchor", "end");

            // Y axis
            var y = d3.scaleBand()
                .range([ 0, height ])
                .domain(['22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59', '60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '70', '71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83', '84', '85', '86', '87', '88', '89', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99', '100', '101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '111', '112', '113', '114', '115', '116', '117', '118', '119', '120', '121', '122', '123', '124', '125', '126', '127', '128', '129', '130', '131', '132', '133', '134', '135', '136', '137', '138', '139', '140', '141', '142', '143', '144', '145', '146', '147', '148', '149', '150', '151', '152', '153', '154', '155', '156', '157', '158', '159', '160', '161', '162', '163', '164', '165', '166', '167', '168', '169', '170', '171', '172', '173', '174', '175', '176', '177', '178', '179', '180', '181', '182', '183', '184', '185', '186', '187', '188', '189', '190', '191', '192', '193', '194', '195', '196', '197', '198', '199', '200', '201', '202', '203', '204', '205', '206', '207', '208', '209', '210', '211', '212', '213', '214', '215', '216', '217', '218', '219', '220', '221', '222', '223', '224', '225', '226', '227', '228', '229', '230', '231', '232', '233', '234', '235', '236', '237', '238', '239', '240', '241', '242', '243', '244', '245', '246', '247', '248', '249', '250', '251', '252', '253', '254', '255', '256', '257', '258', '259', '260', '261', '262', '263', '264', '265', '266', '267', '268', '269', '270', '271', '272', '273', '274'])
                .padding(.1);
            svg.append("g")

            if (true) {
                svg.selectAll("myRect")
                    .data(data)
                    .enter()
                    .append("rect")
                    .attr("x", 0 )
                    .attr("y", function(d) { return y(d.date); })
                    .attr("width", function(d) { return x(d.mean_price); })
                    .attr("height", y.bandwidth() )
                    .attr("fill", function(d) {if (d.date == max_week) {return "darkred"} else {return d.color}})
            }

        })
        
        setTimeout(function() {
            var svgs = $('#week-clock svg')
            if (svgs.length > 1) {
                svgs[0].remove()
            }
        }, 50);

    }

    const scroller = scrollama()

    scroller
    .setup({
        parent: document.querySelector("#scrolly-images"),
        step: ".step",
        offset: 0,
        debug: false,
    })
    .onStepEnter(function ({ element, index, direction }) {
        const event = new CustomEvent("stepin", { detail: { direction: direction } })
        element.dispatchEvent(event)
    })
    .onStepExit(function ({ element, index, direction }) {
        const event = new CustomEvent("stepout", { detail: { direction: direction } })
        if (direction === "up" && element.previousElementSibling) {
        const event = new CustomEvent("stepin", { detail: { direction: direction } })
        element.previousElementSibling.dispatchEvent(event)
        }
    })

    window.addEventListener("resize", scroller.resize)

    var is_mobile = window.screen.width <= 900;

    drawClock(22, is_mobile)

    $(window).on('scroll', function() {
        var count = Math.floor($(window).scrollTop() / 14);
        if (count >= 22) {
            drawClock(count, is_mobile)
        }
    });

})