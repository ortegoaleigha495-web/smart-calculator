
export interface BoxItem {
  id: string;
  length: number;
  width: number;
  height: number;
  quantity: number;
  label: string;
}

export interface VolumeSummary {
  totalVolume: number;
  totalQuantity: number;
  itemCount: number;
}
