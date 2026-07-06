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
public class Trainers {
    @Size(min = 3, max = 20)
    private String name;
    private String phone;
    @Id
    @Email
    private String email;
    private String gender;
    private int age;
    private String specialization;
}