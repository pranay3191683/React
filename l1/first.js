// create element through js

// const heading = document.createElement("h1");
// heading.innerText = "Hello World";
// heading.style.color = "red";
// heading.style.backgroundColor = "blue";
// heading.style.fontSize = "30px";

// const root = document.getElementById("root");
// root.append(heading);

// const heading2 = document.createElement("h2");
// heading2.innerText = "Hello World";
// heading2.style.color = "green";
// heading2.style.backgroundColor = "yellow";
// heading2.style.fontSize = "20px";

// root.append(heading2);

// react: object
// reactDom: object

const react = {
    createElement: function (tag, property, children) {
        const ele = document.createElement(tag);

        if(typeof children === "object"){
            for(let i = 0; i < children.length; i++){
                ele.append(children[i]);
            }
        }
        else {
            ele.innerText = children;
        }

        for (let key in property) {
            ele.style[key] = property[key];
        }

        return ele;
    }
}

const ReactDom = {
    render: function (ele, root) {
        root.append(ele);
    }
}

const heading = react.createElement("h1", {fontSize:"30px", backgroundColor: "blue", color: "red"}, "Hello World");

const heading2 = react.createElement("h2", {fontSize: "20px", backgroundColor: "yellow", color: "pink"}, "Hello World");

// unordered list
// HTML
// CSS
// JS

const LI1 = react.createElement("li", {color: "orange"}, "HTML");
const LI = react.createElement("li", {color: "green"}, "CSS");
const LI2 = react.createElement("li", {color: "blue"}, "JS");

const UL = react.createElement("ul", null, [LI1, LI, LI2]);




const root = document.getElementById("root");
ReactDom.render(heading, root);
ReactDom.render(heading2, root);
ReactDom.render(UL, root);


