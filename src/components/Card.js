import { useState } from "react";

function Card(props){
    const id = props.citydetails.id
    const imgSrc = props.citydetails.image;
    const cityName = props.citydetails.name;
    const tourPrice = props.citydetails.price;
    const cityDesc = props.citydetails.info;

    const removeTours = props.removeTours;

    const charLimit = 200;

    const [isExpanded, setIsExpanded] = useState(false);

    const toggleReadMore = () =>{
        setIsExpanded(prev => !prev);
    }

    const renderDesc = () =>{
        if(cityDesc.length <= charLimit){
            return cityDesc;
        }
        if(isExpanded){
            return (
                <> 
                    {cityDesc}
                    <span onClick={toggleReadMore} className="text-[#12b0e8] cursor-pointer ml-[5px]">
                        Show less
                    </span>
                </>
            )
        }
        else{
            return (
                <> 
                    {cityDesc.substring(0, charLimit)}...
                    <span onClick={toggleReadMore} className="text-[#12b0e8] cursor-pointer ml-[5px]">
                        Show More
                    </span>
                </>
            )
        }
    }

    return (
        <div className="card flex flex-col w-[400px] m-[1rem] p-[1rem] shadow-[0px_3px_8px_rgba(0,0,0,0.24)] rounded-[10px]">
            <img src={imgSrc} alt={cityName} className="w-[380px] aspect-square object-cover"></img>
            <div className="tour-details m-[20px_5px]">
                <h4 className="tour-price text-[1.3rem] text-[#1faa59] font-bold">₹ {tourPrice}</h4>
                <h4 className="city-name text-[1.5rem] font-bold">{cityName}</h4>
                <div className="city-desc">
                    {renderDesc()}
                </div>
            </div>
            <button onClick={() => removeTours(id)} className="w-fit mx-auto  p-[10px_80px] bg-[#b4161b21] rounded-[10px] mt-[18px] border-[1px] border-solid border-[#b4161b] font-bold hover:bg-[red] hover:text-[#fff] hover:duration-[.2s] hover:transition-[all]">Not Interested</button>
        </div>
    )
}

export default Card;