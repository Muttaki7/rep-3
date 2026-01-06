const DataService = {
  initData() {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify([
        { id: 1, username: "admin", password: "admin123", role: "admin", name: "Admin" }
      ]));
    }
  },
  get(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
  }
};
export default DataService;