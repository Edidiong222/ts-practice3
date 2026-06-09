
function calculateGrade(name: string, scores: number[]):{name:string, average:number, grade:string}{
    


    const average =  parseFloat( (scores.reduce((sum, num) => sum + num, 0) / scores.length).toFixed(1))
   
    let grade:string = "No grade"
    

    if (average >= 90) {
        grade ="A"
    } else if(average >= 70) {
         grade ="B"
    } else if (average >= 60){
          grade ="C"
    } else if (average >= 50){
         grade ="D"
    }
    else {
         grade ="F"
    }


    return{
    name,
    grade,
    average,
}

}

console.log(calculateGrade("Babalola", [77,62,81,95]));
console.log(calculateGrade("Mary", [40,70,59,90]));