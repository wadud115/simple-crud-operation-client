"use client";

import {Envelope} from "@gravity-ui/icons";
import {Button, Input, Label, Modal, Surface, TextField} from "@heroui/react";

const AddUser = ({createUserAction})=> {
  return (
    <div>
    <Modal>
      <Button variant="secondary" > + Add new user</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              
              <Modal.Heading>Add user</Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-muted">
                Fill out the form below 
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">

                <form action={createUserAction} className="flex flex-col gap-4">
                  <TextField className="w-full" name="name" type="text" variant="secondary">
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>
                  <TextField className="w-full" name="email" type="email" variant="secondary">
                    <Label>Email</Label>
                    <Input placeholder="Enter your email" />
                  </TextField>
                  <TextField className="w-full" name="role" type="text" variant="secondary">
                    <Label>Role</Label>
                    <Input placeholder="Enter user role" />
                  </TextField>
                 
                 <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button  type="submit" >Add user</Button>
            </Modal.Footer>
                 
                </form>
              </Surface>
            </Modal.Body>
            
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
    </div>
  );
}

export default AddUser;