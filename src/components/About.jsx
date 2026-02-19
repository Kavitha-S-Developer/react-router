
import router from "../assets/router-img.png";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <p className="text-pink-800 text-2xl mt-7 text-center font-semibold">
        This is an application to understand the concept of routing and it's
        necessity.
      </p>

      <div className="text-xl flex  mt-28 items-center justify-around  ">
        <img src={router} alt="" className="router" />
        <div>
          <p>
            React Router is a library that provides routing capabilities for
            React applications.
          </p>
          <p>Routing means handling navigation between different views.</p>

          <p className="mt-5 text-pink-600 font-semibold">
            {" "}
            It enables you to:
          </p>
          <div className="flex flex-col items-center ">
            <p>*Create multiple pages in your single-page application</p>
            <p>*Handle URL parameters and query strings</p>
            <p>*Manage browser history and navigation</p>
            <p>*Create nested routes and layouts</p>
            <p>*Implement protected routes for authentication</p>
          </div>
        </div>
      </div>
      <div className="text-center mt-7">
        {" "}
        <button className="bg-emerald-700 px-7 py-3 rounded-2xl font-semibold text-xl text-white">
          <Link to="/">Home</Link>
        </button>
      </div>
    </>
  );
}

export default About;
