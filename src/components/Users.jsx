import { Link } from "react-router-dom";
function Users() {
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

  return (
    <div className=" flex flex-col h-100 justify-around items-center">
      <p className="text-2xl text-emerald-900 underline font-semibold">
        The Users List
      </p>
      {users.map((user) => (
        <p className="text-2xl text-pink-800 font-semibold">
          <Link to={`/user/${user.id}`}>{user.id }. {user.name}</Link>
        </p>
      ))}
    </div>
  );
}

export default Users;
