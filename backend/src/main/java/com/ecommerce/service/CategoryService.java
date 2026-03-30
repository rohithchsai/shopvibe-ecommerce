package com.ecommerce.service;
import com.ecommerce.dto.CategoryRequest;
import com.ecommerce.entity.Category;
import com.ecommerce.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepository categoryRepository;
    public CategoryService(CategoryRepository categoryRepository) { this.categoryRepository = categoryRepository; }

    public List<Category> getAll() { return categoryRepository.findByActiveTrue(); }
    public List<Category> getAllAdmin() { return categoryRepository.findAll(); }
    public Category getById(Long id) { return categoryRepository.findById(id).orElseThrow(() -> new RuntimeException("Category not found")); }

    public Category create(CategoryRequest req) {
        if (categoryRepository.existsByName(req.getName())) throw new RuntimeException("Category name already exists");
        Category c = new Category();
        c.setName(req.getName()); c.setDescription(req.getDescription());
        c.setImageUrl(req.getImageUrl()); c.setActive(req.isActive());
        return categoryRepository.save(c);
    }

    public Category update(Long id, CategoryRequest req) {
        Category c = getById(id);
        c.setName(req.getName()); c.setDescription(req.getDescription());
        c.setImageUrl(req.getImageUrl()); c.setActive(req.isActive());
        return categoryRepository.save(c);
    }

    public void delete(Long id) { categoryRepository.deleteById(id); }
}
