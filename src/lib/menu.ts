// The shape of chez-maman-suzqnne.json 
// field names as in shared /seed 
export interface Vendor {
    id: string; 
    name: string;
    kind: string;
    phone: string;
    opensAt: string;
    closesAt: string;
}
export interface Market {
    id: string;
    name: string;
    quarter: string;
}
export interface MenuItem {
    id: string;
    name: string;
    type: "Meal";
    priceFcfa: number ;
    available: boolean;
    portion: "SINGLE" | "DOUBLE" | "FAMILY";
    spicy: boolean;
    servedHot: boolean;
}
export interface VendorMenu {
    vendor: Vendor;
    market: Market; 
    items: MenuItem[];
}
 export const MENU_URL = "/data/chez-maman-suzanne.json";