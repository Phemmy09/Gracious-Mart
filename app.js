// --- GRACIOUS MART APPLICATION LOGIC ---

document.addEventListener("DOMContentLoaded", () => {
    // --- State Management ---
    let cart = JSON.parse(localStorage.getItem("gracious_cart")) || [];
    let currentCategory = "all";
    let searchQuery = "";
    let activeProduct = null;

    // --- DOM Elements ---
    const productContainer = document.getElementById("product-container");
    const searchBar = document.getElementById("search-bar");
    const categoryFilters = document.getElementById("category-filters");
    const navbar = document.getElementById("navbar");
    
    // Cart Elements
    const cartToggle = document.getElementById("cart-toggle");
    const cartClose = document.getElementById("cart-close");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartCount = document.getElementById("cart-count");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartCheckoutBtn = document.getElementById("cart-checkout-btn");
    const menuToggle = document.getElementById("menu-toggle");

    // Modals
    const checkoutModal = document.getElementById("checkout-modal");
    const modalClose = document.getElementById("modal-close");
    const checkoutForm = document.getElementById("checkout-form");
    const submitEmailBtn = document.getElementById("submit-email");

    const productDetailModal = document.getElementById("product-detail-modal");
    const productModalClose = document.getElementById("product-modal-close");
    const modalProductTitle = document.getElementById("modal-product-title");
    const modalProductImg = document.getElementById("modal-product-img");
    const modalProductCategory = document.getElementById("modal-product-category");
    const modalProductName = document.getElementById("modal-product-name");
    const modalProductUnit = document.getElementById("modal-product-unit");
    const modalProductDesc = document.getElementById("modal-product-desc");
    const modalProductPrice = document.getElementById("modal-product-price");
    const modalAddToCart = document.getElementById("modal-add-to-cart");

    // Chatbot Elements
    const chatbot = document.getElementById("chatbot");
    const chatbotToggle = document.getElementById("chatbot-toggle");
    const chatbotClose = document.getElementById("chatbot-close");
    const chatbotBadge = document.getElementById("chatbot-badge");
    const chatbotMessagesContainer = document.getElementById("chatbot-messages-container");
    const chatbotTextInput = document.getElementById("chatbot-text-input");
    const chatbotSendBtn = document.getElementById("chatbot-send-btn");

    // Store Details
    const WHATSAPP_PHONE = "2348060346774"; // International format for 08060346774
    const STORE_EMAIL = "graciouspj@yahoo.com";

    // --- Currency Formatter ---
    const formatCurrency = (amount) => {
        return "₦" + amount.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    // --- Render Product Catalog ---
    const renderProducts = () => {
        productContainer.innerHTML = "";
        
        // Filter products based on search query and category
        const filteredProducts = products.filter(p => {
            const matchesCategory = currentCategory === "all" || p.category === currentCategory;
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  p.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filteredProducts.length === 0) {
            productContainer.innerHTML = `
                <div class="shop-empty">
                    <i class="fa-solid fa-face-frown shop-empty-icon"></i>
                    <p>No products found matching "${searchBar.value}".</p>
                    <button class="btn btn-secondary" style="margin-top:15px;" id="reset-shop-btn">View All Products</button>
                </div>
            `;
            document.getElementById("reset-shop-btn")?.addEventListener("click", () => {
                searchBar.value = "";
                searchQuery = "";
                currentCategory = "all";
                updateActiveCategoryButton();
                renderProducts();
            });
            return;
        }

        filteredProducts.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <div class="product-image-container" data-id="${product.id}">
                    ${product.image}
                    <span class="product-badge">${product.category === 'oils' ? 'oils 🛢️' : 'provision 🥛'}</span>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title" data-id="${product.id}">${product.name}</h3>
                    <p class="product-unit">${product.unit}</p>
                    <div class="product-card-footer">
                        <span class="product-price">${formatCurrency(product.price)}</span>
                        <button class="add-to-cart-btn" data-id="${product.id}" aria-label="Add to cart">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            productContainer.appendChild(card);
        });

        // Add event listeners to product title and image for Details Modal
        document.querySelectorAll(".product-image-container, .product-title").forEach(element => {
            element.addEventListener("click", (e) => {
                const id = element.getAttribute("data-id");
                openProductDetailModal(id);
            });
        });

        // Add to cart buttons
        document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const id = btn.getAttribute("data-id");
                addToCart(id);
                showToast("Added to Cart!");
            });
        });
    };

    const updateActiveCategoryButton = () => {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            if (btn.getAttribute("data-category") === currentCategory) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    };

    // Category button handling
    categoryFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            currentCategory = e.target.getAttribute("data-category");
            updateActiveCategoryButton();
            renderProducts();
        }
    });

    // Search bar handling
    searchBar.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Scroll Navbar Effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // --- Details Modal ---
    const openProductDetailModal = (productId) => {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        activeProduct = product;
        modalProductTitle.textContent = product.category === 'oils' ? 'Cooking Oils Details' : 'Provisions Details';
        modalProductName.textContent = product.name;
        modalProductCategory.textContent = product.category;
        modalProductUnit.textContent = product.unit;
        modalProductDesc.textContent = product.description;
        modalProductPrice.textContent = formatCurrency(product.price);
        modalProductImg.innerHTML = product.image;

        productDetailModal.classList.add("open");
    };

    productModalClose.addEventListener("click", () => {
        productDetailModal.classList.remove("open");
        activeProduct = null;
    });

    modalAddToCart.addEventListener("click", () => {
        if (activeProduct) {
            addToCart(activeProduct.id);
            productDetailModal.classList.remove("open");
            showToast("Added to Cart!");
            openCart();
        }
    });

    // --- Cart Drawer Operations ---
    const openCart = () => {
        cartOverlay.classList.add("open");
        renderCart();
    };

    const closeCart = () => {
        cartOverlay.classList.remove("open");
    };

    cartToggle.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", (e) => {
        if (e.target === cartOverlay) closeCart();
    });

    const addToCart = (productId) => {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            const product = products.find(p => p.id === productId);
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                unit: product.unit,
                image: product.image,
                quantity: 1
            });
        }
        updateCartState();
    };

    const updateCartState = () => {
        localStorage.setItem("gracious_cart", JSON.stringify(cart));
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        renderCart();
    };

    const changeQuantity = (productId, delta) => {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== productId);
            }
            updateCartState();
        }
    };

    const removeFromCart = (productId) => {
        cart = cart.filter(item => item.id !== productId);
        updateCartState();
        showToast("Removed from Cart");
    };

    const renderCart = () => {
        cartItemsContainer.innerHTML = "";
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <i class="fa-solid fa-shopping-basket cart-empty-icon"></i>
                    <p>Your shopping basket is empty.</p>
                </div>
            `;
            cartSubtotal.textContent = formatCurrency(0);
            return;
        }

        let subtotal = 0;

        cart.forEach(item => {
            const itemCost = item.price * item.quantity;
            subtotal += itemCost;
            
            const row = document.createElement("div");
            row.className = "cart-item";
            row.innerHTML = `
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-meta">${item.unit} | ${formatCurrency(item.price)}</p>
                    <div class="cart-item-footer">
                        <div class="cart-item-quantity">
                            <button class="qty-btn minus" data-id="${item.id}">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <span class="cart-item-price">${formatCurrency(itemCost)}</span>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
            `;
            cartItemsContainer.appendChild(row);
        });

        cartSubtotal.textContent = formatCurrency(subtotal);

        // Add event listeners to cart drawer adjust buttons
        document.querySelectorAll(".qty-btn.plus").forEach(btn => {
            btn.addEventListener("click", () => changeQuantity(btn.getAttribute("data-id"), 1));
        });
        document.querySelectorAll(".qty-btn.minus").forEach(btn => {
            btn.addEventListener("click", () => changeQuantity(btn.getAttribute("data-id"), -1));
        });
        document.querySelectorAll(".cart-item-remove").forEach(btn => {
            btn.addEventListener("click", () => removeFromCart(btn.getAttribute("data-id")));
        });
    };

    // --- Order Checkout Form Trigger ---
    cartCheckoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Your cart is empty!");
            return;
        }
        closeCart();
        checkoutModal.classList.add("open");
    });

    modalClose.addEventListener("click", () => {
        checkoutModal.classList.remove("open");
    });

    checkoutModal.addEventListener("click", (e) => {
        if (e.target === checkoutModal) checkoutModal.classList.remove("open");
    });

    // --- Order Compilation Helper ---
    const compileOrderText = (customerName, customerPhone, deliveryOption, address) => {
        let text = `*New Order from Gracious Mart Website*\n`;
        text += `===============================\n`;
        text += `*Customer:* ${customerName}\n`;
        text += `*Phone:* ${customerPhone}\n`;
        text += `*Option:* ${deliveryOption === 'pickup' ? 'Self-Pickup at Ido-Ekiti' : 'Delivery Required'}\n`;
        if (deliveryOption === 'delivery' && address) {
            text += `*Address:* ${address}\n`;
        }
        text += `===============================\n`;
        text += `*Items Ordered:*\n`;
        
        let total = 0;
        cart.forEach((item, index) => {
            const cost = item.price * item.quantity;
            total += cost;
            text += `${index + 1}. ${item.quantity}x ${item.name} (${item.unit}) - ${formatCurrency(cost)}\n`;
        });
        
        text += `===============================\n`;
        text += `*Total Order Value:* ${formatCurrency(total)}\n\n`;
        text += `_Thank you for meeting your daily needs with Gracious Mart!_`;
        
        return text;
    };

    // --- Place Order Functions ---
    checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("cust-name").value;
        const phone = document.getElementById("cust-phone").value;
        const delivery = document.getElementById("cust-delivery").value;
        const address = document.getElementById("cust-address").value;

        const orderMessage = compileOrderText(name, phone, delivery, address);
        
        // WhatsApp Redirect
        const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(orderMessage)}`;
        
        // Clear Cart
        cart = [];
        updateCartState();
        checkoutModal.classList.remove("open");
        
        showToast("Redirecting to WhatsApp...");
        setTimeout(() => {
            window.open(whatsappUrl, "_blank");
        }, 1000);
    });

    // Email Checkout trigger inside form
    submitEmailBtn.addEventListener("click", () => {
        const name = document.getElementById("cust-name").value;
        const phone = document.getElementById("cust-phone").value;
        const delivery = document.getElementById("cust-delivery").value;
        const address = document.getElementById("cust-address").value;

        if (!name || !phone) {
            showToast("Please fill in Name and Phone first.");
            return;
        }

        const orderMessage = compileOrderText(name, phone, delivery, address);
        
        // Email Link
        const mailtoUrl = `mailto:${STORE_EMAIL}?subject=New Order from ${encodeURIComponent(name)}&body=${encodeURIComponent(orderMessage)}`;
        
        // Clear Cart
        cart = [];
        updateCartState();
        checkoutModal.classList.remove("open");
        
        showToast("Opening Email Client...");
        setTimeout(() => {
            window.location.href = mailtoUrl;
        }, 1000);
    });

    // --- Floating WhatsApp Chatbot Simulation ---
    let chatbotActive = false;
    let botGreetingsSent = false;

    // Toggle Chat window Open/Close
    const toggleChatbot = () => {
        chatbotActive = !chatbotActive;
        if (chatbotActive) {
            chatbot.classList.add("open");
            chatbotBadge.style.display = "none"; // Hide badge once opened
            if (!botGreetingsSent) {
                triggerBotGreetings();
            }
        } else {
            chatbot.classList.remove("open");
        }
    };

    chatbotToggle.addEventListener("click", toggleChatbot);
    chatbotClose.addEventListener("click", toggleChatbot);

    // Initial greeting sequence
    const triggerBotGreetings = () => {
        botGreetingsSent = true;
        showBotTyping();
        
        setTimeout(() => {
            removeBotTyping();
            addChatBubble("Hello there! Welcome to *Gracious Mart* Ido-Ekiti. 🌟", "bot");
            
            showBotTyping();
            setTimeout(() => {
                removeBotTyping();
                addChatBubble("I am *Grace*, your virtual assistant. Our tagline is *'meeting your daily needs'*.\nHow can I help you today?", "bot");
                
                // Show Quick Reply Options
                showChatbotOptions([
                    { text: "Browse Cooking Oils 🛢️", action: "filter_oils" },
                    { text: "Browse Provisions 🥛", action: "filter_provisions" },
                    { text: "Wholesale Price Inquiry 📦", action: "wholesale_inquiry" },
                    { text: "Chat with Owner 💬", action: "chat_owner" }
                ]);
            }, 1000);
        }, 800);
    };

    // Chatbot helper functions
    const addChatBubble = (message, sender) => {
        const bubble = document.createElement("div");
        bubble.className = `chat-bubble chat-bubble-${sender}`;
        
        // Format basic markdown bolding *text* to <strong>
        let formattedMessage = message.replace(/\*(.*?)\*/g, "<strong>$1</strong>");
        formattedMessage = formattedMessage.replace(/\n/g, "<br>");
        
        bubble.innerHTML = formattedMessage;
        chatbotMessagesContainer.appendChild(bubble);
        chatbotMessagesContainer.scrollTop = chatbotMessagesContainer.scrollHeight;
    };

    const showBotTyping = () => {
        const indicator = document.createElement("div");
        indicator.className = "typing-indicator";
        indicator.id = "bot-typing";
        indicator.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        chatbotMessagesContainer.appendChild(indicator);
        chatbotMessagesContainer.scrollTop = chatbotMessagesContainer.scrollHeight;
    };

    const removeBotTyping = () => {
        const indicator = document.getElementById("bot-typing");
        if (indicator) indicator.remove();
    };

    const showChatbotOptions = (options) => {
        const container = document.createElement("div");
        container.className = "chatbot-options-container";
        container.id = "chatbot-options";
        
        options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "chatbot-option-chip";
            btn.textContent = opt.text;
            btn.addEventListener("click", () => handleOptionClick(opt.text, opt.action));
            container.appendChild(btn);
        });
        
        chatbotMessagesContainer.appendChild(container);
        chatbotMessagesContainer.scrollTop = chatbotMessagesContainer.scrollHeight;
    };

    const removeChatbotOptions = () => {
        const container = document.getElementById("chatbot-options");
        if (container) container.remove();
    };

    // Handle Quick Reply Choice
    const handleOptionClick = (text, action) => {
        removeChatbotOptions();
        addChatBubble(text, "user");
        
        showBotTyping();
        
        setTimeout(() => {
            removeBotTyping();
            
            if (action === "filter_oils") {
                currentCategory = "oils";
                updateActiveCategoryButton();
                renderProducts();
                addChatBubble("I've filtered our catalog to show *Cooking Oils*. You'll find Devon King's, Mamador, Grand Soya, and Red Palm Oil. Add items to your cart or scroll down to browse!", "bot");
                
                // Show options again
                showChatbotOptions([
                    { text: "Browse Provisions 🥛", action: "filter_provisions" },
                    { text: "Wholesale Price Inquiry 📦", action: "wholesale_inquiry" },
                    { text: "Chat with Owner 💬", action: "chat_owner" }
                ]);
            } 
            else if (action === "filter_provisions") {
                currentCategory = "provisions";
                updateActiveCategoryButton();
                renderProducts();
                addChatBubble("I've filtered the page to show *Provisions*. Enjoy quality Peak milk, Milo chocolate powder, St. Louis sugar, and Lipton tea! Let me know if you want to place a custom order.", "bot");
                
                showChatbotOptions([
                    { text: "Browse Cooking Oils 🛢️", action: "filter_oils" },
                    { text: "Wholesale Price Inquiry 📦", action: "wholesale_inquiry" },
                    { text: "Chat with Owner 💬", action: "chat_owner" }
                ]);
            } 
            else if (action === "wholesale_inquiry") {
                addChatBubble("Excellent! For wholesale price sheets and bulk distribution rates, I will direct you straight to the owner's WhatsApp chat.", "bot");
                
                const customMessage = "Hello Gracious Mart, I would like to inquire about your wholesale prices for bulk retail distribution. Kindly share your catalog.";
                const waLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(customMessage)}`;
                
                setTimeout(() => {
                    window.open(waLink, "_blank");
                }, 1200);
            } 
            else if (action === "chat_owner") {
                addChatBubble("Opening direct chat with the manager on WhatsApp. Please ask your custom inquiries there! Have a gracious shopping experience.", "bot");
                
                const customMessage = "Hello Gracious Mart, I would like to chat with the store owner regarding an order/inquiry.";
                const waLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(customMessage)}`;
                
                setTimeout(() => {
                    window.open(waLink, "_blank");
                }, 1200);
            }
        }, 1000);
    };

    // Custom text message submission inside Chatbot
    const handleChatbotCustomSubmit = () => {
        const text = chatbotTextInput.value.trim();
        if (!text) return;
        
        chatbotTextInput.value = "";
        removeChatbotOptions();
        addChatBubble(text, "user");
        
        showBotTyping();
        
        setTimeout(() => {
            removeBotTyping();
            addChatBubble("Connecting you directly to our WhatsApp number with your message...", "bot");
            
            const waLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hello Gracious Mart, " + text)}`;
            
            setTimeout(() => {
                window.open(waLink, "_blank");
            }, 1000);
        }, 800);
    };

    chatbotSendBtn.addEventListener("click", handleChatbotCustomSubmit);
    chatbotTextInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleChatbotCustomSubmit();
        }
    });

    // Auto-trigger chatbot notification badge and opening trigger
    setTimeout(() => {
        if (!chatbotActive) {
            chatbotBadge.style.display = "block";
        }
    }, 3000);

    // --- Simple Toast Helper ---
    const showToast = (message) => {
        const toast = document.createElement("div");
        toast.style.position = "fixed";
        toast.style.bottom = "20px";
        toast.style.left = "50%";
        toast.style.transform = "translateX(-50%)";
        toast.style.backgroundColor = "var(--text-dark)";
        toast.style.color = "#ffffff";
        toast.style.padding = "10px 24px";
        toast.style.borderRadius = "var(--radius-full)";
        toast.style.boxShadow = "var(--shadow-lg)";
        toast.style.zIndex = "9999";
        toast.style.fontFamily = "var(--font-body)";
        toast.style.fontWeight = "600";
        toast.style.fontSize = "0.9rem";
        toast.style.transition = "opacity 0.3s ease";
        toast.textContent = message;

        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    };

    // Mobile nav toggle simulation
    menuToggle.addEventListener("click", () => {
        const navLinks = document.querySelector(".nav-links");
        if (navLinks.style.display === "flex") {
            navLinks.style.display = "none";
        } else {
            navLinks.style.display = "flex";
            navLinks.style.flexDirection = "column";
            navLinks.style.position = "absolute";
            navLinks.style.top = "70px";
            navLinks.style.left = "0";
            navLinks.style.width = "100%";
            navLinks.style.backgroundColor = "#ffffff";
            navLinks.style.padding = "20px";
            navLinks.style.boxShadow = "var(--shadow-lg)";
            navLinks.style.gap = "15px";
            navLinks.style.zIndex = "99";
        }
    });

    // --- Initial Boot ---
    renderProducts();
    updateCartState();
});
