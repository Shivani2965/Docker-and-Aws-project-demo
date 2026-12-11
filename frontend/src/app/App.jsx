
import "./App.css";
import { Editor } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import { useRef, useMemo, useState, useEffect } from "react";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";

function App() {
  const editorRef = useRef(null);

  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || "";
  });

  const [users, setUsers] = useState([]);
  const [editorReady, setEditorReady] = useState(false);

  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc]);

  const handleMount = (editor) => {
    editorRef.current = editor;
    setEditorReady(true);
  };

  const handleJoin = (e) => {
    e.preventDefault();

    const enteredUsername = e.target.username.value.trim();

    if (!enteredUsername) return;

    window.history.pushState(
      {},
      "",
      "?username=" + encodeURIComponent(enteredUsername)
    );

    setUsername(enteredUsername);
  };

  useEffect(() => {
    if (!username || !editorReady || !editorRef.current) return;

    const provider = new SocketIOProvider(
      "http://localhost:3000",
      "monaco",
      ydoc,
      {
        autoConnect: true,
      }
    );

    provider.awareness.setLocalStateField("user", {
      username,
    });

    const handleAwarenessChange = () => {
      const states = Array.from(
        provider.awareness.getStates().values()
      );

      setUsers(
        states
          .filter((state) => state?.user?.username)
          .map((state) => state.user)
      );
    };

    provider.awareness.on("change", handleAwarenessChange);

    handleAwarenessChange();

    const monacoBinding = new MonacoBinding(
      yText,
      editorRef.current.getModel(),
      new Set([editorRef.current]),
      provider.awareness
    );

    return () => {
      provider.awareness.off("change", handleAwarenessChange);
      provider.awareness.setLocalState(null);

      monacoBinding.destroy();
      provider.disconnect();
    };
  }, [username, editorReady, ydoc, yText]);

  if (!username) {
    return (
      <main className="h-screen w-full bg-gray-950 flex gap-4 p-2 items-center justify-center">
        <form onSubmit={handleJoin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your username"
            className="p-2 rounded-lg bg-gray-800 text-white"
            name="username"
            required
          />

          <button className="p-2 rounded-lg bg-amber-50 text-gray-950 font-bold">
            Join
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="h-screen w-full bg-gray-950 flex gap-4 p-2">
      <aside className="h-full w-1/4 bg-amber-50 rounded-lg p-4">
        <h2 className="font-bold text-lg mb-4">
          Connected Users
        </h2>

        {users.map((user, index) => (
          <div key={index} className="p-2 bg-white rounded-lg mb-2">
            {user.username}
          </div>
        ))}
      </aside>

      <section className="w-3/4 bg-neutral-800 rounded-lg overflow-hidden">
        <Editor
          height="100%"
          theme="vs-dark"
          onMount={handleMount}
        />
      </section>
    </main>
  );
}

export default App;
