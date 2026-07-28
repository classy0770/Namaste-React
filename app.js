    // const heading = React.createElement('h1',{},"Hello world from react");
    // const root = ReactDOM.createRoot(document.getElementById('root'));
    // root.render(heading)

// const { createElement } = require("react")


    // const parent = React.createElement('div',{id:"parent"},[React.createElement('div',{id:"child"},
    //     [React.createElement('h1',{},"hello this is h1 tag"),React.createElement('h2',{},"this is h2 in div1")]
    //     ),
    //     React.createElement("div",{id:"child2"},
    //         React.createElement('h1',{},"this h1 is in div2")
    //     )
    //     ]
    // )

    // const parent = React.createElement('div',{id:"parent"},
    //     React.createElement("div",{id:"child"},
    //         React.createElement('h1',{id:"child2"},"Hello World")))

    // const root = ReactDOM.createRoot(document.getElementById("root"))
    // root.render(parent)
    // console.log(parent)
    // const heading = React.createElement('h1',{},"Hello world from react")
    // const root = ReactDOM.createRoot(document.getElementById("root"));
    // root.render(heading) 



    // const parent = React.createElement("div",{},[React.createElement("h1",{},"this is the h1 tag")]);
    // const root = ReactDOM.createRoot(document.getElementById("root"));
    // root.render(parent)

import React from 'react';
import ReactDOM from 'react-dom/client'

    // const parent = React.createElement('div',{id :"parent",key:1},
    //     [React.createElement('h1',{key:2},"Below two childrens"),
    //     React.createElement('div',{id : "child1",key:3},React.createElement('div',{id : "child2",key:4},React.createElement('h1',{key:5},"this is the inner child 2")))
    // ]);

    const TitleComponent = ()=>{
        return (
            <div>
                <h1>This is title component</h1>
            </div>
        )
    }

    const heading2 = (
        <h2>This  is the heading 2 element</h2>
    )

    const HeadingComponent = ()=>{
        return (
            <div>
                <TitleComponent/>
                
                {heading2}
                <div>
                    <h1>This is from React Heading Component</h1>
                </div>
            </div>
        )
    }

    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<HeadingComponent/>)