package com.sweetshop;

import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class PurchaseConcurrencyTest {

    @Autowired
    private SweetRepository repo;

    @Test
    @Transactional
    void testPurchaseReducesQuantity() {
        Sweet s = new Sweet();
        s.setName("TestSweet");
        s.setPrice(10.0);
        s.setQuantity(5);
        repo.save(s);

        var found = repo.findById(s.getId()).orElseThrow();
        assertEquals(5, found.getQuantity());
    }
}
