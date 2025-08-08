import { FaBackward, FaForward, FaPause, FaPlay } from "react-icons/fa";
import "./App.css";
import { useState } from "react";

function App() {
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    setPlaying(!playing);
  };

  return (
    <div className="bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-80 text-white text-center space-y-6">
        <img
          src="src\assets\1754224.png"
          alt=""
          className="w-50 h-50 mx-auto rounded-lg shadow-md"
        />
        <div>
          <h2 className="text-xl font-semibold ">Saiyaara (From "Saiyaara")</h2>
          <p className="text-gray-400 mt-2">
            Tanishk Bagchi, Faheem Abdullah, Arslan Nizami, Irshad Kamil
          </p>
        </div>
        <div className="flex items-center justify-between px-6 text-2xl">
          <FaBackward className="cursor-pointer hover:text-blue-300" />
          {playing ? (
            <FaPause
              className="cursor-pointer hover:text-red-400"
              onClick={togglePlay}
            />
          ) : (
            <FaPlay
              className="cursor-pointer hover:text-blue-300"
              onClick={togglePlay}
            />
          )}
          <FaForward className="cursor-pointer hover:text-blue-300" />
        </div>
        <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
          <div className="bg-blue-500 w-1/3 h-full"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
