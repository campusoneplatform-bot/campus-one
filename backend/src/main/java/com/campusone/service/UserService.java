package com.campusone.service;

import com.campusone.dto.AuthRequest;
import com.campusone.dto.AuthResponse;
import com.campusone.dto.OnboardingRequest;
import com.campusone.model.User;
import com.campusone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse signup(AuthRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User already exists with this email");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setName(request.getName());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);
        return new AuthResponse(savedUser.getId(), savedUser.getName(), savedUser.getEmail());
    }

    public AuthResponse login(AuthRequest request) {
        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());
        if (userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = userOptional.get();
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return new AuthResponse(user.getId(), user.getName(), user.getEmail());
    }

    public User completeOnboarding(OnboardingRequest request) {
        Optional<User> userOptional = userRepository.findById(request.getUserId());
        if (userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = userOptional.get();
        user.setState(request.getState());
        user.setCollegeId(request.getCollegeId());
        user.setCollegeName(request.getCollegeName());
        user.setCampusId(request.getCampusId());
        user.setCampusName(request.getCampusName());
        user.setCourse(request.getCourse());
        user.setDepartment(request.getDepartment());
        user.setYear(request.getYear());
        user.setSemester(request.getSemester());

        return userRepository.save(user);
    }
}
