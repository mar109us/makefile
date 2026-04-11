const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

onmousemove = function(e) {
    g.mouse_x = e.clientX
    g.mouse_y = e.clientY
}

let form_length_data = document.getElementById("box_set_length")
form_length_data.style.width = "100px"

let form_angle_data = document.getElementById("box_set_angle")
form_angle_data.style.width = "100px"

let submit_length = document.getElementById("form_input_length")

let submit_angle = document.getElementById("form_input_angle")

const input = document.querySelectorAll('.input')

function input_hide() {
    input.forEach(i => {
        i.style.position = "relative"
        i.style.zIndex = "10"
        i.style.left = "-1000px"
        i.style.top = "-1000px"
        i.style.margin = "1px"
        i.style.font = "20px sans-serif"
    })
}

function input_show() {
    input.forEach(i => {
        i.style.left = data.place.x1 + "px"
        i.style.top = data.place.y1 + "px"     
    })
}

canvas.addEventListener("click", () => {

    if (data.click_to_progress_state === true) {

        data.click_count += 1

        if (data.click_count === 1) {
            state_show_input()
        }

        if (data.click_count === 2) {
            init()
        }
    }
})

const data = {
    current_state: "",
    click_count: 0,
    place_active: false,
    click_to_progress_state: true,
    place: {x1: 0, y1: 0, x2: 0, y2: 0},
    line: {x1: 0, y1: 0, x2: 0, y2: 0},
    line_length: 0,
    place_point_size: 6,
    place_line_offset: 0
}

data.place_line_offset = data.place_point_size / 2

const init_coords = {x1: -100, y1: -100, x2: -100, y2: -100}

function init() {
    data.current_state = init.name
    console.log(data.current_state)

    data.click_count = 0
    data.place_active = false
    Object.assign(data.place, init_coords)
    Object.assign(data.line, init_coords)
    input_hide()
    submit_length.reset()
    submit_angle.reset()
}
init()

function state_show_input() {
    data.current_state = state_show_input.name
    console.log(data.current_state)
    data.click_to_progress_state = false

    data.place = {
        x1: g.mouse_x,
        y1: g.mouse_y,
        x2: g.mouse_x + init_length,
        y2: g.mouse_y
    }

    data.line = {
        x1: data.place.x1 + data.place_line_offset,
        y1: data.place.y1 + data.place_line_offset,
        x2: data.place.x2 + data.place_line_offset,
        y2: data.place.y2 + data.place_line_offset
    }

    input_show()
    read_input_value()
    form_length_data.focus()
}

function read_input_value() {
    data.current_state = ""
    data.current_state = read_input_value.name

    form_length_data.addEventListener("focus", (e) => {

        e.preventDefault()

        if (form_length_data.focus) {

        }
    })

    submit_length.addEventListener("submit", (e) => {

        e.preventDefault()

        if (submit_length) {
            data.line.x2 = data.line.x1 + Number(form_length_data.value)
            data.place.x2 = data.line.x2
            console.log("length: ", data.line.x2)

        }
    })

    submit_angle.addEventListener("submit", (e) => {

        e.preventDefault()

            if (submit_angle) {
                console.log("angle: ", Number(form_angle_data.value))

                let radians = Number(form_angle_data.value) * (Math.PI / -180)

                
                console.log("length in angle calc: ", Number(form_length_data.value))

                data.line.x2 = data.line.x1 + (Math.cos(radians) * Number(form_length_data.value))
                data.line.y2 = data.line.y1 + (Math.sin(radians) * Number(form_length_data.value))

                data.place.x2 = data.line.x1 + (Math.cos(radians) * Number(form_length_data.value)) - 3
                data.place.y2 = data.line.y1 + (Math.sin(radians) * Number(form_length_data.value)) - 3

                console.log(data.line, data.place)

        /*         data.line.x2 = data.line.x1 + Number(form_angle_data.value)
                data.place.x2 = data.line.x2
                console.log("angle: ", data.line.x2) */

        }
    })


}

function state_set_line_length() {
    data.current_state = state_set_line_length.name
    console.log(data.current_state)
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

    ctx.beginPath()
    ctx.moveTo(data.line.x1, data.line.y1)
    ctx.lineTo(data.line.x2, data.line.y2)
    ctx.strokeStyle = "rgb(115, 172, 194)"
    ctx.stroke()
    
    ctx.fillStyle = "rgb(0, 183, 255)"
    ctx.fillRect(data.place.x1, data.place.y1, data.place_point_size, data.place_point_size)
    ctx.fillRect(data.place.x2, data.place.y2, data.place_point_size, data.place_point_size)

}



