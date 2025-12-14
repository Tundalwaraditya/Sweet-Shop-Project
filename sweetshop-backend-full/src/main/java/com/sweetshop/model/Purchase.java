package com.sweetshop.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "purchases")
public class Purchase {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long sweetId;

    private Integer qty;

    private LocalDateTime purchasedAt;

    // Getters and setters
    public Long getId(){ return id; }
    public void setId(Long id){ this.id = id; }
    public Long getSweetId(){ return sweetId; }
    public void setSweetId(Long sweetId){ this.sweetId = sweetId; }
    public Integer getQty(){ return qty; }
    public void setQty(Integer qty){ this.qty = qty; }
    public LocalDateTime getPurchasedAt(){ return purchasedAt; }
    public void setPurchasedAt(LocalDateTime purchasedAt){ this.purchasedAt = purchasedAt; }
}
