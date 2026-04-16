import { Link } from 'react-router-dom'

export default function UserCard({ user }) {
    return (
        <div className="user-card" style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
            <h4>{user.name}</h4>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <Link to={`/users/${user.id}`}>View Details</Link>
        </div>
    )
}