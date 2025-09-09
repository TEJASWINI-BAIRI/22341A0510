import React from "react";
import { Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

export default function Statistics({ stats }) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Statistics</Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Expires</TableCell>
              <TableCell>Clicks</TableCell>
              <TableCell>Click Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.map(row => (
              <TableRow key={row.shortUrl}>
                <TableCell>{row.shortUrl}</TableCell>
                <TableCell>{row.longUrl}</TableCell>
                <TableCell>{row.created}</TableCell>
                <TableCell>{row.expires}</TableCell>
                <TableCell>{row.clicks}</TableCell>
                <TableCell>
                  {row.clickData.map((cd, i) => (
                    <div key={i}>
                      <b>{cd.timestamp}</b> – {cd.source} – {cd.geo}
                    </div>
                  ))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
