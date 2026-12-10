package com.example.GameStore.repository;

import com.example.GameStore.entity.Purchase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PurchaseRepository extends JpaRepository<Purchase,Long> {
    Optional<Purchase> findByPlayerIdAndGameId(Long playerId,Long gameId);
    List<Purchase> findByPlayerId(Long playerId);
}
