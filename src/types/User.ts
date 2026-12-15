// Defines the user fields stored after login and shared through authentication context.
export interface User {
    name: {
        first: string;
        last: string;
    };
    email: string;
    id: string;
    mobile: string;
}
