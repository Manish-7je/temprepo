let board=document.querySelector("#board");
let blockWidth=40;
let blockHeight=40;
let rowblock=Math.floor(board.clientHeight/blockHeight);
let columnblock=Math.floor(board.clientWidth/blockWidth);
let direction="";
let blockcoordi=[];
let sneak=[{x:1,y:1}]
for(let i=0;i<=rowblock;i++){
    for(let j=0;j<=columnblock;j++){
    let block=document.createElement("div");
    block.classList.add("box")
    board.appendChild(block)
    block.textContent=`${i},${j}`
    blockcoordi[`${i},${j}`] = block;
    // console.log(block)
    }
}
function rendar(){
sneak.forEach(element => {
            blockcoordi[`${element.x},${element.y}`]
            .classList.add("fill");
});
}
rendar();

