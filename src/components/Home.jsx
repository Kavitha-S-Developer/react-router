import scenic from "../assets/scenic.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="text-center m-5 flex flex-row items-center justify-center gap-5">
        <h1 className="text-3xl font-semibold text-gray-800">
          {" "}
          Hi Folks, Welcome to React Router !
        </h1>
        <img
          src={scenic}
          alt="Nature Scenic Picture"
          className="welcome-img  rounded-2xl"
        />
      </div>
      <div className="flex justify-around items-center h-25">
        <button className="bg-emerald-700 px-7 py-3 rounded-2xl font-semibold text-xl text-white">
          <Link to="/about">About</Link>
        </button>
        <button className="bg-emerald-700 px-7 py-3 rounded-2xl font-semibold text-xl text-white">
          <Link to="/users">User</Link>
        </button>
      </div>
    </>
  );
}

export default Home;
