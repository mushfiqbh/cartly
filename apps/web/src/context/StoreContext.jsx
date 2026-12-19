import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const DEFAULT_SETTINGS = {
  hero_title: "Good things. Great finds. Every day.",
  hero_subtitle:
    "Discover everyday essentials, exciting new finds, and products worth coming back for.",
  hero_eyebrow: "THE EVERYDAY EDIT",
  hero_cta_primary: "Explore Collection",
  hero_cta_secondary: "Shop New Arrivals",
  announcement_text:
    "Free delivery on orders over $50 — use code CARTLY50 at checkout",
  announcement_link: "Shop now",
  explore_title: "Explore Your Favorites",
  explore_subtitle: "Find exactly what you're looking for.",
  products_title: "Popular Right Now",
  products_subtitle: "Products everyone is talking about.",
  promo_headline: "Everyday essentials, better prices.",
  promo_text:
    "Handpicked products at honest prices, refreshed every week.",
  promo_cta: "Shop the Edit",
  newsletter_title: "Good finds, straight to your inbox.",
  newsletter_text:
    "Get updates on new arrivals, exclusive offers, and products worth discovering.",
  footer_slogan:
    "Everyday essentials and exciting finds, delivered with care. CartlyPlus is your go-to destination for products worth coming back for.",
  footer_address: "123 Food Street, Dhaka, Bangladesh",
  footer_email: "contact@cartly.com",
  footer_phone: "+880 1737 542444",
  social_facebook: "https://facebook.com",
  social_twitter: "https://twitter.com",
  social_linkedin: "https://linkedin.com",
};

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [productList, setProductList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [cartAmount, setCartAmount] = useState(0);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const url = import.meta.env.VITE_SERVER_URL;

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({
        ...prev,
        [itemId]: 1,
      }));
    } else {
      setCartItems((prev) => ({
        ...prev,
        [itemId]: prev[itemId] + 1,
      }));
    }
    if (token) {
      await axios.post(url + "/api/carts", { itemId }, { headers: { token } });
    }
  };

  const removeFromCart = async (itemId, del = false) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: del ? 0 : prev[itemId] - 1,
    }));
    if (token) {
      await axios.delete(url + "/api/carts" + itemId, { headers: { token } });
    }
  };

  const fetchProductList = async () => {
    const response = await axios.get(url + "/api/products");
    setProductList(response.data.data);
  };

  const fetchCategoryList = async () => {
    const response = await axios.get(url + "/api/categories");
    setCategoryList(response.data.data);
  };

  const fetchSettings = async () => {
    try {
      const response = await axios.get(url + "/api/settings");
      if (response.data.success) {
        setSettings({ ...DEFAULT_SETTINGS, ...response.data.data });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getImageUrl = (image) =>
    image && image.startsWith("http")
      ? image
      : `${url}/images/${image}`;

  const subscribeNewsletter = async (email) => {
    const response = await axios.post(url + "/api/newsletter", { email });
    return response.data;
  };

  const loadCartData = async (token) => {
    const response = await axios.get(url + "/api/carts", {
      headers: { token },
    });
    setCartItems(response.data.cartData);
  };

  const fetchUserProfile = async (token) => {
    const response = await axios.get(url + "/api/users/profile", {
      headers: { token },
    });
    if (response.data.success) {
      setUser(response.data.data);
    } else {
      localStorage.removeItem("token");
      setToken("");
      setUser(null);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
    fetchProductList();
    fetchCategoryList();
    fetchSettings();
  }, []);

  useEffect(() => {
    if (token) {
      fetchUserProfile(token);
      loadCartData(token);
    } else {
      setUser(null);
      setCartItems({});
    }
  }, [token]);

  useEffect(() => {
    const getTotalCartAmount = () => {
      let totalAmount = 0;
      for (const item in cartItems) {
        if (cartItems[item] > 0) {
          let itemInfo = productList.find((product) => product._id === item);
          totalAmount += itemInfo?.price * cartItems[item];
        }
      }
      return totalAmount;
    };

    setCartAmount(getTotalCartAmount());
  }, [cartItems, productList]);

  const contextValue = {
    url,
    token,
    setToken,
    user,
    setUser,
    productList,
    setProductList,
    categoryList,
    setCategoryList,
    fetchCategoryList,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    cartAmount,
    setCartAmount,
    settings,
    setSettings,
    fetchSettings,
    getImageUrl,
    cartDrawerOpen,
    setCartDrawerOpen,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    subscribeNewsletter,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
