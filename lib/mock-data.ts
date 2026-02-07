export interface StoreStat {
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export interface RevenueData {
  name: string;
  total: number;
}

export interface FaceShapeData {
  name: string;
  value: number;
  color: string;
}

export interface RecentSale {
  id: string;
  name: string;
  email: string;
  amount: string;
  status: 'Completed' | 'Processing' | 'Pending';
  faceShape: string;
  date: string;
}

export const storeStats: Record<string, StoreStat> = {
  totalRevenue: {
    value: "45,231.89",
    change: "+20.1%",
    trend: 'up'
  },
  activeClients: {
    value: "+2350",
    change: "+180.1%",
    trend: 'up'
  },
  aiScans: {
    value: "128",
    change: "+19%",
    trend: 'up'
  },
  pendingOrders: {
    value: "12",
    change: "-4%",
    trend: 'down'
  }
};

export const revenueData: RevenueData[] = [
  { name: "Jan", total: 2000 },
  { name: "Feb", total: 2400 },
  { name: "Mar", total: 2200 },
  { name: "Apr", total: 2800 },
  { name: "May", total: 3200 },
  { name: "Jun", total: 3800 },
  { name: "Jul", total: 4200 },
  { name: "Aug", total: 4500 },
  { name: "Sep", total: 3900 },
  { name: "Oct", total: 5100 },
  { name: "Nov", total: 4800 },
  { name: "Dec", total: 6000 },
];

export const faceShapeData: FaceShapeData[] = [
  { name: "Oval", value: 35, color: "#3b82f6" },   // blue-500
  { name: "Square", value: 25, color: "#10b981" }, // emerald-500
  { name: "Round", value: 20, color: '#f59e0b' },  // amber-500
  { name: "Heart", value: 20, color: '#ec4899' },  // pink-500
];

export const recentSales: RecentSale[] = [
  {
    id: "ORD-001",
    name: "Amine Harit",
    email: "amine@example.com",
    amount: "1,200.00 MAD",
    status: "Completed",
    faceShape: "Oval",
    date: "2 mins ago"
  },
  {
    id: "ORD-002",
    name: "Salma Bennani",
    email: "salma@example.com",
    amount: "3,400.00 MAD",
    status: "Processing",
    faceShape: "Round",
    date: "15 mins ago"
  },
  {
    id: "ORD-003",
    name: "Youssef Idrissi",
    email: "youssef@example.com",
    amount: "850.00 MAD",
    status: "Pending",
    faceShape: "Square",
    date: "1 hour ago"
  },
  {
    id: "ORD-004",
    name: "Karim Tazi",
    email: "karim@example.com",
    amount: "2,100.00 MAD",
    status: "Processing",
    faceShape: "Heart",
    date: "3 hours ago"
  },
  {
    id: "ORD-005",
    name: "Layla Mansouri",
    email: "layla@example.com",
    amount: "1,500.00 MAD",
    status: "Completed",
    faceShape: "Oval",
    date: "5 hours ago"
  },
];
