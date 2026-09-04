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
    
}
