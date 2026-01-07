import { useEffect, useState } from "react";
import API from "../api";

export default function Foods() {
  const [foods, setFoods] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    API.get("/foods").then(res => setFoods(res.data));
  }, []);

  const addReview = async (id) => {
    const comment = prompt("Comment");
    const stars = prompt("Stars (1-5)");

    await API.post(
      `/review/${id}`,
      { comment, stars },
      { headers: { Authorization: token } }
    );
    alert("Review added");
  };

  return (
    <div className="foods">
      {foods.map(food => (
        <div className="card" key={food._id}>
          <h3>{food.name}</h3>
          <p>₹{food.price}</p>
          <button onClick={() => addReview(food._id)}>Add Review</button>

          {food.ratings.map((r, i) => (
            <p key={i}>⭐ {r.stars} - {r.comment}</p>
          ))}
        </div>
      ))}
    </div>
  );
}
