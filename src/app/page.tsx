import Header from '@/components/Header';
import FdCalculator from '@/components/FdCalculator';
import AiAdvisor from '@/components/AiAdvisor';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <FdCalculator />
          </div>
          <div className="lg:col-span-1">
            <AiAdvisor />
          </div>
        </div>
      </main>
    </div>
  );
}
