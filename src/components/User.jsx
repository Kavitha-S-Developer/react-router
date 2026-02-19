import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function User() {
  const users = [
    {
      id: 1,
      name: "Kavitha",
      email: "kavitha2401@gmail.com",
      description: "MERN Stack Developer",
      experience: "3+ Years",
    },
    {
      id: 2,
      name: "Sunanda",
      email: "sunanda123@gmail.com",
      description: "Assistant Professor",
      experience: "4+ Years",
    },
    {
      id: 3,
      name: "Sangeetha",
      email: "sangeetha123@gmail.com",
      description: " Content-Creator",
      experience: "3+ Years",
    },
    {
      id: 4,
      name: "Pramila",
      email: "pramila123@gmail.com",
      description: "Back-End Developer",
      experience: "11+ Years",
    },
  ];

  const { id } = useParams();

  const matchUser = users.find((item) => item.id.toString() == id);

  console.log(matchUser);

  return (
    <>
      <div className="flex flex-col h-100 justify-around items-center">
        <p className="text-3xl font-semibold text-emerald-800 text-center mt-6 underline">
          Details of {matchUser.name}
        </p>

        <div
          key={id}
          className=" border-2  w-fit p-9   rounded rounded-5 bg-emerald-100"
        >
          <div className="ms-7 ">
            <p key={id} className=" text-3xl  font-bold text-blue-950">
              Id :<span className="text-blue-950"> {id}</span>
            </p>
            <h1 className="text-2xl font-semibold text-gray-700">
              Name : <span className="text-indigo-950"> {matchUser.name}</span>
            </h1>
            <h1 className="text-2xl font-semibold text-gray-700">
              Mail id :{" "}
              <span className="text-indigo-950"> {matchUser.email}</span>
            </h1>
            <h1 className="text-2xl font-semibold text-gray-700">
              {" "}
              Description :
              <span className="text-indigo-950"> {matchUser.description}</span>
            </h1>
            <h2 className="text-2xl font-semibold text-gray-700">
              {" "}
              Experience :{" "}
              <span className="text-indigo-950">{matchUser.experience}</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="text-center mt-7">
        <button className="bg-emerald-700 px-7 py-3 rounded-2xl font-semibold text-xl text-white">
          <Link to="/users">Go Back</Link>
        </button>
      </div>
    </>
  );
}

export default User;
