

// Vite-ready App.jsx
export default function App() {
  const pages = ['Home', 'About', 'Funding', 'Contact'];

  const services = [
    { title: 'Microfinance Lending', icon: '🏦', desc: 'Accessible capital solutions for underserved communities and individuals.' },
    { title: 'Women-led Enterprises', icon: '👥', desc: 'Dedicated financial support for women entrepreneurs and self-help groups.' },
    { title: 'SME Growth Capital', icon: '📈', desc: 'Working capital and expansion funding for small businesses.' },
    { title: 'Secure Investment Network', icon: '🛡️', desc: 'Transparent and secure investor partnerships for scalable impact.' }
  ];

  return <div className="min-h-screen bg-slate-900 text-white">Aurore Global Connect Website</div>;
}
