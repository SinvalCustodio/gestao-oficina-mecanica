package br.com.garagem.oficina.controller;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.noContent;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import br.com.garagem.oficina.repository.UsuarioRepository;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:auth-test;DB_CLOSE_DELAY=-1",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "spring.h2.console.enabled=false"
})
@AutoConfigureMockMvc
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void limparUsuarios() {
        usuarioRepository.deleteAll();
    }

    @Test
    void cadastroArmazenaSenhaComHashEDevolveSomenteDadosPublicos() throws Exception {
        Cookie csrfCookie = obterCookieCsrf();

        mockMvc.perform(post("/api/auth/register")
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue())
                        .contentType("application/json")
                        .content("""
                                {
                                  "nome": "Ana Oficina",
                                  "email": "ANA@EXAMPLE.COM",
                                  "telefone": "(11) 99999-0000",
                                  "senha": "OficinaForte123"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nome").value("Ana Oficina"))
                .andExpect(jsonPath("$.email").value("ana@example.com"))
                .andExpect(jsonPath("$.senhaHash").doesNotExist())
                .andExpect(jsonPath("$.senha").doesNotExist());

        var usuario = usuarioRepository.findByEmail("ana@example.com").orElseThrow();
        assertThat(usuario.getSenhaHash()).startsWith("$2");
        assertThat(usuario.getSenhaHash()).isNotEqualTo("OficinaForte123");
    }

    @Test
    void emailDuplicadoRetornaConflito() throws Exception {
        Cookie csrfCookie = obterCookieCsrf();
        String cadastro = """
                {
                  "nome": "Ana Oficina",
                  "email": "ana@example.com",
                  "senha": "OficinaForte123"
                }
                """;

        mockMvc.perform(registro(csrfCookie, cadastro)).andExpect(status().isCreated());
        mockMvc.perform(registro(csrfCookie, cadastro))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.erro").value("Este e-mail já está cadastrado."));
    }

    @Test
    void loginCriaSessaoEProtegeRecursosDaApi() throws Exception {
        Cookie csrfCookie = obterCookieCsrf();
        mockMvc.perform(registro(csrfCookie, """
                {
                  "nome": "Ana Oficina",
                  "email": "ana@example.com",
                  "senha": "OficinaForte123"
                }
                """))
                .andExpect(status().isCreated());

        MvcResult login = mockMvc.perform(post("/api/auth/login")
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue())
                        .contentType("application/json")
                        .content(objectMapper.writeValueAsString(
                                java.util.Map.of("email", "ana@example.com", "senha", "OficinaForte123"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("ana@example.com"))
                .andReturn();

        MockHttpSession session = (MockHttpSession) login.getRequest().getSession(false);
        assertThat(session).isNotNull();

        mockMvc.perform(get("/api/auth/me").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Ana Oficina"));
        mockMvc.perform(get("/api/clientes").session(session)).andExpect(status().isOk());
        mockMvc.perform(get("/api/clientes")).andExpect(status().isUnauthorized());
        mockMvc.perform(post("/api/auth/logout")
                        .session(session)
                        .cookie(csrfCookie)
                        .header("X-XSRF-TOKEN", csrfCookie.getValue()))
                .andExpect(noContent());
        mockMvc.perform(get("/api/auth/me").session(session)).andExpect(status().isUnauthorized());
    }

    private Cookie obterCookieCsrf() throws Exception {
        MvcResult result = mockMvc.perform(get("/api/auth/csrf"))
                .andExpect(status().isOk())
                .andReturn();
        Cookie cookie = result.getResponse().getCookie("XSRF-TOKEN");
        assertThat(cookie).isNotNull();
        return cookie;
    }

    private MockHttpServletRequestBuilder registro(Cookie csrfCookie, String body) {
        return post("/api/auth/register")
                .cookie(csrfCookie)
                .header("X-XSRF-TOKEN", csrfCookie.getValue())
                .contentType("application/json")
                .content(body);
    }
}
