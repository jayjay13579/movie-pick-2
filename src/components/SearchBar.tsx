type Props = {
  keyword: string;
  setKeyword: (keyword: string) => void;
};

export default function SearchBar({ keyword, setKeyword }: Props) {
  return (
    <section>
      <input
        value={keyword}
        className="border border-gray-400 rounded-3xl m-2 p-1 pl-3 min-w-60"
        placeholder="🔎 키워드를 입력하세요."
        onChange={(e) => setKeyword(e.target.value)}
      />
    </section>
  );
}
