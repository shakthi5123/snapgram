import { INewUser } from '@/types';
import { requestFormReset } from 'react-dom';
import { account } from './config';d
import { ID } from 'appwrite';

export async function createUserAccount(user: INewUser) {
    try {
        const newAccount = await account.create (
            ID.unique(),
            user.email,
            user.password,
            user.name,
        )

        return newAccount
    } catch (error) {
        console.error('Error creating user account:', error);
        return error;
    }
}