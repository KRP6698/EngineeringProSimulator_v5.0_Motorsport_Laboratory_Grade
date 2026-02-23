
let chart;

function simulate(){

let bore=parseFloat(document.getElementById("bore").value);
let stroke=parseFloat(document.getElementById("stroke").value);
let cyl=parseFloat(document.getElementById("cyl").value);
let cr=parseFloat(document.getElementById("cr").value);
let rpm=parseFloat(document.getElementById("rpm").value);
let boost=parseFloat(document.getElementById("boost").value);

let cc=(Math.PI*(bore/10)**2/4*(stroke/10)*cyl);
let torque=(cc/1000)*(cr)*(1+boost)*20;
let hp=(torque*rpm)/7127;

document.getElementById("results").innerHTML=
"CC: "+cc.toFixed(0)+"<br>"+
"Torque: "+torque.toFixed(1)+" Nm<br>"+
"HP: "+hp.toFixed(1)+" HP";

drawChart(rpm,torque);

}

function drawChart(maxrpm,peakTorque){

let ctx=document.getElementById("chart");

let rpm=[];
let hp=[];

for(let i=1000;i<=maxrpm;i+=500){

rpm.push(i);

let torque=peakTorque*Math.sin((i/maxrpm)*Math.PI);
hp.push((torque*i)/7127);

}

if(chart)chart.destroy();

chart=new Chart(ctx,{
type:"line",
data:{
labels:rpm,
datasets:[{
label:"Horsepower",
data:hp
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});

}

function saveData(){

let data={
bore:bore.value,
stroke:stroke.value,
cyl:cyl.value,
cr:cr.value,
rpm:rpm.value,
boost:boost.value
};

localStorage.setItem("engineData",JSON.stringify(data));

alert("Saved");
}

function loadData(){

let data=JSON.parse(localStorage.getItem("engineData"));

if(!data)return;

bore.value=data.bore;
stroke.value=data.stroke;
cyl.value=data.cyl;
cr.value=data.cr;
rpm.value=data.rpm;
boost.value=data.boost;

}

function backupData(){

let data=localStorage.getItem("engineData");

if(!data)return;

let blob=new Blob([data],{type:"application/json"});

let a=document.createElement("a");

a.href=URL.createObjectURL(blob);
a.download="engine_backup.json";

a.click();

}
