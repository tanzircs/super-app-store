import { useState, useEffect } from "react";
import axios from "axios";

export const useSuperApp = () => {
  const [apps, setApps] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    axios("../data.json")
      .then((response) => setApps(response.data)) 
      .catch((err) => setError(err)) 
      .finally(() => setLoading(false)); 
  }, []);

  return { apps, loading, error }; 
};
