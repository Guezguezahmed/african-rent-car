import mongoose from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
dotenv.config();

// ── Schemas (inline for seed script) ─────────────────────────────────────────

const UserSchema = new mongoose.Schema({
  firstName: String, lastName: String, email: { type: String, unique: true },
  password: String, phone: String, role: { type: String, default: 'customer' },
}, { timestamps: true });

const VehicleSchema = new mongoose.Schema({
  name: String, year: Number, category: String, transmission: String,
  fuel: String, seats: Number, doors: Number, bags: Number, 
  pricePerDay: Number, brand: String, color: String,
  plate: { type: String, unique: true }, images: [String],
  features: { ac: Boolean, bluetooth: Boolean, radio: Boolean, usb: Boolean, gps: Boolean, cruiseControl: Boolean, parkingSensors: Boolean, camera360: Boolean, sunroof: Boolean, heatedSeats: Boolean },
  status: { type: String, default: 'Disponible' }, isActive: { type: Boolean, default: true },
  description: String, tags: [String],
  mileage: Number, fuelTankCapacity: Number,
  depositAmount: Number, minDriverAge: Number,
  lastMaintenanceDate: Date, nextMaintenanceDate: Date,
  acquisitionDate: Date, acquisitionCost: Number,
}, { timestamps: true });

