# Ex.06 Design of a Standard Calculator
## Date: 29/11/2026
## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
dharsh.html
```
<html>
<head>
    <title>Calculator</title>
    <script src="dharsh.js"></script>
    <link href="dharsh.css" rel="stylesheet">
</head>
<body>
    <h1> KANISHKA B </h1> 
    <h2> 26010203 </h2>
    <div class="calculator">
        <input type="text" id="t1" disabled>
        <br><br>
        <button onclick="AppendNumber('1')">1</button>
        <button onclick="AppendNumber('2')">2</button>
        <button onclick="AppendNumber('3')">3</button>
        <button onclick="AC()">AC</button>
        <br><br>
        <button onclick="AppendNumber('4')">4</button>
        <button onclick="AppendNumber('5')">5</button>
        <button onclick="AppendNumber('6')">6</button>
        <button onclick="AppendOperator('*')">X</button>
        <br><br>
        <button onclick="AppendNumber('7')">7</button>
        <button onclick="AppendNumber('8')">8</button>
        <button onclick="AppendNumber('9')">9</button>
        <button onclick="AppendOperator('/')">/</button>
        <br><br>
        <button onclick="AppendNumber('0')">0</button>
        <button onclick="AppendOperator('+')">+</button>
        <button onclick="AppendOperator('-')">-</button>
        <button onclick="result()">=</button>
    </div>
</body>
</html>
```
dharsh.css
```
body
{
    margin: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgb(187, 0, 255);;
}
.calculator
{
    border: solid rgb(0, 0, 255);
    border-width: 10px;
    border-radius: 25px;
    padding: 35px;
    width: 220px;
    text-align: center;
    background-color: rgb(242, 128, 13);
}
input
{
    width: 210px;
    height: 40px;
    font-size: 22px;
    text-align: right;
    border-radius: 8px;
    border: none;
    background-color: white;
}
button
{
    width: 45px;
    height: 40px;
    border-radius: 10px;
    background-color: rgb(8, 139, 233);
    color: rgb(245, 7, 7);
    border: none;
    font-size: 16px;
}
button:hover
{
    background-color: rgb(212, 13, 89) ;
}
```
dharsh.js
```
function AppendNumber(x)
{
    document.getElementById('t1').value+=x;
}
function AppendOperator(y)
{
    document.getElementById('t1').value+=y;
}
function AC()
{
    document.getElementById('t1').value="";
}
function result()
{
    var expr=document.getElementById('t1').value;
    document.getElementById('t1').value=eval(expr);
}
```

## OUTPUT:
![alt text](<Screenshot 2026-12-08 195558.png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
