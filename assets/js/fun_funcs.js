const image = document.getElementById("pp_img");
const pathI = "./assets/img/profile/";
const image_files = [
    "pp.jpg",
    "pp2.jpg",
    "pp3.jpg"
];
function change_image_rand(images=[...image_files]) {
    const choice = images[Math.floor(Math.random() * images.length)]
    const image_path = pathI+choice;
    const cond = image.src.endsWith(image_path.slice(1));
    if (cond) {
        const images_less = [...images].filter(item => item !== choice)
        change_image_rand(images_less);

    } else {
    image.src = image_path;
    }
};

image.addEventListener("click", () => {
    change_image_rand();
});

change_image_rand()