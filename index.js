//while opening website first time
document.body.classList.add(localStorage.getItem("theme"));


//change based on display dark light mode

let mode = () => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
        document.body.classList.add("dark");
        document.body.classList.remove("light");

    }
    else {
        document.body.classList.add("light")
        document.body.classList.remove("dark")
    }


}



//to change theme on the go 
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>
{
    mode();
})
//to change while click on button
document.querySelector("#themeBtn").addEventListener("click",()=>
{
    //if body has white class then add dark and remove white vice versa
    if(document.body.classList.contains("dark"))
    {
        document.body.classList.remove("dark")
        document.body.classList.add("light")
        
   //same theme that was previous ,while closing tab
   localStorage.setItem("theme","light");

    }
    else{
        document.body.classList.remove("light")
        document.body.classList.add("dark");
        localStorage.setItem("theme","dark")

    }
})
