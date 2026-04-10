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
        i.style.left = "-100"
        i.style.top = "-100"
        i.style.font = "20px sans-serif"
    })
}

function input_show() {
    input.forEach(i => {
        i.style.left = line.x1 + ((line.x2 - line.x1) / 2)
        i.style.top = line.y2 + 5        
    })
}

input_hide()



const input_state = {

    initial: initial,
    clicked_work_area: clicked_work_area,

/*     submit_no_data: ,
    submit_length: ,
    set_length_data: ,
    submit_angle: ,
    set_angle_data: , */
}

const state = {
    current_state: null,
    click_count: null,
    place_active: null,

    place: {
        x1: null,
        y1: null,
        x2: null,
        y2: null
    },

    line: {
        x1: null,
        y1: null,
        x2: null,
        y2: null
    }
}

function initial() {
    state.current_state = input_state.initial
    state.click_count = 0
    state.place_active = false
    state.place.x1 = -100
    state.place.y1 = -100
    state.place.x2 = -100
    state.place.y2 = -100
    state.line.x1 = -100
    state.line.y1 = -100
    state.line.x2 = -100
    state.line.y2 = -100
}

function clicked_work_area() {

}

let init_length = 200
let init_angle = 0

canvas.addEventListener("click", () => {

    click_count += 1

    if (click_count === 1) {
        place.x1 = g.mouse_x
        place.y1 = g.mouse_y

        place.x2 = place.x1 + init_length
        place.y2 = place.y1

        line.x1 = place.x1 + 3
        line.y1 = place.y1 + 3

        line.x2 = place.x2 + 3
        line.y2 = place.y2 + 3

        input_show()
    }

    if (click_count > 2) {
        click_count = 0
        place.x1 = -100
        place.y1 = -100
        place.x2 = -100
        place.y2 = -100
        line.x1 = -100
        line.y1 = -100
        line.x2 = -100
        line.y2 = -100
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
    ctx.fillRect(place.x1, place.y1, 6, 6)
    ctx.fillRect(place.x2, place.y2, 6, 6)

    ctx.beginPath()
    ctx.moveTo(line.x1, line.y1)
    ctx.lineTo(line.x2, line.y2)
    ctx.strokeStyle = "rgb(115, 172, 194)"
    ctx.stroke()
}



