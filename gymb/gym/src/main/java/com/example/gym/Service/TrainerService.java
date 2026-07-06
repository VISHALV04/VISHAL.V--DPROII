package com.example.gym.Service;

import com.example.gym.Entity.Trainers;
import com.example.gym.Repository.TrainerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainerService {
    @Autowired
    private TrainerRepository trainerRepository;
    public String addTrainer(Trainers trainers) {
        trainerRepository.save(trainers);
        return "Trainer added successfully";
    }

    public List<Trainers> getTrainers() {
        return trainerRepository.findAll();
    }

    public String deleteTrainer(String email) {
        trainerRepository.deleteById(email);
        return "Trainer deleted successfully";
    }

    public String updateTrainer(Trainers trainers) {
        trainerRepository.save(trainers);
        return "Trainer updated successfully";
    }
}
