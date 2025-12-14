package com.sweetshop.controller;

import com.sweetshop.dto.SweetDto;
import com.sweetshop.model.Sweet;
import com.sweetshop.service.SweetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/sweets")
public class SweetsController {

    private final SweetService service;

    public SweetsController(SweetService service) {
        this.service = service;
    }

    private SweetDto toDto(Sweet s) {
        SweetDto d = new SweetDto();
        d.setId(s.getId());
        d.setName(s.getName());
        d.setCategory(s.getCategory());
        d.setDescription(s.getDescription());
        d.setPrice(s.getPrice());
        d.setQuantity(s.getQuantity());
        return d;
    }

    // PUBLIC (authenticated by security config)
    @GetMapping
    public List<SweetDto> list(@RequestParam(required = false) String q) {
        var sweets = (q == null || q.isBlank())
                ? service.listAll()
                : service.search(q);

        return sweets.stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable Long id) {
        return service.findById(id)
                .map(s -> ResponseEntity.ok(toDto(s)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ADMIN ONLY (already enforced globally)
    @PostMapping
    public ResponseEntity<?> create(@RequestBody SweetDto dto) {
        Sweet s = new Sweet();
        s.setName(dto.getName());
        s.setCategory(dto.getCategory());
        s.setDescription(dto.getDescription());
        s.setPrice(dto.getPrice());
        s.setQuantity(dto.getQuantity());
        return ResponseEntity.ok(service.save(s));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody SweetDto dto) {
        var opt = service.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();

        Sweet s = opt.get();
        s.setName(dto.getName());
        s.setCategory(dto.getCategory());
        s.setDescription(dto.getDescription());
        s.setPrice(dto.getPrice());
        s.setQuantity(dto.getQuantity());

        return ResponseEntity.ok(service.save(s));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok("deleted");
    }

    @PostMapping("/{id}/purchase")
    public ResponseEntity<?> purchase(@PathVariable Long id, @RequestParam int qty) {
        try {
            return ResponseEntity.ok(service.purchase(id, qty));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(404).body(ex.getMessage());
        } catch (IllegalStateException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PostMapping("/{id}/restock")
    public ResponseEntity<?> restock(@PathVariable Long id, @RequestParam int qty) {
        return ResponseEntity.ok(service.restock(id, qty));
    }
}