const ReservationSchema = new mongoose.Schema({
  vehicle: mongoose.Schema.Types.ObjectId,
  user: mongoose.Schema.Types.ObjectId,
  pickupLocation: String, dropoffLocation: String,
  pickupDate: Date, dropoffDate: Date,
  driverAge: Number, totalDays: Number,
  pricePerDay: Number, subtotalHT: Number, tva: Number, totalTTC: Number,
  depositAmount: Number, paymentOption: String,
  amountPaid: Number, remainingBalance: Number, paymentStatus: String,
  paymentMethod: String, paymentReference: String,
  status: String, mileageAtPickup: Number, mileageAtDropoff: Number,
  options: [String], notes: String, internalNotes: String,
  cancelReason: String, confirmedAt: Date, cancelledAt: Date, completedAt: Date,
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Vehicle = mongoose.model('Vehicle', VehicleSchema);
const Reservation = mongoose.model('Reservation', ReservationSchema);

// ── Seed Data ─────────────────────────────────────────────────────────────────

const users = [
  {
    firstName: 'Admin', lastName: 'Tunisia', email: 'admin@tunisiacarrental.com',
    password: 'Admin@1234', phone: '+216 70 123 456', role: 'admin',
  },
  {
    firstName: 'Ahmed', lastName: 'Guezguez', email: 'ahmed@example.com',
    password: 'Customer@1234', phone: '+216 98 765 432', role: 'customer',
  },
  {
    firstName: 'Fatima', lastName: 'Ben Saïd', email: 'fatima@example.com',
    password: 'Customer@1234', phone: '+216 92 345 678', role: 'customer',
  },
  {
    firstName: 'Karim', lastName: 'Al-Mansouri', email: 'karim@example.com',
    password: 'Customer@1234', phone: '+216 95 456 789', role: 'customer',
  },
  {
    firstName: 'Nadia', lastName: 'Boucher', email: 'nadia@example.com',
    password: 'Customer@1234', phone: '+216 99 567 890', role: 'customer',
  },
];

const vehicles = [
  {
    name: 'Hyundai i10', brand: 'Hyundai', year: 2023, category: 'Économique', transmission: 'Manuelle',
    fuel: 'Essence', seats: 4, doors: 4, bags: 2, pricePerDay: 23, color: 'Blanc',
    plate: 'TU-123-HY', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: false, cruiseControl: false, parkingSensors: false, camera360: false, sunroof: false, heatedSeats: false },
    status: 'Disponible', isActive: true,
    description: 'Citadine économique idéale pour la ville.',
    tags: ['économique', 'ville', 'manuelle'],
    mileage: 28450, fuelTankCapacity: 45, depositAmount: 300, minDriverAge: 21,
    lastMaintenanceDate: new Date('2026-06-15'), nextMaintenanceDate: new Date('2026-09-15'),
    acquisitionDate: new Date('2023-01-10'), acquisitionCost: 12500,
  },
  {
    name: 'Renault Clio 5', brand: 'Renault', year: 2023, category: 'Économique', transmission: 'Manuelle',
    fuel: 'Essence', seats: 5, doors: 5, bags: 2, pricePerDay: 26, color: 'Gris',
    plate: 'TU-456-RC', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: false, cruiseControl: false, parkingSensors: false, camera360: false, sunroof: false, heatedSeats: false },
    status: 'Réservé', isActive: true,
    description: 'La référence des citadines. Confortable et fiable.',
    tags: ['économique', 'confortable'],
    mileage: 15230, fuelTankCapacity: 50, depositAmount: 350, minDriverAge: 21,
    lastMaintenanceDate: new Date('2026-07-01'), nextMaintenanceDate: new Date('2026-10-01'),
    acquisitionDate: new Date('2023-03-20'), acquisitionCost: 14200,
  },
  {
    name: 'Peugeot 301', brand: 'Peugeot', year: 2022, category: 'Berline', transmission: 'Manuelle',
    fuel: 'Essence', seats: 5, doors: 5, bags: 3, pricePerDay: 31, color: 'Noir',
    plate: 'TU-789-PG', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: false, cruiseControl: false, parkingSensors: false, camera360: false, sunroof: false, heatedSeats: false },
    status: 'Disponible', isActive: true,
    description: 'Berline spacieuse pour longs trajets en famille.',
    tags: ['berline', 'famille'],
    mileage: 42100, fuelTankCapacity: 55, depositAmount: 400, minDriverAge: 21,
    lastMaintenanceDate: new Date('2026-05-20'), nextMaintenanceDate: new Date('2026-08-20'),
    acquisitionDate: new Date('2022-05-15'), acquisitionCost: 15800,
  },
  {
    name: 'Volkswagen Golf 7', brand: 'Volkswagen', year: 2023, category: 'Compacte', transmission: 'Automatique',
    fuel: 'Essence', seats: 5, doors: 5, bags: 2, pricePerDay: 40, color: 'Bleu',
    plate: 'TU-012-VW', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: true, cruiseControl: true, parkingSensors: true, camera360: false, sunroof: false, heatedSeats: false },
    status: 'Disponible', isActive: true,
    description: 'Compacte premium avec technologie de pointe.',
    tags: ['premium', 'compacte', 'technologie'],
    mileage: 8900, fuelTankCapacity: 55, depositAmount: 500, minDriverAge: 21,
    lastMaintenanceDate: new Date('2026-07-10'), nextMaintenanceDate: new Date('2026-10-10'),
    acquisitionDate: new Date('2023-02-01'), acquisitionCost: 22500,
  },
  {
    name: 'Kia Sportage', brand: 'Kia', year: 2023, category: 'SUV', transmission: 'Automatique',
    fuel: 'Diesel', seats: 5, doors: 5, bags: 4, pricePerDay: 55, color: 'Argent',
    plate: 'TU-345-KS', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: true, cruiseControl: true, parkingSensors: true, camera360: true, sunroof: false, heatedSeats: false },
    status: 'Maintenance', isActive: true,
    description: 'SUV moderne et robuste pour explorer la Tunisie.',
    tags: ['suv', 'adventure', 'famille'],
    mileage: 19550, fuelTankCapacity: 60, depositAmount: 600, minDriverAge: 21,
    lastMaintenanceDate: new Date('2026-06-01'), nextMaintenanceDate: new Date('2026-09-01'),
    acquisitionDate: new Date('2023-04-10'), acquisitionCost: 28000,
  },
  {
    name: 'BMW Série 3', brand: 'BMW', year: 2022, category: 'Berline', transmission: 'Automatique',
    fuel: 'Essence', seats: 5, doors: 4, bags: 3, pricePerDay: 85, color: 'Noir métallisé',
    plate: 'AB-123-CD', images: [],
    model3dUrl: 'https://res.cloudinary.com/ddf8htsld/raw/upload/v1785019147/tunisia-car-rental/3d-models/bmw_3_series_325li.glb',
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: true, cruiseControl: true, parkingSensors: true, camera360: true, sunroof: true, heatedSeats: true },
    status: 'Disponible', isActive: true,
    description: 'Berline de luxe allemande alliant performance et confort.',
    tags: ['luxe', 'berline', 'performance'],
    mileage: 31200, fuelTankCapacity: 60, depositAmount: 800, minDriverAge: 25,
    lastMaintenanceDate: new Date('2026-07-05'), nextMaintenanceDate: new Date('2026-10-05'),
    acquisitionDate: new Date('2022-08-15'), acquisitionCost: 45000,
  },
  {
    name: 'Audi Q5', brand: 'Audi', year: 2021, category: 'SUV', transmission: 'Automatique',
    fuel: 'Diesel', seats: 5, doors: 5, bags: 4, pricePerDay: 95, color: 'Gris foncé',
    plate: 'EF-456-GH', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: true, cruiseControl: true, parkingSensors: true, camera360: true, sunroof: true, heatedSeats: true },
    status: 'Disponible', isActive: true,
    description: 'SUV premium Audi avec finition luxueuse.',
    tags: ['luxe', 'suv', 'premium'],
    mileage: 48920, fuelTankCapacity: 65, depositAmount: 900, minDriverAge: 25,
    lastMaintenanceDate: new Date('2026-06-20'), nextMaintenanceDate: new Date('2026-09-20'),
    acquisitionDate: new Date('2021-10-05'), acquisitionCost: 52000,
  },
  {
    name: 'Mercedes GLC', brand: 'Mercedes', year: 2023, category: 'SUV', transmission: 'Automatique',
    fuel: 'Essence', seats: 5, doors: 5, bags: 4, pricePerDay: 110, color: 'Blanc pur',
    plate: 'MN-012-OP', images: [],
    features: { ac: true, bluetooth: true, radio: true, usb: true, gps: true, cruiseControl: true, parkingSensors: true, camera360: true, sunroof: true, heatedSeats: true },
    status: 'Disponible', isActive: true,
    description: 'Le summum du luxe SUV.',
    tags: ['ultra-luxe', 'suv', 'prestige'],
    mileage: 5640, fuelTankCapacity: 66, depositAmount: 1000, minDriverAge: 25,
    lastMaintenanceDate: new Date('2026-07-15'), nextMaintenanceDate: new Date('2026-10-15'),
    acquisitionDate: new Date('2023-06-01'), acquisitionCost: 62000,
  },
  {
    name: 'Fiat Panda', brand: 'Fiat', year: 2022, category: 'Économique', transmission: 'Manuelle',
    fuel: 'Essence', seats: 5, doors: 4, bags: 2, pricePerDay: 20, color: 'Jaune',
    plate: 'FT-789-PN', images: [],
    features: { ac: false, bluetooth: false, radio: true, usb: false, gps: false, cruiseControl: false, parkingSensors: false, camera360: false, sunroof: false, heatedSeats: false },
    status: 'Disponible', isActive: true,
    description: 'Petite voiture pratique et économique.',
    tags: ['économique', 'basique', 'ville'],
    mileage: 56320, fuelTankCapacity: 40, depositAmount: 250, minDriverAge: 21,
    lastMaintenanceDate: new Date('2026-04-10'), nextMaintenanceDate: new Date('2026-07-10'),
    acquisitionDate: new Date('2022-02-20'), acquisitionCost: 9500,
  },
];

