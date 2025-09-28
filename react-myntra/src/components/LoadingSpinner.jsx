import "bootstrap/dist/css/bootstrap.min.css";
const LoadingSpinner = () => {
  return (
    <div className="d-flex justify-content-center">
      <div
        className="spinner-grow text-warning"
        role="status"
        style={{ width: "100px", height: "100px", margin: "100px" }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
