import React, { createContext, useContext, useEffect, useState } from "react";

const FaqContext = createContext();

export const FaqProvider = ({ children }) => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFaqs = async () => {
    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwAJgwcd3xZs9d13hv3e6oDxvKLTgrsmPZjpqhCjVU4EVVoMG-qq-IoPZwo6fUUX6ZUPw/exec"
      );
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setFaqs(data);
    } catch (error) {
      console.error("Failed to fetch FAQs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  return (
    <FaqContext.Provider value={{ faqs, loading }}>
      {children}
    </FaqContext.Provider>
  );
};

export const useFaqContext = () => useContext(FaqContext);
