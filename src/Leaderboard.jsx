import React from 'react';
import { Card, CardContent, Typography, Grid, Box, Avatar } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

// Sample leaderboard data
const players = [
  { name: 'James Wilson', sport: 'Track & Field • Sprinter', accuracy: 94, videos: 8, improvement: 12 },
  { name: 'Alex Thompson', sport: 'Basketball • Point Guard', accuracy: 89, videos: 12, improvement: 8 },
  { name: 'Maria Garcia', sport: 'Soccer • Midfielder', accuracy: 87, videos: 6, improvement: 15 },
  { name: 'Sarah Johnson', sport: 'Tennis • Singles', accuracy: 85, videos: 10, improvement: 5 },
  { name: 'Mike Rodriguez', sport: 'Baseball • Pitcher', accuracy: 83, videos: 7, improvement: 9 },
  { name: 'Emily Chen', sport: 'Swimming • Freestyle', accuracy: 81, videos: 9, improvement: 3 },
];
const trophyColors = ["#FFD700", "#C0C0C0", "#CD7F32"]; // gold, silver, bronze


const Leaderboard = () => {
  return (
    <Box sx={{ p: 4, color: 'white', display: 'flex', flexDirection: 'column' }}>      {/* Header */}
      <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <EmojiEventsIcon sx={{ color: '#21c55d', mr: 1 }} />
        Player Performance Leaderboard
      </Typography>


      {/* Rankings list */}
      <Grid container spacing={2} justifyContent="center" mb={3}>
        {players.slice(0, 3).map((player, idx) => (
          <Grid item xs={12} sm={4} key={idx}>
            <Card
              sx={{
                backgroundColor: "#1e293b",
                textAlign: "center",
                p: 2,
                transform: idx === 0 ? "scale(1.05)" : "scale(1)",
              }}
            >
              <CardContent>
                <EmojiEventsIcon sx={{ color: trophyColors[idx], fontSize: 40 }} />
                <Typography variant="h6" sx={{ mt: 1 ,color: "white"  }}>
                  {player.name}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, color: "gray" }}>
                  {player.sport}
                </Typography>
                <Typography variant="h6" sx={{ color: trophyColors[idx] }}>
                  {player.accuracy}% Accuracy
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Rest of players */}
      <Box>
        {players.slice(3).map((player, idx) => (
          <Card
            key={idx}
            sx={{
              backgroundColor: "#0f172a",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
              mb: 2,
            }}
          >
            {/* Position as number */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar sx={{ bgcolor: "#1e293b", color: "white" }}>
                {idx + 4} {/* Ranks start at 4 */}
              </Avatar>
              <Box>
                <Typography variant="subtitle1" sx={{ color: "white"  }}>{player.name}</Typography>
                <Typography variant="body2" sx={{ color: "gray" }}>
                  {player.sport}
                </Typography>
              </Box>
            </Box>

            {/* Stats */}
            <Box textAlign="right">
              <Typography sx={{ color: "limegreen" }}>{player.accuracy}% Accuracy</Typography>
              <Typography variant="body2" sx={{ color: "gray" }}>
                {player.videos} Videos • ↑ {player.improvement}% This Month
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {/* Footer Summary */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          mt: 3,
          borderTop: "1px solid rgba(255,255,255,0.2)",
          pt: 2,
        }}
      >
        <Typography sx={{ color: '#21c55d' }}>87% Avg Accuracy</Typography>
        <Typography sx={{ color: '#21c55d' }}>52 Total Videos</Typography>
        <Typography sx={{ color: '#21c55d' }}>+9% Avg Improvement</Typography>
      </Box>
    </Box>
  );
};

export default Leaderboard;
