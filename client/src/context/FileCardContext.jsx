// components/FileCardContext.js
import React, { createContext, useState } from "react";

export const FileCardContext = createContext();

export const FileCardProvider = ({ children }) => {
  const [fileCard, setFileCard] = useState([]);
  return (
    <FileCardContext.Provider value={{ fileCard, setFileCard }}>
      {children}
    </FileCardContext.Provider>
  );
};
