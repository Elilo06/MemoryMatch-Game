

function Card({ item, handleSelectedCards, toggled, stopflip }) {
    return (
        <div className={`item ${item.matched ? 'matched-hidden' : ''}`}>
            <div className={toggled ? "toggled" : ""}>
                <img className="face" src={item.img} alt="face" />
                <div
                    className="back"
                    onClick={() => !stopflip && handleSelectedCards(item)}
                >
                    {" "}
                </div>
            </div>
        </div>
    );
}

export default Card;