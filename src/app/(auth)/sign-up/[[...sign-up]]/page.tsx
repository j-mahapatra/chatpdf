import { SignUp } from '@clerk/nextjs';

export default function Page() {
  return (
    <div className='h-screen grid place-items-center bg-gradient-to-r from-indigo-300 to-purple-400'>
      <SignUp />
    </div>
  );
}
