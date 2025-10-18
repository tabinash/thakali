// Shared types for the semi‑ecommerce MVP (localStorage powered)

export type Dish = {
	id: string;
	title: string;
	category?: string;
	image: string;
	price: number;
	originalPrice?: number;
	rating?: number;
	badge?: string;
};

export type CartItem = {
	id: string; // dish id
	title: string;
	image: string;
	price: number;
	quantity: number;
};

export type CartSnapshot = {
	items: CartItem[];
	updatedAt: number; // epoch ms for debugging/expiry in the future
};

export type CartContextValue = {
	items: CartItem[];
	count: number; // total quantity
	subtotal: number;
	isOpen: boolean;
	orders: Order[];
	open: () => void;
	close: () => void;
	toggle: () => void;
	addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
	removeItem: (id: string) => void;
	updateQty: (id: string, quantity: number) => void;
	clear: () => void;
	placeOrder: (meta?: { name?: string; phone?: string; notes?: string }) => Order | null;
};

export type OrderStatus = "placed" | "ready" | "completed" | "cancelled";

export type Order = {
	id: string;
	items: CartItem[];
	subtotal: number;
	createdAt: number; // epoch ms
	status: OrderStatus;
	name?: string;
	phone?: string;
	notes?: string;
};

export type OrdersSnapshot = {
	orders: Order[];
	updatedAt: number;
};

