        let result = [
            { subject: "hindi", total: 100, passing_marks: 32, marks_obtained:34 },
            { subject: "english", total: 50, passing_marks: 18, marks_obtained: 82 },
            { subject: "maths", total: 100, passing_marks: 39, marks_obtained: 89 },
            { subject: "science", total: 100, passing_marks: 41, marks_obtained:98 },
            { subject: "social-science", total: 100, passing_marks: 29, marks_obtained: 90 },
            { subject: "sanskrit", total: 50, passing_marks: 20, marks_obtained: 90 }
        ];
        // alert 
        
        let supply_count = 0;
        // percentage
        let totalObtained = 0;
        let totalmarks = 0;
        let isfail = false;
        for (let i = 0; i < result.length; i++) {
            totalObtained += result[i].marks_obtained;
            totalmarks += result[i].total;
            if (result[i].marks_obtained < result[i].passing_marks) {
                isfail = true;
           } 
           //   else if(result[i].marks_obtained > result[i].total){
            //     alert("you have enter wrong marks please enter again");
             }
        
        const percentage = (totalObtained / totalmarks) * 100;
        // hindi
        if (result[0].marks_obtained < 32) {
            supply_count++;
            console.log("hindi: supply");
        }
        else if (result[0].marks_obtained > 71) {
            console.log("hindi: distn");
        } else {
            console.log("");
        }
        // english
        if (result[1].marks_obtained < 18) {
            supply_count++;
            console.log("english : supply");
        }
        else if (result[1].marks_obtained > 35) {
            console.log("english : distn");
        } else {
            console.log("");
        }
        // maths
        if (result[2].marks_obtained < 39) {
            supply_count++;
            console.log("maths : supply");
        }
        else if (result[2].marks_obtained > 85) {
            console.log("maths : distn");
        } else {
            console.log("");
        }
        // science
        if (result[3].marks_obtained < 41) {
            supply_count++;
            console.log("science : supply");
        }
        else if (result[3].marks_obtained > 81) {
            console.log("science : distn");
        } else {
            console.log("");
        }
        // social-science
        if (result[4].marks_obtained < 29) {
            supply_count++;
            console.log("social-science : supply");
        }
        else if (result[4].marks_obtained > 55) {
            console.log("social-science : distn");
        } else {
            console.log("");
        }
        // sanskrit
        if (result[5].marks_obtained < 20) {
            supply_count++;
            console.log("sanskrit : supply");
        }
        else if (result[5].marks_obtained > 30) {
            console.log("sanskrit : distn");
        } else {
            console.log("");
        }

        // division
        let division = "";
        if (percentage < 40) {
            division = "3rd";
        }
        else if (percentage >= 40 && percentage <= 59.99) {
            division = "2nd";
        }
        else if (percentage >= 60 && percentage < 75) {
            division = "1st";
        }
        else if (percentage > 75 && percentage < 100) {
            division = "A+";
        }

        // supply

        let final_result = "";
        if (supply_count > 2) {
            final_result = "fail";
        } else {
            final_result = "pass";
        }

        // final result
        '\n', console.log("10th class marksheet");
        for (let i = 0; i < result.length; i++) {
            console.log(`${result[i].subject}: ${result[i].marks_obtained}/${result[i].total};`)
        }
        '\n',
            '\n',
            console.log(`Total Marks: ${totalObtained}/${totalmarks}`);
        console.log(`Percentage: ${percentage.toFixed(2)}%`);
        console.log(`Division: ${division}`);
        console.log(`Final-result: ${final_result}`);
