package com.example.GameStore.controller;

import com.example.GameStore.entity.Game;
import com.example.GameStore.entity.Player;
import com.example.GameStore.entity.Purchase;
import com.example.GameStore.service.GameStoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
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
    @PostMapping("/games/{developerId}")
    public Game addGame(@PathVariable Long developerId,@RequestBody Game g) {
        return gameSer.addGame(developerId,g);
    }
    @DeleteMapping("/games/{id}")
    public void deleteGame(@PathVariable Long id) {
        gameSer.deleteGame(id);
    }
    @PostMapping("/players/{playerId}/games/{gameId}")
    public Purchase buyGame(@PathVariable Long playerId,@PathVariable Long gameId) {
        return gameSer.buyGame(playerId,gameId);
    }
    @GetMapping("/players/{playerId}/games")
    public List<Game> getGamesOfPlayer(@PathVariable Long playerId) {
       return gameSer.getGamesOfPlayer(playerId);
    }
    @DeleteMapping("/players/{playerId}/games/{gameId}")
    public void refundGame(@PathVariable Long playerId,@PathVariable Long gameId) {
        gameSer.refundGame(playerId,gameId);
    }


}
