package br.com.uel.resenhex.controller;

import br.com.uel.resenhex.exception.ResenhaNaoEncontradaException;
import br.com.uel.resenhex.model.Resenha;
import br.com.uel.resenhex.service.ResenhaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/resenhas")
@CrossOrigin(origins = "*")
public class ResenhaController {
    private final ResenhaService resenhaService;

    public ResenhaController(ResenhaService resenhaService) {
        this.resenhaService = resenhaService;
    }

    // lista com filtro por lugar e ordenacao opcionais
    @GetMapping
    public List<Resenha> listar(@RequestParam(defaultValue = "") String lugar,
                                @RequestParam(defaultValue = "dataHora") String campo,
                                @RequestParam(defaultValue = "desc") String direcao) {
        return resenhaService.listarResenhas(lugar, campo, direcao);
    }

    @GetMapping("/{id}")
    public Resenha buscar(@PathVariable Long id) {
        return resenhaService.buscarResenha(id);
    }

    @PostMapping
    public ResponseEntity<Resenha> cadastrar(@Valid @RequestBody Resenha resenha) {
        Resenha salva = resenhaService.cadastrarResenha(resenha);
        return ResponseEntity.status(HttpStatus.CREATED).body(salva);
    }

    @PutMapping("/{id}")
    public Resenha atualizar(@PathVariable Long id, @Valid @RequestBody Resenha resenha) {
        return resenhaService.atualizarResenha(id, resenha);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        resenhaService.excluirResenha(id);
        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(ResenhaNaoEncontradaException.class)
    public ResponseEntity<Map<String, String>> tratarNaoEncontrada(ResenhaNaoEncontradaException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("erro", e.getMessage()));
    }

    // junta as mensagens de validacao dos campos pro front exibir
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> tratarValidacao(MethodArgumentNotValidException e) {
        String mensagem = e.getBindingResult().getFieldErrors().stream()
                .map(FieldError::getDefaultMessage)
                .filter(msg -> msg != null && !msg.isBlank())
                .collect(Collectors.joining("\n"));

        if (mensagem.isBlank()) {
            mensagem = "Dados inválidos.";
        }
        return ResponseEntity.badRequest().body(Map.of("erro", mensagem));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, String>> tratarJsonInvalido() {
        return ResponseEntity.badRequest()
                .body(Map.of("erro", "Dados inválidos. Verifique a data e o horário."));
    }
}
