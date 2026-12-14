package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.dto.ItemResponseDto;
import com.example.entity.Item;
import com.example.repository.ItemRepo;

@Service
public class ItemService {


@Autowired
private ItemRepo repo;

@Autowired
private UserServiceClient userServiceClient;

private static final double AVERAGE_DISTANCE_KM = 5.0;

public Item saveItem(Item item) {
    if (item.getUserId() == null) {
        throw new IllegalArgumentException("User ID is required");
    }

    // Verify that the user exists in user-service.
    userServiceClient.getUserById(item.getUserId());

    return repo.save(item);
}

public List<ItemResponseDto> GetData(
        String searchText,
        Double userLat,
        Double userLon) {

    if (userLat == null || userLon == null) {
        throw new IllegalArgumentException(
                "User latitude and longitude are required");
    }

    List<Item> items =
            repo.findByItemNameContainingIgnoreCaseAndAvailableTrue(searchText);

    System.out.println("SearchText = " + searchText);
    System.out.println("Items found from DB = " + items.size());

    return items.stream()
            .filter(item ->
                    item.getItemlatitude() != null
                    && item.getItemlongitude() != null)
            .map(item -> {
                double distance = DistanceCalculation.distance(
                        userLat,
                        userLon,
                        item.getItemlatitude(),
                        item.getItemlongitude());

                if (distance > AVERAGE_DISTANCE_KM) {
                    return null;
                }

                String username =
                        userServiceClient.getUsername(item.getUserId());

                return new ItemResponseDto(
                        item.getItemName(),
                        item.getPrice(),
                        username,
                        item.getItemlatitude(),
                        item.getItemlongitude(),
                        distance);
            })
            .filter(dto -> dto != null)
            .sorted((a, b) ->
        Double.compare(
                a.getDistance(),
                b.getDistance()))
            .toList();
}


}
