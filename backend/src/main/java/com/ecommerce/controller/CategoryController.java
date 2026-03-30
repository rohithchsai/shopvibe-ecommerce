package com.ecommerce.controller;
import com.ecommerce.dto.*;
import com.ecommerce.service.CategoryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CategoryController {
    private final CategoryService categoryService;
    public CategoryController(CategoryService categoryService) { this.categoryService = categoryService; }

    @GetMapping("/categories") public ResponseEntity<?> getAll() { return ResponseEntity.ok(ApiResponse.success("OK", categoryService.getAll())); }
    @GetMapping("/categories/{id}") public ResponseEntity<?> getById(@PathVariable Long id) {
        try { return ResponseEntity.ok(ApiResponse.success("OK", categoryService.getById(id))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }

    @GetMapping("/admin/categories") public ResponseEntity<?> getAllAdmin() { return ResponseEntity.ok(ApiResponse.success("OK", categoryService.getAllAdmin())); }
    @PostMapping("/admin/categories") public ResponseEntity<?> create(@Valid @RequestBody CategoryRequest req) {
        try { return ResponseEntity.ok(ApiResponse.success("Category created", categoryService.create(req))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @PutMapping("/admin/categories/{id}") public ResponseEntity<?> update(@PathVariable Long id, @Valid @RequestBody CategoryRequest req) {
        try { return ResponseEntity.ok(ApiResponse.success("Category updated", categoryService.update(id, req))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @DeleteMapping("/admin/categories/{id}") public ResponseEntity<?> delete(@PathVariable Long id) {
        try { categoryService.delete(id); return ResponseEntity.ok(ApiResponse.success("Category deleted", null)); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
}
