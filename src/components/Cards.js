import Card from "./Card";

function Cards(props){

    let cardsArray = props.tours;
    let removeTours = props.removeTours;

    return (
        <div className="flex justify-center max-w-[1300px] flex-wrap">
            {cardsArray.map((card, index) => (
                <Card key={index} citydetails={card} removeTours={removeTours} />
            ))}
        </div>
    );
}

export default Cards;
