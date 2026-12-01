package com.style.nirmansahayak.dto;

import java.time.LocalDateTime;
import java.util.List;

import lombok.Data;

@Data
public class UserDTO {
    private Integer userId;
    private String userName;
    private String userPhone;
    private String userEmail;
    private String profileImageUrl;
    private String experiance;
    private String deliveredProjects;
    private String ongoingProjects;
    private LocalDateTime createdAt;
    private String status;
    private List<AddressDTO> addresses; // Add this field for the addresses

    // Constructor, Getters, and Setters
    public UserDTO(Integer userId, String userName, String userPhone, String userEmail, 
                   String profileImageUrl, String experiance, String deliveredProjects, 
                   String ongoingProjects, LocalDateTime createdAt, String status, 
                   List<AddressDTO> addresses) {
        this.userId = userId;
        this.userName = userName;
        this.userPhone = userPhone;
        this.userEmail = userEmail;
        this.profileImageUrl = profileImageUrl;
        this.experiance = experiance;
        this.deliveredProjects = deliveredProjects;
        this.ongoingProjects = ongoingProjects;
        this.createdAt = createdAt;
        this.status = status;
        this.addresses = addresses;
    }

    // Getters and setters
    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserPhone() {
        return userPhone;
    }

    public void setUserPhone(String userPhone) {
        this.userPhone = userPhone;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }

    public void setProfileImageUrl(String profileImageUrl) {
        this.profileImageUrl = profileImageUrl;
    }

    public String getExperiance() {
        return experiance;
    }

    public void setExperiance(String experiance) {
        this.experiance = experiance;
    }

    public String getDeliveredProjects() {
        return deliveredProjects;
    }

    public void setDeliveredProjects(String deliveredProjects) {
        this.deliveredProjects = deliveredProjects;
    }

    public String getOngoingProjects() {
        return ongoingProjects;
    }

    public void setOngoingProjects(String ongoingProjects) {
        this.ongoingProjects = ongoingProjects;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<AddressDTO> getAddresses() {
        return addresses;
    }

    public void setAddresses(List<AddressDTO> addresses) {
        this.addresses = addresses;
    }
}
