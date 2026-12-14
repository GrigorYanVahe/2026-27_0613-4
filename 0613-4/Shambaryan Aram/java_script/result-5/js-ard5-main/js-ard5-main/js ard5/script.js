$(document).ready(function() {

    $("#hide").click(function() {
        $("#box").hide();
    });


    $("#show").click(function() {
        $("#box").show();
    });


    $("#animate").click(function() {

        $("#box").animate({
            width: "200px",
            height: "200px"
        }, 1000);

    });


    $("#color").click(function() {

        $("#box").css("background", "orange");

    });


    $("#box").mouseenter(function() {

        $(this).css("background", "red");

    });

    $("#box").mouseleave(function() {

        $(this).css("background", "#168bd2");

    });


    $("#ajax").click(function() {

        $.ajax({

            url: "https://jsonplaceholder.typicode.com/users/1",

            method: "GET",

            success: function(data) {

                $("#result").html(
                    "Անուն: " + data.name +
                    "<br>Email: " + data.email +
                    "<br>Քաղաք: " + data.address.city
                );

            },

            error: function() {

                $("#result").html("Սխալ տվյալների ստացման ժամանակ");

            }

        });

    });

});
