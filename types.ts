
export type MedicalState = 'Buono' | 'Discreto' | 'Grave' | 'Critico';
export type ConditionType = 'Acuto' | 'Cronico' | '';
export type UserRole = 'admin' | 'collaborator';

export interface JournalEntry {
  id: string;
  date: string;
  healthStatus: string;
  aloeDosage: string;
  weight?: string;
}

export interface Patient {
  id: string;
  workspaceId: string;
  firstName: string;      // Nome
  lastName: string;       // Cognome
  phone: string;          // Telefono
  address: string;        // Indirizzo
  city: string;           // Città
  medicalCondition: string; // Patologia
  aloeTweak: string;      // Cura
  testResults?: string;   // Controllo Esami
  treatmentDuration?: string; // Durata Cura (3, 6, 9, 12 mesi)
  dosageMorningWhole?: string;
  dosageMorningFraction?: string;
  dosageEveningWhole?: string;
  dosageEveningFraction?: string;
  salespersonId?: string; // Tagging who it belongs to
  journal?: JournalEntry[]; // Keep for future tracking
  dosageInitial?: string;
  dosageEarlyDays?: string;
  dosageMidDays?: string;
  dosageLateDays?: string;
  showMaintenance?: boolean;
  showWhatsappText?: boolean;
}

export interface WorkspaceUser {
  id: string;
  workspaceId: string;
  salespersonId: string;
  username: string;
  email?: string; // Notification Email
  userId?: string; // Linked Supabase Auth ID
  password?: string;
  magicCode?: string;
  inviteStatus?: 'pending' | 'active';
  phone?: string;
  name?: string;
  availability?: string;
}

export interface ModifierGroup {
  id: string;
  workspaceId: string;
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  workspaceId: string;
  name: string;
  sku?: string;
  variantMap?: Record<string, Record<string, string>>; // e.g. { "ALOE-S": { "Size": "Small" } }
  price: number;
  costPerItem: number;
  labourCost: number;
  externalCommission: number;
  modifierGroupIds: string[];
}

export interface GeneralCost {
  id: string;
  workspaceId: string;
  name: string;
  amount: number;
  category: string;
  date: string;
  isRecurring?: boolean;
}

export interface Salesperson {
  id: string;
  workspaceId: string;
  name: string;
  isHidden?: boolean;
}

export interface RawMaterial {
  id: string;
  workspaceId: string;
  name: string;
  unit: string;
  totalQuantity: number;
  totalPrice: number;
}

export interface IngredientRequirement {
  name: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
  rawMaterialId?: string;
}

export interface Recipe {
  id: string;
  workspaceId: string;
  productId?: string;
  modifierGroupId?: string;
  modifierOption?: string;
  ingredients: IngredientRequirement[];
}

export interface OrderItem {
  productId: string;
  selectedModifiers: Record<string, string[]>;
  quantity: number;
}

export interface Order {
  id: string;
  workspaceId: string;
  patientId: string;
  items: OrderItem[];
  date: string;
  createdAt?: string;
  isExternal: boolean;
  isHome?: boolean;
  isLab?: boolean;
  isShipping?: boolean;
  isDelivery?: boolean;
  isFree?: boolean;
  hasDiscount?: boolean;
  commission: number;
  salespersonId?: string;
  status: 'In attesa' | 'Completato';
}

export interface CityFolder {
  id: string;
  workspaceId: string;
  name: string;
}

export interface Workspace {
  id: string;
  name: string;
  ownerEmail?: string; // Admin Notification Email
  adminContactEmail?: string; // Email used for sending invites
  adminPassword?: string; // Deprecated
  ownerId?: string; // Linked Supabase Auth ID
  disclaimer?: string; // Disclaimer text shown at the bottom of patient PDFs
  ownerName?: string;
  ownerPhone?: string;
  ownerAvailability?: string;
}

export interface LaborRecord {
  id: string;
  workspaceId: string;
  salespersonId: string;
  hours: number;
  hourlyRate: number;
  date: string;
  createdAt?: string;
  notes?: string;
}

export interface Appointment {
  id: string;
  workspaceId: string;
  patientId: string;
  salespersonId?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm (24hr)
  note?: string;
  createdAt?: string;
}

export interface AppData {
  patients: Patient[];
  products: Product[];
  orders: Order[];
  recipes: Recipe[];
  cities: CityFolder[];
  modifierGroups: ModifierGroup[];
  salespersons: Salesperson[];
  generalCosts: GeneralCost[];
  workspaceUsers: WorkspaceUser[];
  rawMaterials: RawMaterial[];
  laborRecords: LaborRecord[];
  appointments: Appointment[];
}

