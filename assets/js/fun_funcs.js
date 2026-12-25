const imageId = document.getElementById("pp_img");
let count = 0;
let once = false;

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

const jumpscare_sound = pathForSounds+sound_files[0];
let gif = pathForGIF+GIF_files[0];

const jumpscare = new GifPopup(gif, jumpscare_sound);

function change_image_rand(images=[...image_files]) {
    const choice = images[Math.floor(Math.random() * images.length)]
    const image_path = pathForImages+choice;
    const cond = imageId.src.endsWith(image_path.slice(1));
    if (cond) {
        const images_less = [...images].filter(item => item !== choice)
        change_image_rand(images_less);

    } else {
    imageId.src = image_path;
    }
};

function click_random_jumpscare() {
    if (count > 0) {
        if (Math.floor(Math.random()* Math.floor(100000*(25/count) )) == 0) {
            if (!once) {
                    jumpscare.open();
                    once = true;
            }
            else {
                jumpscare.restart();
                jumpscare.open();
            }
            count = -250
        }
    } else {
        count += 4
    }
}

imageId.addEventListener("click", () => {
    count++;
    change_image_rand();
    click_random_jumpscare()
});

change_image_rand()
