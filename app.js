function checkGrade() {

    let studentName =
    document.getElementById("studentName").value;

    let score =
     document.getElementById("score").value;

    if(score >= 49) {

        document.getElementById("display").innerHTML =
        studentName + " passed with " + score + "%";

    } else {

        document.getElementById("display").innerHTML =
        studentName + " Failed " + score + "%";
    }
}