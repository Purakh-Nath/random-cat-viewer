import { useEffect, useState } from "react";

function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCat = () => {
    setLoading(true);

    fetch("https://api.freeapi.app/api/v1/public/cats/cat/random")
      .then((res) => res.json())
      .then((res) => {
        setCat(res?.data || null);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">

      <header className="px-6 py-4 border-b border-zinc-800">
        <h1 className="text-lg font-semibold">FreeAPI Cat Viewer</h1>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        {loading ? (
          <div className="text-zinc-400">Loading...</div>
        ) : (
          <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            
            <img
              src={cat?.image}
              alt={cat?.name}
              className="w-full h-64 object-cover rounded-lg"
            />

            <div className="mt-4">
              <h2 className="text-lg font-semibold">{cat?.name}</h2>

              <p className="text-sm text-zinc-400 mt-1">
                Origin: {cat?.origin}
              </p>

              <p className="text-sm text-zinc-500 mt-2 line-clamp-3">
                {cat?.description}
              </p>

              <p className="text-xs text-zinc-600 mt-3">
                Temperament: {cat?.temperament}
              </p>

              <p className="text-xs text-zinc-600 mt-2">
                Life span: {cat?.life_span} years
              </p>
            </div>

            <button
              onClick={fetchCat}
              className="mt-5 w-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg py-2 text-sm transition"
            >
              Get New Cat
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;