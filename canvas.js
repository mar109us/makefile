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

let click_count = 0

canvas.addEventListener("click", () => {
    click_count += 1
    if (click_count === 1) {
        place_x1 = g.mouse_x
        place_y1 = g.mouse_y
    }
    if (click_count === 2) {
        place_x2 = g.mouse_x
        place_y2 = g.mouse_y
    }
    if (click_count > 2) {
        click_count = 0
        place_x1 = -100
        place_y1 = -100
        place_x2 = -100
        place_y2 = -100
    }
})



function canvas_render() {

    canvas.style.position = "absolute"
    canvas.style.zIndex = "1"

    canvas.style.left = `${0}px`
    canvas.style.top = `${0}px`

    canvas.width = g.max_width
    canvas.height = g.max_height



    ctx.fillStyle = "rgb(147, 208, 181)"
    ctx.fillRect(place_x1, place_y1, 5, 5)
    ctx.fillRect(place_x2, place_y2, 5, 5)

}



