
import { useEffect, useState } from "react";

function Home() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetch("http://localhost:3000/students")
            .then(res => res.json())
            .then(data => {
                console.log("Data from Front-end",data);
                setUsers(data);
            });

    }, []);

    

    return (
        <>
            <h1>All Registered Users</h1>

            {users.map((user) => (
                <div key={user._id}>
                    <h3>Name: {user.name}</h3>
                    <p>Email: {user.email}</p>
                    <hr />
                </div>
            ))}
        </>
    );
}

export default Home;
