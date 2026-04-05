const file_create_blob = new Blob(["hello"], {type: "text/plain"})

const file_create_link = document.createElement("a")
file_create_link.href = URL.createObjectURL(file_create_blob)
file_create_link.download = "file.stl"


file_create_link.click()