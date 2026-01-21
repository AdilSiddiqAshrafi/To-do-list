let arr = [];
let selectedIndex = null;
let deleteindex = null;
function fruits() {
    arr.forEach((element, index) => {
        console.log(`index:${index},Element:${element}`);
        const newelement = document.createElement('div')
        newelement.setAttribute('class', 'cont')
        newelement.innerHTML = `
            <div class="cont" id="cont">
                    <div class="first" id="first">
                        <h3>${element}</h3>
                    </div>
                    <div class="ed-del">
                        <button  class="edit" id="edit" onclick="edit(${index})">
               <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="15" height="15" viewBox="0,0,256,256">
                <g fill="none" fill-rule="nonzero" stroke="none" stroke-width="1" stroke-linecap="butt"
                    stroke-linejoin="miter" stroke-miterlimit="10" stroke-dasharray="" stroke-dashoffset="0"
                    font-family="none" font-weight="none" font-size="none" text-anchor="none"
                    style="mix-blend-mode: normal">
                    <g transform="scale(5.33333,5.33333)">
                        <path
                            d="M42.583,9.067l-3.651,-3.65c-0.555,-0.556 -1.459,-0.556 -2.015,0l-1.718,1.72l5.664,5.664l1.72,-1.718c0.556,-0.557 0.556,-1.458 0,-2.016"
                            fill="#fa5252"></path>
                        <path transform="translate(56.40946,27.69386) rotate(134.999)"
                            d="M4.465,21.524h36.007v8.011h-36.007z" fill="#ff9800"></path>
                        <path transform="translate(2.67864,29.23361) rotate(-45.02)"
                            d="M34.61,7.379h4.006v8.013h-4.006z" fill="#b0bec5"></path>
                        <path d="M6.905,35.43l-1.905,7.57l7.571,-1.906z" fill="#ffc107"></path>
                        <path d="M5.965,39.172l-0.965,3.828l3.827,-0.965z" fill="#37474f"></path>
                    </g>
                </g>
            </svg>
                            Edit ${index}
                        </button>
                        <button class="delete" id="delete" onclick="del(${index})">
                            Delete ${index}
                            <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="15" height="15" viewBox="0,0,256,256">
                <g fill="none" fill-rule="nonzero" stroke="none" stroke-width="1" stroke-linecap="butt"
                    stroke-linejoin="miter" stroke-miterlimit="10" stroke-dasharray="" stroke-dashoffset="0"
                    font-family="none" font-weight="none" font-size="none" text-anchor="none"
                    style="mix-blend-mode: normal">
                    <g transform="scale(5.33333,5.33333)">
                        <path d="M34,12l-6,-6h-8l-6,6h-3v28c0,2.2 1.8,4 4,4h18c2.2,0 4,-1.8 4,-4v-28z" fill="#f54a4a">
                        </path>
                        <path
                            d="M24.5,39h-1c-0.8,0 -1.5,-0.7 -1.5,-1.5v-19c0,-0.8 0.7,-1.5 1.5,-1.5h1c0.8,0 1.5,0.7 1.5,1.5v19c0,0.8 -0.7,1.5 -1.5,1.5zM31.5,39v0c-0.8,0 -1.5,-0.7 -1.5,-1.5v-19c0,-0.8 0.7,-1.5 1.5,-1.5v0c0.8,0 1.5,0.7 1.5,1.5v19c0,0.8 -0.7,1.5 -1.5,1.5zM16.5,39v0c-0.8,0 -1.5,-0.7 -1.5,-1.5v-19c0,-0.8 0.7,-1.5 1.5,-1.5v0c0.8,0 1.5,0.7 1.5,1.5v19c0,0.8 -0.7,1.5 -1.5,1.5z"
                            fill="#7454b3"></path>
                        <path d="M11,8h26c1.1,0 2,0.9 2,2v2h-30v-2c0,-1.1 0.9,-2 2,-2z" fill="#b39ddb"></path>
                    </g>
                </g>
            </svg>
                        </button>
                    </div>
                </div>`;


        document.getElementById('sec3').appendChild(newelement);


    });
}

function push() {
    boxvalue = document.getElementById("text").value;
    if (boxvalue != '') {
        arr.push(boxvalue)
        document.getElementById("sec3").innerHTML = '';
        fruits();
        document.getElementById("text").value = ''

    }

}

function clearall() {
    arr.length = 0;
    document.getElementById("sec3").innerHTML = '';
}

function edit(index) {
    selectedIndex = index;
    document.getElementById("update").style.display = "block";
    document.getElementById("submit").style.display = "none";
    // get element by index in array 
    let fruit = arr[index]
    document.getElementById("text").value = fruit;

}

function update() {
    boxvalue = document.getElementById("text").value;
    if (boxvalue != '') {
        arr[selectedIndex] = boxvalue;
        document.getElementById("sec3").innerHTML = '';
        fruits();
        document.getElementById("text").value = '';
        document.getElementById("update").style.display = "none";
        document.getElementById("submit").style.display = "block";
    }
}

function del(index) {
    arr.splice(index, 1);
    document.getElementById("sec3").innerHTML = '';
    fruits();
}