package com.example.GameStore.service;

import com.example.GameStore.entity.Developer;
import com.example.GameStore.entity.Game;
import com.example.GameStore.entity.Player;
import com.example.GameStore.entity.Purchase;
import com.example.GameStore.repository.DeveloperRepository;
import com.example.GameStore.repository.GameRepository;
import com.example.GameStore.repository.PlayerRepository;
import com.example.GameStore.repository.PurchaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class GameStoreService {
    @Autowired
    GameRepository gameRep;
    @Autowired
    PlayerRepository playerRep;
    @Autowired
    PurchaseRepository purchaseRep;
    @Autowired
    DeveloperRepository developerRep;
    public List<Game> getAllGames() {
        return gameRep.findAll();
    }

    public List<Player> getAllPlayers() {
        return playerRep.findAll();
    }

    public Player addPlayer(Player p) {
        return playerRep.save(p);
    }

    public List<Developer> getAllDevelopers() {
        return developerRep.findAll();
    }

    public Developer addDeveloper(Developer d) {
        return developerRep.save(d);
    }

    public Game addGame(Long developerId,Game g) {
        Developer d = developerRep.findById(developerId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Developer not found"));
        g.setDeveloper(d);
        return gameRep.save(g);
    }

    public void deleteGame(Long id) {
        gameRep.deleteById(id);
    }

    public Purchase buyGame(Long playerId,Long gameId) {
        Game g = gameRep.findById(gameId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Game not found"));
        Player p = playerRep.findById(playerId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Player not found"));
        Optional<Purchase> purchases = purchaseRep.findByPlayerIdAndGameId(playerId,gameId);
        if (purchases.isPresent()) {
          return purchases.get();
        }
        Purchase pu = new Purchase();

        pu.setPlayer(p);
        pu.setGame(g);
        pu.setHoursPlayed(0);
        pu.setDate(LocalDate.now().toString());

        return purchaseRep.save(pu);
    }

    public List<Game> getGamesOfPlayer(Long playerId) {
        List<Game> games = gameRep.findDistinctByPurchasesPlayerId(playerId);
        return games;
    }

    public void refundGame(Long playerId,Long gameId) {
        purchaseRep.findByPlayerIdAndGameId(playerId,gameId).ifPresent(purchase -> purchaseRep.delete(purchase));
    }

}
