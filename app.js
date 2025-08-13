    // const heading = React.createElement('h1',{},"Hello world from react");
    // const root = ReactDOM.createRoot(document.getElementById('root'));
    // root.render(heading)

    const parent = React.createElement('div',{id:"parent"},[React.createElement('div',{id:"child"},
        [React.createElement('h1',{},"hello this is h1 tag"),React.createElement('h2',{},"this is h2 in div1")]
        ),
        React.createElement("div",{id:"child2"},
            React.createElement('h1',{},"this h1 is in div2")
        )
        ]
    )

    const root = ReactDOM.createRoot(document.getElementById("root"))
    root.render(parent)
