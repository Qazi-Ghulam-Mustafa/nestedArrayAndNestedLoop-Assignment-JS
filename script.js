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

// var row = 4
// var star=[];
// for(var i=0;i<row;i++){
//     star[i]="*";
// }
// for(var i=row; i>0;i--){
//     var line=' ';
//     for(var j=0; j<i;j++){
//         line += star[j] +" ";
//     }
//     console.log(line.trim())
// }

// Q:8 Print a checkerboard pattern with # and . like a chessboard.
// #.#.#.#.
// .#.#.#.#
// #.#.#.#.
// .#.#.#.#

// var row = 4;
// var column = 8;
// var board = [];
// for (var i = 0; i < row; i++) {
//     var line = " ";
//     for (var j = 0; j < column; j++) {
//         if ((i + j) % 2 == 0) {
//             line += "#";
//         } else {
//             line += ".";
//         }
//     }
//     board.push(line);
// }
// for (var i=0; i<board.length;i++){
//     console.log(board[i]);
// }

// Q:9 Print all elements row by row
//     Make a 3×3 array and use nested loops to print each element row by row.
//     Example:
//     1 2 3
//     4 5 6
//     7  8 9

// var num = [
//     [1, 2, 3, ""],
//     [4, 5, 6, ""],
//     [7, "", 8, 9]
// ]
// for (var i = 0; i < 4; i++) {
//     var row = "";
//     for (var j = 0; j < 4; j++) {
//         row += num[i][j] +" ";
//     }
//     console.log(row)
// }

// Q:10 Print all elements column by column
//      Instead of going row by row, print elements column by column.
//      Example:
//      1 4 7
//      
//      2  5 8
//      3  6 9

// var num=[
//     [1,4,7,''],
//     [2,'',5,8],
//     [3,'',6,9]
// ]
// for(var i=0;i<4; i++){
//     var row="";
//     for(var j=0;j<4;j++){
//         row+=num[i][j]+" ";
//     }
//     console.log(row)
// }

// Q:11 Find the sum of all numbers
//      Add all numbers in the 2D array and print the total.
// var num=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// var total=0
// for(var i=0;i<num.length;i++ ){
//     for(var j=0; j<num.length;j++){
//         total+=num[i][j];
//     }
// }
// console.log("Sum of All numbers="+total)

// Q:12 Find the average of all numbers
//      Add all numbers and divide by the total count of elements.
// var num = [
//     [1, 4, 7],
//     [2, 5, 8],
//     [3, 6, 9]
// ]
// var total = 0;
// var count = 0;
// for (var i = 0; i < num.length; i++) {
//     for (var j = 0; j < num[i].length; j++) {
//         total += num[i][j];
//         count++;
//     }
// }
// var average = total / count;

// console.log("Average = " + average)

// Q:14 Find the largest number
// Check each element and keep track of the maximum value.
// var num = [
//     [1, 4, 7],
//     [2,5,8],
//     [3,6,9]
// ]
// var max=-Infinity;
// for(var i=0; i<num.length;i++){
//     for(var j=0; j<num[i].length;j++){
//         if(num[i][j]>max){
//             max=num[i][j];
//         }
//     }
// }
// console.log("The largets num = ",max)

// Q:15 Find the Smallest number
// Check each element and keep track of the minimum value.

var num = [
    [1, 4, 7],
    [2,5,8],
    [3,6,9]
]
var minimum=Infinity;
for(var i=0; i<num.length;i++){
    for(var j=0; j<num[i].length;j++){
        if(num[i][j]<minimum){
            minimum=num[i][j];
        }
    }
}
console.log("The Smallest num = ", minimum)