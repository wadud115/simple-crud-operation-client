import { updateUser } from '@/lib/actions';
import { getUserById } from '@/lib/data';
import { Button, Input, Label, TextField } from '@heroui/react';
import React, { use } from 'react';

const UserEditPage = async ({params}) => {

    const {userId} = await params;

    const user = await getUserById(userId)
    console.log("get user" , user)


    const updateUserWrapper = async (formData)=>{
        'use server'
        return updateUser(userId, formData)

    }

    return (
        <div>

            <h2>editing user : {user?.name}</h2>


            <div className='w-1/2 mx-auto'>

             <form action={updateUserWrapper}  className="flex flex-col gap-4">
                              <TextField className="w-full" name="name" defaultValue={user?.name} type="text" variant="secondary">
                                <Label>Name</Label>
                                <Input placeholder="Enter your name" />
                              </TextField>
                              <TextField className="w-full" defaultValue={user?.email} name="email" type="email" variant="secondary">
                                <Label>Email</Label>
                                <Input placeholder="Enter your email" />
                              </TextField>
                              <TextField className="w-full" name="role" defaultValue={user.role} type="text" variant="secondary">
                                <Label>Role</Label>
                                <Input placeholder="Enter user role" />
                              </TextField>

                              <div className='flex gap-2'>

                                 <Button slot="close" variant="secondary">
                            Cancel
                          </Button>
                          <Button  type="submit" >update user</Button>
                     

                              </div>
                             
                             
                         
                             
                            </form>



            </div>
            
        </div>
    );
};

export default UserEditPage;