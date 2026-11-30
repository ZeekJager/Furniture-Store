package com.ecommerce.project.performance;

import jakarta.persistence.EntityManagerFactory;
import org.hibernate.SessionFactory;
import org.hibernate.stat.Statistics;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * A page of products must cost a handful of SQL statements, not one or more per product
 * (fix board DLX-27). Counts statements with Hibernate statistics.
 */
@SpringBootTest(properties = "spring.jpa.properties.hibernate.generate_statistics=true")
@AutoConfigureMockMvc
class ProductListQueryCountTest {

    private static final int MAX_STATEMENTS_PER_PAGE = 6;

    @Autowired
    private MockMvc mvc;

    @Autowired
    private EntityManagerFactory entityManagerFactory;

    @Test
    void aPageOfProductsUsesAFewQueriesNotOnePerProduct() throws Exception {
        Statistics stats = entityManagerFactory.unwrap(SessionFactory.class).getStatistics();

        // Warm up once so class loading and caches don't skew the count
        mvc.perform(get("/api/public/products").param("pageSize", "9")).andExpect(status().isOk());

        stats.clear();
        mvc.perform(get("/api/public/products").param("pageSize", "9")).andExpect(status().isOk());
        long statements = stats.getPrepareStatementCount();

        System.out.println("SQL statements for one page of 9 products: " + statements);
        assertThat(statements).isLessThanOrEqualTo(MAX_STATEMENTS_PER_PAGE);
    }
}
