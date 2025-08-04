import { useState } from "react";
import {
  Plus,
  Mic,
  X,
  ArrowUp,
  ArrowDown,
  SkipForward,
  Users,
  Settings,
  Music,
} from "lucide-react";

// --- RequestSide Component ---
const RequestSide = ({
  performers,
  newPerformer,
  setNewPerformer,
  addPerformer,
  setCurrentView,
}) => {
  const currentSinger = performers.find((p) => p.status === "current");
  const waitingPerformers = performers.filter((p) => p.status === "waiting");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Music className="w-8 h-8 text-purple-600" />
            <h1 className="text-4xl font-bold text-gray-800">Request a Song</h1>
          </div>
          <p className="text-gray-600">Add yourself to the karaoke queue!</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
            Submit Your Request
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={newPerformer.name}
                onChange={(e) =>
                  setNewPerformer({ ...newPerformer, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                placeholder="Enter your name"
                onKeyPress={(e) =>
                  e.key === "Enter" &&
                  document.getElementById("song-input").focus()
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Song Title
              </label>
              <input
                id="song-input"
                type="text"
                value={newPerformer.song}
                onChange={(e) =>
                  setNewPerformer({ ...newPerformer, song: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                placeholder="Enter song title"
                onKeyPress={(e) => e.key === "Enter" && addPerformer()}
              />
            </div>
            <button
              onClick={addPerformer}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-4 rounded-lg flex items-center justify-center gap-2 text-lg font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add to Queue
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Mic className="w-6 h-6 text-purple-600" />
            Current Queue
          </h3>

          {currentSinger && (
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border-l-4 border-yellow-500 p-4 mb-4 rounded-r-lg">
              <h4 className="font-bold text-lg text-gray-800">
                🎤 Now Singing
              </h4>
              <p className="text-gray-700">
                <span className="font-semibold">{currentSinger.name}</span> —{" "}
                {currentSinger.song}
              </p>
            </div>
          )}

          <div className="space-y-2">
            {waitingPerformers.slice(0, 5).map((performer, index) => (
              <div
                key={performer.id}
                className="flex items-center bg-gray-50 p-3 rounded-lg"
              >
                <span className="bg-purple-100 text-purple-800 text-sm font-semibold px-2 py-1 rounded mr-3">
                  #{index + 1}
                </span>
                <div>
                  <span className="font-medium text-gray-800">
                    {performer.name}
                  </span>
                  <span className="text-gray-600"> — {performer.song}</span>
                </div>
              </div>
            ))}
            {waitingPerformers.length > 5 && (
              <div className="text-center text-gray-500 py-2">
                ... and {waitingPerformers.length - 5} more waiting
              </div>
            )}
          </div>

          {waitingPerformers.length === 0 && !currentSinger && (
            <div className="text-center py-8 text-gray-500">
              <Music className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No requests yet. Be the first to add a song!</p>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => setCurrentView("dj-login")}
            className="text-gray-500 hover:text-gray-700 text-sm flex items-center gap-1 mx-auto"
          >
            <Settings className="w-4 h-4" />
            DJ Access
          </button>
        </div>
      </div>
    </div>
  );
};

// --- DjLogin Component ---
const DjLogin = ({
  djPassword,
  setDjPassword,
  handleDjLogin,
  setCurrentView,
}) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6 flex items-center justify-center">
    <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
      <div className="text-center mb-6">
        <Settings className="w-12 h-12 mx-auto mb-4 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">DJ Access</h2>
        <p className="text-gray-600">Enter password to access DJ controls</p>
      </div>
      <div className="space-y-4">
        <input
          type="password"
          value={djPassword}
          onChange={(e) => setDjPassword(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter DJ password"
          onKeyPress={(e) => e.key === "Enter" && handleDjLogin()}
        />
        <button
          onClick={handleDjLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg"
        >
          Login
        </button>
        <button
          onClick={() => setCurrentView("request")}
          className="w-full text-gray-500 hover:text-gray-700 py-2"
        >
          Back to Requests
        </button>
      </div>
      <div className="mt-4 text-xs text-gray-500 text-center">
        Demo password: dj123
      </div>
    </div>
  </div>
);

// --- DjSide Component ---
const DjSide = ({
  performers,
  newPerformer,
  setNewPerformer,
  addPerformer,
  removePerformer,
  moveUp,
  moveDown,
  nextSinger,
  clearQueue,
  switchToRequestSide,
}) => {
  const currentSinger = performers.find((p) => p.status === "current");
  const waitingPerformers = performers.filter((p) => p.status === "waiting");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Settings className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              DJ Control Panel
            </h1>
          </div>
          <button
            onClick={switchToRequestSide}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Users className="w-4 h-4" />
            Switch to Request Side
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <Mic className="w-6 h-6" />
                  Queue Management
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={nextSinger}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                    disabled={performers.length <= 1}
                  >
                    <SkipForward className="w-4 h-4" />
                    Next Singer
                  </button>
                  <button
                    onClick={clearQueue}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Clear Queue
                  </button>
                </div>
              </div>

              {currentSinger && (
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-l-4 border-green-500 p-4 mb-6 rounded-r-lg">
                  <h3 className="font-bold text-lg text-gray-800">
                    🎤 Currently Singing
                  </h3>
                  <p className="text-gray-700">
                    <span className="font-semibold">{currentSinger.name}</span>{" "}
                    — {currentSinger.song}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                {waitingPerformers.map((performer, index) => (
                  <div
                    key={performer.id}
                    className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border"
                  >
                    <div className="flex items-center flex-1">
                      <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded mr-3">
                        #{index + 1}
                      </span>
                      <div>
                        <span className="font-medium text-gray-800">
                          {performer.name}
                        </span>
                        <span className="text-gray-600">
                          {" "}
                          — {performer.song}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveUp(performer.id)}
                        className="p-2 text-gray-500 hover:text-blue-600"
                        disabled={index === 0}
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => moveDown(performer.id)}
                        className="p-2 text-gray-500 hover:text-blue-600"
                        disabled={index === waitingPerformers.length - 1}
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removePerformer(performer.id)}
                        className="p-2 text-gray-500 hover:text-red-600 ml-2"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Queue Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total performers:</span>
                  <span className="font-semibold">{performers.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Currently singing:</span>
                  <span className="font-semibold">
                    {currentSinger ? "1" : "0"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Waiting:</span>
                  <span className="font-semibold">
                    {waitingPerformers.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Manual Add
              </h3>
              <div className="space-y-3">
                <input
                  type="text"
                  value={newPerformer.name}
                  onChange={(e) =>
                    setNewPerformer({ ...newPerformer, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Performer name"
                />
                <input
                  type="text"
                  value={newPerformer.song}
                  onChange={(e) =>
                    setNewPerformer({ ...newPerformer, song: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Song title"
                  onKeyPress={(e) => e.key === "Enter" && addPerformer()}
                />
                <button
                  onClick={addPerformer}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add to Queue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- App Component ---
function App() {
  const [performers, setPerformers] = useState([
    {
      id: 1,
      name: "ASDFASDF",
      song: "ASDFASDF(Now Singing)",
      status: "current",
    },
    { id: 2, name: "Mark", song: "Uptown Funk", status: "waiting" },
    { id: 3, name: "asdfasdf", song: "asdfasdf", status: "waiting" },
    { id: 4, name: "Jean", song: "Bohemian Rhapsody", status: "waiting" },
  ]);

  const [newPerformer, setNewPerformer] = useState({ name: "", song: "" });
  const [currentView, setCurrentView] = useState("request");
  const [djPassword, setDjPassword] = useState("");
  const [isDjAuthenticated, setIsDjAuthenticated] = useState(false);

  const DJ_PASSWORD = "dj123";

  const addPerformer = () => {
    if (newPerformer.name.trim() && newPerformer.song.trim()) {
      const newId = Math.max(...performers.map((p) => p.id), 0) + 1;
      setPerformers([
        ...performers,
        {
          id: newId,
          name: newPerformer.name.trim(),
          song: newPerformer.song.trim(),
          status: "waiting",
        },
      ]);
      setNewPerformer({ name: "", song: "" });
    }
  };

  const removePerformer = (id) => {
    setPerformers(performers.filter((p) => p.id !== id));
  };

  const moveUp = (id) => {
    const index = performers.findIndex((p) => p.id === id);
    if (index > 1) {
      const newPerformers = [...performers];
      [newPerformers[index], newPerformers[index - 1]] = [
        newPerformers[index - 1],
        newPerformers[index],
      ];
      setPerformers(newPerformers);
    }
  };

  const moveDown = (id) => {
    const index = performers.findIndex((p) => p.id === id);
    if (index >= 1 && index < performers.length - 1) {
      const newPerformers = [...performers];
      [newPerformers[index], newPerformers[index + 1]] = [
        newPerformers[index + 1],
        newPerformers[index],
      ];
      setPerformers(newPerformers);
    }
  };

  const nextSinger = () => {
    if (performers.length > 1) {
      const newPerformers = performers.slice(1);
      if (newPerformers.length > 0) {
        newPerformers[0].status = "current";
        newPerformers[0].song += "(Now Singing)";
      }
      setPerformers(newPerformers);
    }
  };

  const clearQueue = () => {
    const currentSinger = performers.find((p) => p.status === "current");
    setPerformers(currentSinger ? [currentSinger] : []);
  };

  const handleDjLogin = () => {
    if (djPassword === DJ_PASSWORD) {
      setIsDjAuthenticated(true);
      setCurrentView("dj");
      setDjPassword("");
    } else {
      alert("Incorrect password");
    }
  };

  const switchToRequestSide = () => {
    setCurrentView("request");
    setIsDjAuthenticated(false);
  };

  if (currentView === "dj-login") {
    return (
      <DjLogin
        djPassword={djPassword}
        setDjPassword={setDjPassword}
        handleDjLogin={handleDjLogin}
        setCurrentView={setCurrentView}
      />
    );
  } else if (currentView === "dj" && isDjAuthenticated) {
    return (
      <DjSide
        performers={performers}
        newPerformer={newPerformer}
        setNewPerformer={setNewPerformer}
        addPerformer={addPerformer}
        removePerformer={removePerformer}
        moveUp={moveUp}
        moveDown={moveDown}
        nextSinger={nextSinger}
        clearQueue={clearQueue}
        switchToRequestSide={switchToRequestSide}
      />
    );
  } else {
    return (
      <RequestSide
        performers={performers}
        newPerformer={newPerformer}
        setNewPerformer={setNewPerformer}
        addPerformer={addPerformer}
        setCurrentView={setCurrentView}
      />
    );
  }
}

export default App;
