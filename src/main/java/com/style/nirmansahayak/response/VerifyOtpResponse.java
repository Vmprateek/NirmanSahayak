package com.style.nirmansahayak.response;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for verifying OTP response.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class VerifyOtpResponse {

    private Integer userId;
    private String userName;
    private String userPhone;
    private String userEmail;
    private String profileImageUrl;
    private LocalDateTime createdAt;
    private String status;
    private String accessToken;
    private String refreshToken;
    
}
