import userData from "@/constants/data";

const Achievements = () => {
  return (
    <div className="achievements-container">
      <h2>Achievements</h2>
      <div className="research-grid">
        {userData.achievements.map((item, idx) => (
          <div key={idx} className="research-card">
            <h4><i className="fa-solid fa-trophy"></i> {item.title}</h4>
            <span className="org">{item.org}</span>
            <div className="year">{item.year}</div>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
