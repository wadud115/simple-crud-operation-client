import { getUserById } from '@/lib/data';

const UserDetails = async ({ params }) => {
  const { userId } = await params;

  const user = await getUserById(userId);

  return (
    <div>
      <h2>Name: {user.name}</h2>
    </div>
  );
};

export default UserDetails;
