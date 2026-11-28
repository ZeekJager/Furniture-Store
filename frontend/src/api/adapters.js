// Spring Boot DTOs -> the shapes the UI uses.
// Components only ever see these shapes, so backend field names live in one file.

export const toProduct = (dto) => ({
  id: dto.productId,
  title: dto.productName,
  description: dto.description,
  image: dto.image,
  price: dto.specialPrice,
  originalPrice: dto.price,
  discount: dto.discount,
  company: dto.brand ?? '',
  colors: dto.colors?.length ? dto.colors : ['#1f2937'],
  featured: dto.featured,
  freeShipping: dto.freeShipping,
  stock: dto.quantity,
});

// Spring pages are 0-based; the UI and the URL are 1-based.
export const toPageMeta = (page) => ({
  pagination: {
    page: page.pageNumber + 1,
    pageCount: page.totalPages,
    pageSize: page.pageSize,
    total: page.totalElements,
  },
});

export const toOrder = (dto) => ({
  id: dto.orderId,
  date: dto.orderDate,
  status: dto.orderStatus,
  total: dto.totalAmount,
  paymentMethod: dto.payment?.paymentMethod ?? '',
  numItems: (dto.orderItems ?? []).reduce((sum, item) => sum + item.quantity, 0),
});

export const isAuthError = (error) =>
  [401, 403].includes(error?.response?.status);

export const getErrorMessage = (error, fallback = 'Something went wrong') => {
  if (!error?.response) {
    return "Can't reach the Deluxe API. Please try again in a moment.";
  }
  const data = error.response.data;
  if (typeof data === 'string' && data) return data;
  if (data?.message) return data.message;
  // Bean Validation errors come back as { field: message }
  const fieldMessage = data && Object.values(data).find((v) => typeof v === 'string');
  return fieldMessage || fallback;
};
