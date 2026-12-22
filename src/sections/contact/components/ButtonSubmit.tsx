interface Props {
  children: React.ReactNode;
  loading?: boolean;
  loadingText: string;
}

const ButtonSubmit = ({ children, loading, loadingText }: Props): React.ReactNode => {

  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full px-6 py-3 rounded-xl backdrop-blur-lg bg-linear-to-br from-blue-500/40 to-cyan-400/40 border border-white/20 transition hover:scale-[1.03] active:scale-95 disabled:opacity-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:scale-100"
      aria-busy={loading}
    >
      {loading ? loadingText : children}
    </button>
  );
};

export default ButtonSubmit;
