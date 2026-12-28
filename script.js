const carousel = document.getElementById("carousel");
const puntos = document.querySelectorAll(".punto");

function marcarActivo(indice) {
    puntos.forEach((punto, i) => {
        punto.classList.toggle("activo", i === indice);
    });
}

puntos.forEach((punto, indice) => {
    punto.addEventListener("click", () => {
        carousel.scrollTo({
            left: carousel.clientWidth * indice,
            behavior: "smooth"
        });
        marcarActivo(indice);
    });
});