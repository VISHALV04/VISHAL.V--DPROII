package com.example.gym.Controller;

import com.example.gym.Entity.Trainers;
import com.example.gym.Service.TrainerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/trainers")
public class TrainerController {
    @Autowired
    private TrainerService trainerService;

    @GetMapping("/view-trainers")
    public List<Trainers> getTrainers() {
        return trainerService.getTrainers();
    }

    @PostMapping("/add-trainer")
    public String addTrainer(@RequestBody Trainers trainers) {
        return trainerService.addTrainer(trainers);
    }

    @DeleteMapping("/delete-trainer/{email}")
    public String deleteTrainer(@PathVariable String email) {
        return trainerService.deleteTrainer(email);
    }

    @PutMapping("/update-trainer")
    public String updateTrainer(@RequestBody Trainers trainers) {
        return trainerService.updateTrainer(trainers);
    }
}
