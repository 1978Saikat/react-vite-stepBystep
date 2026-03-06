import { useState } from "react";

function ConditionalStyle() {
  const cardBox = {
    border: "1px solid red",
    width: "200px",
    margin: "5px",
    backgroundColor: "blue",
  };
  const [cardStyle, setCardStyle] = useState({ ...cardBox });

  const [textColor, setTextColor] = useState("black");

  const [grid, setGrid] = useState(true);

  const updateTheme = (bgColor, textColor) => {
    setCardStyle({ ...cardBox, backgroundColor: bgColor });
    setTextColor(textColor);
  };
  return (
    <div>
      <h1>Dynamic and Conditional Style</h1>

      <button onClick={() => updateTheme("black", "white")}>Gray Theme</button>
      <button onClick={() => updateTheme("blue", "red")}>Default Theme</button>

      <button onClick={() => setGrid(!grid)}>Grid View</button>

      <div style={{ display: grid?'flex':'block', flexWrap: "wrap" }}>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "100%" }}
            src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
            alt=""
          />
          <div style={{ padding: "5px", color: textColor }}>
            <h3>Anil Koushik</h3>
            <p>Softwear Engineer</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConditionalStyle;
