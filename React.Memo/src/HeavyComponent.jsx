import React from 'react';

function HeavyComponent(){
    console.log("Heavy Component rendered");

    // Simulate expensive computation
    const heavyCalculation = () => {
        let total = 0;
        for (let i=0; i<50000000; i++){
            total+= i;

        }
        return total;
    };

    const result =heavyCalculation();

    const items = Array.from({length: 1000}, (_,i) => `Item${i+1}`);

    return (
        <div style={{ padding: "20px", background: "#eee", marginTop: "20px"}}>
            <h2>Heavy UI Section</h2>
            <p>Heavy calculation result: {result}</p>
           
            <ul>
                {items.map((item)=>(
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default React.memo(HeavyComponent);