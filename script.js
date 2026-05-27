const boton = document.getElementById("boton");

const musica = document.getElementById("musica");

const escenario = document.querySelector(".escenario");

const escenario2 = document.querySelector(".escenario2");

const escenario3 = document.querySelector(".escenario3");

const frase2 = document.getElementById("frase2");

const frase3 = document.getElementById("frase3");

const videoBtn = document.getElementById("videoBtn");



boton.addEventListener("click", () => {

    // =========================
    // INICIAR MUSICA
    // =========================

    musica.play();



    // =========================
    // ESCENARIO 1 DESAPARECE
    // =========================

    escenario.style.opacity = "0";

    setTimeout(() => {

        escenario.style.display = "none";



        // =========================
        // ESCENARIO 2 APARECE
        // =========================

        escenario2.style.display = "flex";

        setTimeout(() => {

            escenario2.style.opacity = "1";

        }, 100);

    }, 2000);




    // =========================
    // FRASE 2
    // =========================

    setTimeout(() => {

        frase2.style.opacity = "0";

        setTimeout(() => {

            frase2.innerHTML =
            "Pero te tengo algo preparado para ti 💖";

            frase2.style.opacity = "1";

        }, 1000);

    }, 7000);




    // =========================
    // ESCENARIO 2 DESAPARECE
    // =========================

    setTimeout(() => {

        escenario2.style.opacity = "0";

        setTimeout(() => {

            escenario2.style.display = "none";



            // =========================
            // ESCENARIO 3 APARECE
            // =========================

            escenario3.style.display = "flex";

            setTimeout(() => {

                escenario3.style.opacity = "1";

            }, 100);

        }, 3000);

    }, 17000);




    // =========================
    // FRASE 3
    // =========================

    setTimeout(() => {

        frase3.style.opacity = "0";

        setTimeout(() => {

            frase3.innerHTML =
            "pero lo que si se es que, al menos puedo hacer algo lindo, como esto, no sera la gran cosa, al final talves sea otro dia más que ya perdio la gracia 💙";

            frase3.style.opacity = "1";

        }, 1000);

    }, 26000);




    // =========================
    // FRASE 4
    // =========================

    setTimeout(() => {

        frase3.style.opacity = "0";

        setTimeout(() => {

            frase3.innerHTML =
            "pero si algo se, es que lo importante de estos dias es que lo pasemos juntos, mas alla de lo material esta en generar nuevos recuerdos 💙";

            frase3.style.opacity = "1";

        }, 1000);

    }, 36000);




    // =========================
    // FRASE 5
    // =========================

    setTimeout(() => {

        frase3.style.opacity = "0";

        setTimeout(() => {

            frase3.innerHTML =
            "ya sean buenos, divertidos y alegres ✨";

            frase3.style.opacity = "1";

        }, 1000);

    }, 47000);




    // =========================
    // FRASE 6
    // =========================

    setTimeout(() => {

        frase3.style.opacity = "0";

        setTimeout(() => {

            frase3.innerHTML =
            "o lo mas probable con cosas que te hagan renegar un pequeño momento 😹💙";

            frase3.style.opacity = "1";

        }, 1000);

    }, 56000);




    // =========================
    // FRASE 7
    // =========================

    setTimeout(() => {

        frase3.style.opacity = "0";

        setTimeout(() => {

            frase3.innerHTML =
            "pero al final tratemos de pasar un buen dia a pesar de que tengas trabajo y yo tenga clases 💙";

            frase3.style.opacity = "1";

        }, 1000);

    }, 65000);




    // =========================
    // VOLVER A FONDO ROSADO
    // =========================

    setTimeout(() => {

        escenario3.style.opacity = "0";

        setTimeout(() => {

            escenario3.style.display = "none";

            escenario2.style.display = "flex";

            escenario2.style.opacity = "1";

        }, 2000);

    }, 76000);




    // =========================
    // FRASE 8
    // =========================

    setTimeout(() => {

        frase2.style.opacity = "0";

        setTimeout(() => {

            frase2.innerHTML =
            "no todo es facil, eso me doy de cuenta, a veces te veo aun sin rendirte en lo que haces dia a dia, y bien o mal trato de hacer algo 💖";

            frase2.style.opacity = "1";

        }, 1000);

    }, 80000);




    // =========================
    // FRASE 9
    // =========================

    setTimeout(() => {

        frase2.style.opacity = "0";

        setTimeout(() => {

            frase2.innerHTML =
            "sigue hasta donde puedas no te exijas mucho talvez antes si podias hacer muchas cosas pero los años ya pasaron y no es lo mismo 🌸";

            frase2.style.opacity = "1";

        }, 1000);

    }, 92000);




    // =========================
    // FRASE 10
    // =========================

    setTimeout(() => {

        frase2.style.opacity = "0";

        setTimeout(() => {

            frase2.innerHTML =
            "son muchas las cosas que quiero decir pero no puedo formularlo bien 💖";

            frase2.style.opacity = "1";

        }, 1000);

    }, 104000);




    // =========================
    // FRASE FINAL
    // =========================

    setTimeout(() => {

        frase2.style.opacity = "0";

        setTimeout(() => {

            frase2.innerHTML =
            "asi que te dejo este enlace de un video el cual dice la mayoria de cosas que pienso 🎥💖";

            frase2.style.opacity = "1";



            // =========================
            // MOSTRAR BOTON VIDEO
            // =========================

            videoBtn.style.display = "inline-block";

            setTimeout(() => {

                videoBtn.style.opacity = "1";

            }, 100);

        }, 1000);

    }, 114000);

});