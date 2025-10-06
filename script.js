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

// var num = [
//     [1, 4, 7],
//     [2,5,8],
//     [3,6,9]
// ]
// var minimum=Infinity;
// for(var i=0; i<num.length;i++){
//     for(var j=0; j<num[i].length;j++){
//         if(num[i][j]<minimum){
//             minimum=num[i][j];
//         }
//     }
// }
// console.log("The Smallest num = ", minimum)

// Q:16 Count even numbers
// Check each element and increase the counter if it’s even.
// var num=[2,5,8,11,15,17,20]
// var evenNumber=0;
// for(var i=0; i<num.length;i++){
//     if(num[i]%2==0){
//         evenNumber++;
//     }
// }
// console.log("Total even numbers are : ",evenNumber)

// Q:17Count odd numbers
// Similar to above, but count odd numbers.
// var num=[2,5,8,11,15,17,20,21]
// var oddNumber=0;
// for(var i=0; i<num.length;i++){
//     if(num[i]%2!==0){
//         oddNumber++;
//     }
// }
// console.log("Total Odd NUmber Are : ",oddNumber)

// Q:18 Replace negatives with 0
// If an element is less than 0, change it to 0. Print the updated array.
// var num=[-3,1,-2,2,-1,3,4,5,-7,-8]
// for(var i=0; i<num.length;i++){
//     if(num[i]<0){
//        num[i]=0;
//     }
// }
// console.log("Updated Array : ",num)

// Q:19 Count numbers divisible by 5
// Check if element % 5 == 0, then count it.
// var num=[1,2,3,5,10,9,15,21,20,35,25]
// var count=[];
// for(var i=0;i<num.length;i++){
//     if(num[i]%5==0){
//         count++
//     }
// }
// console.log("There are "+count+" numbers in this array")

// Q:21 Print the sum of each row
// Add all elements in each row separately and print the result per row.
// Example:
// Row 1 sum = 6
// Row 2 sum = 15
// Row 3 sum = 24
// var num = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// for (var i = 0; i < num.length; i++) {
//     var rowsum = 0;
//     for (var j = 0; j < num[i].length; j++) {
//         rowsum += num[i][j];
//     }
//     console.log("Row "+ (i+1) + " sum = "+ rowsum)
// }

// Q:22 Print the sum of each column
// Add elements column by column and print results.
// Example:
// Column 1 sum = 12
// Column 2 sum = 15
// Column 3 sum = 18
// var num = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// var colCount = num[0].length;
// for (var col = 0; col < colCount; col++) {
//     var colsum = 0;
//     for (var row = 0; row < num.length; row++) {
//         colsum += num[row][col]
//     }
//     console.log("Column " + (col + 1) + "sum= " + colsum)
// }

// Q:23  Find the row with the largest sum
// Calculate sum of each row and print which row has the highest total.
// var num = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// var maxsum=0;
// var maxRowIndex=0;

// for(var i=0;i<num.length;i++){
//    var rowsum=0;
//     for(var j=0;j<num[i].length;j++){
//       rowsum+=num[i][j];
//     }
//         if(rowsum> maxsum || i===0){
//         maxsum=rowsum
//         maxRowIndex=i;
//     }
// }
// console.log("Row "+ (maxRowIndex+1)+ " has the largest sum = "+ maxsum);

// Q:24Find the column with the smallest sum
// Calculate sum of each column and find which column is smallest.
// var num = [
//     [4,2,7],
//     [1,5,3],
//     [6,0,8]
// ]
// var columnCount=num[0].length;
// var minSum=0;
// var minColIndex=0;
// for(var col=0; col<columnCount;col++){
//     var colSum=0;
//      for(var row=0;row<num.length;row++){
//         colSum+=num[col][row];
//      }
//      if(col===0 || colSum<minSum){
//         minSum=colSum;
//         minColIndex=col;
//      }
// }
// console.log("col "+(minColIndex+1)+" Has the smallest sum = "+minSum)

// Q:25  Swap first and last rows
// Exchange the first row with the last row of the array
// var num=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// var firstRow=0;
// var lastRow=num.length-1;
// for(var i=0;i<num[0].length;i++){
//     var swap=num[firstRow][i];
//     num[firstRow][i]=num[lastRow][i];
//     num[lastRow][i]=swap;
// }
// console.log("Number in array after swapping the first and last row");
// for(var i=0; i<num.length;i++){
//     console.log(num[i])
// }

// Q:26  Swap first and last columns
// Exchange the first column with the last column of the array.

// var num=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// var row=num.length;
// for(var i=0;i<row;i++){
//     var swap=num[i][0];
//     num[i][0]=num[i][num[i].length-1];
//     num[i][num[i].length-1]=swap;
// }
// console.log(num)

// Q:27 Transpose a matrix
// Flip the matrix: rows become columns.
// Example:
// 1 2 3   1 4 7
// 4 5 6 → 2 5 8
// 7 8 9   3 6 9

// var num = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// var Transpose = [];
// for (var i = 0; i < num[0].length; i++) {
//     Transpose[i] = [];
//     for (var j = 0; j < num.length; j++) {
//         Transpose[i][j] = num[j][i]
//     }
// }
// for (var i = 0; i < Transpose.length; i++) {
//     console.log(Transpose[i].join(" "));
// }

// Q:28 Print diagonal elements
// Print elements where row index = column index.
// Example: 1, 5, 9 from the above matrix

// var num=[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// for(var i=0; i<num.length;i++){
//     console.log(num[i][i])
// }

// Q:29  Find the sum of diagonal elements
// Add the numbers on the diagonal (like 1+5+9).

// var num = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//     sum = sum + num[i][i]
// }
// console.log(sum)

// Q:30 Print border elements
// Print only first row, last row, first column, and last column.
// Example (for 3×3):
// 1 2 3
// 4   6
// 7 8 9

var num = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
for (var i = 0; i < num.length; i++) {
   var row = "";
    for (var j = 0; j < num[0].length; j++) {
        if (i === 0 || i === num.length - 1 || j === 0 || j === num[0].length - 1) {
            row += num[i][j] + " ";
        } else {
            row += "  ";
        }
    }

console.log(row)
}