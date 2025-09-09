import React, { useState } from "react";
import { TextField, Button, Grid, Typography, Paper } from "@mui/material";
import { Log } from "../middleware/logger";

export default function ShortenerForm({ onShorten }) {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);
  const [error, setError] = useState("");

  const handleChange = (i, field, value) => {
    const updated = [...urls];
    updated[i][field] = value;
    setUrls(updated);
  };

  const addField = () => {
    if (urls.length < 5) setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
  };

  const validate = ({ longUrl, validity, shortcode }) => {
    
    try { new URL(longUrl); }
    catch {
      Log("frontend", "error", "component", "Malformed URL"); 
      return "URL format is invalid";
    }
    if (validity !== "" && (!Number.isInteger(Number(validity)) || Number(validity) <= 0)) {
      Log("frontend", "warn", "component", "Invalid validity input");
      return "Validity should be a positive integer (minutes)";
    }
    if (shortcode && !/^[a-zA-Z0-9]{4,15}$/.test(shortcode)) {
      Log("frontend", "warn", "component", "Input validation failed for custom shortcode");
      return "Shortcode must be alphanumeric and 4–15 characters";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    for (let urlObj of urls) {
      const err = validate(urlObj);
      if (err) { setError(err); return; }
    }
    setError("");
    try {
      await onShorten(urls.map(u => ({
        ...u,
        validity: u.validity ? parseInt(u.validity, 10) : 30 // Default: 30 minutes
      })));
      Log("frontend", "info", "component", "User submitted the shorten form");
    } catch (err) {
      setError("Submission failed.");
      Log("frontend", "error", "api", "Failed to fetch shortened URLs");
    }
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6">Shorten URLs</Typography>
      <form onSubmit={handleSubmit}>
        {urls.map((urlObj, i) => (
          <Grid container spacing={2} key={i} alignItems="center" sx={{ mb: 1 }}>
            <Grid item xs={5}>
              <TextField fullWidth required label="Original URL"
                value={urlObj.longUrl}
                onChange={e => handleChange(i, "longUrl", e.target.value)} />
            </Grid>
            <Grid item xs={3}>
              <TextField fullWidth label="Validity (minutes, default 30)"
                value={urlObj.validity}
                onChange={e => handleChange(i, "validity", e.target.value)} />
            </Grid>
            <Grid item xs={3}>
              <TextField fullWidth label="Custom Shortcode (optional)"
                value={urlObj.shortcode}
                onChange={e => handleChange(i, "shortcode", e.target.value)} />
            </Grid>
          </Grid>
        ))}
        <Button onClick={addField} disabled={urls.length >= 5} sx={{ mt: 2, mr: 2 }}>Add URL</Button>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>Shorten</Button>
        {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
      </form>
    </Paper>
  );
}
