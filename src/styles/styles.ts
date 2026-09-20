import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: "#FFFFFF",
  },
  workableContainer: {
    flex: 1,
    width: "100%",
    margin: "auto"
  },
  screenContainer: {
    flex: 1,
    flexDirection: "row",
  },
  navbar: {
    margin: 12,
    alignSelf: "flex-start",
    borderRadius: 100,
    alignItems: "center",
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    gap: 0,
    boxShadow: "0px 8px 16px 0px rgba(0, 0, 0, 0.15)",
    elevation: 4,
    height: "100%",
  },
  menuButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  textScreen: {
    flex: 1,
  },
  screenText: {
    fontFamily: "Jakarta-Bold",
    textAlign: "right",
    padding: 12,
  },
  buttonsContainer: {
    flex: 3,
    flexDirection: "row",
    flexWrap: 'wrap',
  },
  containerButtons: {
    width: '25%',
    height: '20%',
    fontFamily: "Jakarta-Bold",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
  },
  popupContent: {
    margin: "auto",
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxHeight: '85%',
    zIndex: 2,
    elevation: 2,
  },
  popupTitle: {
    fontFamily: "Jakarta-Bold",
    fontSize: 45,
    marginBottom: 16,
  },
  popupItemText: {
    fontSize: 22.5,
    paddingVertical: 6,
    margin: 10
  },
  popupClearText: {
    fontSize: 16,
    color: '#BB2649',
    fontFamily: "Jakarta-Bold",
  },
  popupSubtitle: {
    fontFamily: "Jakarta-Bold",
    fontSize: 22.5,
    marginTop: 14,
    marginBottom: 6,
  },
  popupBold: {
    fontFamily: "Jakarta-Bold",
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  popupLink: {
    fontFamily: "Jakarta-Bold",
    textDecorationLine: 'underline',
  },
});