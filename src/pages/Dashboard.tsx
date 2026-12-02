import { useApi } from "../api/useApi";

interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

interface UsersResponse {
    users: User[];
}

function Dashboard() {
    const { data, loading, error } =
        useApi<UsersResponse>("/auth/users");

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Dashboard</h1>
            <h2>Users</h2>

            {data?.users.map((user) => (
                <div key={user.id}>
                    <h3>{user.firstName} {user.lastName}</h3>
                    <p>{user.email}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Dashboard;
