import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery } from '@tanstack/react-query';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
});

type FormData = z.infer<typeof schema>;

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { data: helloData, isPending } = useQuery({
    queryKey: ['hello'],
    queryFn: () => new Promise<string>((resolve) => setTimeout(() => resolve('React Query is Working!'), 1000)),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert('Form submitted! Check console for data.');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800 rounded-xl shadow-xl overflow-hidden p-8 border border-slate-700">
        <h1 className="text-3xl font-bold text-center text-white mb-2">React Template</h1>
        <p className="text-slate-400 text-center mb-8 text-sm">Vite + React Router + React Query + Tailwind + Zod + RHF</p>
        
        <div className="bg-slate-700/50 rounded-lg p-4 mb-8 text-center border border-slate-600">
          <p className="text-indigo-400 font-medium">
            {isPending ? 'Loading query...' : helloData}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="sample-form">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">
              Name
            </label>
            <input
              id="name"
              {...register('name')}
              className="w-full rounded-md border border-slate-600 bg-slate-700/50 px-3 py-2 text-white placeholder-slate-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm outline-none transition-colors"
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className="w-full rounded-md border border-slate-600 bg-slate-700/50 px-3 py-2 text-white placeholder-slate-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm outline-none transition-colors"
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
