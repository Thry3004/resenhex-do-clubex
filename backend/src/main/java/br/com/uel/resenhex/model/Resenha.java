package br.com.uel.resenhex.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

@Entity
@Table(name = "resenhas")
public class Resenha {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Lugar é obrigatório.")
    @Size(max = 100, message = "Lugar deve ter no máximo 100 caracteres.")
    @Column(nullable = false, length = 100)
    private String lugar;

    // opcional
    private String endereco;

    @NotNull(message = "Data e horário são obrigatórios.")
    @Column(nullable = false)
    private LocalDateTime dataHora;

    @NotBlank(message = "Informe quem estava presente.")
    @Column(nullable = false)
    private String presentes;

    public Resenha() {
    }

    public Resenha(String lugar, String endereco, LocalDateTime dataHora, String presentes) {
        this.lugar = lugar;
        this.endereco = endereco;
        this.dataHora = dataHora;
        this.presentes = presentes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLugar() {
        return lugar;
    }

    public void setLugar(String lugar) {
        this.lugar = lugar;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }

    public LocalDateTime getDataHora() {
        return dataHora;
    }

    public void setDataHora(LocalDateTime dataHora) {
        this.dataHora = dataHora;
    }

    public String getPresentes() {
        return presentes;
    }

    public void setPresentes(String presentes) {
        this.presentes = presentes;
    }
}
