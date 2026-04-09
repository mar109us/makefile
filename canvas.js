const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")



onmousemove = function(e) {
    g.mouse_x = e.clientX
    g.mouse_y = e.clientY
}

let place = false

let place_x1 = -100
let place_y1 = -100

let place_x2 = -100
let place_y2 = -100

let line_x1 = -100
let line_y1 = -100

let line_x2 = -100
let line_y2 = -100

let click_count = 0



const input = document.querySelectorAll('.input')

function input_hide() {
    input.forEach(each_input => {
        each_input.style.position = "relative"
        each_input.style.zIndex = "10"
        each_input.style.visible = "false"
        each_input.style.left = "-100"
        each_input.style.top = "-100"
        each_input.style.font = "20px sans-serif"
    })
}

function input_show() {
    input.forEach(each_input => {
        each_input.style.left = line_x1 + ((line_x2 - line_x1) / 2)

            each_input.style.left = place_x1

            each_input.style.top = line_y2 + 5        
    })
}

input_hide()

let init_length = 200
let init_angle = 0

canvas.addEventListener("click", () => {

    click_count += 1

    if (click_count === 1) {
        place_x1 = g.mouse_x
        place_y1 = g.mouse_y

        place_x2 = place_x1 + init_length
        place_y2 = place_y1

        line_x1 = place_x1 + 3
        line_y1 = place_y1 + 3

        line_x2 = place_x2 + 3
        line_y2 = place_y2 + 3

        input_show()
    }

    if (click_count > 2) {
        click_count = 0
        place_x1 = -100
        place_y1 = -100
        place_x2 = -100
        place_y2 = -100
        line_x1 = -100
        line_y1 = -100
        line_x2 = -100
        line_y2 = -100
        input_hide()
    }
})


function line_set_length() {
    let line_length = form_data.value
    console.log(line_length)
    
}

let form_data = document.getElementById("box_set_length")

let submit_button = document.getElementById("form_input")

let submit_amount = 0

submit_button.addEventListener("submit", (e) => {
    e.preventDefault()

    console.log(form_data.value)


    if (submit_button) {
        console.log(submit_amount)
    }



    line_set_length()

    submit_amount += 1
    

})

submit_button.reset()


function canvas_render() {


/*     if (click_count === 5) {

    let angle = Math.round(Math.atan2(line_y1 - line_y2, line_x2 - line_x1) * (180 / Math.PI))

    if (angle < 0) {
        angle += 360
    }

    console.log(angle)


    }

    if (click_count === 5) {
        let radians = 360 * (Math.PI / 180)

        let length = 100

        line_x2 = line_x1 + (Math.cos(radians) * length)
        line_y2 = line_y1 + (Math.sin(radians) * length)

        place_x2 = line_x1 + (Math.cos(radians) * length) - 3
        place_y2 = line_y1 + (Math.sin(radians) * length) - 3
    } */

 


    canvas.style.position = "absolute"
    canvas.style.zIndex = "1"

    canvas.style.left = `${0}px`
    canvas.style.top = `${0}px`

    canvas.width = g.max_width
    canvas.height = g.max_height

    ctx.fillStyle = "rgb(115, 172, 194)"
    ctx.fillRect(place_x1, place_y1, 6, 6)
    ctx.fillRect(place_x2, place_y2, 6, 6)

    ctx.beginPath()
    ctx.moveTo(line_x1, line_y1)
    ctx.lineTo(line_x2, line_y2)
    ctx.strokeStyle = "rgb(115, 172, 194)"
    ctx.stroke()
}



