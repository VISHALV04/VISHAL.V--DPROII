package com.example.gym.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Members {
    @Id
    @Email
    private String email;
    @Size(min = 3, max = 20)
    private String name;
    private String phone;
    private int age;
    private String gender;
    private String plan;
    private String trainer;
}