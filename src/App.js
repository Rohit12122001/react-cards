import { useState } from "react";
import Cards from "./components/Cards"
import data from "./data";

function App() {
  const [tours, setTours] = useState(data); 

  function removeTours(id){
    const newTours = tours.filter(tours => tours.id != id);
    setTours(newTours);
  }

  if(tours.length === 0){
    return (
      <div className="flex flex-col justify-center items-center font-poppins">
        <div className="refresh">
          No Tours left
        </div>
        <button onClick={()=>{setTours(data)}} className="w-fit mx-auto text-center p-[5px] border border-solid border-[black] rounded-[4px] mt-[8px]">Refresh</button>
      </div>
    )
  }

  return (
    <div className="flex flex-col justify-center items-center font-poppins">
      <div>
        <h2 className="w-fit mx-auto text-center text-5xl leading-[1.5] m-[6vh] pt-[1vh] pb-[1vh] pr-[5vw] pl-[5vw] rounded-[20px] border-[6px] border-dashed border-[#0111a0] font-bold">Plan With Love</h2>
      </div>
      <Cards tours={tours} removeTours={removeTours}></Cards>
    </div>
  );
}

export default App;
