let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newbutton=document.querySelector("#newgame");
let resultcontainer=document.querySelector("#cont1");
let msg=document.querySelector("#res");

let turn0=true;

const  winpattern=[
    [0,1,2],[0,3,6],[0,4,8],[2,5,8],
    [1,4,7],[2,4,6],[3,4,5],[6,7,8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("BOX WAS CLICKED");
        if(turn0){
            box.innerText="X";
            turn0=false;
        }
        else{
            box.innerText="0";
            turn0=true;
        }
        box.disabled = true;
        checkwinner();
    })
})

const resetgame = () => {
    turn0=true;
    boxesenabled();
    resultcontainer.classList.add("hide");

}

   const boxesenabled = () => {
    for(let box of boxes){
        box.disabled= false;
       box.innerText="";} 

  }

  boxesdisable = () => {
    for(let box of boxes){
        box.disabled= true;}
  }


    const showwinner = (winner) => {
    msg.innerText = "HURREY WINNER IS " + winner;
    resultcontainer.classList.remove("hide");
    boxesdisable();
}


  const checkwinner = () => {
    for(let pattern of winpattern)
    {
        console.log(pattern[0],pattern[1],pattern[2]);
        console.log(
            boxes[pattern[0]].innerText,
            boxes[pattern[1]].innerText,
            boxes[pattern[2]].innerText
        )
        let pos0info=boxes[pattern[0]].innerText;
        let pos1info=boxes[pattern[1]].innerText;
        let pos2info=boxes[pattern[2]].innerText;

        if(pos0info !="" && pos1info !="" && pos2info !=""){
            if(pos0info===pos1info && pos1info===pos2info){
                console.log("WINNER HURREY");
            showwinner(pos0info);
        }
    }
  }
}

newbutton.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);