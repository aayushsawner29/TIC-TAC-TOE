let boxes = document.querySelectorAll(".cell");
let rest = document.querySelector("#restartBtn");
let winmsg = document.getElementById("101");
let winbox = document.getElementById("01");

let pl = false;
let win = [[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6],[0,3,6],[1,4,7],[2,5,8]];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(pl==false){
            box.innerText = "o";
            pl = true;
            // p1.push(box.dataset.index);
            checkwin();
        }else{
            box.innerText = "x";
            pl = false;
            // p2.push(box.dataset.index);
            checkwin();
        }
        box.style.pointerEvents = "none";
    })
})

checkwin = ()=>{
    win.forEach((winner)=>{
        let po1 = boxes[winner[0]].innerText;
        let po2 = boxes[winner[1]].innerText;
        let po3 = boxes[winner[2]].innerText;
        if(po1!="" && po2!="" && po3!=""){
            if(po1 == po2 && po2 == po3){
                console.log(`Winner is ${po1}`);
                winbox.classList.remove("hide");
                if(po1 == 'o'){
                    winmsg.innerHTML="Winner is ⭕ 🎉";
                }else{
                    winmsg.innerHTML="Winner is ❌ 🎉";
                }
               
                boxes.forEach((box)=>{
                    box.style.pointerEvents = "none";
                })
            }
    }
    })
}

rest.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.style.pointerEvents = "auto";
        box.innerText = "";
        winmsg.innerHTML="";
        winbox.classList.add("hide");
    })

});
