const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

onmousemove = function(e) {
    g.mouse_x = e.clientX
    g.mouse_y = e.clientY
}

const input = document.querySelectorAll('.input')

function input_hide() {
    input.forEach(i => {
        i.style.position = "relative"
        i.style.zIndex = "10"
        i.style.left = "-100px"
        i.style.top = "-100px"
        i.style.font = "20px sans-serif"
    })
}

function input_show() {
    input.forEach(i => {
        i.style.left = data.place.x1 + "px"
        i.style.top = data.place.y1 + "px"     
    })
}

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

canvas.addEventListener("click", () => {

    data.click_count += 1

    if (data.click_count === 1) {
        state_show_input()
    }

    if (data.click_count === 2) {
        init()
    }

})

const data = {
    click_count: 0,
    place_active: false,
    place: {x1: 0, y1: 0, x2: 0, y2: 0},
    line: {x1: 0, y1: 0, x2: 0, y2: 0}
}

const init_coords = {x1: -100, y1: -100, x2: -100, y2: -100}

function init() {
    data.click_count = 0
    data.place_active = false
    Object.assign(data.place, init_coords)
    Object.assign(data.line, init_coords)
    input_hide()
    submit_button.reset()
}
init()

function state_show_input() {
    data.place = {
        x1: g.mouse_x,
        y1: g.mouse_y,
        x2: g.mouse_x + init_length,
        y2: g.mouse_y
    }

    data.line = {
        x1: data.place.x1 + 3,
        y1: data.place.y1 + 3,
        x2: data.place.x2 + 3,
        y2: data.place.y2 + 3
    }

    input_show()
}

let init_length = 200
let init_angle = 0








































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
    ctx.fillRect(data.place.x1, data.place.y1, 6, 6)
    ctx.fillRect(data.place.x2, data.place.y2, 6, 6)

    ctx.beginPath()
    ctx.moveTo(data.line.x1, data.line.y1)
    ctx.lineTo(data.line.x2, data.line.y2)
    ctx.strokeStyle = "rgb(115, 172, 194)"
    ctx.stroke()
}



