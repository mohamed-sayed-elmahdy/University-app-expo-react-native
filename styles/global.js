import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  header: {
    height: 60,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 40,
    // removed bottom border to eliminate the thin line under the header
  },
  iconButton: {
    padding: 8,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
  },
  menu: {
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 40,
  },
  menuItem: {
    fontSize: 18,
    marginBottom: 16,
  },
  // Sidebar (animated) styles
  sidebarContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    height: "100%",
  },
  sidebarOverlay: {
    ...{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "#000",
    },
  },
  animatedSidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: "#fff",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 12,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
  },
  menuButton: {
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 8,
    marginBottom: 6,
    width: 20,
    height: 20,
  },
  // Sidebar/menu styles (plain implementation, no external libraries)
  menuWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    zIndex: 9998,
  },
  menuOverlayTouchable: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  sidebar: {
    width: 250,
    backgroundColor: "#fff",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 9999,
    marginTop: 60,
    height: "100%",
    left: 0,
    position: "absolute",
    top: 0,
  },
  sidebarItem: {
    fontSize: 18,
    marginBottom: 16,
  },
  headerContainer: {
    position: "relative",
    zIndex: 10000,
    elevation: 20,
  },
  // Home screen styles
  container: {
    flex: 1,
    backgroundColor: "#f6fbff",
    paddingBottom: 15,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  greetingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "600",
  },
  subtitle: {
    color: "#6b7280",
    marginBottom: 12,
  },
  searchBar: {

    borderRadius: 35,
    backgroundColor: "#F5F5F7",
    height: 40,
    paddingHorizontal: 12,
    justifyContent: "flex-start",
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    display: "flex",
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    width: 20,
    height: 20,
    marginEnd: 8,
  },
  searchInput: {
    width: "100%",
    textTransform: "capitalize",
    fontSize: 12,
    color: "#111827",
    paddingLeft: 30,
  },
  promoCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    marginBottom: 16,
overflow: "hidden",
boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2)",
 
  },
  promoRow: {
    alignItems: "flex-start",
  },
  promoText: {
    flex: 1,
    paddingRight: 12,
  },
  promoTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
  },
  promoSubtitle: {
    color: "#6b7280",
    fontSize: 12,
    marginTop: 8,
  },
    promoImage: {
    position: "absolute",
    end: 0,
    width: 120,
    height: 140,
    borderRadius: 8,
  },
  scholarshipWrapper: {
    position: "relative",
  },
  scholarshipunderlineSvg: {
    position: "absolute",
    bottom: 6,
    left: 0
  },

  checkButton: {
    marginTop: 8,
    backgroundColor: "#2b8ef6",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
    paddingInline: 25,
    fontSize: 14,

  },
  checkButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  countriesListHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  countriesList: {
  
    flexDirection: "row",
    marginBottom: 16,
  },
   countryFlag: {
    width: 30,
    height: 30,
    borderRadius: 15,         
    marginRight: 8, 
  },
  countryItem: {
    backgroundColor: "#fff",
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 20,
    marginRight: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  countryText: {
    fontSize: 14,
  },
  UniversityMatchesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 8,
  },
  matchesRow: {
    flexDirection: "row",
  },
  matchCard: {
    width: 230,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 12,
    overflow: "hidden",
  },
  matchImageWrapper: {
    overflow: "hidden",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    position: "relative",
  },
  matchImage: {
    width: "100%",
    height: 110,
  },
  matchBody: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  matchTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  matchSubtitle: {
    color: "#6b7280",
    fontSize: 12,
    marginTop: 4,
  },
  matchInfoRight: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

  },
  matchEvaluation : {
    fontSize: 13,
    color: "#6b7280",
  },
  matchIcon: {
    marginLeft: 2,
    fontSize: 13,
    marginTop: 2,
  },
});
