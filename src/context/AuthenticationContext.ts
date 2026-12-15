import { createContext } from 'react';
import { User } from '../types/User';

export type AuthenticationContextObject = {
    value: User;
    setValue: (newValue: User | undefined) => void;
};

// Shares the current authenticated user and its updater across the navigation tree.
export const AuthenticationContext = createContext<AuthenticationContextObject | null>(null);
