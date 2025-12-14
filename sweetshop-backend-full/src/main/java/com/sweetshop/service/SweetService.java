package com.sweetshop.service;

import com.sweetshop.model.Sweet;
import com.sweetshop.model.Purchase;
import com.sweetshop.repository.SweetRepository;
import com.sweetshop.repository.PurchaseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class SweetService {
    private final SweetRepository repo;
    private final PurchaseRepository purchaseRepo;

    public SweetService(SweetRepository repo, PurchaseRepository purchaseRepo){
        this.repo = repo;
        this.purchaseRepo = purchaseRepo;
    }

    public List<Sweet> listAll(){ return repo.findAll(); }

    public Optional<Sweet> findById(Long id){ return repo.findById(id); }

    public Sweet save(Sweet s){ return repo.save(s); }

    public void delete(Long id){ repo.deleteById(id); }

    public List<Sweet> search(String q){ return repo.findByNameContainingIgnoreCase(q); }

    @Transactional
    public Purchase purchase(Long id, int qty){
        var opt = repo.findById(id);
        if(opt.isEmpty()) throw new IllegalArgumentException("sweet_not_found");
        var s = opt.get();
        if(s.getQuantity() == null || s.getQuantity() < qty) throw new IllegalStateException("insufficient_stock");
        s.setQuantity(s.getQuantity() - qty);
        repo.save(s);
        var p = new Purchase();
        p.setSweetId(id);
        p.setQty(qty);
        p.setPurchasedAt(LocalDateTime.now());
        return purchaseRepo.save(p);
    }

    @Transactional
    public Sweet restock(Long id, int qty){
        var opt = repo.findById(id);
        if(opt.isEmpty()) throw new IllegalArgumentException("sweet_not_found");
        var s = opt.get();
        s.setQuantity((s.getQuantity() == null ? 0 : s.getQuantity()) + qty);
        return repo.save(s);
    }
}
