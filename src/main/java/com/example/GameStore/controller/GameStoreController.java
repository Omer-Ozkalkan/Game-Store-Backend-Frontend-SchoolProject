package com.example.GameStore.controller;

import com.example.GameStore.entity.Developer;
import com.example.GameStore.entity.Game;
import com.example.GameStore.entity.Player;
import com.example.GameStore.entity.Purchase;
import com.example.GameStore.service.GameStoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class GameStoreController {
    @Autowired
    GameStoreService gameSer;

    @GetMapping("/games")
   public List<Game> getAllGames() {
        return gameSer.getAllGames();
    }
    @GetMapping("/players")
    public List<Player> getAllPlayers() {
        return gameSer.getAllPlayers();
    }
    @PostMapping("/players")
    public Player addPlayer(@RequestBody Player p) {
        return gameSer.addPlayer(p);
    }
    @GetMapping("/developers")
    public List<Developer> getAllDevelopers() {
        return gameSer.getAllDevelopers();
    }
    @PostMapping("/developers")
    public Developer addDeveloper(@RequestBody Developer d) {
        return gameSer.addDeveloper(d);
    }
    @PostMapping("/games/{developerId}")
    public Game addGame(@PathVariable Long developerId,@RequestBody Game g) {
        return gameSer.addGame(developerId,g);
    }
    @DeleteMapping("/games/{id}")
    public void deleteGame(@PathVariable Long id) {
        gameSer.deleteGame(id);
    }
    @DeleteMapping("/players/{id}")
    public void deletePlayer(@PathVariable Long id) {
        gameSer.deletePlayer(id);
    }
    @DeleteMapping("/developers/{id}")
    public void deleteDeveloper(@PathVariable Long id) {
        gameSer.deleteDeveloper(id);
    }
    @PostMapping("/players/{playerId}/balance")
    public Player addBalance(@PathVariable Long playerId, @RequestParam double amount) {
        return gameSer.addBalance(playerId, amount);
    }
    @PostMapping("/players/{playerId}/games/{gameId}")
    public Purchase buyGame(@PathVariable Long playerId,@PathVariable Long gameId) {
        return gameSer.buyGame(playerId,gameId);
    }
    @GetMapping("/players/{playerId}/games")
    public List<Game> getGamesOfPlayer(@PathVariable Long playerId) {
       return gameSer.getGamesOfPlayer(playerId);
    }
    @GetMapping("/players/{playerId}/purchases")
    public List<Purchase> getPurchasesOfPlayer(@PathVariable Long playerId) {
        return gameSer.getPurchasesOfPlayer(playerId);
    }
    @PostMapping("/players/{playerId}/games/{gameId}/play")
    public Purchase playGame(@PathVariable Long playerId, @PathVariable Long gameId, @RequestParam(defaultValue = "1") int hours) {
        return gameSer.playGame(playerId, gameId, hours);
    }
    @DeleteMapping("/players/{playerId}/games/{gameId}")
    public void refundGame(@PathVariable Long playerId,@PathVariable Long gameId) {
        gameSer.refundGame(playerId,gameId);
    }


}
