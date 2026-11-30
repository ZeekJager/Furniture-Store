import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Pages most visitors see are in the main bundle; the rest load on demand (see `lazy` below)
import { Cart, Error, HomeLayout, Landing, Products, SingleProduct } from "./pages";

import { ErrorElement } from "./components";

// loaders
import { loader as landingLoader } from "./pages/Landing";
import { loader as singleProductLoader } from "./pages/SingleProduct";
import { loader as productsLoader } from "./pages/Products";
import { store } from "./store";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />,
        errorElement: <ErrorElement />,
        loader: landingLoader(queryClient),
      },
      {
        path: "products",
        element: <Products />,
        errorElement: <ErrorElement />,
        loader: productsLoader(queryClient),
      },
      {
        path: "products/:id",
        element: <SingleProduct />,
        errorElement: <ErrorElement />,
        loader: singleProductLoader(queryClient),
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "about",
        lazy: async () => ({ Component: (await import("./pages/About")).default }),
      },
      {
        path: "contact",
        lazy: async () => ({ Component: (await import("./pages/Contact")).default }),
      },
      {
        path: "checkout",
        lazy: async () => {
          const [page, form] = await Promise.all([
            import("./pages/Checkout"),
            import("./components/CheckoutForm"),
          ]);
          return {
            Component: page.default,
            loader: page.loader(store),
            action: form.action(store, queryClient),
          };
        },
      },
      {
        path: "orders",
        lazy: async () => {
          const page = await import("./pages/Orders");
          return { Component: page.default, loader: page.loader(store, queryClient) };
        },
      },
    ],
  },
  {
    path: "/login",
    errorElement: <Error />,
    lazy: async () => {
      const page = await import("./pages/Login");
      return { Component: page.default, action: page.action(store) };
    },
  },
  {
    path: "/register",
    errorElement: <Error />,
    lazy: async () => {
      const page = await import("./pages/Register");
      return { Component: page.default, action: page.action };
    },
  },
]);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      {/* Only rendered in development builds */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
export default App;
