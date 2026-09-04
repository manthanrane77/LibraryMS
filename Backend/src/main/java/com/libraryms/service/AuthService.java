package com.libraryms.service;
import com.libraryms.repository.UserRepository;

import org.springframework.stereotype.Service;

import com.libraryms.entity.User;


@Service
public class AuthService {
    
    private UserRepository userRepository;
    
    public AuthService(UserRepository userRepository){
        this.userRepository=userRepository;
    }
    
    public User signup(User user){
        return userRepository.save(user);
    }
    
    public User login(String email, String password){
        User user=userRepository.findByEmail(email).orElseThrow(()-> new RuntimeException("User Not Found"));

        if(!user.getPassword().equals(password)){
            throw new RuntimeException("Invalid Password");
        }
        return user;
    }
    
}
