import React, { useState } from "react";
import WorkerCard from "../components/WorkerCard";

function Home() {
  const [workers] = useState([
    {
      id: 1,
      name: "Amit Verma",
      skill: "Carpenter",
      price: 600,
      trustScore: 4,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Ramesh Kumar",
      skill: "Electrician",
      price: 500,
      trustScore: 3,
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 3,
      name: "Suresh Singh",
      skill: "Plumber",
      price: 400,
      trustScore: 5,
      image: "https://randomuser.me/api/portraits/men/68.jpg",
    },
  ]);

  return (
    // <div style={{ padding: "50px", background: "#f8f9fa" }}>
    //   <h2 style={{ marginBottom: "40px" }}>
    //     Top Rated Workers Near You
    //   </h2>

    //   <div style={styles.grid}>
    //     {workers.map((worker) => (
    //       <WorkerCard key={worker.id} {...worker} />
    //     ))}
    //   </div>
    // </div>
    <div style={styles.container}>
  {workers.map((worker) => (
    <WorkerCard key={worker.id} {...worker} />
  ))}
</div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",          // equal spacing
    flexWrap: "wrap",     // responsive
    padding: "40px",
  },
};

export default Home;