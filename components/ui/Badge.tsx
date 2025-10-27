export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-pink-100 text-pink-700">
      {children}
    </span>
  );
}