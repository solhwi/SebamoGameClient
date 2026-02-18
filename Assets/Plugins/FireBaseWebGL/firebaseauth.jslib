mergeInto(LibraryManager.library, {
  SignInWithGoogle: function (objectName, callback, fallback) {
    const parsedObjectName = UTF8ToString(objectName);
    const parsedCallback = UTF8ToString(callback);
    const parsedFallback = UTF8ToString(fallback);

    import('https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js')
      .then(({ initializeApp }) => {
        return Promise.all([
          import('https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js'),
        ]).then(([{ getAuth, signInWithPopup, GoogleAuthProvider }]) => {
          const firebaseConfig = {
            apiKey: "AIzaSyAHm55JW_S4i_D-C3QUcpu4SIjlwKpSLtw",
            authDomain: "sebamogame.firebaseapp.com",
            projectId: "sebamogame",
            storageBucket: "sebamogame.appspot.com", // ✅ 수정됨
            messagingSenderId: "659799069037",
            appId: "1:659799069037:web:11b3d97618697215d58a64",
            measurementId: "G-W1KECLMW4V"
          };

          const app = initializeApp(firebaseConfig);
          const auth = getAuth(app);
          const provider = new GoogleAuthProvider();

          // 👇 팝업 직접 실행 (사용자 이벤트 시점에서만 작동 보장)
          signInWithPopup(auth, provider)
            .then(result => {
              const user = result.user;
              console.log("Google Sign-In successful!", user.email);
              SendMessage(parsedObjectName, parsedCallback, user.email);
            })
            .catch(error => {
              console.error("Google Sign-In error:", error.message);
              SendMessage(parsedObjectName, parsedFallback, error.message);
            });
        });
      });
  }
});
