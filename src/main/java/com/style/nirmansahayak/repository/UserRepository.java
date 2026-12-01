package com.style.nirmansahayak.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.style.nirmansahayak.model.User;

public interface UserRepository extends JpaRepository<User, Integer> {
	
	Optional<User> findByUserPhone(String phoneNumber);

    }

