package com.KAAMWALLA.Backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "taskers")
public class Tasker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String phone;
    private String aadhaarNumber;
    private String category;

    private String city;
    private String area;
    private String pincode;

    private Double price;

    @Column(length = 1000)
    private String description;

    // Tasker gives this rating while registering
    private Integer selfRating;

    // Users feedback rating average
    private Double averageRating = 0.0;

    // Total users who gave feedback
    private Integer feedbackCount = 0;

    public Tasker() {}

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getPhone() {
        return phone;
    }

    public String getAadhaarNumber() {
        return aadhaarNumber;
    }

    public String getCategory() {
        return category;
    }

    public String getCity() {
        return city;
    }

    public String getArea() {
        return area;
    }

    public String getPincode() {
        return pincode;
    }

    public Double getPrice() {
        return price;
    }

    public String getDescription() {
        return description;
    }

    public Integer getSelfRating() {
        return selfRating;
    }

    public Double getAverageRating() {
        return averageRating;
    }

    public Integer getFeedbackCount() {
        return feedbackCount;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public void setAadhaarNumber(String aadhaarNumber) {
        this.aadhaarNumber = aadhaarNumber;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setSelfRating(Integer selfRating) {
        this.selfRating = selfRating;
    }

    public void setAverageRating(Double averageRating) {
        this.averageRating = averageRating;
    }

    public void setFeedbackCount(Integer feedbackCount) {
        this.feedbackCount = feedbackCount;
    }
}