const canvas = document.getElementById("canvas");
file_input_element = document.getElementById("imageFileInput");
const ctx = canvas.getContext("2d")
file_input_element.addEventListener("change", drawImage);

function drawImage() {
    console.log("Entered function");
    file_input = file_input_element.files[0];
    console.log("Read file");
    if (file_input.type && file_input.type.startsWith("image/")) {
        console.log("Entered if condition");
        const reader = new FileReader();
        console.log("created FileReader");
        const image_url = reader.readAsDataURL(file_input);
        reader.onload = function(event){
            console.log("read DataURL");
            const image = new Image();
            console.log("Created Image");
            image.src = event.target.result;
            image.onload = function() {
                console.log("Set image url");
                scale = Math.min(canvas.width / image.width, canvas.height / image.height);
                w = image.width * scale;
                h = image.height * scale;
                x = (canvas.width - w) /2
                y = (canvas.height - h) /2
                ctx.drawImage(image, x, y, w, h);
                console.log("Drawn Image");
            }
        }
    }
    console.log("Exited if");
}

