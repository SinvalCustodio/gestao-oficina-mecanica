package br.com.garagem.oficina.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ApiController {

    @GetMapping
    public Map<String, Object> status() {
        return Map.of(
                "status", "online",
                "mensagem", "API da Gestão de Oficina Mecânica",
                "endpoints", Map.of(
                        "clientes", "/api/clientes",
                        "consoleH2", "/h2-console"
                )
        );
    }
}
