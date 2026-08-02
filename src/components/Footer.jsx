export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center">

      <h2 className="text-xl font-bold text-blue-400">
        MANASWITHA PALIVELA
      </h2>

      <p className="text-slate-400 mt-3">
        Software Engineer • Java • Spring Boot • React • Node.js
      </p>

      <p className="text-slate-500 mt-6 text-sm">
        © {new Date().getFullYear()} Manaswitha Palivela.
        All Rights Reserved.
      </p>

    </footer>
  );
}