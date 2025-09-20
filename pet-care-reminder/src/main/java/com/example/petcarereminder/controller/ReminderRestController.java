package com.example.petcarereminder.controller;

import com.example.petcarereminder.model.Reminder;
import com.example.petcarereminder.repository.ReminderRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/reminders")
public class ReminderRestController {

    private final ReminderRepository reminderRepository;

    public ReminderRestController(ReminderRepository reminderRepository) {
        this.reminderRepository = reminderRepository;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<?> saveReminder(@RequestBody Reminder reminder) {
        Reminder saved = reminderRepository.save(reminder);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse(true, "Reminder saved successfully!", saved));
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<?> getAllReminders() {
        return ResponseEntity.ok(reminderRepository.findAll());
    }

    // READ by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getReminderById(@PathVariable("id") Long id) {
        Optional<Reminder> reminder = reminderRepository.findById(id);
        return reminder
                .<ResponseEntity<?>>map(r -> ResponseEntity.ok(r))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(new ApiResponse(false, "Reminder not found", null)));
    }




    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<?> updateReminder(@PathVariable Long id, @RequestBody Reminder updated) {
        return reminderRepository.findById(id).map(existing -> {
            existing.setPetName(updated.getPetName());
            existing.setActivity(updated.getActivity());
            existing.setDate(updated.getDate());
            existing.setTime(updated.getTime());
            Reminder saved = reminderRepository.save(existing);
            return ResponseEntity.ok(new ApiResponse(true, "Reminder updated successfully!", saved));
        }).orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiResponse(false, "Reminder not found", null)));
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReminder(@PathVariable Long id) {
        return reminderRepository.findById(id).map(reminder -> {
            reminderRepository.delete(reminder);
            return ResponseEntity.ok(new ApiResponse(true, "Reminder deleted successfully!", null));
        }).orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiResponse(false, "Reminder not found", null)));
    }

    // Simple API Response class
    static class ApiResponse {
        private boolean success;
        private String message;
        private Object data;

        public ApiResponse(boolean success, String message, Object data) {
            this.success = success;
            this.message = message;
            this.data = data;
        }
        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
        public Object getData() { return data; }
    }
}
