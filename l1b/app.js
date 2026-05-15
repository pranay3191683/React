const ele = React.createElement("h1",{id:"first", className:"Pankaj", style:{backgroundColor:"blue", color:"grey", fontSize:"30px"}},"Hello World");
const ele2 = React.createElement("h2",{id:"first", className:"Pankaj", style:{backgroundColor:"pink", color:"green", fontSize:"60px"}},"Welcome to React JS");

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(ele);
// root.render(ele2);

// CDN = content delivery network

// JSX = JavaScript XML = HTML + JavaScript = React.createElement() + JavaScript


const div1 = React.createElement("div", {}, [ele, ele2]);
root.render(div1);
