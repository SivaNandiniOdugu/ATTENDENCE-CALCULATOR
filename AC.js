/*
//TRAIL1
let requiredAtt=null;

let currentAttendence=null;

let bdresult = null;

let bunkdays=null;



function selectedRequired(value){
     requiredAtt=value;
      document.getElementById("RequiredAtt").textContent="Required Attendence:"+(value)+"%";
      document.getElementById("TotalAttendedcls").value="";
      document.getElementById("TotalCondectedcls").value="";
      document.getElementById("totalclasses").value="";
      document.getElementById("currentresult").textContent = "";
    document.getElementById("bdresult").textContent = "";
    document.getElementById("MustAtt").textContent = "";
    document.getElementById("afterbunkresult").textContent = "";
}



function calc(){
let Attended=parseInt(document.getElementById("TotalAttendedcls").value);
let  Condected=parseInt(document.getElementById("TotalCondectedcls").value)
let totalclasses=parseInt(document.getElementById("totalclasses").value)

  if(Condected>0){
  calCurrrentAtt(Attended,Condected);
   calBunkDays(Attended,Condected);
    MustAttend(Attended,Condected,totalclasses);
    AfterBunkAtt(Attended,Condected);
 }
 else{
   console.log("Cannot devided by zero")  ;
 }
}



function calCurrrentAtt(Attended,Condected){
 currentAttendence=(Attended/Condected)*100;
 document.getElementById("currentresult").textContent="Current Attendence: "+(currentAttendence.toFixed(2))+"%";
 document.getElementById("currentresult").style.display="block";
}
 
 function calBunkDays(Attended,Condected){
    R=requiredAtt/100;
   bunkdays=Math.floor(Attended/R)-Condected;
  if(bunkdays>=0){
document.getElementById("bdresult").textContent="You Can Bunk: "+ (bunkdays) +" Days";
document.getElementById("bdresult").style.display="block";
  }
   else{
     document.getElementById("bdresult").textContent="Dont You Dare to Bunk Buddy ⚠" ;
     document.getElementById("bdresult").style.display="block";
        document.getElementById("bdresult").style.color="red";

      
   }
 }


function MustAttend(Attended, Conducted, totalclasses) {
    let R = requiredAtt / 100;
    let remaining = totalclasses - Conducted;

    if (currentAttendence < requiredAtt) {
        let needClasses = Math.ceil(((R * Conducted) - Attended) / (1 - R));

        if (needClasses <= remaining && needClasses > 0) {
            document.getElementById("MustAtt").textContent =
                "📌 You must attend next " + needClasses + " classes to reach " + requiredAtt + "%";
            document.getElementById("MustAtt").style.color = "blue";
        } else {
            document.getElementById("MustAtt").textContent =
                "⚠ Even if you attend all remaining " + remaining + " classes, you cannot reach " + requiredAtt + "%";
            document.getElementById("MustAtt").style.color = "red";
        }

        document.getElementById("MustAtt").style.display = "block";
    } else {
        document.getElementById("MustAtt").textContent =
            "✅ Already at or above " + requiredAtt + "%";
        document.getElementById("MustAtt").style.display = "block";
        document.getElementById("MustAtt").style.color = "green";
    }
}



 function AfterBunkAtt(Attended,Condected){
  if(bunkdays>0){
  let YourAtt=(Attended/(Condected+bunkdays))*100
  document.getElementById("afterbunkresult").textContent="Then Your Attendence: "+(YourAtt).toFixed(2)+"%";
  document.getElementById("afterbunkresult").style.display="block";
 }
 else{
    document.getElementById("afterbunkresult").style.display="none";

 }
 }







 
   
 */

//TRAIL2

 let requiredAtt = null;
let currentAttendence = null;
let bdresult = null;
let bunkdays = null;

function selectedRequired(value) {
    requiredAtt = value;
    document.getElementById("RequiredAtt").textContent = "Required Attendance: " + (value) + "%";
    document.getElementById("TotalAttendedcls").value = "";
    document.getElementById("TotalCondectedcls").value = "";
    document.getElementById("totalclasses").value = "";
    document.getElementById("currentresult").textContent = "";
    document.getElementById("bdresult").textContent = "";
    document.getElementById("MustAtt").textContent = "";
    document.getElementById("afterbunkresult").textContent = "";
}

function calc() {
    let Attended = parseInt(document.getElementById("TotalAttendedcls").value);
    let Conducted = parseInt(document.getElementById("TotalCondectedcls").value);
    let totalclasses = parseInt(document.getElementById("totalclasses").value);

    if (Conducted > 0 && totalclasses > 0) {
        calCurrrentAtt(Attended, Conducted);
        calBunkDays(Attended, Conducted, totalclasses);
        MustAttend(Attended, Conducted, totalclasses);
        AfterBunkAtt(Attended, Conducted, totalclasses);
    } else {
        console.log("Invalid input: Conducted and Total must be > 0");
    }
}

function calCurrrentAtt(Attended, Conducted) {
    currentAttendence = (Attended / Conducted) * 100;
    document.getElementById("currentresult").textContent =
        "Current Attendance: " + (currentAttendence.toFixed(2)) + "%";
    document.getElementById("currentresult").style.display = "block";
}

function calBunkDays(Attended, Conducted, totalclasses) {
    let R = requiredAtt / 100;
    let remaining = totalclasses - Conducted;

    let theoryBunk = Math.floor(Attended / R) - Conducted;
    bunkdays = Math.min(theoryBunk, remaining);

    if (bunkdays > 0) {
        document.getElementById("bdresult").textContent = "You Can Bunk: " + bunkdays + " Days";
        document.getElementById("bdresult").style.display = "block";
        document.getElementById("bdresult").style.color = "black";

    } else {
        document.getElementById("bdresult").textContent = "⚠ Don't You Dare to Bunk Buddy";
        document.getElementById("bdresult").style.display = "block";
        document.getElementById("bdresult").style.color = "red";
    }
}

function MustAttend(Attended, Conducted, totalclasses) {
    let R = requiredAtt / 100;
    let remaining = totalclasses - Conducted;

    if (currentAttendence < requiredAtt) {
        let needClasses = Math.ceil(((R * Conducted) - Attended) / (1 - R));

        if (needClasses <= remaining && needClasses > 0) {
            document.getElementById("MustAtt").textContent =
                "You must attend next " + needClasses + " classes to reach " + requiredAtt + "%";
            
        } else {
            let maxPossible = ((Attended + remaining) / totalclasses) * 100;
            document.getElementById("MustAtt").textContent =
                "⚠ Even if you attend all remaining " + remaining +
                " classes, you cannot reach " + requiredAtt + "%.     " +
                "   Max possible = " + maxPossible.toFixed(2) + "%";
            document.getElementById("MustAtt").style.color = "red";
        }

        document.getElementById("MustAtt").style.display = "block";
    } else {
        document.getElementById("MustAtt").textContent =
            "😊 Already at or above " + requiredAtt + "%" ;
        document.getElementById("MustAtt").style.display = "block";
                    document.getElementById("MustAtt").style.color = "green";

        
    }
}

function AfterBunkAtt(Attended, Conducted, totalclasses) {
    let remaining = totalclasses - Conducted;
    if (bunkdays > 0 && bunkdays <= remaining) {
        let YourAtt = (Attended / (Conducted + bunkdays)) * 100;
        document.getElementById("afterbunkresult").textContent =
            "Then Your Attendance: " + (YourAtt).toFixed(2) + "%";
        document.getElementById("afterbunkresult").style.display = "block";
    } else {
        document.getElementById("afterbunkresult").style.display = "none";
    }
}
//SUCCEDED