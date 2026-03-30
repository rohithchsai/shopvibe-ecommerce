package com.ecommerce.service;
import com.ecommerce.entity.User;
import com.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    public UserService(UserRepository userRepository) { this.userRepository = userRepository; }
    public List<User> getAll() { return userRepository.findAll(); }
    public User getById(Long id) { return userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found")); }
    public void delete(Long id) { userRepository.deleteById(id); }
    public User toggleActive(Long id) {
        User u = getById(id);
        u.setActive(!u.isActive());
        return userRepository.save(u);
    }
}
