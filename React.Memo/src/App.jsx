import { useState, lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import("./HeavyComponent"));

function App () {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter:{count}</h1>

      <button onClick={()=> setCount(count+1)} style={{ border:"1px Solid black"}}>Increament Counter</button>

      <Suspense fallback={<p>Loading Heavy Componet...</p>}> 

        <HeavyComponent/>
      </Suspense>
    </div>
  )

}


export default App;
