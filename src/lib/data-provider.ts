
export interface Sale {
  id: number;
  name: string;
  orderDate: string;
  price: number;
  note: string;
  cs: string;
  isEditing?: boolean;
}

export interface Installation {
  id: number;
  location: string;
  itemType: string;
  time: string;
  date: string;
  progress: number;
  technician: string;
  helper: string;
  serviceFee: number;
  isEditing?: boolean;
}

const initialSalesData: Sale[] = [
  { id: 1, name: 'Produk A', price: 150000, cs: 'Anna', note: 'Pemasangan mendesak', orderDate: '2024-07-25' },
  { id: 2, name: 'Produk B', price: 250000, cs: 'Anna', note: '-', orderDate: '2024-07-26' },
  { id: 3, name: 'Produk C', price: 350000, cs: 'Benny', note: 'Customer prioritas', orderDate: '2024-07-26' },
  { id: 4, name: 'Produk D', price: 450000, cs: 'Benny', note: '-', orderDate: '2024-07-27' },
];

const initialInstallationData: Installation[] = [
  { id: 1, location: 'Gedung A, Lt. 5', technician: 'Budi', helper: 'Joko', serviceFee: 200000, itemType: 'CCTV Outdoor 5MP', time: '08:00', date: '2024-07-28', progress: 20 },
  { id: 2, location: 'Ruko B, Area Kasir', technician: 'Andi', helper: 'Joko', serviceFee: 150000, itemType: 'CCTV Indoor 2MP', time: '09:30', date: '2024-07-28', progress: 50 },
  { id: 3, location: 'Perumahan C, Blok-12', technician: 'Siti', helper: 'Rina', serviceFee: 300000, itemType: 'Paket 4-Kamera', time: '11:00', date: '2024-07-29', progress: 0 },
  { id: 4, location: 'Gudang D, Pintu Masuk', technician: 'Eka', helper: 'Rina', serviceFee: 250000, itemType: 'CCTV Outdoor 8MP', time: '14:00', date: '2024-07-29', progress: 90 },
];

const getFromStorage = <T>(key: string, initialData: T[]): T[] => {
  if (typeof window === 'undefined') {
    return initialData;
  }
  try {
    const item = window.localStorage.getItem(key);
    if (item) {
      return JSON.parse(item);
    } else {
      window.localStorage.setItem(key, JSON.stringify(initialData));
      return initialData;
    }
  } catch (error) {
    console.error(`Error reading from localStorage key “${key}”:`, error);
    return initialData;
  }
};

const saveToStorage = <T>(key: string, data: T[]) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(key, JSON.stringify(data));
  }
};


// Sales Data
export const getSalesData = (): Sale[] => getFromStorage('salesData', initialSalesData);

export const addSale = (newSale: Omit<Sale, 'id' | 'orderDate'>) => {
  const sales = getSalesData();
  const saleToAdd: Sale = {
    ...newSale,
    id: Date.now(),
    orderDate: new Date().toISOString().split('T')[0],
  };
  saveToStorage('salesData', [...sales, saleToAdd]);
};

export const updateSale = (id: number, updatedData: Partial<Omit<Sale, 'id'>>) => {
  const sales = getSalesData();
  const updatedSales = sales.map(s => s.id === id ? { ...s, ...updatedData, isEditing: false } : s);
  saveToStorage('salesData', updatedSales);
};

export const deleteSale = (id: number) => {
  const sales = getSalesData();
  saveToStorage('salesData', sales.filter(s => s.id !== id));
};


// Installation Data
export const getInstallationData = (): Installation[] => getFromStorage('installationData', initialInstallationData);

export const addInstallation = (newInstallation: Omit<Installation, 'id' | 'date' | 'time' | 'progress'>) => {
  const installations = getInstallationData();
  const now = new Date();
  const installationToAdd: Installation = {
    ...newInstallation,
    id: Date.now(),
    date: now.toISOString().split('T')[0],
    time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }),
    progress: 0,
  };
  saveToStorage('installationData', [...installations, installationToAdd]);
};

export const updateInstallation = (id: number, updatedData: Partial<Omit<Installation, 'id'>>) => {
  const installations = getInstallationData();
  const updatedInstallations = installations.map(i => i.id === id ? { ...i, ...updatedData, isEditing: false } : i);
  saveToStorage('installationData', updatedInstallations);
};

export const deleteInstallation = (id: number) => {
  const installations = getInstallationData();
  saveToStorage('installationData', installations.filter(i => i.id !== id));
};

// Clear completed data
export const clearCompletedData = () => {
    // For now, let's assume all sales are converted to installations and installations with 100% progress are "completed".
    // A more robust system might link sales to installations.
    // This function will clear all sales and all 100% progress installations.
    const installations = getInstallationData();
    const remainingInstallations = installations.filter(i => i.progress < 100);
    
    saveToStorage('salesData', []); // Clear all sales
    saveToStorage('installationData', remainingInstallations); // Keep only ongoing installations
}
