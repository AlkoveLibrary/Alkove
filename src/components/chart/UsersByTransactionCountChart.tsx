import { Box, Card, CardContent, Typography, useTheme } from "@mui/material";
import { Bar } from "react-chartjs-2";
import { UsersByTransactionCount } from "types/book";
import "components/chart/register";

interface UsersByTransactionCountChartProps {
  data: UsersByTransactionCount;
  uniqueUserCount: number;
}

const UsersByTransactionCountChart: React.FC<
  UsersByTransactionCountChartProps
> = ({ data, uniqueUserCount }) => {
  const theme = useTheme();
  const gridColor = theme.palette.divider;
  const textColor = theme.palette.text.secondary;

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Typography
          variant="subtitle1"
          sx={{ color: theme.palette.secondary.main, fontWeight: 700, mb: 2 }}
        >
          Users By Number Of Transactions ({uniqueUserCount} unique users)
        </Typography>
        <Box sx={{ height: 400 }}>
          <Bar
            data={{
              labels: data.map((entry) => entry.transactions),
              datasets: [
                {
                  label: "Users",
                  data: data.map((entry) => entry.users),
                  backgroundColor: theme.palette.secondary.main,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    title: ([item]) =>
                      `${item.label} transaction${item.label === "1" ? "" : "s"}`,
                    label: (context) =>
                      `${context.parsed.y} user${context.parsed.y === 1 ? "" : "s"}`,
                  },
                },
              },
              scales: {
                x: {
                  title: {
                    display: true,
                    text: "Transactions",
                    color: textColor,
                  },
                  grid: { color: gridColor },
                  ticks: { color: textColor },
                },
                y: {
                  title: { display: true, text: "Users", color: textColor },
                  beginAtZero: true,
                  grid: { color: gridColor },
                  ticks: { color: textColor, precision: 0 },
                },
              },
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default UsersByTransactionCountChart;