// Helper to add days to date
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function seed() {
  const uri = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/tunisia-car-rental';
  console.log(`\n🌱 Connecting to MongoDB: ${uri}`);
  await mongoose.connect(uri);
  console.log('✅ Connected!\n');

  // Clear existing
  await User.deleteMany({});
  await Vehicle.deleteMany({});
  await Reservation.deleteMany({});
  console.log('🗑️  Cleared existing data\n');

  // Seed users
  const createdUsers: any[] = [];
  for (const u of users) {
    const hashed = await bcrypt.hash(u.password, 12);
    const user = await User.create({ ...u, password: hashed });
    createdUsers.push(user);
    console.log(`👤 Created user: ${u.email} (${u.role}) — password: ${u.password}`);
  }

  console.log('');

  // Seed vehicles
  const createdVehicles: any[] = [];
  for (const v of vehicles) {
    const vehicle = await Vehicle.create(v);
    createdVehicles.push(vehicle);
    console.log(`🚗 Created vehicle: ${v.name} (${v.category}) — ${v.pricePerDay} TND/day`);
  }

  console.log('\n');

  // Seed reservations with realistic data
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const reservations = [
    // Past completed reservations
    {
      vehicle: createdVehicles[0]._id,
      user: createdUsers[1]._id,
      pickupLocation: 'Aéroport Monastir',
      dropoffLocation: 'Centre Ville Sousse',
      pickupDate: addDays(today, -30),
      dropoffDate: addDays(today, -25),
      driverAge: 35,
      totalDays: 5,
      pricePerDay: 23,
      subtotalHT: 96.64,
      tva: 18.36,
      totalTTC: 115,
      depositAmount: 300,
      paymentOption: 'moitie',
      amountPaid: 115,
      remainingBalance: 0,
      paymentStatus: 'paid',
      paymentMethod: 'carte',
      paymentReference: 'TXN-2026-07-01-001',
      status: 'completed',
      mileageAtPickup: 28450,
      mileageAtDropoff: 28650,
      internalNotes: 'Client satisfait, aucun problème',
      completedAt: addDays(today, -25),
    },
    {
      vehicle: createdVehicles[2]._id,
      user: createdUsers[2]._id,
      pickupLocation: 'Hôtel El Mouradi',
      dropoffLocation: 'Aéroport Tunis',
      pickupDate: addDays(today, -15),
      dropoffDate: addDays(today, -10),
      driverAge: 42,
      totalDays: 5,
      pricePerDay: 31,
      subtotalHT: 130.25,
      tva: 24.75,
      totalTTC: 155,
      depositAmount: 400,
      paymentOption: 'total',
      amountPaid: 155,
      remainingBalance: 0,
      paymentStatus: 'paid',
      paymentMethod: 'espèces',
      paymentReference: 'ESP-2026-06-25-001',
      status: 'completed',
      mileageAtPickup: 42100,
      mileageAtDropoff: 42560,
      internalNotes: 'Paiement en espèces à la restitution',
      completedAt: addDays(today, -10),
    },
  ];

  for (const r of reservations) {
    await Reservation.create(r);
    console.log(`📅 Created reservation: ✅ ${r.status} - ${createdUsers[1].firstName} → ${createdVehicles[0].name}`);
  }

  console.log('\n✅ Seed complete!');
  console.log('\n📋 Login credentials:');
  console.log('   Admin:    admin@tunisiacarrental.com / Admin@1234');
  console.log('   Customer: ahmed@example.com / Customer@1234');
  console.log('   Customer: fatima@example.com / Customer@1234');
  console.log('   Customer: karim@example.com / Customer@1234');
  console.log('   Customer: nadia@example.com / Customer@1234');
  console.log('\n📊 Test Data Summary:');
  console.log(`   ✅ 9 vehicles (various categories and prices)`);
  console.log(`   ✅ 5 users (1 admin + 4 customers)`);
  console.log(`   ✅ 2 completed reservations (paid, with mileage)`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
