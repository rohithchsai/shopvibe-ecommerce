package com.ecommerce;

import com.ecommerce.entity.*;
import com.ecommerce.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@SpringBootApplication
public class EcommerceApplication {
    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(UserRepository userRepo, CategoryRepository catRepo,
                                ProductRepository prodRepo, PasswordEncoder encoder) {
        return args -> {
            // Create roles
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@shop.com");
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            admin.setFirstName("Admin");
            admin.setLastName("User");
            userRepo.save(admin);

            User user = new User();
            user.setUsername("user");
            user.setEmail("user@shop.com");
            user.setPassword(encoder.encode("user123"));
            user.setRole(Role.USER);
            user.setFirstName("John");
            user.setLastName("Doe");
            userRepo.save(user);

            // Categories
            Category electronics = new Category();
            electronics.setName("Electronics");
            electronics.setDescription("Gadgets and electronic devices");
            electronics.setImageUrl("https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400");
            catRepo.save(electronics);

            Category fashion = new Category();
            fashion.setName("Fashion");
            fashion.setDescription("Clothing and accessories");
            fashion.setImageUrl("https://images.unsplash.com/photo-1445205170230-053b83016050?w=400");
            catRepo.save(fashion);

            Category home = new Category();
            home.setName("Home & Living");
            home.setDescription("Furniture and home decor");
            home.setImageUrl("https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400");
            catRepo.save(home);

            Category sports = new Category();
            sports.setName("Sports");
            sports.setDescription("Sports and outdoor equipment");
            sports.setImageUrl("https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400");
            catRepo.save(sports);

            Category books = new Category();
            books.setName("Books");
            books.setDescription("Books and educational material");
            books.setImageUrl("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400");
            catRepo.save(books);

            // Products
            List<Product> products = List.of(
                createProduct("iPhone 15 Pro", "Latest Apple flagship with titanium design", new BigDecimal("99999"), electronics, "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400", 50, true),
                createProduct("Samsung Galaxy S24", "Premium Android experience", new BigDecimal("79999"), electronics, "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400", 40, true),
                createProduct("Sony Headphones WH-1000XM5", "Industry-leading noise cancellation", new BigDecimal("24999"), electronics, "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", 100, false),
                createProduct("MacBook Air M3", "Supercharged by M3 chip", new BigDecimal("114900"), electronics, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", 25, true),
                createProduct("Men's Classic Jacket", "Premium leather jacket for all occasions", new BigDecimal("4999"), fashion, "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", 200, false),
                createProduct("Women's Summer Dress", "Floral print lightweight dress", new BigDecimal("1999"), fashion, "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", 150, true),
                createProduct("Running Sneakers", "High performance running shoes", new BigDecimal("3499"), fashion, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", 120, false),
                createProduct("Minimalist Desk Lamp", "LED desk lamp with USB charging", new BigDecimal("1299"), home, "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400", 80, false),
                createProduct("Ergonomic Office Chair", "Premium lumbar support chair", new BigDecimal("15999"), home, "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400", 30, true),
                createProduct("Yoga Mat Pro", "Non-slip professional yoga mat", new BigDecimal("2499"), sports, "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400", 200, false),
                createProduct("Dumbbell Set 20kg", "Adjustable rubber dumbbell set", new BigDecimal("3999"), sports, "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400", 60, true),
                createProduct("Clean Code", "A Handbook of Agile Software Craftsmanship", new BigDecimal("799"), books, "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400", 300, false)
            );
            prodRepo.saveAll(products);

            System.out.println("✅ Sample data initialized successfully!");
            System.out.println("👤 Admin: admin / admin123");
            System.out.println("👤 User:  user / user123");
        };
    }

    private Product createProduct(String name, String desc, BigDecimal price, Category cat,
                                   String imageUrl, int stock, boolean featured) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(desc);
        p.setPrice(price);
        p.setCategory(cat);
        p.setImageUrl(imageUrl);
        p.setStockQuantity(stock);
        p.setFeatured(featured);
        p.setActive(true);
        return p;
    }
}
