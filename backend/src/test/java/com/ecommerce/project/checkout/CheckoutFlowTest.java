package com.ecommerce.project.checkout;

import com.ecommerce.project.config.AppConstants;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.request.RequestPostProcessor;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Cart sync and placing an order (fix board DLX-24). Each test signs up its own shopper,
 * so tests don't share a cart.
 */
@SpringBootTest
@AutoConfigureMockMvc
class CheckoutFlowTest {

    private static final String ADDRESS_JSON = """
            {"street":"Bole Road 12","buildingName":"Edna Mall","city":"Addis Ababa",
             "state":"Addis Ababa","country":"Ethiopia","pincode":"1000"}""";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    private RequestPostProcessor shopper;

    @BeforeEach
    void signUpAFreshShopper() throws Exception {
        String name = "shopper" + UUID.randomUUID().toString().substring(0, 8);
        mvc.perform(post("/api/auth/signup").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + name + "\",\"email\":\"" + name + "@example.com\",\"password\":\"secret123\"}"))
                .andExpect(status().isOk());
        shopper = user(name).roles("USER");
    }

    // ---- cart sync ----

    @Test
    void syncMergesColourVariantsOfTheSameProduct() throws Exception {
        double price = product(1).get("specialPrice").asDouble();

        JsonNode cart = json(sync("[{\"productId\":1,\"quantity\":2},{\"productId\":1,\"quantity\":1}]")
                .andExpect(status().isOk()));

        assertThat(cart.get("products")).hasSize(1);
        assertThat(cart.get("products").get(0).get("quantity").asInt()).isEqualTo(3);
        assertThat(cart.get("totalPrice").asDouble()).isCloseTo(price * 3, within(0.01));
    }

    @Test
    void syncingAgainReplacesTheCartInsteadOfAddingToIt() throws Exception {
        sync("[{\"productId\":1,\"quantity\":1}]").andExpect(status().isOk());
        sync("[{\"productId\":2,\"quantity\":1}]").andExpect(status().isOk());

        JsonNode cart = currentCart();
        assertThat(cart.get("products")).hasSize(1);
        assertThat(cart.get("products").get(0).get("productId").asLong()).isEqualTo(2);
    }

    @Test
    void overStockIsRejectedAndThePreviousCartIsKept() throws Exception {
        sync("[{\"productId\":1,\"quantity\":1}]").andExpect(status().isOk());
        int stock = product(1).get("quantity").asInt();

        sync("[{\"productId\":1,\"quantity\":" + (stock + 1) + "}]").andExpect(status().isBadRequest());

        JsonNode cart = currentCart();
        assertThat(cart.get("products")).hasSize(1);
        assertThat(cart.get("products").get(0).get("quantity").asInt()).isEqualTo(1);
    }

    @Test
    void emptyCartsAndQuantitiesBelowOneAreRejected() throws Exception {
        sync("[]").andExpect(status().isBadRequest());
        sync("[{\"productId\":1,\"quantity\":0}]").andExpect(status().isBadRequest());
    }

    @Test
    void unknownProductReturns404() throws Exception {
        sync("[{\"productId\":999999,\"quantity\":1}]").andExpect(status().isNotFound());
    }

    // ---- placing an order ----

    @Test
    void orderTotalIncludesShippingAndVatAndReducesStock() throws Exception {
        int stockBefore = product(3).get("quantity").asInt();
        double subtotal = json(sync("[{\"productId\":3,\"quantity\":2}]").andExpect(status().isOk()))
                .get("totalPrice").asDouble();

        long addressId = json(perform(post("/api/addresses").content(ADDRESS_JSON))
                .andExpect(status().isCreated())).get("addressId").asLong();

        JsonNode order = json(perform(post("/api/order/users/payments/CashOnDelivery").content(
                        "{\"addressId\":" + addressId + ",\"pgName\":\"none\",\"pgPaymentId\":\"cod\","
                                + "\"pgStatus\":\"pending\",\"pgResponseMessage\":\"Cash on delivery\"}"))
                .andExpect(status().isCreated()));

        double expected = subtotal + AppConstants.SHIPPING_FEE + subtotal * AppConstants.TAX_RATE;
        assertThat(order.get("totalAmount").asDouble()).isCloseTo(expected, within(0.01));
        assertThat(order.get("orderItems")).hasSize(1);
        assertThat(product(3).get("quantity").asInt()).isEqualTo(stockBefore - 2);

        // The order shows up in the shopper's history
        JsonNode history = json(perform(get("/api/orders/user")).andExpect(status().isOk()));
        assertThat(history).hasSize(1);
    }

    @Test
    void orderingWithAnEmptyCartFails() throws Exception {
        long addressId = json(perform(post("/api/addresses").content(ADDRESS_JSON))
                .andExpect(status().isCreated())).get("addressId").asLong();

        perform(post("/api/order/users/payments/CashOnDelivery").content(
                        "{\"addressId\":" + addressId + ",\"pgName\":\"none\",\"pgPaymentId\":\"cod\","
                                + "\"pgStatus\":\"pending\",\"pgResponseMessage\":\"Cash on delivery\"}"))
                .andExpect(status().is4xxClientError());
    }

    @Test
    void newShopperHasAnEmptyOrderHistory() throws Exception {
        JsonNode history = json(perform(get("/api/orders/user")).andExpect(status().isOk()));
        assertThat(history).isEmpty();
    }

    // ---- helpers ----

    private ResultActions perform(MockHttpServletRequestBuilder request) throws Exception {
        return mvc.perform(request.with(shopper).with(csrf()).contentType(MediaType.APPLICATION_JSON));
    }

    private ResultActions sync(String items) throws Exception {
        return perform(put("/api/carts/sync").content(items));
    }

    private JsonNode currentCart() throws Exception {
        return json(perform(get("/api/carts/users/cart")).andExpect(status().isOk()));
    }

    private JsonNode product(long id) throws Exception {
        return json(mvc.perform(get("/api/public/products/" + id)).andExpect(status().isOk()));
    }

    private JsonNode json(ResultActions result) throws Exception {
        return objectMapper.readTree(result.andReturn().getResponse().getContentAsString());
    }
}
