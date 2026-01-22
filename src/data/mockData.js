import { Car, Sparkles, Award, Crown, CheckCircle, DollarSign, TrendingUp } from 'lucide-react';

export const lavaderos = [
  { id: 1, name: "Auto Shine Lima", rating: 4.8, reviews: 156, distance: "1.2 km", time: "15 min", price: 25, verified: true, lat: -12.0464, lng: -77.0428, phone: "+51 987 654 321", address: "Av. Larco 1234, Miraflores" },
  { id: 2, name: "Clean Car Pro", rating: 4.9, reviews: 203, distance: "2.1 km", time: "20 min", price: 30, verified: true, lat: -12.0564, lng: -77.0528, phone: "+51 987 654 322", address: "Calle Los Pinos 567, San Isidro" },
  { id: 3, name: "Eco Wash Station", rating: 4.7, reviews: 98, distance: "1.8 km", time: "18 min", price: 28, verified: true, lat: -12.0364, lng: -77.0328, phone: "+51 987 654 323", address: "Jr. Las Flores 890, Barranco" },
  { id: 4, name: "Speed Wash Lima", rating: 4.6, reviews: 145, distance: "2.5 km", time: "25 min", price: 25, verified: true, lat: -12.0664, lng: -77.0628, phone: "+51 987 654 324", address: "Av. Benavides 234, Surco" },
  { id: 5, name: "Premium Auto Care", rating: 5.0, reviews: 89, distance: "1.5 km", time: "17 min", price: 35, verified: true, lat: -12.0264, lng: -77.0228, phone: "+51 987 654 325", address: "Av. Pardo 456, Miraflores" },
  { id: 6, name: "Express Clean", rating: 4.5, reviews: 67, distance: "3.0 km", time: "30 min", price: 22, verified: true, lat: -12.0764, lng: -77.0728, phone: "+51 987 654 326", address: "Calle Real 789, San Borja" },
  { id: 7, name: "Deluxe Auto Spa", rating: 4.9, reviews: 234, distance: "1.9 km", time: "19 min", price: 40, verified: true, lat: -12.0164, lng: -77.0128, phone: "+51 987 654 327", address: "Av. Arequipa 321, Lince" },
  { id: 8, name: "Quick Wash Pro", rating: 4.4, reviews: 112, distance: "2.7 km", time: "27 min", price: 23, verified: true, lat: -12.0864, lng: -77.0828, phone: "+51 987 654 328", address: "Jr. Comercio 654, La Victoria" },
];

export const servicios = [
  { id: 1, name: "Lavado Exterior", price: 25, duration: "20 min", description: "Lavado completo exterior con cera protectora", icon: Car, iconColor: "text-blue-400" },
  { id: 2, name: "Lavado Interior", price: 30, duration: "30 min", description: "Aspirado profundo y limpieza de interiores", icon: Sparkles, iconColor: "text-cyan-400" },
  { id: 3, name: "Lavado Completo", price: 45, duration: "45 min", description: "Exterior + Interior + Cera premium", icon: Award, iconColor: "text-yellow-400" },
  { id: 4, name: "Lavado Premium", price: 60, duration: "60 min", description: "Completo + Pulido + Encerado profesional", icon: Crown, iconColor: "text-purple-400" },
];

export const calles = [
  { name: "Av. Larco", x1: 10, y1: 0, x2: 10, y2: 100, type: "main" },
  { name: "Av. Arequipa", x1: 30, y1: 0, x2: 30, y2: 100, type: "main" },
  { name: "Av. Benavides", x1: 50, y1: 0, x2: 50, y2: 100, type: "main" },
  { name: "Av. Pardo", x1: 70, y1: 0, x2: 70, y2: 100, type: "main" },
  { name: "Av. Petit Thouars", x1: 90, y1: 0, x2: 90, y2: 100, type: "main" },
  { name: "Calle Las Flores", x1: 0, y1: 20, x2: 100, y2: 20, type: "secondary" },
  { name: "Av. Diagonal", x1: 0, y1: 40, x2: 100, y2: 40, type: "main" },
  { name: "Calle Los Pinos", x1: 0, y1: 50, x2: 100, y2: 50, type: "secondary" },
  { name: "Jr. Comercio", x1: 0, y1: 60, x2: 100, y2: 60, type: "secondary" },
  { name: "Av. Javier Prado", x1: 0, y1: 80, x2: 100, y2: 80, type: "main" },
];

export const parques = [
  { name: "Parque Kennedy", x: 25, y: 45, size: 8 },
  { name: "Parque Central", x: 60, y: 25, size: 6 },
  { name: "Malecón", x: 15, y: 70, size: 10 },
];

export const dashboardStats = [
  { label: "Servicios Completados", value: "23", icon: CheckCircle, color: "from-cyan-400 to-teal-400", change: "+12%" },
  { label: "Ahorro Total", value: "S/ 145", icon: DollarSign, color: "from-green-400 to-emerald-400", change: "+8%" },
  { label: "Puntos Acumulados", value: "0", icon: Award, color: "from-yellow-400 to-orange-400", change: "+25%" }, // Value will be replaced by state
  { label: "Nivel Actual", value: "Oro", icon: TrendingUp, color: "from-purple-400 to-pink-400", change: "↑" },
];

export const recentActivity = [
  { id: 1, action: "Lavado Premium", lavadero: "Deluxe Auto Spa", date: "Hace 2 días", status: "Completado", points: 75 },
  { id: 2, action: "Lavado Completo", lavadero: "Auto Shine Lima", date: "Hace 5 días", status: "Completado", points: 50 },
  { id: 3, action: "Lavado Exterior", lavadero: "Clean Car Pro", date: "Hace 1 semana", status: "Completado", points: 30 },
];

export const profileReservas = [
  { id: 1, servicio: "Lavado Completo", lavadero: "Auto Shine Lima", fecha: "15 Oct 2025", estado: "Completado", puntos: 50 },
  { id: 2, servicio: "Lavado Exterior", lavadero: "Clean Car Pro", fecha: "10 Oct 2025", estado: "Completado", puntos: 30 },
];
