export default function Card({ Icon, title, description }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition motion-reduce:hover:translate-y-0">
      {Icon && <Icon aria-hidden="true" className="text-4xl text-primary mx-auto mb-4" />}
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
