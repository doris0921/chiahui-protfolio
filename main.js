const modal = document.querySelector("#metapunchModal");

document.querySelector("#openMetapunchModal")
    .addEventListener("click", () => {
        modal.showModal();
    });

document.querySelector("#closeMetapunchModal")
    .addEventListener("click", () => {
        modal.close();
    });

const pressycubeModal = document.querySelector("#pressycubeModal");

document.querySelector("#openPressCubeModal")
    .addEventListener("click", () => {
        pressycubeModal.showModal();
    });

document.querySelector("#closePressyCubeModal")
    .addEventListener("click", () => {
        pressycubeModal.close();
    });

const pressysoftiesModal = document.querySelector("#pressysoftiesModal");

document.querySelector("#openPressSoftiesModal")
    .addEventListener("click", () => {
        pressysoftiesModal.showModal();
    });

document.querySelector("#closePressySoftiesModal")
    .addEventListener("click", () => {
        pressysoftiesModal.close();
    });

const relaxsceneModal = document.querySelector("#relaxsceneModal");

document.querySelector("#openRelaxSceneModal")
    .addEventListener("click", () => {
        relaxsceneModal.showModal();
    });

document.querySelector("#closeRelaxSceneModal")
    .addEventListener("click", () => {
        relaxsceneModal.close();
    });