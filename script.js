const display = document.getElementById('output')

const displayData = (data) => {
    display.value += data
}
const allclear = () => {
    display.value = ""
    display.placeholder = 0
}

const removeItem=()=>{
    display.value=display.value.slice(0,-1)
}

const showResult = () => {
    try {
        console.log("inside catch block");
        display.value=eval(display.value)
    }
    catch (err) {
        console.log("inside catch block");
        display.value = ""
        display.placeholder = "Invalid Expression!!"
    }    
    finally {
        console.log("inside finally:task completed");
        
    }
}


// BMI - wei