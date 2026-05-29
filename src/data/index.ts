import {
    LayoutDashboard, Trophy, ShoppingCart, Package,
    BarChart2, MessageSquare, Settings, LogOut, Star
} from "lucide-react";

export const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Trophy, label: "Leaderboard" },
    { icon: ShoppingCart, label: "Order" },
    { icon: Package, label: "Products" },
    { icon: BarChart2, label: "Sales Report" },
    { icon: MessageSquare, label: "Messages" },
    { icon: Settings, label: "Settings" },
    { icon: LogOut, label: "Sign Out" },
];

export const satisfactionData = [
  { m: "W1", last: 3200, cur: 3800 },
  { m: "W2", last: 3600, cur: 4100 },
  { m: "W3", last: 3100, cur: 4300 },
  { m: "W4", last: 3800, cur: 4000 },
  { m: "W5", last: 3400, cur: 4504 },
];

export const visitorData = [
  { month: "Jan", loyal: 180, new: 240, unique: 150 },
  { month: "Feb", loyal: 220, new: 200, unique: 180 },
  { month: "Mar", loyal: 260, new: 280, unique: 200 },
  { month: "Apr", loyal: 200, new: 220, unique: 170 },
  { month: "May", loyal: 280, new: 300, unique: 240 },
  { month: "Jun", loyal: 320, new: 260, unique: 290 },
  { month: "Jul", loyal: 380, new: 340, unique: 310 },
  { month: "Aug", loyal: 300, new: 380, unique: 260 },
  { month: "Sep", loyal: 350, new: 290, unique: 330 },
  { month: "Oct", loyal: 290, new: 310, unique: 270 },
  { month: "Nov", loyal: 260, new: 270, unique: 240 },
  { month: "Dec", loyal: 310, new: 320, unique: 290 },
];

export const revenueData = [
    { day: "Mon", online: 12000, offline: 8000 },
    { day: "Tue", online: 9000, offline: 14000 },
    { day: "Wed", online: 18000, offline: 10000 },
    { day: "Thu", online: 7000, offline: 11000 },
    { day: "Fri", online: 15000, offline: 9000 },
    { day: "Sat", online: 11000, offline: 13000 },
    { day: "Sun", online: 16000, offline: 7000 },
];


export const targetData = [
    { m: "Jan", reality: 6000, target: 8000 },
    { m: "Feb", reality: 7200, target: 9500 },
    { m: "Mar", reality: 6800, target: 8800 },
    { m: "Apr", reality: 7500, target: 10000 },
    { m: "May", reality: 8000, target: 11000 },
    { m: "June", reality: 8823, target: 12122 },
    { m: "July", reality: 8200, target: 11500 },
];

export const volumeData = [
  { label: "Q1", volume: 900, service: 500 },
  { label: "Q2", volume: 1100, service: 700 },
  { label: "Q3", volume: 800, service: 600 },
  { label: "Q4", volume: 1135, service: 635 },
];
