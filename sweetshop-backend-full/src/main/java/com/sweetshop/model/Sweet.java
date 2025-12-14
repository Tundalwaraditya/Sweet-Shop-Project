package com.sweetshop.model;

import jakarta.persistence.*;


@Entity
@Table(name = "sweets")
public class Sweet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String category;

    @Column(length = 2000)
    private String description;

    private Double price;

    private Integer quantity;

    // Getters and setters
    public Long getId(){ return id; }
    public void setId(Long id){ this.id = id; }
    public String getName(){ return name; }
    public void setName(String name){ this.name = name; }
    public String getCategory(){ return category; }
    public void setCategory(String category){ this.category = category; }
    public String getDescription(){ return description; }
    public void setDescription(String description){ this.description = description; }
    public Double getPrice(){ return price; }
    public void setPrice(Double price){ this.price = price; }
    public Integer getQuantity(){ return quantity; }
    public void setQuantity(Integer quantity){ this.quantity = quantity; }
}
