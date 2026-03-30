package com.ecommerce.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name = "users")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(unique = true, nullable = false) private String username;
    @Column(unique = true, nullable = false) private String email;
    @Column(nullable = false) private String password;
    private String firstName;
    private String lastName;
    private String phone;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private Role role = Role.USER;
    private boolean active = true;
    @Column(updatable = false) private LocalDateTime createdAt = LocalDateTime.now();
}
