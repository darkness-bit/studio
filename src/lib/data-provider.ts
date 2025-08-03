

export interface Sale {
  id: number;
  name: string;
  orderDate: string;
  price: number;
  quantity: number;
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

export interface StockItem {
    id: number;
    name: string;
    quantity: number;
    isEditing?: boolean;
}

const initialSalesData: Sale[] = [
  { id: 1, name: 'Produk A', price: 150000, quantity: 1, cs: 'Anna', note: 'Pemasangan mendesak', orderDate: '2024-07-25' },
  { id: 2, name: 'Produk B', price: 250000, quantity: 2, cs: 'Anna', note: '-', orderDate: '2024-07-26' },
  { id: 3, name: 'Produk C', price: 350000, quantity: 1, cs: 'Benny', note: 'Customer prioritas', orderDate: '2024-07-26' },
  { id: 4, name: 'Produk D', price: 450000, quantity: 3, cs: 'Benny', note: '-', orderDate: '2024-07-27' },
];

const initialInstallationData: Installation[] = [
  { id: 1, location: 'Gedung A, Lt. 5', technician: 'Budi', helper: 'Joko', serviceFee: 200000, itemType: 'CCTV Outdoor 5MP', time: '08:00', date: '2024-07-28', progress: 20 },
  { id: 2, location: 'Ruko B, Area Kasir', technician: 'Andi', helper: 'Joko', serviceFee: 150000, itemType: 'CCTV Indoor 2MP', time: '09:30', date: '2024-07-28', progress: 50 },
  { id: 3, location: 'Perumahan C, Blok-12', technician: 'Siti', helper: 'Rina', serviceFee: 300000, itemType: 'Paket 4-Kamera', time: '11:00', date: '2024-07-29', progress: 0 },
  { id: 4, location: 'Gudang D, Pintu Masuk', technician: 'Eka', helper: 'Rina', serviceFee: 250000, itemType: 'CCTV Outdoor 8MP', time: '14:00', date: '2024-07-29', progress: 90 },
];

const initialIncomingStock: StockItem[] = [
  { id: 1, name: 'Produk A', quantity: 50, isEditing: false },
  { id: 2, name: 'Produk B', quantity: 30, isEditing: false },
  { id: 3, name: 'Produk C', quantity: 75, isEditing: false },
];

const initialOutgoingStock: StockItem[] = [
  { id: 1, name: 'Produk A', quantity: 10, isEditing: false },
  { id: 2, name: 'Produk D', quantity: 5, isEditing: false },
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

  // Update stock
  const incomingStock = getIncomingStock();
  const outgoingStock = getOutgoingStock();
  const saleQuantity = newSale.quantity;

  const stockItem = incomingStock.find(item => item.name.toLowerCase() === newSale.name.toLowerCase());

  // Always record to outgoing stock
  const existingOutgoing = outgoingStock.find(item => item.name.toLowerCase() === newSale.name.toLowerCase());
  if (existingOutgoing) {
      const updatedOutgoingStock = outgoingStock.map(item =>
          item.id === existingOutgoing.id ? { ...item, quantity: item.quantity + saleQuantity } : item
      );
      saveToStorage('outgoingStock', updatedOutgoingStock);
  } else {
      const newOutgoingItem: StockItem = {
          id: Date.now(),
          name: newSale.name,
          quantity: saleQuantity,
          isEditing: false,
      };
      saveToStorage('outgoingStock', [...outgoingStock, newOutgoingItem]);
  }

  // If item exists in incoming stock, decrease its quantity
  if (stockItem) {
    const updatedIncomingStock = incomingStock.map(item =>
      item.id === stockItem.id ? { ...item, quantity: Math.max(0, item.quantity - saleQuantity) } : item
    );
    saveToStorage('incomingStock', updatedIncomingStock.filter(item => item.quantity > 0)); // Remove if quantity is 0
  }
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

// Stock Data
export const getIncomingStock = (): StockItem[] => getFromStorage('incomingStock', initialIncomingStock);
export const getOutgoingStock = (): StockItem[] => getFromStorage('outgoingStock', initialOutgoingStock);

export const addStockItem = (type: 'incoming' | 'outgoing', item: Omit<StockItem, 'id' | 'isEditing'>) => {
    const stockList = type === 'incoming' ? getIncomingStock() : getOutgoingStock();
    const key = type === 'incoming' ? 'incomingStock' : 'outgoingStock';

    const existingItem = stockList.find(i => i.name.toLowerCase() === item.name.toLowerCase());
    if(existingItem) {
        const updatedList = stockList.map(i => i.id === existingItem.id ? {...i, quantity: i.quantity + item.quantity} : i);
        saveToStorage(key, updatedList);
    } else {
        const newItem: StockItem = {...item, id: Date.now(), isEditing: false };
        saveToStorage(key, [...stockList, newItem]);
    }
};

export const updateStockItem = (type: 'incoming' | 'outgoing', id: number, data: Partial<StockItem>) => {
    const stockList = type === 'incoming' ? getIncomingStock() : getOutgoingStock();
    const key = type === 'incoming' ? 'incomingStock' : 'outgoingStock';
    const updatedList = stockList.map(i => i.id === id ? {...i, ...data, isEditing: false} : i);
    saveToStorage(key, updatedList);
};

export const deleteStockItem = (type: 'incoming' | 'outgoing', id: number) => {
    const stockList = type === 'incoming' ? getIncomingStock() : getOutgoingStock();
    const key = type === 'incoming' ? 'incomingStock' : 'outgoingStock';
    saveToStorage(key, stockList.filter(i => i.id !== id));
}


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
