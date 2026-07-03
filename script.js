/* let btn = document.querySelectorAll(".btn");
let resetbtn = document.querySelector(".reset");
let submitbtn = document.querySelector(".submit");
let printwinner = document.querySelector(".printwinner");
let printdraw = document.querySelector(".printdraw");
let result0 = true;
printwinner

const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];



btn.forEach(element => {
    element.addEventListener("click", () => {
        console.log("clicked");
        if (result0) {
            element.innerHTML = "O";
            result0 = false;
        }
        else {

            element.innerHTML = "X";
            result0 = true;
        }
        element.disabled = true;
        checkwinner();
    });


});
const restbutton = ()=>{
    result0 = true;
    disablebuttons();
    enablebuttons();
  
}


const disablebuttons = ()=>{
    for (const buttons of btn) {
        buttons.disabled = true;
        buttons.innerText = "";

    }
}
const enablebuttons = ()=>{
    for (const buttons of btn) {
        buttons.disabled = false;
        buttons.innerText = "";
        printwinner.innerText = "";
    }
}

const checkwinner = () => {
    for (const element of winpattern) {
        let match1 = btn[element[0]].innerHTML;
        let match2 = btn[element[1]].innerHTML;
        let match3 = btn[element[2]].innerHTML;


        if (match1 != "" && match2 != "" && match3 != "") {
            if (match1 === match2 && match2 === match3) {
                printwinner.textContent = (match1 + " is Winner") 
                
                disablebuttons();
            }
            
        }
   }
}


resetbtn.addEventListener("click" , restbutton)
submitbtn.addEventListener("click", restbutton)

 */


let btn = document.querySelectorAll(".btn");
let resetbtn = document.querySelector(".reset");
let submitbtn = document.querySelector(".submit");
let printwinner = document.querySelector(".printwinner");
let printdraw = document.querySelector(".printdraw");
let result0 = true;
let count = 0 ;
printwinner

const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];



btn.forEach(element => {
    element.addEventListener("click", () => {
        count++;
        if (result0) {
            element.textContent = "O";
            result0 = false;
            
        }
        else{
            
            element.textContent = "X";
            result0 = true;
          
        }
    
        element.disabled = true;
        checkwinner();

      


        
    });

    console.log(count);
    

});
const restbutton = ()=>{
    result0 = true;
    count = 0 ;
    enablebuttons();
  
}


const disablebuttons = ()=>{
    for (const buttons of btn) {
        buttons.disabled = true;

    }
}
const enablebuttons = ()=>{
    for (const buttons of btn) {
        buttons.disabled = false;
        buttons.innerText = "";
        printwinner.innerText = "";
        printdraw.innerHTML = "";
        
    }
}

const checkwinner = () => {

  
    for (const element of winpattern) {
        let match1 = btn[element[0]].innerHTML;
        let match2 = btn[element[1]].innerHTML;
        let match3 = btn[element[2]].innerHTML;


        if (match1 != "" && match2 != "" && match3 != "") {
            if (match1 === match2 && match2 === match3) {
                printwinner.textContent = (match1 + " is Winner") 
                printdraw.textContent = "";
                disablebuttons(); 
                return
            }
            
        }
       
   }
    if(count===9){
            printdraw.textContent = "Match Draw";
            printwinner.innerText = "";
            
        }
}


resetbtn.addEventListener("click" , restbutton)
submitbtn.addEventListener("click", restbutton)