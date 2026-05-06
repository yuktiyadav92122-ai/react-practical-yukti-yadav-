//question2:create a react application demonstarting the use of context api.
//requirements:create a context,provide data from parent component and consume the data in the nested child component.


import React, { createContext, useContext } from "react";


const MyContext = createContext();


function App() {
  return (
    <MyContext.Provider value={{ name: "John", age: 25 }}>
      <div>
        <h2>Context api</h2>
        <Parent />
      </div>
    </MyContext.Provider>
  );
}


function Parent() {
  return (
    <div>
      <h3>Parent Component</h3>
      <Child />
    </div>
  );
}


function Child() {
  const data = useContext(MyContext);

  return (
    <div>
      <h4>Child Component</h4>
      <p>Hello {data.name}</p>
      <p>Age: {data.age}</p>
    </div>
  );
}

export default App;
