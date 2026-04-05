const file_create_blob = new Blob(["hello"], {type: "text/plain"})

const file_create_link = document.createElement("a")
file_create_link.href = URL.createObjectURL(file_create_blob)
file_create_link.download = "file.stl"

const button_download = document.getElementById("button_download")

button_download.style.position = "absolute"
button_download.onclick = () => file_create_link.click()


/* file_create_link.click() */