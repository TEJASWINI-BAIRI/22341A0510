import React, { useState } from "react";
import ShortenerForm from "./components/ShortenerForm";
import Statistics from "./components/Statistics";
import { Container, Typography } from "@mui/material";
import { Log } from "./middleware/logger";
import './App.css';


export default function App() {
  const [stats, setStats] = useState([]);

  async function handleShorten(urls) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newStats = urls.map(u => ({
          shortUrl: u.shortcode || Math.random().toString(36).slice(2, 10),
          longUrl: u.longUrl,
          created: new Date().toISOString(),
          expires: new Date(Date.now() + (u.validity || 30) * 60000).toISOString(),
          clicks: 0,
          clickData: []
        }));
        setStats(prev => [...prev, ...newStats]);
        resolve();
        Log("frontend", "info", "component", "Statistics updated after shortening");
      }, 500);
    });
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <ShortenerForm onShorten={handleShorten} />
      <Statistics stats={stats} />
    </Container>
  );
}
