// we r making pintrest feature 
// adding posts using array of obj {img title}
// create func to show cards using foreach binging a obj using a clutter add `<div class="box">
    //     <img class="cursor-pointer" src="${obj.image}" alt="image">
    //     <div class="caption">Lorem ipsum </div>
    // </div>
// search bar 
// on clicking on search bar there is a overlay div class="overlay hidden fixed w-full h-screen bg-black/80"></div> i want to make the hidden style display bolck/flex 
// now when it should happen when clicked on search input <input id="searchinput" addevt active/click to remove add evt blur with display none
// now if i type something in input that related obj should come using evt input inpput.value now filter it filter obj.name.startswith(input.value)
// also make this none <div class="hidden searchdats `<div class="res flex px-8 py-3">
        //     <i class="ri-search-line font-semibold mr-5"></i>
        //     <h3 class="font-semibold">${obj.name}</h3>
        // </div>`
const posts =[
  {
    "title": "Minimalist Workspace",
    "img_src": "loru.jpg"
  },
  {
    "title": "Aesthetic Desktop",
    "img_src": "loru.jpg"
  },
  {
    "title": "Creative Setup",
    "img_src": "loru.jpg"
  },
  {
    "title": "Modern Interior",
    "img_src": "loru.jpg"
  },
  {
    "title": "Urban Vibes",
    "img_src": "loru.jpg"
  },
  {
    "title": "Nature Escape",
    "img_src": "loru.jpg"
  },
  {
    "title": "Tech Essentials",
    "img_src": "loru.jpg"
  },
  {
    "title": "Cozy Corner",
    "img_src": "loru.jpg"
  },
  {
    "title": "Graphic Design",
    "img_src": "loru.jpg"
  },
  {
    "title": "Project Concept",
    "img_src": "loru.jpg"
  }
]




 
//  let clutter="";
// let cont=document.querySelector(".container");
//  posts.forEach(element => {
//     clutter+=`<div class="box">
//         <img class="cursor-pointer" src="${posts.img_src}" alt="image">
//         <div class="caption">Lorem ipsum </div>
//     </div>`
 
//  });
//  console.log(clutter)
//  cont.innerHTML=clutter;