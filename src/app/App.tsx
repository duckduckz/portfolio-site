import { assets } from '@/lib/assets';

import './App.css';

function App() {
    return (
        <main className="app">
            <section className="app-introduction">
                <h1>Yaya Zhang</h1>

                <h2>Junior Full-Stack Engineer</h2>

                <p>Personal portfolio website.</p>

                <img
                    className="app-illustration"
                    src={assets.illustrations.heroDeveloper}
                    alt="Developer wearing glasses and working on a laptop with two cats"
                    width={1600}
                    height={1200}
                    fetchPriority="high"
                />
            </section>
        </main>
    );
}

export default App;
