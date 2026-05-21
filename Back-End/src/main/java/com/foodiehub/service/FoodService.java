package com.foodiehub.service;

import com.foodiehub.model.Food;
import com.foodiehub.repository.FoodRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodService {

    private final FoodRepository repository;

    public FoodService(FoodRepository repository) {
        this.repository = repository;
    }

    public List<Food> getAllFoods() {
        return repository.findAll();
    }

    public Food addFood(Food food) {
        return repository.save(food);
    }
}
