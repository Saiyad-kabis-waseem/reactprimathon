// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Header from './Header'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <Header/>
//       <h1> React</h1>
//       <h1>welcome react app</h1>
//     </>
//   )
// }

// export default App
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:3000/users")
//       .then(res => res.json())
//       .then(data => {
//         setUsers(data);       // store data in state
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching:", err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <h2>Loading...</h2>;

//   return (
//     <div>
//       <h1>All Users</h1>

//       {users.length === 0 ? (
//         <p>No users found.</p>
//       ) : (
//         <ul>
//           {users.map((u) => (
//             <li key={u.id}>
//               {u.name} — {u.email}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default App;
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/users")   // your Node API URL
      .then(res => res.json())
      .then(result => setData(result))
      .catch(err => console.log("Fetch Error:", err));
  }, []);

  return (
    <div>
      <h1>Users:</h1>

      <ul>
        {data.map(user => (
          <li key={user.id}>
            {user.name} — {user.email}-{user.password}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

