package com.ecommerce.project.config;

import com.ecommerce.project.model.Category;
import com.ecommerce.project.model.Product;
import com.ecommerce.project.repositories.CategoryRepository;
import com.ecommerce.project.repositories.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Seeds the Deluxe Store catalog on an empty database so the storefront has
 * something to show on first run. Disable with SEED_PRODUCTS=false.
 * Product photos are from Pexels (free to use under the Pexels license).
 */
@Component
@ConditionalOnProperty(name = "app.seed.products", havingValue = "true", matchIfMissing = true)
public class DataSeeder implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataSeeder.class);

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public DataSeeder(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (productRepository.count() > 0) {
            return;
        }

        Category sofas = category("Sofas");
        Category chairs = category("Chairs");
        Category tables = category("Tables");
        Category bedroom = category("Bedroom");
        Category kids = category("Kids Room");

        List<Product> products = new ArrayList<>();

        // Sofas
        products.add(product(sofas, "Bole L-Shaped Sectional", "Deluxe Atelier", 145000, 5, 8, true, false, 12289393,
                "A deep-seated L-shaped sectional with feather-blend cushions, sized for family living rooms and long weekend films.",
                "#4B5563", "#D6CFC4"));
        products.add(product(sofas, "Addis Leather Sectional", "Deluxe Atelier", 198000, 0, 4, false, false, 4740494,
                "Full-grain leather on a solid hardwood frame. Ages beautifully and only gets more comfortable with time.",
                "#5C3A21", "#1F1F1F"));
        products.add(product(sofas, "Kazanchis Three-Seat Sofa", "Habesha Home", 72500, 0, 12, false, true, 4846097,
                "A clean-lined velvet three-seater with removable, washable covers. Built for small flats that still host big families.",
                "#2F4A3A", "#D6CFC4"));
        products.add(product(sofas, "Sheger Sleeper Sofa", "Urban Nest", 89000, 10, 10, false, false, 7166930,
                "Folds out into a full-size bed in seconds, so guests get a proper night's sleep in the living room.",
                "#C4B5A5", "#374151"));
        products.add(product(sofas, "Unity Modular Sectional", "Urban Nest", 165000, 0, 5, false, false, 4172381,
                "A modular sectional you can rearrange as your room changes, with hidden storage in the corner seat.",
                "#6B7280", "#3F2E22"));

        // Chairs
        products.add(product(chairs, "Gondar Wingback Chair", "Deluxe Atelier", 32000, 0, 15, true, false, 8135280,
                "A classic wingback with a high, supportive back and hand-turned legs. The reading chair you'll keep for decades.",
                "#2F4858", "#8B5E3C"));
        products.add(product(chairs, "Summit Ergonomic Office Chair", "Deluxe Atelier", 24500, 10, 25, true, true, 14245340,
                "Adjustable lumbar support, a padded seat and 4D armrests, made for long days at the desk.",
                "#F3F4F6", "#111827"));
        products.add(product(chairs, "Lagu Accent Chair", "Habesha Home", 21000, 0, 18, false, false, 11990275,
                "A sculpted accent chair with a soft bouclé finish that brightens any corner.",
                "#E5DED3", "#C2A878"));
        products.add(product(chairs, "Bole Dining Chair", "Nile & Oak", 12900, 0, 40, false, true, 8113029,
                "A lightweight dining chair with a contoured seat. Sold individually so you can mix and match.",
                "#1F2937", "#D4A373"));
        products.add(product(chairs, "Merkato Bar Stool Set", "Urban Nest", 38500, 15, 12, false, true, 7061401,
                "A set of two counter-height stools with footrests and a powder-coated steel base.",
                "#111827", "#B08968"));

        // Tables
        products.add(product(tables, "Wanza Wood Coffee Table", "Entoto Craft", 22800, 0, 14, true, false, 6661224,
                "Solid wanza hardwood, hand-finished by craftsmen in Addis Ababa, with a lower shelf for books and trays.",
                "#8B5E3C", "#5C3A21"));
        products.add(product(tables, "Entoto Six-Seat Dining Table", "Entoto Craft", 64000, 0, 6, false, false, 7180275,
                "A generous round table in solid wood that seats six, built for long lunches and coffee ceremonies.",
                "#A47148", "#6F4E37"));
        products.add(product(tables, "Carrara Marble Side Table", "Deluxe Atelier", 15400, 0, 20, false, true, 6078537,
                "A real marble top on a slim brass-finished base. Small footprint, big statement.",
                "#F3F4F6", "#B08D57"));
        products.add(product(tables, "Arada Console Table", "Nile & Oak", 18700, 5, 16, false, false, 9566054,
                "A slim console for entryways and hallways, with a hidden drawer for keys and mail.",
                "#D6B88F", "#3F3F46"));

        // Bedroom
        products.add(product(bedroom, "Simien King Platform Bed", "Entoto Craft", 118000, 0, 6, true, false, 12277278,
                "A low king platform bed with a slatted base, so no box spring is needed. Calm, solid and quiet.",
                "#8B5E3C", "#D6CFC4"));
        products.add(product(bedroom, "Lalibela Upholstered Queen Bed", "Habesha Home", 96000, 10, 7, true, false, 8135248,
                "A padded, channel-tufted headboard on a queen frame, made for reading in bed.",
                "#9CA3AF", "#2F4858"));
        products.add(product(bedroom, "Tana Storage Bed", "Nile & Oak", 104000, 0, 5, false, false, 6969935,
                "Gas-lift storage under the mattress gives you a second wardrobe's worth of space.",
                "#E5DED3", "#4B5563"));

        // Kids Room
        products.add(product(kids, "Twin Peaks Bunk Bed", "Urban Nest", 58000, 0, 9, false, false, 5137981,
                "A sturdy twin-over-twin bunk with full-length guard rails and an integrated ladder.",
                "#FFFFFF", "#60A5FA"));
        products.add(product(kids, "Little Scholar Study Desk", "Nile & Oak", 16500, 0, 20, false, true, 6670652,
                "A height-adjustable desk that grows with your child, from first drawings to final exams.",
                "#F3F4F6", "#FCD34D"));
        products.add(product(kids, "Tidy Cubby Toy Storage", "Urban Nest", 9800, 0, 30, false, true, 3932937,
                "Nine open cubbies with fabric bins make cleanup a game instead of a chore.",
                "#FFFFFF", "#A7F3D0"));
        products.add(product(kids, "Little Oak Kids Stool", "Habesha Home", 4800, 0, 50, false, true, 6692932,
                "A tip-resistant little stool in natural wood, light enough for small hands to carry.",
                "#D6B88F", "#FFFFFF"));

        productRepository.saveAll(products);
        logger.info("Seeded {} products in {} categories", products.size(), categoryRepository.count());
    }

    private Category category(String name) {
        Category existing = categoryRepository.findByCategoryName(name);
        if (existing != null) {
            return existing;
        }
        Category category = new Category();
        category.setCategoryName(name);
        return categoryRepository.save(category);
    }

    private Product product(Category category, String name, String brand, double price, double discount, int quantity,
                            boolean featured, boolean freeShipping, int pexelsId, String description, String... colors) {
        Product product = new Product();
        product.setCategory(category);
        product.setProductName(name);
        product.setBrand(brand);
        product.setDescription(description);
        product.setPrice(price);
        product.setDiscount(discount);
        product.setSpecialPrice(price - (discount * 0.01) * price);
        product.setQuantity(quantity);
        product.setFeatured(featured);
        product.setFreeShipping(freeShipping);
        product.setColors(new ArrayList<>(List.of(colors)));
        product.setImage("https://images.pexels.com/photos/" + pexelsId + "/pexels-photo-" + pexelsId
                + ".jpeg?auto=compress&cs=tinysrgb&w=800");
        return product;
    }
}
