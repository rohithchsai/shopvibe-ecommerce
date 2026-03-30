package com.ecommerce.service;
import com.ecommerce.dto.ProductRequest;
import com.ecommerce.entity.*;
import com.ecommerce.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<Product> getAll() { return productRepository.findByActiveTrue(); }
    public List<Product> getAllAdmin() { return productRepository.findAll(); }
    public Product getById(Long id) { return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found")); }
    public List<Product> getByCategory(Long categoryId) { return productRepository.findByCategoryIdAndActiveTrue(categoryId); }
    public List<Product> getFeatured() { return productRepository.findByFeaturedTrueAndActiveTrue(); }
    public List<Product> search(String q) { return productRepository.searchProducts(q); }

    public Product create(ProductRequest req) {
        Category cat = categoryRepository.findById(req.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Category not found"));
        Product p = new Product();
        mapToProduct(p, req, cat);
        return productRepository.save(p);
    }

    public Product update(Long id, ProductRequest req) {
        Category cat = categoryRepository.findById(req.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Category not found"));
        Product p = getById(id);
        mapToProduct(p, req, cat);
        return productRepository.save(p);
    }

    public void delete(Long id) { productRepository.deleteById(id); }

    private void mapToProduct(Product p, ProductRequest req, Category cat) {
        p.setName(req.getName()); p.setDescription(req.getDescription());
        p.setPrice(req.getPrice()); p.setImageUrl(req.getImageUrl());
        p.setStockQuantity(req.getStockQuantity()); p.setFeatured(req.isFeatured());
        p.setActive(req.isActive()); p.setCategory(cat);
    }
}
