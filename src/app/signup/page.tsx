
import SignUpForm from '@/components/SignUpForm';
import Layout from '@/components/Layout';

const SignUpPage = () => {
  return (
    <Layout>
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
        <SignUpForm />
      </div>
    </Layout>
  );
};

export default SignUpPage;
