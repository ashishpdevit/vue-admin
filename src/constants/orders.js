export const ORDER_TABS = [
  { value: 'all', label: 'All', count: 435 },
  { value: 'in-transit', label: 'In Transit', count: 153 },
  { value: 'delivered', label: 'Delivered', count: 26 },
  { value: 'returns', label: 'Returns', count: 185 },
  { value: 'canceled', label: 'Canceled', count: 49 },
]

export const PAYMENT_STATUS_THEMES = {
  paid: { label: 'Paid', color: 'success' },
  pending: { label: 'Pending', color: 'info' },
  failed: { label: 'Failed', color: 'danger' },
  cancelled: { label: 'Cancelled', color: 'warning' },
  canceled: { label: 'Cancelled', color: 'warning' },
}

export const DELIVERY_STATUS_THEMES = {
  shipped: { label: 'Shipped', color: 'primary' },
  processing: { label: 'Processing', color: 'info' },
  delivered: { label: 'Delivered', color: 'success' },
  'on hold': { label: 'On Hold', color: 'warning' },
  cancelled: { label: 'Cancelled', color: 'danger' },
  canceled: { label: 'Cancelled', color: 'danger' },
}

export const ORDER_TABLE_COLUMNS = [
  { key: 'orderId', label: 'Order ID', width: '140px' },
  { key: 'date', label: 'Date', width: '140px' },
  { key: 'customer', label: 'Customer', width: '180px' },
  { key: 'total', label: 'Total', width: '120px' },
  { key: 'paymentStatus', label: 'Payment Status', width: '140px' },
  { key: 'items', label: 'Items', width: '110px' },
  { key: 'deliveryStatus', label: 'Delivery Status', width: '150px' },
  { key: 'carrier', label: 'Carrier', width: '140px' },
]

export const DEFAULT_DATE_RANGE = { label: 'Sep 06 - Oct 06, 2025', value: '2025-09-06:2025-10-06' }
