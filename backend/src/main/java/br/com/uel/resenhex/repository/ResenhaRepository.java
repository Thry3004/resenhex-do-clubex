package br.com.uel.resenhex.repository;

import br.com.uel.resenhex.model.Resenha;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResenhaRepository extends JpaRepository<Resenha, Long> {
    // filtra por lugar, texto vazio traz tudo
    List<Resenha> findByLugarContainingIgnoreCase(String lugar, Sort sort);
}
