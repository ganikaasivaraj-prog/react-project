import { useState } from 'react';
import StudentCard from '../components/StudentCard';

 function App(){
  const [count,setCount]=useState(0);
  return(
    <div className="app">
      <StudentCard />
      <h2>Total Clicks: {count}</h2>
      <button onClick={()=> setCount(count+1)}>Click Me</button>
    </div>
  );
 }
 export default App;