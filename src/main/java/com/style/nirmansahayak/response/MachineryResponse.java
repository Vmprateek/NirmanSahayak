package com.style.nirmansahayak.response;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonFormat;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MachineryResponse {
	
	private String typeOfMachinery;
	private String machineryDescription;
	private Double quotedPrice;  
    private String userName;
    private String userPhone;
    private String userEmail;
    private String profileImageUrl;
    private String shopName;
    private String shopAddress;
    private List<String> machineryImageUrl;
}
