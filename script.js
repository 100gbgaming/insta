function updateProfile(){

username.innerText=usernameInput.value
posts.innerText=postsInput.value
followers.innerText=followersInput.value
following.innerText=followingInput.value

}


/* PROFILE PHOTO */

profileUpload.onchange=function(e){

const file=e.target.files[0]
const reader=new FileReader()

reader.onload=function(){

profilePic.src=reader.result

}

reader.readAsDataURL(file)

}


/* ADD POST */

postUpload.onchange=function(e){

const file=e.target.files[0]
const reader=new FileReader()

reader.onload=function(){

const img=document.createElement("img")
img.src=reader.result

postsGrid.appendChild(img)

posts.innerText=postsGrid.children.length

}

reader.readAsDataURL(file)

}


/* CUSTOM ICON */

iconUpload.onchange=function(e){

const file=e.target.files[0]
const reader=new FileReader()

reader.onload=function(){

document.querySelectorAll(".navIcon").forEach(icon=>{
icon.src=reader.result
})

}

reader.readAsDataURL(file)

}


/* PHONE SIZE */

function updatePhoneSize(){

phone.style.width=phoneWidth.value+"px"
phone.style.height=phoneHeight.value+"px"

}


/* TOGGLE ELEMENTS */

function toggle(id){

const el=document.getElementById(id)

if(el.style.display==="none")
el.style.display=""
else
el.style.display="none"

}


/* DOWNLOAD SCREENSHOT */

function downloadImage(){

html2canvas(phone).then(canvas=>{

const link=document.createElement("a")
link.download="profile.png"
link.href=canvas.toDataURL()
link.click()

})

}


/* LOAD ICONS */

lucide.createIcons();
