function Calculate() {
    let percentage = document.getElementById("percentage").value

    result = ""

    if (percentage > 100 || percentage < 0){
        result = "Percentage not found"
    }

    else if (percentage >= 80){
        result = "A+ grade"
    }
    else if (percentage >= 70){
        result="A grade"
    }
    else if (percentage >= 60){
        result="B grade"
    }
    else if (percentage >= 50){
        result="C grade"
    }
    else if (percentage >= 40){
        result="D grade"
    }
    else if (percentage >= 33){
        result="E grade"
    }
    else{
        result="fAILED"
    }

    document.getElementById("output").innerText = result
}
