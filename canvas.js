const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")




function canvas_render() {

    canvas.style.position = "absolute"
    canvas.style.zIndex = "1"

    const margin = 0
    let margin_top_left = margin
    let margin_bottom_right = margin * 2

    canvas.style.left = `${margin_top_left}px`
    canvas.style.top = `${margin_top_left}px`

    canvas.width = g.max_width - margin_bottom_right
    canvas.height = g.max_height - margin_bottom_right

    ctx.fillStyle = "rgb(32, 36, 47)"
    
    
    ctx.fillRect(0, 0, g.max_width, g.max_height)

}

