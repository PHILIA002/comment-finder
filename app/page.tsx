import SearchForm from "../components/SearchForm";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <SearchForm />
      </div>
    </main>
  );
}