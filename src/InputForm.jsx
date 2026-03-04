
export default function InputForm() {
  const [author, setAuthor] = useState("");
  const [work, setWork] = useState("");
  return (
    <>
      <form action="">
        <label htmlFor="author">
          Author:
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </label>
        <label htmlFor="work">
          Work:
          <input
            type="text"
            id="work"
            value={work}
            onChange={(e) => setWork(e.target.value)}
          />
        </label>
      </form>
      <h2>New work by {author}</h2>
      <h3>Work: {work}</h3>
    </>
  );
}
