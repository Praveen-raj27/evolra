
import { motion, useTransform } from "framer-motion";
import {
  ChefHat,
  ClipboardList,
  CreditCard,
  QrCode,
  Smartphone,
  Utensils,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
  Receipt,
  Bell,
} from "lucide-react";

function RestoraVisual({ scene, progress, index }) {
  const totalScenes = 9;
  const start = index / totalScenes;
  const end = (index + 1) / totalScenes;

  const mainY = useTransform(progress, [start, end], [55, -55]);
  const backY = useTransform(progress, [start, end], [-45, 45]);
  const rotation = useTransform(progress, [start, end], [-4, 4]);

  return (
    <div className={`restora-visual restora-visual-${scene.visual}`}>
      <motion.div
        className="visual-orbit visual-orbit-back"
        style={{ y: backY, rotate: rotation }}
      />

      <motion.div className="visual-main" style={{ y: mainY }}>
        <div className="visual-window">
          <div className="visual-window-header">
            <div className="visual-logo">
              <span className="visual-logo-mark">R</span>
              RESTORA
            </div>
            <span className="visual-window-status">
              <i /> LIVE
            </span>
          </div>

          {scene.visual === "ecosystem" && (
            <div className="ecosystem-ui">
              <span className="visual-overline">YOUR RESTAURANT</span>
              <h3>Everything in sync.</h3>
              <div className="ecosystem-grid">
                {[
                  [Smartphone, "Guest menu", "Digital experience"],
                  [ClipboardList, "Orders", "Order management"],
                  [ChefHat, "Kitchen", "Preparation flow"],
                  [CreditCard, "Billing", "Payments"],
                ].map(([Icon, title, description]) => (
                  <div className="ecosystem-tile" key={title}>
                    <Icon size={21} />
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {scene.visual === "menu" && (
            <div className="menu-ui">
              <div className="menu-ui-heading">
                <span className="visual-overline">TODAY'S MENU</span>
                <h3>Discover something delicious.</h3>
              </div>
              {[
                ["Paneer Tikka", "₹240", "STARTERS"],
                ["Chicken Biryani", "₹320", "MAIN COURSE"],
                ["Royal Falooda", "₹180", "DESSERTS"],
              ].map(([name, price, category], i) => (
                <div className="menu-dish" key={name}>
                  <div className={`dish-art dish-art-${i + 1}`}>
                    <Utensils size={22} />
                  </div>
                  <div>
                    <span>{category}</span>
                    <strong>{name}</strong>
                  </div>
                  <b>{price}</b>
                </div>
              ))}
            </div>
          )}

          {scene.visual === "qr" && (
            <div className="qr-ui">
              <span className="visual-overline">TABLE EXPERIENCE</span>
              <div className="qr-art">
                <QrCode size={115} strokeWidth={1.25} />
              </div>
              <h3>Scan. Browse. Order.</h3>
              <p>Your table. Your menu. Your experience.</p>
              <div className="qr-button">
                EXPLORE MENU <ArrowUpRight size={14} />
              </div>
            </div>
          )}

          {scene.visual === "kitchen" && (
            <div className="workflow-ui">
              <span className="visual-overline">KITCHEN DISPLAY</span>
              <h3>Order workflow</h3>
              {[
                ["NEW ORDER", "Chicken Biryani", "Table 04", "new"],
                ["PREPARING", "Paneer Tikka", "Table 02", "preparing"],
                ["READY", "Veg Biryani", "Table 06", "ready"],
              ].map(([status, dish, table, type]) => (
                <div className="workflow-order" key={dish}>
                  <div>
                    <span className={`workflow-status ${type}`}>{status}</span>
                    <strong>{dish}</strong>
                    <small>{table}</small>
                  </div>
                  <Clock3 size={17} />
                </div>
              ))}
            </div>
          )}

          {scene.visual === "service" && (
            <div className="service-ui">
              <span className="visual-overline">TABLE MANAGEMENT</span>
              <h3>Service overview</h3>
              <div className="table-grid">
                {["01", "02", "03", "04", "05", "06"].map((table, i) => (
                  <div className={`table-tile table-tile-${i % 3}`} key={table}>
                    <span>TABLE</span>
                    <strong>{table}</strong>
                    <small>
                      {["Occupied", "Available", "Ordering"][i % 3]}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          )}

          {scene.visual === "bill-request" && (
            <div className="bill-request-ui">
              <span className="visual-overline">GUEST EXPERIENCE</span>

              <div className="bill-request-phone">

                <div className="bill-request-content">
                  <div className="bill-request-icon">
                    <Receipt size={27} strokeWidth={1.5} />
                  </div>

                  <span className="visual-overline">YOUR DINING EXPERIENCE</span>
                  <h3>Enjoyed your meal?</h3>
                  <p>Whenever you're ready, request your bill with one tap.</p>

                  <div className="bill-request-order">
                    <div>
                      <span>ORDER #1042</span>
                      <strong>3 items</strong>
                    </div>
                    <strong>₹1,240.00</strong>
                  </div>

                  <div className="bill-request-button">
                    <Receipt size={16} />
                    REQUEST BILL
                    <ArrowUpRight size={15} />
                  </div>

                  <div className="bill-request-notice">
                    <Bell size={14} />
                    Your waiter will be notified.
                  </div>
                </div>
              </div>
            </div>
          )}

          {scene.visual === "billing" && (
            <div className="billing-ui">
              <span className="visual-overline">BILLING SUMMARY</span>
              <h3>Payment overview</h3>
              <div className="bill-total">
                <span>TOTAL AMOUNT</span>
                <strong>₹1,240.00</strong>
                <small>Table 04 · Bill #1042</small>
              </div>
              <div className="bill-method">
                <span>Payment method</span>
                <strong>UPI Payment</strong>
              </div>
              <div className="bill-method">
                <span>Payment status</span>
                <strong className="payment-success">
                  <CheckCircle2 size={15} /> Paid
                </strong>
              </div>
            </div>
          )}

          {scene.visual === "future" && (
            <div className="tracking-ui">
              <div className="tracking-phone">
               

                <div className="tracking-order">
                  <span className="visual-overline">YOUR ORDER</span>
                  <h3>Order #1042</h3>
                  <p>Table 04 · Chicken Biryani, Paneer Tikka</p>
                </div>

                <div className="tracking-progress">
                  <div className="tracking-line">
                    <motion.div
                      initial={{ height: "0%" }}
                      animate={{ height: "100%" }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1,
                      }}
                    />
                  </div>

                  {[
                    ["Order confirmed", "Your order has been received.", "done"],
                    ["Waiter assigned", "Your waiter has claimed the order.", "done"],
                    ["Preparing your food", "Kitchen is preparing your dishes.", "active"],
                    ["Food is ready", "Your order will be served shortly.", "pending"],
                    ["Served at your table", "Enjoy your meal!", "pending"],
                  ].map(([title, description, status]) => (
                    <div className={`tracking-step ${status}`} key={title}>
                      <div className="tracking-step-icon">
                        {status === "done" ? (
                          <CheckCircle2 size={15} />
                        ) : status === "active" ? (
                          <ChefHat size={15} />
                        ) : (
                          <Clock3 size={15} />
                        )}
                      </div>

                      <div className="tracking-step-content">
                        <strong>{title}</strong>
                        <span>{description}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="tracking-footer">
                  <ChefHat size={17} />
                  <span>Your food is being prepared with care.</span>
                </div>
              </div>
            </div>
          )}

          <div className="visual-window-footer">
            <span>RESTAURANT OPERATIONS</span>
            <span>REVOLRA / RESTORA</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="visual-orbit visual-orbit-front"
        style={{ y: backY }}
      />
    </div>
  );
}

export default RestoraVisual;
