import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar, FlatList, Alert
} from "react-native";

// ─── Data ───────────────────────────────────────────────
const suppliersData = [
  { id: 1, name: "الفجر للمواد الغذائية", category: "مواد غذائية", rating: 4.8, products: 320, location: "الرياض", verified: true, minOrder: "500 ريال", deliveryDays: 2, avatar: "🌾" },
  { id: 2, name: "النور للإلكترونيات", category: "إلكترونيات", rating: 4.6, products: 180, location: "جدة", verified: true, minOrder: "1000 ريال", deliveryDays: 3, avatar: "⚡" },
  { id: 3, name: "الخليج للملابس", category: "ملابس وأزياء", rating: 4.5, products: 540, location: "الدمام", verified: false, minOrder: "300 ريال", deliveryDays: 4, avatar: "👗" },
  { id: 4, name: "البناء للمواد الإنشائية", category: "مواد بناء", rating: 4.9, products: 210, location: "مكة", verified: true, minOrder: "2000 ريال", deliveryDays: 1, avatar: "🏗️" },
  { id: 5, name: "الصحة للمستلزمات الطبية", category: "طبي وصحي", rating: 4.7, products: 390, location: "الرياض", verified: true, minOrder: "800 ريال", deliveryDays: 2, avatar: "🏥" },
  { id: 6, name: "الأخضر للزراعة", category: "زراعة وحدائق", rating: 4.3, products: 120, location: "الطائف", verified: false, minOrder: "400 ريال", deliveryDays: 5, avatar: "🌿" },
];

const ordersData = [
  { id: "#ORD-2841", supplier: "الفجر للمواد الغذائية", date: "15 مايو 2026", amount: "3,450 ريال", status: "مكتمل", items: 12 },
  { id: "#ORD-2840", supplier: "النور للإلكترونيات", date: "13 مايو 2026", amount: "8,200 ريال", status: "قيد التوصيل", items: 5 },
  { id: "#ORD-2839", supplier: "البناء للمواد الإنشائية", date: "10 مايو 2026", amount: "15,000 ريال", status: "قيد المعالجة", items: 8 },
  { id: "#ORD-2838", supplier: "الصحة للمستلزمات الطبية", date: "8 مايو 2026", amount: "2,100 ريال", status: "مكتمل", items: 20 },
];

const categories = ["الكل", "مواد غذائية", "إلكترونيات", "ملابس وأزياء", "مواد بناء", "طبي وصحي", "زراعة وحدائق"];

const statusColor = { "مكتمل": "#22c55e", "قيد التوصيل": "#f59e0b", "قيد المعالجة": "#3b82f6" };

const C = {
  bg: "#0a0f1e", surface: "#111827", card: "#161e2e", border: "#1f2d45",
  accent: "#f59e0b", accentLight: "rgba(245,158,11,0.15)", green: "#10b981",
  text: "#f1f5f9", muted: "#64748b", sub: "#94a3b8",
};

// ─── Screens ─────────────────────────────────────────────

