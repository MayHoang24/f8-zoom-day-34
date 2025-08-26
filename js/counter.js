// const app = (
//     <>
//         <div className="counter">
//             <h1 className="counter__heading">Counter: 0</h1>
//             <div className="counter__btn--wrap">
//                 <button className="counter__btn counter__btn--tru">Trừ</button>
//                 <button className="counter__btn counter__btn--reset">
//                     Reset
//                 </button>
//                 <button className="counter__btn counter__btn--cong">
//                     Cộng
//                 </button>
//             </div>
//         </div>
//     </>
// );

// const root = ReactDOM.createRoot(document.querySelector("#root"));
// root.render(app);

function Counter() {
    const [count, setCount] = React.useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleDecrement = () => {
        setCount(count - 1);
    };

    const handleReset = () => {
        setCount(0);
    };

    return (
        <div className="counter">
            <h1 className="counter__heading">Counter: {count}</h1>
            <div className="counter__btn--wrap">
                <button
                    onClick={handleDecrement}
                    className="counter__btn counter__btn--tru"
                >
                    Trừ
                </button>
                <button
                    onClick={handleReset}
                    className="counter__btn counter__btn--reset"
                >
                    Reset
                </button>
                <button
                    onClick={handleIncrement}
                    className="counter__btn counter__btn--cong"
                >
                    Cộng
                </button>
            </div>
        </div>
    );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Counter />);
