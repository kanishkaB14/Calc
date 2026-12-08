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