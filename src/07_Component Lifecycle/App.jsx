import React, { useState, useEffect } from 'react';
 
const Thoughtoftheday = ()=> {
  const [visible, setVisible] = useState(true);
  
  useEffect(() => {
    console.log('ComponentWillMount:Thoughtoftheday will mount');
    //console.log('ComponentDidMount:Thoughtoftheday mounted');
  }, []);
  useEffect(() => {
    console.log('ComponentDidMount:Thoughtoftheday mounted');
    return () => {
      console.log('ComponentWillUnMount:Thoughtoftheday will unmount');
    };
  }, []);
 
  useEffect(() => {
    console.log('ComponentDidUpdate:Thoughtoftheday updated');
  });
 /* useEffect(() => {
    console.log('ComponentWillMount:Thoughtoftheday will mount');
  });*/
 
  /*const fetchThought = () => {
    // Mock fetching a thought of the day
    const thoughts = [
      "The only way to do great work is to love what you do. – Steve Jobs"
    ];
    const randomThought = thoughts[Math.floor(Math.random() * thoughts.length)];
    setThought(randomThought);
  };*/
 
  const handleDivClick = () => {
    console.log('Removing <div>');
    setVisible(false);
  };
 
  if (!visible) {
    return null;
}
  return (
    <div onClick={handleDivClick}>
      <p>The only way to do great work is to love what you do. – Steve Jobs</p>
    </div>
  );
};
const App = () =>{
  return(
    <div>
      <h1>Thought of the Day</h1>
       <Thoughtoftheday/>
    </div>
  )
}
 
export default App;