function ExploreScreen({ connectedSuppliers, onToggleConnect, onViewSupplier }) {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("الكل");

  const filtered = suppliersData.filter(s => {
    const matchCat = selectedCat === "الكل" || s.category === selectedCat;
    const matchSearch = s.name.includes(search) || s.category.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <ScrollView style={s.screen} showsVerticalScrollIndicator={false}>
      {/* Search */}
      <View style={s.searchRow}>
        <TextInput
          style={s.searchInput}
          placeholder="ابحث عن مورد أو فئة..."
          placeholderTextColor={C.muted}
          value={search}
          onChangeText={setSearch}
          textAlign="right"
        />
        <Text style={s.searchIcon}>🔍</Text>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.catScroll}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[s.catBtn, selectedCat === cat && s.catBtnActive]}
            onPress={() => setSelectedCat(cat)}
          >
            <Text style={[s.catBtnText, selectedCat === cat && s.catBtnTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Cards */}
      {filtered.map(supplier => (
        <View key={supplier.id} style={s.card}>
          <View style={s.cardTop}>
            <View style={s.supplierAvatar}><Text style={s.avatarEmoji}>{supplier.avatar}</Text></View>
            <View style={s.cardInfo}>
              <View style={s.nameRow}>
                <Text style={s.cardName}>{supplier.name}</Text>
                {supplier.verified && <View style={s.verifiedBadge}><Text style={s.verifiedText}>✓ موثق</Text></View>}
              </View>
              <Text style={s.cardSub}>{supplier.category} · {supplier.location}</Text>
              <Text style={s.stars}>{"★".repeat(Math.floor(supplier.rating))} <Text style={s.ratingNum}>{supplier.rating}</Text></Text>
            </View>
          </View>
          <View style={s.metaRow}>
            {[["المنتجات", `${supplier.products}+`], ["الحد الأدنى", supplier.minOrder], ["التوصيل", `${supplier.deliveryDays} أيام`]].map(([label, val]) => (
              <View key={label} style={s.metaItem}>
                <Text style={s.metaLabel}>{label}</Text>
                <Text style={s.metaValue}>{val}</Text>
              </View>
            ))}
          </View>
          <View style={s.cardActions}>
            <TouchableOpacity
              style={[s.btnConnect, connectedSuppliers.includes(supplier.id) && s.btnConnected]}
              onPress={() => onToggleConnect(supplier.id)}
            >
              <Text style={[s.btnConnectText, connectedSuppliers.includes(supplier.id) && s.btnConnectedText]}>
                {connectedSuppliers.includes(supplier.id) ? "✓ متصل" : "+ تواصل"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.btnView} onPress={() => onViewSupplier(supplier)}>
              <Text style={s.btnViewText}>عرض</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

function ConnectedScreen({ connectedSuppliers, onMessage }) {
  const connected = suppliersData.filter(s => connectedSuppliers.includes(s.id));
  return (
    <ScrollView style={s.screen}>
      <Text style={s.sectionTitle}>موردوك ({connected.length})</Text>
      {connected.length === 0 ? (
        <View style={s.emptyState}>
          <Text style={{ fontSize: 48 }}>🔗</Text>
          <Text style={s.emptyText}>لم تتصل بأي مورد بعد</Text>
        </View>
      ) : connected.map(sup => (
        <View key={sup.id} style={s.listCard}>
          <View style={s.listAvatar}><Text style={s.avatarEmoji}>{sup.avatar}</Text></View>
          <View style={s.listInfo}>
            <Text style={s.listName}>{sup.name}</Text>
            <Text style={s.listSub}>{sup.category} · {sup.location}</Text>
          </View>
          <TouchableOpacity style={s.btnChat} onPress={() => onMessage(sup)}>
            <Text style={s.btnChatText}>رسالة</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

function OrdersScreen() {
  return (
    <ScrollView style={s.screen}>
      <Text style={s.sectionTitle}>سجل الطلبات</Text>
      <View style={s.summaryRow}>
        {[["4", "إجمالي"], ["28,750", "ريال"], ["2", "مكتمل"]].map(([num, label]) => (
          <View key={label} style={s.summaryCard}>
            <Text style={s.summaryNum}>{num}</Text>
            <Text style={s.summaryLabel}>{label}</Text>
          </View>
        ))}
      </View>
      {ordersData.map(order => (
        <View key={order.id} style={s.orderCard}>
          <View style={s.orderHeader}>
            <Text style={s.orderId}>{order.id}</Text>
            <Text style={[s.orderStatus, { color: statusColor[order.status] }]}>● {order.status}</Text>
          </View>
          <Text style={s.orderSupplier}>{order.supplier}</Text>
          <View style={s.orderFooter}>
            <Text style={s.orderDate}>{order.date} · {order.items} منتج</Text>
            <Text style={s.orderAmount}>{order.amount}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function MessagesScreen({ connectedSuppliers, selectedSupplier, onSelectSupplier }) {
  const connected = suppliersData.filter(s => connectedSuppliers.includes(s.id));
  const [messages, setMessages] = useState([
    { from: "supplier", text: "مرحباً! كيف يمكنني مساعدتك؟", time: "10:30" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: "me", text: input, time: "الآن" }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "supplier", text: "شكراً، سنرد عليك قريباً.", time: "الآن" }]);
    }, 1000);
  };

  if (selectedSupplier) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        <View style={s.chatHeader}>
          <TouchableOpacity onPress={() => onSelectSupplier(null)}>
            <Text style={s.backBtn}>‹ رجوع</Text>
          </TouchableOpacity>
          <Text style={s.chatTitle}>{selectedSupplier.avatar} {selectedSupplier.name}</Text>
        </View>
        <ScrollView style={s.messages}>
          {messages.map((msg, i) => (
            <View key={i} style={[s.msgRow, msg.from === "me" ? s.msgMe : s.msgThem]}>
              <View style={[s.msgBubble, msg.from === "me" && s.msgBubbleMe]}>
                <Text style={s.msgText}>{msg.text}</Text>
              </View>
              <Text style={s.msgTime}>{msg.time}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={s.chatInputRow}>
          <TextInput
            style={s.chatInput}
            value={input}
            onChangeText={setInput}
            placeholder="اكتب رسالة..."
            placeholderTextColor={C.muted}
            textAlign="right"
          />
          <TouchableOpacity style={s.sendBtn} onPress={send}>
            <Text style={s.sendBtnText}>➤</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <ScrollView style={s.screen}>
      <Text style={s.sectionTitle}>الرسائل</Text>
      {connected.map(sup => (
        <TouchableOpacity key={sup.id} style={s.listCard} onPress={() => onSelectSupplier(sup)}>
          <View style={s.listAvatar}><Text style={s.avatarEmoji}>{sup.avatar}</Text></View>
          <View style={s.listInfo}>
            <Text style={s.listName}>{sup.name}</Text>
            <Text style={s.listSub}>اضغط للمحادثة</Text>
          </View>
          <Text style={{ color: C.muted, fontSize: 22 }}>›</Text>
        </TouchableOpacity>
      ))}
      {connected.length === 0 && (
        <View style={s.emptyState}>
          <Text style={{ fontSize: 48 }}>💬</Text>
          <Text style={s.emptyText}>تواصل مع مورد أولاً</Text>
        </View>
      )}
    </ScrollView>
  );
}

function ProfileScreen({ supplier, onBack, connectedSuppliers, onToggleConnect }) {
  return (
    <ScrollView style={s.screen}>
      <TouchableOpacity onPress={onBack}>
        <Text style={s.backBtn}>‹ رجوع للاستكشاف</Text>
      </TouchableOpacity>
      <View style={s.profileCard}>
        <Text style={s.profileEmoji}>{supplier.avatar}</Text>
        <Text style={s.profileName}>{supplier.name}</Text>
        <Text style={s.profileSub}>{supplier.category} · {supplier.location}</Text>
        {supplier.verified && (
          <View style={s.verifiedBig}><Text style={s.verifiedBigText}>✓ مورد موثق</Text></View>
        )}
        <View style={s.profileStatsRow}>
          {[[supplier.rating, "التقييم"], [`${supplier.products}+`, "المنتجات"], [supplier.deliveryDays, "أيام التوصيل"]].map(([val, label]) => (
            <View key={label} style={s.profileStat}>
              <Text style={s.profileStatNum}>{val}</Text>
              <Text style={s.profileStatLabel}>{label}</Text>
            </View>
          ))}
        </View>
        {[["الحد الأدنى للطلب", supplier.minOrder], ["المنطقة", supplier.location], ["الفئة", supplier.category]].map(([k, v]) => (
          <View key={k} style={s.detailRow}>
            <Text style={s.detailKey}>{k}</Text>
            <Text style={s.detailVal}>{v}</Text>
          </View>
        ))}
        <TouchableOpacity
          style={[s.btnConnect, connectedSuppliers.includes(supplier.id) && s.btnConnected, { marginTop: 20 }]}
          onPress={() => onToggleConnect(supplier.id)}
        >
          <Text style={[s.btnConnectText, connectedSuppliers.includes(supplier.id) && s.btnConnectedText]}>
            {connectedSuppliers.includes(supplier.id) ? "✓ متصل بالفعل" : "+ تواصل مع المورد"}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ─── Main App ────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("explore");
  const [connectedSuppliers, setConnectedSuppliers] = useState([1, 4]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [chatSupplier, setChatSupplier] = useState(null);

  const toggleConnect = (id) => {
    setConnectedSuppliers(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
    Alert.alert(
      connectedSuppliers.includes(id) ? "تم الإلغاء" : "تم الاتصال ✅",
      connectedSuppliers.includes(id) ? "تم إلغاء الاتصال بالمورد" : "تم الاتصال بالمورد بنجاح!"
    );
  };

  const tabs = [
    { id: "explore", icon: "🔍", label: "استكشاف" },
    { id: "connected", icon: "🔗", label: "موردين" },
    { id: "orders", icon: "📦", label: "طلبات" },
    { id: "messages", icon: "💬", label: "رسائل" },
  ];

  const renderScreen = () => {
    if (selectedSupplier && activeTab === "explore") {
      return <ProfileScreen supplier={selectedSupplier} onBack={() => setSelectedSupplier(null)} connectedSuppliers={connectedSuppliers} onToggleConnect={toggleConnect} />;
    }
    switch (activeTab) {
      case "explore": return <ExploreScreen connectedSuppliers={connectedSuppliers} onToggleConnect={toggleConnect} onViewSupplier={(sup) => setSelectedSupplier(sup)} />;
      case "connected": return <ConnectedScreen connectedSuppliers={connectedSuppliers} onMessage={(sup) => { setChatSupplier(sup); setActiveTab("messages"); }} />;
      case "orders": return <OrdersScreen />;
      case "messages": return <MessagesScreen connectedSuppliers={connectedSuppliers} selectedSupplier={chatSupplier} onSelectSupplier={setChatSupplier} />;
    }
  };

  return (
    <SafeAreaView style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={s.header}>
        <View style={s.logoRow}>
          <Text style={s.logoIcon}>⬡</Text>
          <Text style={s.logoText}>وصل</Text>
          <View style={s.logoBadge}><Text style={s.logoBadgeText}>للأعمال</Text></View>
        </View>
        <View style={s.headerStats}>
          <Text style={s.statNum}>{connectedSuppliers.length}</Text>
          <Text style={s.statLabel}> موردين</Text>
          <Text style={s.statDivider}> | </Text>
          <Text style={s.statNum}>{ordersData.length}</Text>
          <Text style={s.statLabel}> طلبات</Text>
        </View>
        <View style={s.headerAvatar}><Text style={s.headerAvatarText}>م</Text></View>
      </View>

      {/* Screen */}
      <View style={{ flex: 1 }}>{renderScreen()}</View>

      {/* Bottom Nav */}
      <View style={s.bottomNav}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={s.bottomTab}
            onPress={() => { setActiveTab(tab.id); setSelectedSupplier(null); setChatSupplier(null); }}
          >
            <Text style={s.bottomIcon}>{tab.icon}</Text>
            <Text style={[s.bottomLabel, activeTab === tab.id && s.bottomLabelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  screen: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  logoIcon: { fontSize: 20, color: C.accent },
  logoText: { fontSize: 20, fontWeight: "900", color: C.text },
  logoBadge: { backgroundColor: "rgba(245,158,11,0.15)", borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2 },
  logoBadgeText: { color: C.accent, fontSize: 11, fontWeight: "700" },
  headerStats: { flexDirection: "row", alignItems: "center" },
  statNum: { color: C.accent, fontWeight: "800", fontSize: 15 },
  statLabel: { color: C.muted, fontSize: 12 },
  statDivider: { color: C.border, fontSize: 16 },
  headerAvatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: C.accent, alignItems: "center", justifyContent: "center" },
  headerAvatarText: { color: C.bg, fontWeight: "900", fontSize: 16 },
  searchRow: { flexDirection: "row", alignItems: "center", backgroundColor: C.card, borderRadius: 12, borderWidth: 1, borderColor: C.border, marginBottom: 14, paddingHorizontal: 14 },
  searchInput: { flex: 1, color: C.text, fontSize: 15, paddingVertical: 12 },
  searchIcon: { fontSize: 16 },
  catScroll: { marginBottom: 16 },
  catBtn: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, marginRight: 8 },
  catBtnActive: { backgroundColor: "rgba(245,158,11,0.15)", borderColor: C.accent },
  catBtnText: { color: C.sub, fontSize: 13 },
  catBtnTextActive: { color: C.accent },
  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 16, padding: 16, marginBottom: 14 },
  cardTop: { flexDirection: "row", gap: 12, marginBottom: 14 },
  supplierAvatar: { width: 52, height: 52, borderRadius: 14, backgroundColor: "rgba(245,158,11,0.15)", alignItems: "center", justifyContent: "center" },
  avatarEmoji: { fontSize: 26 },
  cardInfo: { flex: 1 },
  nameRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 6, marginBottom: 3 },
  cardName: { fontSize: 15, fontWeight: "700", color: C.text },
  verifiedBadge: { backgroundColor: "rgba(16,185,129,0.15)", borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  verifiedText: { color: "#10b981", fontSize: 11, fontWeight: "600" },
  cardSub: { color: C.muted, fontSize: 13, marginBottom: 4 },
  stars: { color: C.accent, fontSize: 13 },
  ratingNum: { color: C.sub, fontSize: 12 },
  metaRow: { flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border, paddingVertical: 10, marginBottom: 14 },
  metaItem: { alignItems: "center" },
  metaLabel: { color: C.muted, fontSize: 11 },
  metaValue: { color: C.text, fontSize: 13, fontWeight: "700" },
  cardActions: { flexDirection: "row", gap: 8 },
  btnConnect: { flex: 1, backgroundColor: C.accent, borderRadius: 10, paddingVertical: 10, alignItems: "center" },
  btnConnected: { backgroundColor: "rgba(245,158,11,0.15)" },
  btnConnectText: { color: C.bg, fontWeight: "700", fontSize: 14 },
  btnConnectedText: { color: C.accent },
  btnView: { flex: 1, backgroundColor: C.surface, borderRadius: 10, paddingVertical: 10, alignItems: "center", borderWidth: 1, borderColor: C.border },
  btnViewText: { color: C.sub, fontWeight: "700", fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: C.text, marginBottom: 16, textAlign: "right" },
  listCard: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  listAvatar: { width: 46, height: 46, borderRadius: 12, backgroundColor: "rgba(245,158,11,0.15)", alignItems: "center", justifyContent: "center" },
  listInfo: { flex: 1 },
  listName: { fontSize: 15, fontWeight: "700", color: C.text, textAlign: "right" },
  listSub: { fontSize: 12, color: C.muted, textAlign: "right" },
  btnChat: { backgroundColor: "rgba(245,158,11,0.15)", borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7 },
  btnChatText: { color: C.accent, fontWeight: "700", fontSize: 13 },
  emptyState: { alignItems: "center", paddingVertical: 60, gap: 12 },
  emptyText: { color: C.muted, fontSize: 15 },
  summaryRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  summaryCard: { flex: 1, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 12, padding: 12, alignItems: "center" },
  summaryNum: { fontSize: 20, fontWeight: "900", color: C.accent },
  summaryLabel: { fontSize: 11, color: C.muted, marginTop: 2 },
  orderCard: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 14, padding: 16, marginBottom: 12 },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  orderId: { color: C.accent, fontWeight: "700", fontSize: 13 },
  orderStatus: { fontWeight: "600", fontSize: 13 },
  orderSupplier: { color: C.text, fontWeight: "700", fontSize: 15, marginBottom: 8, textAlign: "right" },
  orderFooter: { flexDirection: "row", justifyContent: "space-between" },
  orderDate: { color: C.muted, fontSize: 12 },
  orderAmount: { color: C.text, fontWeight: "800", fontSize: 15 },
  chatHeader: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  backBtn: { color: C.accent, fontSize: 20 },
  chatTitle: { color: C.text, fontWeight: "700", fontSize: 16 },
  messages: { flex: 1, padding: 16 },
  msgRow: { marginBottom: 12 },
  msgMe: { alignItems: "flex-start" },
  msgThem: { alignItems: "flex-end" },
  msgBubble: { backgroundColor: C.card, borderRadius: 14, padding: 12, maxWidth: "80%" },
  msgBubbleMe: { backgroundColor: "rgba(245,158,11,0.15)" },
  msgText: { color: C.text, fontSize: 14 },
  msgTime: { color: C.muted, fontSize: 10, marginTop: 4 },
  chatInputRow: { flexDirection: "row", gap: 8, padding: 12, borderTopWidth: 1, borderTopColor: C.border, backgroundColor: C.surface },
  chatInput: { flex: 1, backgroundColor: C.card, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, color: C.text, fontSize: 14 },
  sendBtn: { backgroundColor: C.accent, borderRadius: 10, paddingHorizontal: 18, alignItems: "center", justifyContent: "center" },
  sendBtnText: { color: C.bg, fontSize: 18, fontWeight: "900" },
  profileCard: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 20, padding: 24, marginBottom: 16 },
  profileEmoji: { fontSize: 56, textAlign: "center", marginBottom: 10 },
  profileName: { fontSize: 22, fontWeight: "900", color: C.text, textAlign: "center" },
  profileSub: { fontSize: 14, color: C.muted, textAlign: "center", marginBottom: 10 },
  verifiedBig: { backgroundColor: "rgba(16,185,129,0.15)", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 5, alignSelf: "center", marginBottom: 16 },
  verifiedBigText: { color: "#10b981", fontWeight: "700", fontSize: 13 },
  profileStatsRow: { flexDirection: "row", justifyContent: "space-around", borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border, paddingVertical: 16, marginBottom: 16 },
  profileStat: { alignItems: "center" },
  profileStatNum: { fontSize: 22, fontWeight: "900", color: C.accent },
  profileStatLabel: { fontSize: 12, color: C.muted },
  detailRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.border },
  detailKey: { color: C.sub, fontSize: 14 },
  detailVal: { color: C.text, fontSize: 14, fontWeight: "600" },
  backBtn2: { color: C.accent, fontSize: 18, marginBottom: 12 },
  bottomNav: { flexDirection: "row", backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border, paddingVertical: 8 },
  bottomTab: { flex: 1, alignItems: "center", gap: 3 },
  bottomIcon: { fontSize: 20 },
  bottomLabel: { fontSize: 11, fontWeight: "600", color: C.muted },
  bottomLabelActive: { color: C.accent },
});
