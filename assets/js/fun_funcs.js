const image = document.getElementById("pp_img");
let count = 0;

const pathForImages = "./assets/img/profile/";
const image_files = [
    "pp.jpg",
    "pp2.jpg",
    "pp3.jpg"
];

const pathForGIF = "./assets/img/gif/"
const GIF_files = [
    "foxy.gif"
]


const pathForSounds = "./assets/snd/";
const sound_files = [
    "foxy.mp3"
];

jumpscare_sound = pathForSounds+sound_files[0];
const gif = pathForGIF+GIF_files[0];
const jumpscare = new GifPopup(gif, jumpscare_sound);

function change_image_rand(images=[...image_files]) {
    const choice = images[Math.floor(Math.random() * images.length)]
    const image_path = pathForImages+choice;
    const cond = image.src.endsWith(image_path.slice(1));
    if (cond) {
        const images_less = [...images].filter(item => item !== choice)
        change_image_rand(images_less);

    } else {
    image.src = image_path;
    }
};

function click_random_jumpscare() {
    if (count > 0) {
        if (Math.floor(Math.random()* Math.floor(100*(25/count) )) == 0) {
            jumpscare.open()
            count = -250
        }
    } else {
        count += 5
    }
}

image.addEventListener("click", () => {
    count++;
    change_image_rand();
    click_random_jumpscare()
});

change_image_rand()