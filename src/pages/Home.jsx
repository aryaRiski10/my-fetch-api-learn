import { useState, useEffect } from 'react'
import UserCard from '../components/UserCard'

export default function Home() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsers(data))
            .catch(error => console.error(error))
    }, [])

    return (
        <>
            <h1>My Fetch API</h1>

            <ul className="user-cards" style={{ padding: '24px' }}>
                {users.map((user, index) => (
                    <li className="user-card" key={index} style={{ listStyle: 'none', padding: '0' }}>
                        <UserCard key={user.id} user={user} />
                    </li>
                ))}
            </ul>
        </>
    )
}