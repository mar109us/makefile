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

let set_line_button = document.getElementById("set_line")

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
        i.style.left = data.place.x1 - 50 + "px"
        i.style.top = data.place.y1 + 80 + "px"     
    })
}

canvas.addEventListener("click", () => {

    console.log("click_count: ", data.click_count)

    if (data.click_to_progress_state === true) {
        data.click_count += 1
    }

    if (data.click_count === 1) {
        state_show_input()
    }

    if (data.click_count === 2) {
        init()
    }


})

const data = {
    current_state: "",
    click_count: 0,
    place_active: false,
    click_to_progress_state: true,
    place: {x1: -1000, y1: -1000, x2: -1000, y2: -1000},
    line: {x1: -1000, y1: -1000, x2: -1000, y2: -1000},
    line_length: 0,
    place_point_size: 6,
    place_line_offset: 0
}

data.place_line_offset = data.place_point_size / 2

const init_coords = {x1: -1000, y1: -1000, x2: -1000, y2: -1000}

function init() {
    data.current_state = init.name
    console.log(data.current_state)

    data.click_count = 0
    data.place_active = false
    data.click_to_progress_state = true
    Object.assign(data.place, init_coords)
    Object.assign(data.line, init_coords)
    form_angle_data.value = "" 
    form_length_data.value = ""
    input_hide()
}
init()

function state_show_input() {
    data.current_state = state_show_input.name
    console.log(data.current_state)
    data.click_to_progress_state = false

    data.place = {
        x1: g.mouse_x,
        y1: g.mouse_y,
        x2: g.mouse_x,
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
    data.current_state = read_input_value.name
    console.log(data.current_state)
            
    data.line.x2 = data.line.x1 + Number(form_length_data.value)
    data.place.x2 = data.line.x2

    let radians = Number(form_angle_data.value) * (Math.PI / -180)

    data.line.x2 = data.line.x1 + (Math.cos(radians) * Number(form_length_data.value))
    data.line.y2 = data.line.y1 + (Math.sin(radians) * Number(form_length_data.value))

    data.place.x2 = data.line.x1 + (Math.cos(radians) * Number(form_length_data.value)) - data.place_line_offset
    data.place.y2 = data.line.y1 + (Math.sin(radians) * Number(form_length_data.value)) - data.place_line_offset
}

set_line_button.addEventListener("click", () => {
    data.current_state = "set_line_button"
    console.log(data.current_state)

    console.log(data.line)

    new line(data.line.x1, data.line.y1, data.line.x2, data.line.y2, canvas)
    init()
})

const lines = []

const line_start_point = new Set
const line_end_point = new Set

class line {
    constructor(line_x1, line_y1, line_x2, line_y2, canvas) {
        this.line_x1 = line_x1
        this.line_y1 = line_y1
        this.line_x2 = line_x2
        this.line_y2 = line_y2

        this.canvas = canvas
        this.ctx = this.canvas.getContext("2d")

        lines.push(this)

        this.point_1 = this.line_x1.toString() + " " + this.line_y1.toString()
        this.point_2 = this.line_x2.toString() + " " + this.line_y2.toString()
        

        this.start_point = this.point_1
        this.end_point = this.point_2

        let start_point_size = line_start_point.size
        let end_point_size = line_end_point.size

        this.start_set_point = 0
        this.end_set_point = 0

        line_start_point.add(this.start_point)
        line_end_point.add(this.end_point)

        if (start_point_size < line_start_point.size) {
            console.log("not duplicate start point")
            this.start_set_point = 1
        }

        if (start_point_size === line_start_point.size) {
            console.log("duplicate start point")
            this.start_set_point = 0
        }

        if (end_point_size < line_end_point.size) {
            console.log("not duplicate end point")
            this.end_set_point = 1
        }

        if (end_point_size === line_end_point.size) {
            console.log("duplicate end point")
            this.end_set_point = 0
        }

        console.log(line_start_point, line_end_point)
    }

    loop() {
        this.ctx.beginPath()
        this.ctx.moveTo(this.line_x1, this.line_y1)
        this.ctx.lineTo(this.line_x2, this.line_y2)
        this.ctx.strokeStyle = "rgb(115, 172, 194)"
        this.ctx.stroke()

        if (this.start_set_point === 1) {
            this.ctx.fillStyle = "rgb(0, 183, 255)"
            this.ctx.fillRect(this.line_x1, this.line_y1, data.place_point_size, data.place_point_size)
        }

        if (this.end_set_point === 1) {
            this.ctx.fillStyle = "rgb(0, 183, 255)"
            this.ctx.fillRect(this.line_x2, this.line_y2, data.place_point_size, data.place_point_size)
        }

    }
}

function canvas_render() {
    canvas.style.position = "absolute"
    canvas.style.zIndex = "1"

    canvas.style.left = `${0}px`
    canvas.style.top = `${0}px`

    canvas.width = g.max_width
    canvas.height = g.max_height

    // 
    ctx.beginPath()
    ctx.moveTo(data.line.x1, data.line.y1)
    ctx.lineTo(data.line.x2, data.line.y2)
    ctx.strokeStyle = "rgb(115, 172, 194)"
    ctx.stroke()
    
    ctx.fillStyle = "rgb(0, 183, 255)"
    ctx.fillRect(data.place.x1, data.place.y1, data.place_point_size, data.place_point_size)
    ctx.fillRect(data.place.x2, data.place.y2, data.place_point_size, data.place_point_size)

    // stored lines
    lines.forEach(l => {
        l.loop()
    })
}