
import SignInForm from '@/components/SignInForm';
import Layout from '@/components/Layout';

const SignInPage = () => {
  return (
    <Layout>
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">Sign In</h1>
        <SignInForm />
      </div>
    </Layout>
  );
};

export default SignInPage;
