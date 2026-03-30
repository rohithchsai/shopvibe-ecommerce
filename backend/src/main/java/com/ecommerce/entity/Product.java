package com.ecommerce.entity;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity @Table(name = "products")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String name;
    @Column(length = 2000) private String description;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal price;
    private String imageUrl;
    private int stockQuantity;
    private boolean featured = false;
    private boolean active = true;
    private double rating = 0.0;
    private int reviewCount = 0;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "category_id") private Category category;
    @Column(updatable = false) private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();
    @PreUpdate public void preUpdate() { this.updatedAt = LocalDateTime.now(); }
}
