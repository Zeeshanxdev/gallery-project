import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserDate] = useState([]);

  const getData = async () => {
    let response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=25",
    );
    setUserDate(response.data);

    useEffect(function () {
      getData();
    }, []);

    console.log(userData);
  };

  let printUserData = "No available data...";

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-40 w-48 overflow-hidden rounded-xl bg-amber-50 ">
              <img
                className="h-full w-full object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
          </a>

          <h2>{elem.author}</h2>
        </div>
      );
    });
  }

  return (
    <div className="bg-black overflow-auto p-4 h-screen text-white">
      <button
        onClick={getData}
        className="bg-green-600 text-white mb-3 px-5 py-2 rounded active:scale-95"
      >
        Get Data
      </button>

      <div className="flex flex-wrap gap-3 ">{printUserData}</div>
    </div>
  );
};

export default App;
