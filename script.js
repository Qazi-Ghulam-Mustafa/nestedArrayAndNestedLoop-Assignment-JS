// Q:1 Print a 3×3 square of stars like this:
// * * *
// * * *
// * * *
// var row = 3;
// var column = 3;
// var star = [];
// for (var i = 0; i < row; i++) {
//     star[i] = [];

//     for (var j = 0; j < column; j++) {
//         star[i][j] = "*";

//     }
// }
// for (var i = 0; i < row; i++) {
//     console.log(star[i].join(' '));
// }

// Q:2 Print a 4×4 square of numbers (1–4) like this:
// 1 2 3 4
// 1 2 3 4
// 1 2 3 4
// 1 2 3 4

// var row = 4;
// var column = 4;
// var num = [];
// for (var i = 0; i < row; i++) {
//     num[i] = [];
//     for (var j=0; j<column; j++) {
//      num[i][j]=j+1;
//     }
// }
// for (var i = 0; i < row; i++) {
//     console.log(num[i].join(' '));
// }

// Q:3 Print a right-angled triangle of stars like this:
// *
// * *
// * * *
// * * * *

// var rows=4;
// var triangle=[];
// for(var i=1;i<=rows; i++){
//     var line =new Array(i).fill("*");
//     triangle.push(line)
// }
// for(var i=0; i<triangle.length; i++){
//     console.log(triangle[i].join(" "));
// }

// Q:4 Print a square of numbers from 1 to n (for n=5):
// 1 2 3 4 5
// 1 2 3 4 5
// 1 2 3 4 5
// 1 2 3 4 5
// 1 2 3 4 5

// var row=[]
// var nNum=5;
// for(var i=1;i<=nNum; i++){
//     row.push(i);
// }
// for(var j=0; j<nNum;j++){
//   console.log(row.join(" "));
// }

// Q:5 Print a multiplication table from 1×1 up to 10×10

// var table = [];
// var size=10;
// for(var i=1;i<=size;i++){
//     var row=[];
//     for(var j=1; j<=size; j++){
//         row.push(i * j);
//     }
//     table.push(row);
// }
// for(var i=0;i<table.length;i++){
//     console.log(table[i].join("\t"));
// }

// Q:6 Print a number triangle like this:
// 1
// 1 2
// 1 2 3

// var row = 4;
// var triangle = [];
// for (var i = 1; i <= row; i++) {
//     var line = [];
//     for (var j = 1; j <= 1; j++) {
//         line.push(j);
//     }
//     triangle.push(line.join(" "));
// }
// for(var i=0;i<triangle.length;i++){
//     console.log(triangle[i])
// }

// Q:7 Print a reverse triangle of stars like this:
// * * * *
// * * *
// * *
// *

var row = 4
var star=[];
for(var i=0;i<row;i++){
    star[i]="*";
}
for(var i=row; i>0;i--){
    var line=' ';
    for(var j=0; j<i;j++){
        line += star[j] +" ";
    }
    console.log(line.trim())
}