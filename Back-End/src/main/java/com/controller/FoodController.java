package com.foodiehub.controller;

import com.foodiehub.model.Food;
import com.foodiehub.service.FoodService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin("*")
public class FoodController {

    private final FoodService service;

    public FoodController(FoodService service) {
        this.service = service;
    }

    @GetMapping
    public List<Food> getFoods() {
        return service.getAllFoods();
    }

    @PostMapping
    public Food addFood(
            @RequestBody Food food
    ) {
        return service.addFood(food);
    }
}
