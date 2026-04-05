

/* 

solid OBJECT
  facet normal 0.000000 0.000000 1.000000
    outer loop
      vertex -0.000000 44.000000 0.000000
      vertex 0.000000 0.000000 0.000000
      vertex 22.000000 -0.000000 0.000000
    endloop
  endfacet
endsolid OBJECT 

*/

let normal_1 = 123
let normal_2 = 123
let normal_3 = 123
let x1 = 123
let y1 = 123
let z1 = 123
let x2 = 123
let y2 = 123
let z2 = 123
let x3 = 123
let y3 = 123
let z3 = 123

let facet = 
`facet normal ${normal_1} ${normal_2} ${normal_3}
        outer loop
            vertex ${x1} ${y1} ${z1}
            vertex ${x2} ${y2} ${z2}
            vertex ${x3} ${y3} ${z3}
        endloop
    endfacet`

let stl_file = 
`solid object
    ${facet}
endsolid object`





const file_create_blob = new Blob([stl_file], {type: "text/plain"})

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