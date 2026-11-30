package com.ecommerce.project.security;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * State-changing requests need the CSRF token from GET /api/auth/csrf (fix board DLX-17).
 *
 * Other test classes use spring-security-test's csrf() post-processor, which swaps the CsrfFilter's
 * token repository inside the shared application context. This class tests the real repository,
 * so it starts from a fresh context.
 */
@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_CLASS)
class CsrfProtectionTest {

    private static final String ADDRESS_JSON = """
            {"street":"Bole Road 12","buildingName":"Edna Mall","city":"Addis Ababa",
             "state":"Addis Ababa","country":"Ethiopia","pincode":"1000"}""";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void postWithoutTokenIsRejected() throws Exception {
        mvc.perform(post("/api/addresses").with(user("user1").roles("USER"))
                        .contentType(MediaType.APPLICATION_JSON).content(ADDRESS_JSON))
                .andExpect(status().isForbidden());
    }

    @Test
    void postWithWrongTokenIsRejected() throws Exception {
        mvc.perform(post("/api/addresses").with(user("user1").roles("USER"))
                        .cookie(new Cookie("XSRF-TOKEN", "real-token"))
                        .header("X-XSRF-TOKEN", "forged-token")
                        .contentType(MediaType.APPLICATION_JSON).content(ADDRESS_JSON))
                .andExpect(status().isForbidden());
    }

    @Test
    void tokenFromCsrfEndpointIsAccepted() throws Exception {
        MvcResult issued = mvc.perform(get("/api/auth/csrf")).andExpect(status().isOk()).andReturn();
        JsonNode body = objectMapper.readTree(issued.getResponse().getContentAsString());
        Cookie cookie = issued.getResponse().getCookie("XSRF-TOKEN");

        assertThat(body.get("headerName").asText()).isEqualTo("X-XSRF-TOKEN");
        assertThat(cookie).isNotNull();
        assertThat(cookie.getValue()).isEqualTo(body.get("token").asText());

        mvc.perform(post("/api/addresses").with(user("user1").roles("USER"))
                        .cookie(cookie)
                        .header("X-XSRF-TOKEN", body.get("token").asText())
                        .contentType(MediaType.APPLICATION_JSON).content(ADDRESS_JSON))
                .andExpect(status().isCreated());
    }

    /**
     * Regression: with a real JWT cookie, AuthTokenFilter authenticates every request. The token must
     * stay the same across requests, or a second POST in a row (cart sync, then address) fails.
     */
    @Test
    void tokenStaysValidAcrossRequestsWithRealLoginCookie() throws Exception {
        Cookie jwt = mvc.perform(post("/api/auth/signin").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"user1\",\"password\":\"password1\"}"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getCookie("springBootEcom");
        assertThat(jwt).isNotNull();

        MvcResult issued = mvc.perform(get("/api/auth/csrf").cookie(jwt)).andExpect(status().isOk()).andReturn();
        Cookie xsrf = issued.getResponse().getCookie("XSRF-TOKEN");
        String token = objectMapper.readTree(issued.getResponse().getContentAsString()).get("token").asText();

        // Two state-changing requests in a row with the same token, like checkout does
        mvc.perform(put("/api/carts/sync").cookie(jwt, xsrf).header("X-XSRF-TOKEN", token)
                        .contentType(MediaType.APPLICATION_JSON).content("[{\"productId\":1,\"quantity\":1}]"))
                .andExpect(status().isOk());
        mvc.perform(post("/api/addresses").cookie(jwt, xsrf).header("X-XSRF-TOKEN", token)
                        .contentType(MediaType.APPLICATION_JSON).content(ADDRESS_JSON))
                .andExpect(status().isCreated());

        // Asking again returns the same token
        String again = objectMapper.readTree(mvc.perform(get("/api/auth/csrf").cookie(jwt, xsrf))
                .andReturn().getResponse().getContentAsString()).get("token").asText();
        assertThat(again).isEqualTo(token);
    }

    @Test
    void signInDoesNotNeedAToken() throws Exception {
        mvc.perform(post("/api/auth/signin").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"user1\",\"password\":\"password1\"}"))
                .andExpect(status().isOk());
    }
}
