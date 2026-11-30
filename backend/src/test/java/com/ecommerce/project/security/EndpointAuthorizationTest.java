package com.ecommerce.project.security;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Proves who can reach which endpoints (fix board DLX-14).
 * Anonymous visitors get 401, signed-in customers get 403 on admin routes.
 */
@SpringBootTest
@AutoConfigureMockMvc
class EndpointAuthorizationTest {

    private static final String CATEGORY_JSON = "{\"categoryName\":\"Test Category\"}";

    @Autowired
    private MockMvc mvc;

    @Test
    void anonymousCanBrowseTheStore() throws Exception {
        mvc.perform(get("/api/public/products")).andExpect(status().isOk());
        mvc.perform(get("/api/public/categories")).andExpect(status().isOk());
    }

    @Test
    void anonymousCannotCreateCategories() throws Exception {
        mvc.perform(post("/api/admin/categories").with(csrf()).contentType(MediaType.APPLICATION_JSON).content(CATEGORY_JSON))
                .andExpect(status().isUnauthorized());
        mvc.perform(post("/api/public/categories").with(csrf()).contentType(MediaType.APPLICATION_JSON).content(CATEGORY_JSON))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void anonymousCannotDeleteProducts() throws Exception {
        mvc.perform(delete("/api/admin/products/1").with(csrf())).andExpect(status().isUnauthorized());
    }

    @Test
    @WithMockUser(roles = "USER")
    void customerCannotUseAdminEndpoints() throws Exception {
        mvc.perform(delete("/api/admin/products/1").with(csrf())).andExpect(status().isForbidden());
        mvc.perform(delete("/api/admin/categories/1").with(csrf())).andExpect(status().isForbidden());
        mvc.perform(post("/api/admin/categories").with(csrf()).contentType(MediaType.APPLICATION_JSON).content(CATEGORY_JSON))
                .andExpect(status().isForbidden());
        mvc.perform(put("/api/products/1/image").with(csrf())).andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(roles = "USER")
    void customerCannotListEveryonesOrdersCartsOrAddresses() throws Exception {
        mvc.perform(get("/api/orders")).andExpect(status().isForbidden());
        mvc.perform(get("/api/carts")).andExpect(status().isForbidden());
        mvc.perform(get("/api/addresses")).andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void adminCanListOrders() throws Exception {
        mvc.perform(get("/api/orders")).andExpect(status().isOk());
    }
}
