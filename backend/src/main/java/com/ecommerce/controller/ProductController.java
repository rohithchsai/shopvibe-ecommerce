package com.ecommerce.controller;
import com.ecommerce.dto.*;
import com.ecommerce.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ProductController {
    private final ProductService productService;
    public ProductController(ProductService productService) { this.productService = productService; }

    @GetMapping("/products") public ResponseEntity<?> getAll() { return ResponseEntity.ok(ApiResponse.success("OK", productService.getAll())); }
    @GetMapping("/products/{id}") public ResponseEntity<?> getById(@PathVariable Long id) {
        try { return ResponseEntity.ok(ApiResponse.success("OK", productService.getById(id))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @GetMapping("/products/category/{categoryId}") public ResponseEntity<?> getByCategory(@PathVariable Long categoryId) { return ResponseEntity.ok(ApiResponse.success("OK", productService.getByCategory(categoryId))); }
    @GetMapping("/products/featured") public ResponseEntity<?> getFeatured() { return ResponseEntity.ok(ApiResponse.success("OK", productService.getFeatured())); }
    @GetMapping("/products/search") public ResponseEntity<?> search(@RequestParam String q) { return ResponseEntity.ok(ApiResponse.success("OK", productService.search(q))); }

    @GetMapping("/admin/products") public ResponseEntity<?> getAllAdmin() { return ResponseEntity.ok(ApiResponse.success("OK", productService.getAllAdmin())); }
    @PostMapping("/admin/products") public ResponseEntity<?> create(@Valid @RequestBody ProductRequest req) {
        try { return ResponseEntity.ok(ApiResponse.success("Product created", productService.create(req))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @PutMapping("/admin/products/{id}") public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody ProductRequest req) {
        try { return ResponseEntity.ok(ApiResponse.success("Product updated", productService.update(id, req))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @DeleteMapping("/admin/products/{id}") public ResponseEntity<?> delete(@PathVariable Long id) {
        try { productService.delete(id); return ResponseEntity.ok(ApiResponse.success("Product deleted", null)); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
}
