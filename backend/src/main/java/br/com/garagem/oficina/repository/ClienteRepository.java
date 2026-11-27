package br.com.garagem.oficina.repository;

import br.com.garagem.oficina.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
}
