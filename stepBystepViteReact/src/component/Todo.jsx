function Todo() {

    const name = "Todo List";
    const userObj = {
        name: "John",
        email: "john@gmail.com",
        age: 30
    }
    const userArr = ["Saikat", "Sima", "Srija"];
    const path = "https://cdn.royalcanin-weshare-online.io/HiJiPmYBaxEApS7LmAfe/v1/ed7a-how-to-buy-a-puppy-article-dog";
    let x = 20;
    let y = 30;
    function fruit() {
        return "Apple";
    }
    function sum(a, b) {
        return a + b;
    }
    function operation(a, b, oprt) {
        if (oprt == "+") {
            return a + b;
        }
        else if (oprt == "-") {
            return a - b;
        }
        else if (oprt == "*") {
            return a * b;
        }
        else if (oprt == "%") {
            return a % b;
        }
        else if (oprt == "/") {
            return a / b;
        }else {
            return "Invalid Operator";
        }
    }
    // onClick Function
    function callFunction() {
        alert("Click Function");
    }
    // OnClick Arrow Function
    const arrowFunction = () => {
        alert ("Apple")
    }
    // OnClick Dynamick Function
    const dymiFunction = (fName) => {
        alert(fName)
    }
    return (
        <div>
            <h2>{name}</h2>
            <h2>{x + y}</h2>
            <h2>{fruit()}</h2>
            <h2>{sum(10, 30)}</h2>
            <h2>{operation(80, 10, "/")}</h2>
            <h2>{userObj.email}</h2>
            <h2>{userArr[2] + " Ghosh"}</h2>
            {/* <input type="text" value={name} id={name} /> */}
            <br/>
            <img src={path} alt="" />
            <br />
            <button onClick={callFunction}>Click Me</button>
            <br />
            <button onClick={arrowFunction}>Arrow Function</button>
            <br />
            <button onClick={()=>dymiFunction("Apple")}>Apple</button>
            <button onClick={()=>dymiFunction("Banana")}>Banana</button>
        </div>
    );
}

export default Todo