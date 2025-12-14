package com.sweetshop;

import com.sweetshop.model.Sweet;
import com.sweetshop.model.User;
import com.sweetshop.repository.SweetRepository;
import com.sweetshop.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepo;
    private final SweetRepository sweetRepo;
    private final PasswordEncoder encoder;

    public DataLoader(UserRepository userRepo,
                      SweetRepository sweetRepo,
                      PasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.sweetRepo = sweetRepo;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {

        // Create ADMIN user (only one role, implicit ADMIN)
        if (userRepo.count() == 0) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(encoder.encode("adminpass"));
            userRepo.save(admin);
        }

        // Seed sweets
        if (sweetRepo.count() == 0) {

            Sweet s1 = new Sweet();
            s1.setName("Gulab Jamun");
            s1.setCategory("Classic");
            s1.setDescription("Soft syrupy balls");
            s1.setPrice(30.0);
            s1.setQuantity(100);
            sweetRepo.save(s1);

            Sweet s2 = new Sweet();
            s2.setName("Rasgulla");
            s2.setCategory("Classic");
            s2.setDescription("Spongy cottage cheese balls in syrup");
            s2.setPrice(25.0);
            s2.setQuantity(80);
            sweetRepo.save(s2);
        }
    }
}
