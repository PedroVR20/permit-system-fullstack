package br.com.apideagencias.configurations;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityCfg {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http ) throws Exception {
        // Desabilita completamente a segurança e o CSRF.
        // Permite todas as requisições para qualquer endpoint.
        http.csrf(csrf -> csrf.disable( ))
            .authorizeHttpRequests(auth -> auth.anyRequest().permitAll());
        
        return http.build( );
    }
}
