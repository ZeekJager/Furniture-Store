package com.ecommerce.project.payload;

public record ProductFilter(String keyword,
                            String category,
                            String brand,
                            Double maxPrice,
                            Boolean freeShipping,
                            Boolean featured) {
}
