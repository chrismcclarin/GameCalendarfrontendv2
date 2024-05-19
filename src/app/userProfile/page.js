'use client';

import { useUser as Auth } from '@auth0/nextjs-auth0/client';

function profile(){
    const { user, error, isLoading } = Auth();

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>{error.message}</div>;

    return (
        user && (
            <div>
                <img src={user.picture} alt={user.name} />
                <h2>{user.name}</h2>
                <p>{user.email}</p>
            </div>
        )
    );
}

export default profile;