export default function ArtBucket() {
  const initialList = [
    { id: 0, title: "Big Bellies", seen: false },
    { id: 1, title: "Lunar Landscape", seen: false },
    { id: 2, title: "Terracotta Army", seen: true },
  ];
  const [arts, setArts] = useState(initialList);
  const [newArt, setNewArt] = useState("");

  function handleToggle(id) {
    setArts(
      arts.map((art) => (art.id === id ? { ...art, seen: !art.seen } : art)),
    );
    setTimeout(() => {
      setArts((arts) => arts.filter((art) => !art.seen));
    }, 2000);
  }
  function insertNewArt() {
    if (!newArt) {
      return;
    }
    setArts((arts) => [
      ...arts,
      {
        id: arts.length,
        title: newArt,
        seen: false,
      },
    ]);
    setNewArt("");
  }
  return (
    <div>
      <label htmlFor="newArt">
        <input
          type="text"
          id="newArt"
          value={newArt}
          onChange={(e) => setNewArt(e.target.value)}
        />
      </label>
      <button onClick={insertNewArt}>Add</button>
      <h2>Arts to see: </h2>
      <ul>
        {arts.map((art) => (
          <li
            key={art.id}
            className={`p2 ${art.seen && "line-through text-gray-500"}`}
          >
            <label htmlFor={`art-${art.id}`}>
              <input
                type="checkbox"
                id={`art-${art.id}`}
                checked={art.seen}
                onChange={() => handleToggle(art.id)}
              />
              {art.title}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}