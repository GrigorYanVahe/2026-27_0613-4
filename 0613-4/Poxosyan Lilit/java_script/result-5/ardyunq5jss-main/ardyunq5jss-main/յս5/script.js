
// Սպասում ենք, մինչև էջը բեռնվի

$(document).ready(function() {


    // 1. ԱՇԽԱՏԱՆՔ jQuery ՄԵԹՈԴՆԵՐԻ ՀԵՏ

    $("#showName").click(function() {

        let name = $("#userName").val();

        if (name.trim() === "") {
            $("#nameResult").text("Մուտքագրեք անունը։");
        } else {
            $("#nameResult").text("Բարի գալուստ, " + name);
        }

    });


    // Թաքցնել տեքստը

    $("#hideName").click(function() {

        $("#nameResult").hide();

    });


    // Ցուցադրել տեքստը

    $("#showAgain").click(function() {

        $("#nameResult").show();

    });



    // 2. CSS ԵՎ ANIMATE ՄԵԹՈԴՆԵՐ

    $("#changeColor").click(function() {

        $("#box").css({
            "background": "orange",
            "border-radius": "50%"
        });

    });


    // Animate մեթոդ

    $("#animateBox").click(function() {

        $("#box").animate({
            width: "200px",
            height: "150px",
            marginLeft: "150px"
        }, 1000);

    });


    // Վերականգնել սկզբնական տեսքը

    $("#resetBox").click(function() {

        $("#box").stop(true).css({
            width: "100px",
            height: "100px",
            marginLeft: "15px",
            background: "#456b9b",
            borderRadius: "8px"
        });

    });



    // 3. ԱՇԽԱՏԱՆՔ EVENTS-Ի ՀԵՏ

    // keyup իրադարձություն

    $("#eventInput").keyup(function() {

        let text = $(this).val();

        $("#eventResult").text(
            "Դուք մուտքագրեցիք՝ " + text
        );

    });


    // click իրադարձություն

    $("#eventButton").click(function() {

        $("#eventResult").text(
            "Կոճակը հաջողությամբ սեղմվեց։"
        );

    });


    // mouseenter իրադարձություն

    $("#eventButton").mouseenter(function() {

        $(this).css("background", "green");

    });


    // mouseleave իրադարձություն

    $("#eventButton").mouseleave(function() {

        $(this).css("background", "#263b59");

    });



    // 4. AJAX GET ՀԱՐՑՈՒՄ

    $("#getData").click(function() {

        $("#getResult").text("Տվյալները բեռնվում են...");

        $.ajax({

            url: "https://jsonplaceholder.typicode.com/posts/1",

            method: "GET",

            dataType: "json",

            success: function(data) {

                $("#getResult").html(
                    "<div class='post'>" +
                    "<h3>" + $("<div>").text(data.title).html() + "</h3>" +
                    "<p>" + $("<div>").text(data.body).html() + "</p>" +
                    "</div>"
                );

            },

            error: function() {

                $("#getResult").text(
                    "Տվյալների ստացման ժամանակ սխալ առաջացավ։"
                );

            }

        });

    });



    // 5. AJAX POST ՀԱՐՑՈՒՄ

    $("#sendData").click(function() {

        let title = $("#postTitle").val().trim();
        let body = $("#postBody").val().trim();

        if (title === "" || body === "") {

            $("#postResult").text(
                "Լրացրեք բոլոր դաշտերը։"
            );

            return;
        }

        $.ajax({

            url: "https://jsonplaceholder.typicode.com/posts",

            method: "POST",

            contentType: "application/json",

            dataType: "json",

            data: JSON.stringify({

                title: title,
                body: body,
                userId: 1

            }),

            success: function(data) {

                $("#postResult").html(
                    "<div class='post'>" +
                    "<h3>Տվյալներն ուղարկվեցին։</h3>" +
                    "<p>Վերնագիր՝ " +
                    $("<div>").text(data.title).html() +
                    "</p>" +
                    "<p>Նկարագրություն՝ " +
                    $("<div>").text(data.body).html() +
                    "</p>" +
                    "<p>ID՝ " + data.id + "</p>" +
                    "</div>"
                );

            },

            error: function() {

                $("#postResult").text(
                    "Տվյալների ուղարկման ժամանակ սխալ առաջացավ։"
                );

            }

        });

    });

});
