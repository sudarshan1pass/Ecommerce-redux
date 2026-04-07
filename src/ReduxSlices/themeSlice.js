import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  isDark: localStorage.getItem("theme") === "dark"
}

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark

      if (state.isDark) {
        localStorage.setItem("theme", "dark")
      } else {
        localStorage.setItem("theme", "light")
      }
    }
  }
})

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer
