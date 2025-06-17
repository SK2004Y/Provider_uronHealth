//redux is more 


// "use client";
// import { configureStore } from "@reduxjs/toolkit";
// import { apiSlice } from "./features/api/apiSlice";
// import authSlice from "./features/auth/authSlice";
// import { doctorApi } from "./features/dprofile/profileApi";
// import onboardingSlice from "./features/onboarding/onboardingSlice"



// // import { boolean } from "yup";

// export const store = configureStore({
//   reducer: {
//     [apiSlice.reducerPath]: apiSlice.reducer,
//     auth: authSlice,
//     onboarding: onboardingSlice,
   
//   },
//   devTools: false,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(apiSlice.middleware),
// });

// //call the refresh token function on every page load

// const initializeApp = async () => {
//   await store.dispatch(
//     apiSlice.endpoints.refreshToken.initiate({}, { forceRefetch: true })
//   );
//   await store.dispatch(
//     apiSlice.endpoints.loadUser.initiate({}, { forceRefetch: true })
//   );
// };

// initializeApp();


"use client";

import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { apiSlice } from "./features/api/apiSlice";
import authSlice from "./features/auth/authSlice";
import onboardingSlice from "./features/onboarding/onboardingSlice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

// ✅ Combine reducers first
const rootReducer = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  auth: authSlice,
  onboarding: onboardingSlice,
});

// ✅ Define persist config for slices you want to persist
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "onboarding"], // Only persist these
};

// ✅ Wrap combined reducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ✅ Final store
export const store = configureStore({
  reducer: persistedReducer,
  devTools: false,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // prevent redux-persist errors
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(apiSlice.middleware),
});

// ✅ Persistor to use in _app.tsx or layout
export const persistor = persistStore(store);

// ✅ Optional: expose for debugging
if (typeof window !== "undefined") {
  window.store = store;
  window.persistor = persistor;
}


// //call the refresh token function on every page load

const initializeApp = async () => {
  await store.dispatch(
    apiSlice.endpoints.refreshToken.initiate({}, { forceRefetch: true })
  );
  await store.dispatch(
    apiSlice.endpoints.loadUser.initiate({}, { forceRefetch: true })
  );
};

initializeApp();
