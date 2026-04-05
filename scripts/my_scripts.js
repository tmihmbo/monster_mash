$(document).ready(function() {

    // =========================
    function lightning() {
        $("#lightning1").fadeIn(250).fadeOut(250);

       let thunder = document.getElementById("thunder");
        thunder.currentTime = 0;
        thunder.play().catch(() => {
});

        setTimeout(lightning, Math.random() * 5500 + 3000);
    }

    lightning();


    // =========================
    let headClicks = 0;

    $("#head").click(function() {
        if (headClicks < 3) {
            $(this).stop().animate({ left: "-=367px" }, 500);
            headClicks++;
        } else {
            $(this).stop().animate({ left: "0px" }, 500);
            headClicks = 0;
        }
    });

    $("#head").on("contextmenu", function(e) {
        e.preventDefault();

        if (headClicks > 0) {
            $(this).stop().animate({ left: "+=367px" }, 500);
            headClicks--;
        }

        return false;
    });


    // =========================
    let eyesClicks = 0;

    $("#eyes").click(function() {
        if (eyesClicks < 3) {
            $(this).stop().animate({ left: "-=367px" }, 500);
            eyesClicks++;
        } else {
            $(this).stop().animate({ left: "0px" }, 500);
            eyesClicks = 0;
        }
    });

    $("#eyes").on("contextmenu", function(e) {
        e.preventDefault();

        if (eyesClicks > 0) {
            $(this).stop().animate({ left: "+=367px" }, 500);
            eyesClicks--;
        }

        return false;
    });


    
    // =========================
    let noseClicks = 0;

    $("#nose").click(function() {
        if (noseClicks < 3) {
            $(this).stop().animate({ left: "-=367px" }, 500);
            noseClicks++;
        } else {
            $(this).stop().animate({ left: "0px" }, 500);
            noseClicks = 0;
        }
    });

    $("#nose").on("contextmenu", function(e) {
        e.preventDefault();

        if (noseClicks > 0) {
            $(this).stop().animate({ left: "+=367px" }, 500);
            noseClicks--;
        }

        return false;
    });

    // =========================
    let mouthClicks = 0;

    $("#mouth").click(function() {
        if (mouthClicks < 3) {
            $(this).stop().animate({ left: "-=367px" }, 500);
            mouthClicks++;
        } else {
            $(this).stop().animate({ left: "0px" }, 500);
            mouthClicks = 0;
        }
    });

    $("#mouth").on("contextmenu", function(e) {
        e.preventDefault();

        if (mouthClicks > 0) {
            $(this).stop().animate({ left: "+=367px" }, 500);
            mouthClicks--;
        }

        return false;
    });

});