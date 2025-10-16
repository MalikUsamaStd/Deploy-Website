import "./Loading.css";

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-element">
        <div className="spinner"></div>
        <h1>Your Page Is Loading, Please Wait...</h1>
      </div>
    </div>
  );
};

export default Loading;
