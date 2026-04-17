import { useState } from 'react';

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const faqs = [
    { q: 'Как записаться?', a: 'Через онлайн-форму на сайте.' },
    { q: 'Можно ли отменить запись?', a: 'Да, в личном кабинете.' },
    { q: 'Какие оплаты?', a: 'Наличными или картой в салоне.' },
  ];

  return (
    <section className="py-12 bg-secondary">
      <h2 className="text-3xl text-center mb-8">FAQ</h2>
      {faqs.map((faq, i) => (
        <div key={i} className="max-w-2xl mx-auto mb-4">
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left bg-white p-4 rounded shadow">
            {faq.q}
          </button>
          {open === i && <p className="p-4 bg-white">{faq.a}</p>}
        </div>
      ))}
    </section>
  );
};

export default FAQ;