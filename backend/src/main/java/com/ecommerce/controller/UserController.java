package com.ecommerce.controller;
import com.ecommerce.dto.ApiResponse;
import com.ecommerce.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/users")
@CrossOrigin(origins = "*")
public class UserController {
    private final UserService userService;
    public UserController(UserService userService) { this.userService = userService; }

    @GetMapping public ResponseEntity<?> getAll() { return ResponseEntity.ok(ApiResponse.success("OK", userService.getAll())); }
    @GetMapping("/{id}") public ResponseEntity<?> getById(@PathVariable Long id) {
        try { return ResponseEntity.ok(ApiResponse.success("OK", userService.getById(id))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @DeleteMapping("/{id}") public ResponseEntity<?> delete(@PathVariable Long id) {
        try { userService.delete(id); return ResponseEntity.ok(ApiResponse.success("User deleted", null)); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
    @PatchMapping("/{id}/toggle") public ResponseEntity<?> toggle(@PathVariable Long id) {
        try { return ResponseEntity.ok(ApiResponse.success("User updated", userService.toggleActive(id))); }
        catch(Exception e) { return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage())); }
    }
}
