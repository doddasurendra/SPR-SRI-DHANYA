// S.P.R. SIRI DHANYA - Razorpay Checkout
// Wraps finalizeOrder(): online payments go through Razorpay and are verified
// on the server (api/razorpay.php) before the order is recorded.
(function () {
  const API = "api/razorpay.php";
  let configPromise = null;

  function getConfig() {
    if (!configPromise) {
      configPromise = fetch(`${API}?action=config`, { cache: "no-store" })
        .then(r => (r.ok ? r.json() : { enabled: false }))
        .catch(() => ({ enabled: false }));
    }
    return configPromise;
  }

  function loadCheckoutScript() {
    if (window.Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = resolve;
      s.onerror = () => reject(new Error("Could not load Razorpay"));
      document.head.appendChild(s);
    });
  }

  async function postJson(action, body) {
    const r = await fetch(`${API}?action=${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || `Request failed (${r.status})`);
    return data;
  }

  function cartTotal() {
    let subtotal = 0;
    state.cart.forEach(ci => {
      const p = PRODUCTS.find(prod => prod.id === ci.id);
      if (p) subtotal += p.price * ci.qty;
    });
    const coupon = state.appliedCoupon ? state.appliedCoupon.discountAmount : 0;
    return Math.max(0, subtotal - coupon);
  }

  function val(id) {
    return (document.getElementById(id)?.value || "").trim();
  }

  function setBusy(busy) {
    const btn = document.getElementById("payNowBtn");
    if (!btn) return;
    btn.disabled = busy;
    btn.textContent = busy ? "PROCESSING PAYMENT..." : "PAY & CONFIRM ORDER";
  }

  window.processPayment = async function () {
    const method = (state.selectedPayment || "upi").toLowerCase();
    if (method === "cod") return window.finalizeOrder();

    if (!state.cart.length) return showToast("Your cart is empty");
    const amount = cartTotal();
    if (amount < 1) return showToast("Order total must be at least ₹1");

    setBusy(true);
    try {
      const cfg = await getConfig();
      if (!cfg.enabled) {
        showToast("Online payment is not available right now. Please choose Cash on Delivery or order on WhatsApp.");
        setBusy(false);
        return;
      }
      await loadCheckoutScript();

      const name = val("custName");
      const phone = val("custPhone");
      const email = val("custEmail");
      const houseNo = val("custAddress");
      const locality = val("custLocality");
      const city = val("custCity");
      const stateVal = val("custState") || "Andhra Pradesh";
      const pincode = val("custPincode");
      const fullAddress = [houseNo, locality, city, stateVal, pincode]
        .filter(Boolean)
        .join(", ");
      const itemizedCart = state.cart.map(ci => {
        const prod = PRODUCTS.find(p => p.id === ci.id);
        return {
          id: ci.id,
          name: prod ? prod.name : `Product #${ci.id}`,
          qty: ci.qty,
          price: prod ? prod.price : 0,
          image: prod ? prod.image : "assets/brand_round_logo.png",
        };
      });
      const receiptOrderId = "OD" + Math.floor(100000000000 + Math.random() * 900000000000);
      const order = await postJson("create_order", {
        amount,
        receipt: receiptOrderId,
        method,
        customer: { name, phone, email, address: fullAddress },
        delivery: { houseNo, street: locality, locality, village: locality, district: city, city, state: stateVal, pincode },
        items: itemizedCart,
        notes: {
          customer: name,
          phone,
          email,
          pincode,
          address: fullAddress.slice(0, 240),
          items: itemizedCart.map(it => `${it.qty}x ${it.name}`).join(", ").slice(0, 240),
        },
      });

      const rzpMethod = { upi: "upi", card: "card", netbanking: "netbanking" }[method];
      const rzp = new Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "S.P.R. SIRI DHANYA",
        description: "Millet products order",
        image: "assets/siri_dhanya_official_logo.png",
        prefill: { name, contact: phone, email, ...(rzpMethod ? { method: rzpMethod } : {}) },
        theme: { color: "#2e7d32" },
        handler: async function (resp) {
          setBusy(true);
          try {
            const v = await postJson("verify", resp);
            if (!v.verified) throw new Error(v.error || "Verification failed");
            v.receiptOrderId = v.receiptOrderId || order.receiptOrderId || receiptOrderId;
            window.finalizeOrder(v);
          } catch (e) {
            alert(`Payment received but verification failed: ${e.message}\nPayment ID: ${resp.razorpay_payment_id}\nPlease contact us on WhatsApp with this ID.`);
          } finally {
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", r => {
        const desc = r.error?.description || "Payment failed";
        showToast(`Payment failed: ${desc}`);
        postJson("payment_failed", {
          razorpay_order_id: r.error?.metadata?.order_id || order.orderId,
          razorpay_payment_id: r.error?.metadata?.payment_id || "",
          reason: `${desc}${r.error?.reason ? " (" + r.error.reason + ")" : ""}`,
          amount,
          customer: { name, phone, email },
        }).catch(() => {});
        setBusy(false);
      });
      rzp.open();
      return;
    } catch (e) {
      showToast(`Payment error: ${e.message}`);
    }
    setBusy(false);
  };

  getConfig();
})();
