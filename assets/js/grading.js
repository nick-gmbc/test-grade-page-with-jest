// mark > 40 pass, otherwise fail
// integer mark out of 100 non negative

// Invalid values for the mark argument
// negative
// over 100
// string
// no data
// null
// decimal (real) number

function findGrade(mark) {
   if (mark === undefined) throw ("findGrade requires one argument");
   if (mark < 0) throw("Mark argument must be 0 or more");
   if (mark > 100) throw ("Mark argument must be 100 or less");
   let grade = "";
   if (mark > 40) {
    grade = "Pass";
   } else {
    grade = "Fail";
   }
   return grade;
}

function findGradeButton() {
    try {
        const mark = document.getElementById("mark").value;
        document.getElementById("result").innerHTML = findGrade(parseInt(mark));
    }
    catch (err) {
         document.getElementById("result").innerHTML = err;
    }

}

module.exports = {findGrade, findGradeButton};




