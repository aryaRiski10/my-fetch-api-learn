import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

export default function Detail() {
    const { id } = useParams()
    const [user, setUser] = useState(null)

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => res.json())
            .then(data => setUser(data))
            .catch(error => console.error(error))
    }, [id]);

    if (!user) return <p> Loading data ....</p>

    return (
        <div className="user-detail">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
        </div>
    )
}