package com.example.repository;

import java.util.List;




import org.springframework.data.jpa.repository.JpaRepository;

import com.example.entity.Item;

public interface ItemRepo extends JpaRepository<Item, Long>{

	List<Item>findByItemNameContainingIgnoreCaseAndAvailableTrue(String itemName);
}

