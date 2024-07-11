import { useState } from "react";

const MainContent: React.FC = () => {
  const apiUrl = import.meta.env.VITE_API_HOST;

  return (
    <div>
      <p>content: {apiUrl}</p>
    </div>
  );
};

export default MainContent;
