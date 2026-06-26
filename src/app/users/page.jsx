import AddUser from '@/components/AddUser';
import UserTable from '@/components/userTable';
import { createUser, deleteUser } from '@/lib/actions';
import { getUsers } from '@/lib/data';
import React from 'react';

const UsersPage = async() => {

    const users = await getUsers();

    return (
        <div>
            user page : {users.length};

            <AddUser createUserAction = {createUser}></AddUser>

            <UserTable users = {users} deleteUserAction = {deleteUser}></UserTable>

            
            
        </div>
    );
};

export default UsersPage ;