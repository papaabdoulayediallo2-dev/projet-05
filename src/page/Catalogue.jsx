import { useState } from "react";

const initialArticles = [
  {
    id: 1,
    category: "INFORMATIQUE",
    name: "Ordinateur Portable Pro 14",
    price: "450 000 FCFA",
    description:
      "Processeur rapide, 16 Go de RAM et SSD 512 Go. Idéal pour le développement.",
  },
  {
    id: 2,
    category: "PÉRIPHÉRIQUES",
    name: "Écran IPS 27 pouces",
    price: "135 000 FCFA",
    description:
      "Écran 27 pouces avec résolution QHD et couleurs fidèles.",
  },
  {
    id: 3,
    category: "ACCESSOIRES",
    name: "Clavier Mécanique Sans Fil",
    price: "45 000 FCFA",
    description:
      "Clavier mécanique compact avec connexion sans fil.",
  },
];

const categories = ["Informatique", "Périphériques", "Accessoires"];

export default function Catalogue() {
  const [articles, setArticles] = useState(initialArticles);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "Informatique",
    price: "",
    description: "",
  });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function addArticle(event) {
    event.preventDefault();
    const price = Number(form.price);

    setArticles((current) => [
      ...current,
      {
        id: Date.now(),
        category: form.category.toUpperCase(),
        name: form.name,
        price: `${price.toLocaleString("fr-FR")} FCFA`,
        description: form.description,
      },
    ]);
    setForm({
      name: "",
      category: "Informatique",
      price: "",
      description: "",
    });
    setShowForm(false);
  }

  if (selectedArticle) {
    return (
      <section className="mx-auto max-w-[750px] px-4 pb-16 pt-6">
        <article className="mx-auto max-w-[500px] rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm">
          <span className="text-[10px] font-semibold tracking-wide text-[#10b981]">
            {selectedArticle.category}
          </span>
          <h1 className="mt-2 text-[23px] font-bold text-slate-900">
            {selectedArticle.name}
          </h1>
          <p className="mt-2 text-[18px] font-semibold text-[#10b981]">
            {selectedArticle.price}
          </p>
          <p className="mt-5 border-t border-slate-100 pt-5 text-[13px] leading-6 text-slate-600">
            {selectedArticle.description}
          </p>
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="mt-5 border-0 bg-transparent p-0 text-[13px] text-[#10b981] hover:text-[#059669]"
          >
            ← Retour au catalogue
          </button>
        </article>
      </section>
    );
  }

  if (showForm) {
    return (
      <section className="mx-auto max-w-[750px] px-4 pb-16 pt-6">
        <form
          onSubmit={addArticle}
          className="mx-auto w-[430px] rounded-[10px] border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
        >
          <h2 className="mb-5 text-[20px] font-bold text-slate-900">
            Ajouter un nouvel article
          </h2>

          <label
            htmlFor="article-name"
            className="mb-1 block text-[11px] font-medium text-slate-700"
          >
            Nom de l'article
          </label>
          <input
            id="article-name"
            name="name"
            value={form.name}
            onChange={updateField}
            required
            placeholder="Saisir le nom"
            className="mb-3 h-[38px] w-full rounded-[7px] border border-slate-300 px-3 text-[12px] outline-none focus:border-[#10b981]"
          />

          <label
            htmlFor="article-category"
            className="mb-1 block text-[11px] font-medium text-slate-700"
          >
            Catégorie
          </label>
          <select
            id="article-category"
            name="category"
            value={form.category}
            onChange={updateField}
            className="mb-3 h-[38px] w-full rounded-[7px] border border-slate-300 px-3 text-[12px] outline-none focus:border-[#10b981]"
          >
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>

          <label
            htmlFor="article-price"
            className="mb-1 block text-[11px] font-medium text-slate-700"
          >
            Prix (en FCFA)
          </label>
          <input
            id="article-price"
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={updateField}
            required
            placeholder="Ex: 15000"
            className="mb-3 h-[38px] w-full rounded-[7px] border border-slate-300 px-3 text-[12px] outline-none focus:border-[#10b981]"
          />

          <label
            htmlFor="article-description"
            className="mb-1 block text-[11px] font-medium text-slate-700"
          >
            Description
          </label>
          <textarea
            id="article-description"
            name="description"
            value={form.description}
            onChange={updateField}
            required
            placeholder="Caractéristiques principales..."
            className="h-[70px] w-full resize-none rounded-[7px] border border-slate-300 px-3 py-2 text-[12px] outline-none focus:border-[#10b981]"
          />

          <div className="mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-[6px] border border-slate-200 bg-white px-4 py-2 text-[12px] font-medium text-slate-700 hover:bg-slate-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="rounded-[6px] border-0 bg-[#12b76a] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#0da35d]"
            >
              Enregistrer l'article
            </button>
          </div>
        </form>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[750px] px-4 pb-16 pt-6">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-[26px] font-bold text-slate-900">
          Notre Catalogue
        </h1>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-[6px] border-0 bg-[#12b76a] px-4 py-2 text-[12px] font-semibold text-white shadow-sm hover:bg-[#0da35d]"
        >
          + Nouvel article
        </button>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {articles.map((article) => (
          <article
            key={article.id}
            className="rounded-[10px] border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
          >
            <span className="text-[9px] font-semibold tracking-wide text-[#10b981]">
              {article.category}
            </span>
            <h2 className="mt-2 text-[15px] font-bold leading-5 text-slate-900">
              {article.name}
            </h2>
            <p className="mt-2 text-[13px] font-semibold text-[#10b981]">
              {article.price}
            </p>
            <button
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="mt-4 h-[33px] w-full rounded-[5px] border-0 bg-[#0f172a] text-[12px] font-semibold text-white hover:bg-[#1e293b]"
            >
              Voir les détails
            </button>
          </article>
        ))}
      </div>

    </section>
  );
}