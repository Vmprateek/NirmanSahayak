package com.style.nirmansahayak.dto;



public class PostalDetails {
    private String state;
    private String district;

    public PostalDetails(String state, String district) {
        this.state = state;
        this.district = district;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }
}
