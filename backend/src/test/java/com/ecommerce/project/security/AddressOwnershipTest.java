package com.ecommerce.project.security;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Customers can only read, change or delete their own addresses (fix board DLX-15).
 * Uses the seeded accounts user1 and seller1.
 */
@SpringBootTest(properties = "app.seed.staff-accounts=true")
@AutoConfigureMockMvc
class AddressOwnershipTest {

    private static final String ADDRESS_JSON = """
            {"street":"Bole Road 12","buildingName":"Edna Mall","city":"Addis Ababa",
             "state":"Addis Ababa","country":"Ethiopia","pincode":"1000"}""";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    private long sellerAddressId;

    @BeforeEach
    void sellerCreatesAnAddress() throws Exception {
        String body = mvc.perform(post("/api/addresses").with(csrf()).with(user("seller1").roles("SELLER"))
                        .contentType(MediaType.APPLICATION_JSON).content(ADDRESS_JSON))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        JsonNode json = objectMapper.readTree(body);
        sellerAddressId = json.get("addressId").asLong();
    }

    @Test
    void ownerCanReadTheirAddress() throws Exception {
        mvc.perform(get("/api/addresses/" + sellerAddressId).with(user("seller1").roles("SELLER")))
                .andExpect(status().isOk());
    }

    @Test
    void otherCustomerGets404ForSomeoneElsesAddress() throws Exception {
        mvc.perform(get("/api/addresses/" + sellerAddressId).with(user("user1").roles("USER")))
                .andExpect(status().isNotFound());
        mvc.perform(put("/api/addresses/" + sellerAddressId).with(csrf()).with(user("user1").roles("USER"))
                        .contentType(MediaType.APPLICATION_JSON).content(ADDRESS_JSON))
                .andExpect(status().isNotFound());
        mvc.perform(delete("/api/addresses/" + sellerAddressId).with(csrf()).with(user("user1").roles("USER")))
                .andExpect(status().isNotFound());

        // The address is still there for its owner
        mvc.perform(get("/api/addresses/" + sellerAddressId).with(user("seller1").roles("SELLER")))
                .andExpect(status().isOk());
    }

    @Test
    void otherCustomerCannotOrderToSomeoneElsesAddress() throws Exception {
        // Give user1 a cart so the order fails on the address check, not on a missing cart
        mvc.perform(put("/api/carts/sync").with(csrf()).with(user("user1").roles("USER"))
                        .contentType(MediaType.APPLICATION_JSON).content("[{\"productId\":1,\"quantity\":1}]"))
                .andExpect(status().isOk());

        String order = "{\"addressId\":" + sellerAddressId + ",\"pgName\":\"Test\",\"pgPaymentId\":\"t1\","
                + "\"pgStatus\":\"succeeded\",\"pgResponseMessage\":\"ok\"}";
        mvc.perform(post("/api/order/users/payments/card").with(csrf()).with(user("user1").roles("USER"))
                        .contentType(MediaType.APPLICATION_JSON).content(order))
                .andExpect(status().isNotFound())
                .andExpect(content().string(containsString("addressId")));
    }
}
