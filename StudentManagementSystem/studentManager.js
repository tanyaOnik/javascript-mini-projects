const students = [
    {name: "Alice", marks: 78},
    {name: "Brian", marks: 65},
    {name: "Sarah", marks: 92},
    {name: "David", marks: 85}
];
function displayAllStudents(student){
    for(let i=0;i<student.length;i++){
        console.log(`${student[i].name} scored ${student[i].marks}`);
    }
}
function calcAverage(student){
        let total = 0;
        for(let i=0;i<student.length;i++){
            total+=student[i].marks;
        }
        return total/student.length
}
function highestScoring(student){
    let highestScore = student[0].marks;
    let studentName = student[0].name;
    for(let i= 1;i<student.length;i++){
        if(student[i].marks> highestScore){
            studentName = student[i].name; 
            highestScore=student[i].marks;
        }
    } 
    return `The student with the highest score is ${studentName} who scored ${highestScore}`;   
}
function searchForStudent(student){
    let studentName = prompt("Please enter the name of the students you want: ");
    if(studentName === null){
        return;
    }
    studentName = studentName.toLowerCase();
    studentName = studentName.charAt(0).toUpperCase()+studentName.slice(1);
    let found = false;
    for(let i=0;i<student.length;i++){
        if(studentName == student[i].name){
            console.log(`${student[i].name} scored ${student[i].marks}`)
            found = true;
            break;
        }
    }
    if(!found){
        console.log("Student not found.")
    }
}

function runMenu(){
    let option = prompt("Please enter option 1-4, 1-Display all students. 2-Calculate the class average. 3-Find the highest-scoring student. 4-Search for student.");
        if(option == null){
            return;}

    while(true){
        if(option === null){
                return;}
        option = Number(option);

        if (Number.isNaN(option)) {
                option =prompt(`No such option, choose again!`)
        }
        
        else if(option <=0 || option> 4){
                option = prompt(`No such option, choose again!`)
        }
        else{
             break;
        }}
        
    if(option === 1){
                displayAllStudents(students); 
            }
    else if(option === 2){
            console.log(`The class average is ${calcAverage(students)}`);
             }
    else if(option === 3){
            console.log(highestScoring(students));
            }
    else if(option === 4){
                searchForStudent(students);
            }
        }

runMenu();
