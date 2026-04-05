const file_create_blob = new Blob(["hello"], {type: "text/plain"})

const file_create_link = document.createElement("a")
file_create_link.href = URL.createObjectURL(file_create_blob)
file_create_link.download = "file.stl"

const button_download = document.getElementById("button_download")

const buttons = document.querySelectorAll('.button')

buttons.forEach(each_button => {
    each_button.style.position = "relative"
    each_button.style.zIndex = "10"
    each_button.style.left = "0"
    each_button.style.top = "0"
    each_button.style.font = "20px sans-serif"
    
})

button_download.onclick = () => file_create_link.click()




/* file_create_link.click() */