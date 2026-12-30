function Lh(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Of = { exports: {} }, nt = {};
var Gd;
function Zh() {
  if (Gd) return nt;
  Gd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), _ = /* @__PURE__ */ Symbol.for("react.profiler"), C = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), M = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), Y = /* @__PURE__ */ Symbol.for("react.activity"), F = Symbol.iterator;
  function lt(s) {
    return s === null || typeof s != "object" ? null : (s = F && s[F] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var ut = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, st = Object.assign, ft = {};
  function At(s, T, D) {
    this.props = s, this.context = T, this.refs = ft, this.updater = D || ut;
  }
  At.prototype.isReactComponent = {}, At.prototype.setState = function(s, T) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, T, "setState");
  }, At.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function G() {
  }
  G.prototype = At.prototype;
  function w(s, T, D) {
    this.props = s, this.context = T, this.refs = ft, this.updater = D || ut;
  }
  var Z = w.prototype = new G();
  Z.constructor = w, st(Z, At.prototype), Z.isPureReactComponent = !0;
  var I = Array.isArray;
  function at() {
  }
  var $ = { H: null, A: null, T: null, S: null }, L = Object.prototype.hasOwnProperty;
  function Nt(s, T, D) {
    var q = D.ref;
    return {
      $$typeof: f,
      type: s,
      key: T,
      ref: q !== void 0 ? q : null,
      props: D
    };
  }
  function ue(s, T) {
    return Nt(s.type, T, s.props);
  }
  function Rt(s) {
    return typeof s == "object" && s !== null && s.$$typeof === f;
  }
  function St(s) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(D) {
      return T[D];
    });
  }
  var Ht = /\/+/g;
  function Ft(s, T) {
    return typeof s == "object" && s !== null && s.key != null ? St("" + s.key) : T.toString(36);
  }
  function qt(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(at, at) : (s.status = "pending", s.then(
          function(T) {
            s.status === "pending" && (s.status = "fulfilled", s.value = T);
          },
          function(T) {
            s.status === "pending" && (s.status = "rejected", s.reason = T);
          }
        )), s.status) {
          case "fulfilled":
            return s.value;
          case "rejected":
            throw s.reason;
        }
    }
    throw s;
  }
  function S(s, T, D, q, W) {
    var tt = typeof s;
    (tt === "undefined" || tt === "boolean") && (s = null);
    var K = !1;
    if (s === null) K = !0;
    else
      switch (tt) {
        case "bigint":
        case "string":
        case "number":
          K = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case f:
            case y:
              K = !0;
              break;
            case j:
              return K = s._init, S(
                K(s._payload),
                T,
                D,
                q,
                W
              );
          }
      }
    if (K)
      return W = W(s), K = q === "" ? "." + Ft(s, 0) : q, I(W) ? (D = "", K != null && (D = K.replace(Ht, "$&/") + "/"), S(W, T, D, "", function(Be) {
        return Be;
      })) : W != null && (Rt(W) && (W = ue(
        W,
        D + (W.key == null || s && s.key === W.key ? "" : ("" + W.key).replace(
          Ht,
          "$&/"
        ) + "/") + K
      )), T.push(W)), 1;
    K = 0;
    var wt = q === "" ? "." : q + ":";
    if (I(s))
      for (var Et = 0; Et < s.length; Et++)
        q = s[Et], tt = wt + Ft(q, Et), K += S(
          q,
          T,
          D,
          tt,
          W
        );
    else if (Et = lt(s), typeof Et == "function")
      for (s = Et.call(s), Et = 0; !(q = s.next()).done; )
        q = q.value, tt = wt + Ft(q, Et++), K += S(
          q,
          T,
          D,
          tt,
          W
        );
    else if (tt === "object") {
      if (typeof s.then == "function")
        return S(
          qt(s),
          T,
          D,
          q,
          W
        );
      throw T = String(s), Error(
        "Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return K;
  }
  function H(s, T, D) {
    if (s == null) return s;
    var q = [], W = 0;
    return S(s, q, "", "", function(tt) {
      return T.call(D, tt, W++);
    }), q;
  }
  function U(s) {
    if (s._status === -1) {
      var T = s._result;
      T = T(), T.then(
        function(D) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = D);
        },
        function(D) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = D);
        }
      ), s._status === -1 && (s._status = 0, s._result = T);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var vt = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var T = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(T)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  }, A = {
    map: H,
    forEach: function(s, T, D) {
      H(
        s,
        function() {
          T.apply(this, arguments);
        },
        D
      );
    },
    count: function(s) {
      var T = 0;
      return H(s, function() {
        T++;
      }), T;
    },
    toArray: function(s) {
      return H(s, function(T) {
        return T;
      }) || [];
    },
    only: function(s) {
      if (!Rt(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return nt.Activity = Y, nt.Children = A, nt.Component = At, nt.Fragment = m, nt.Profiler = _, nt.PureComponent = w, nt.StrictMode = o, nt.Suspense = M, nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, nt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return $.H.useMemoCache(s);
    }
  }, nt.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, nt.cacheSignal = function() {
    return null;
  }, nt.cloneElement = function(s, T, D) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var q = st({}, s.props), W = s.key;
    if (T != null)
      for (tt in T.key !== void 0 && (W = "" + T.key), T)
        !L.call(T, tt) || tt === "key" || tt === "__self" || tt === "__source" || tt === "ref" && T.ref === void 0 || (q[tt] = T[tt]);
    var tt = arguments.length - 2;
    if (tt === 1) q.children = D;
    else if (1 < tt) {
      for (var K = Array(tt), wt = 0; wt < tt; wt++)
        K[wt] = arguments[wt + 2];
      q.children = K;
    }
    return Nt(s.type, W, q);
  }, nt.createContext = function(s) {
    return s = {
      $$typeof: R,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: C,
      _context: s
    }, s;
  }, nt.createElement = function(s, T, D) {
    var q, W = {}, tt = null;
    if (T != null)
      for (q in T.key !== void 0 && (tt = "" + T.key), T)
        L.call(T, q) && q !== "key" && q !== "__self" && q !== "__source" && (W[q] = T[q]);
    var K = arguments.length - 2;
    if (K === 1) W.children = D;
    else if (1 < K) {
      for (var wt = Array(K), Et = 0; Et < K; Et++)
        wt[Et] = arguments[Et + 2];
      W.children = wt;
    }
    if (s && s.defaultProps)
      for (q in K = s.defaultProps, K)
        W[q] === void 0 && (W[q] = K[q]);
    return Nt(s, tt, W);
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(s) {
    return { $$typeof: B, render: s };
  }, nt.isValidElement = Rt, nt.lazy = function(s) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: s },
      _init: U
    };
  }, nt.memo = function(s, T) {
    return {
      $$typeof: g,
      type: s,
      compare: T === void 0 ? null : T
    };
  }, nt.startTransition = function(s) {
    var T = $.T, D = {};
    $.T = D;
    try {
      var q = s(), W = $.S;
      W !== null && W(D, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(at, vt);
    } catch (tt) {
      vt(tt);
    } finally {
      T !== null && D.types !== null && (T.types = D.types), $.T = T;
    }
  }, nt.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, nt.use = function(s) {
    return $.H.use(s);
  }, nt.useActionState = function(s, T, D) {
    return $.H.useActionState(s, T, D);
  }, nt.useCallback = function(s, T) {
    return $.H.useCallback(s, T);
  }, nt.useContext = function(s) {
    return $.H.useContext(s);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(s, T) {
    return $.H.useDeferredValue(s, T);
  }, nt.useEffect = function(s, T) {
    return $.H.useEffect(s, T);
  }, nt.useEffectEvent = function(s) {
    return $.H.useEffectEvent(s);
  }, nt.useId = function() {
    return $.H.useId();
  }, nt.useImperativeHandle = function(s, T, D) {
    return $.H.useImperativeHandle(s, T, D);
  }, nt.useInsertionEffect = function(s, T) {
    return $.H.useInsertionEffect(s, T);
  }, nt.useLayoutEffect = function(s, T) {
    return $.H.useLayoutEffect(s, T);
  }, nt.useMemo = function(s, T) {
    return $.H.useMemo(s, T);
  }, nt.useOptimistic = function(s, T) {
    return $.H.useOptimistic(s, T);
  }, nt.useReducer = function(s, T, D) {
    return $.H.useReducer(s, T, D);
  }, nt.useRef = function(s) {
    return $.H.useRef(s);
  }, nt.useState = function(s) {
    return $.H.useState(s);
  }, nt.useSyncExternalStore = function(s, T, D) {
    return $.H.useSyncExternalStore(
      s,
      T,
      D
    );
  }, nt.useTransition = function() {
    return $.H.useTransition();
  }, nt.version = "19.2.3", nt;
}
var wd;
function qf() {
  return wd || (wd = 1, Of.exports = Zh()), Of.exports;
}
var et = qf();
const E = /* @__PURE__ */ Lh(et);
var Mf = { exports: {} }, Yn = {}, xf = { exports: {} }, Nf = {};
var Xd;
function kh() {
  return Xd || (Xd = 1, (function(f) {
    function y(S, H) {
      var U = S.length;
      S.push(H);
      t: for (; 0 < U; ) {
        var vt = U - 1 >>> 1, A = S[vt];
        if (0 < _(A, H))
          S[vt] = H, S[U] = A, U = vt;
        else break t;
      }
    }
    function m(S) {
      return S.length === 0 ? null : S[0];
    }
    function o(S) {
      if (S.length === 0) return null;
      var H = S[0], U = S.pop();
      if (U !== H) {
        S[0] = U;
        t: for (var vt = 0, A = S.length, s = A >>> 1; vt < s; ) {
          var T = 2 * (vt + 1) - 1, D = S[T], q = T + 1, W = S[q];
          if (0 > _(D, U))
            q < A && 0 > _(W, D) ? (S[vt] = W, S[q] = U, vt = q) : (S[vt] = D, S[T] = U, vt = T);
          else if (q < A && 0 > _(W, U))
            S[vt] = W, S[q] = U, vt = q;
          else break t;
        }
      }
      return H;
    }
    function _(S, H) {
      var U = S.sortIndex - H.sortIndex;
      return U !== 0 ? U : S.id - H.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var C = performance;
      f.unstable_now = function() {
        return C.now();
      };
    } else {
      var R = Date, B = R.now();
      f.unstable_now = function() {
        return R.now() - B;
      };
    }
    var M = [], g = [], j = 1, Y = null, F = 3, lt = !1, ut = !1, st = !1, ft = !1, At = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, w = typeof setImmediate < "u" ? setImmediate : null;
    function Z(S) {
      for (var H = m(g); H !== null; ) {
        if (H.callback === null) o(g);
        else if (H.startTime <= S)
          o(g), H.sortIndex = H.expirationTime, y(M, H);
        else break;
        H = m(g);
      }
    }
    function I(S) {
      if (st = !1, Z(S), !ut)
        if (m(M) !== null)
          ut = !0, at || (at = !0, St());
        else {
          var H = m(g);
          H !== null && qt(I, H.startTime - S);
        }
    }
    var at = !1, $ = -1, L = 5, Nt = -1;
    function ue() {
      return ft ? !0 : !(f.unstable_now() - Nt < L);
    }
    function Rt() {
      if (ft = !1, at) {
        var S = f.unstable_now();
        Nt = S;
        var H = !0;
        try {
          t: {
            ut = !1, st && (st = !1, G($), $ = -1), lt = !0;
            var U = F;
            try {
              e: {
                for (Z(S), Y = m(M); Y !== null && !(Y.expirationTime > S && ue()); ) {
                  var vt = Y.callback;
                  if (typeof vt == "function") {
                    Y.callback = null, F = Y.priorityLevel;
                    var A = vt(
                      Y.expirationTime <= S
                    );
                    if (S = f.unstable_now(), typeof A == "function") {
                      Y.callback = A, Z(S), H = !0;
                      break e;
                    }
                    Y === m(M) && o(M), Z(S);
                  } else o(M);
                  Y = m(M);
                }
                if (Y !== null) H = !0;
                else {
                  var s = m(g);
                  s !== null && qt(
                    I,
                    s.startTime - S
                  ), H = !1;
                }
              }
              break t;
            } finally {
              Y = null, F = U, lt = !1;
            }
            H = void 0;
          }
        } finally {
          H ? St() : at = !1;
        }
      }
    }
    var St;
    if (typeof w == "function")
      St = function() {
        w(Rt);
      };
    else if (typeof MessageChannel < "u") {
      var Ht = new MessageChannel(), Ft = Ht.port2;
      Ht.port1.onmessage = Rt, St = function() {
        Ft.postMessage(null);
      };
    } else
      St = function() {
        At(Rt, 0);
      };
    function qt(S, H) {
      $ = At(function() {
        S(f.unstable_now());
      }, H);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(S) {
      S.callback = null;
    }, f.unstable_forceFrameRate = function(S) {
      0 > S || 125 < S ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < S ? Math.floor(1e3 / S) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return F;
    }, f.unstable_next = function(S) {
      switch (F) {
        case 1:
        case 2:
        case 3:
          var H = 3;
          break;
        default:
          H = F;
      }
      var U = F;
      F = H;
      try {
        return S();
      } finally {
        F = U;
      }
    }, f.unstable_requestPaint = function() {
      ft = !0;
    }, f.unstable_runWithPriority = function(S, H) {
      switch (S) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          S = 3;
      }
      var U = F;
      F = S;
      try {
        return H();
      } finally {
        F = U;
      }
    }, f.unstable_scheduleCallback = function(S, H, U) {
      var vt = f.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? vt + U : vt) : U = vt, S) {
        case 1:
          var A = -1;
          break;
        case 2:
          A = 250;
          break;
        case 5:
          A = 1073741823;
          break;
        case 4:
          A = 1e4;
          break;
        default:
          A = 5e3;
      }
      return A = U + A, S = {
        id: j++,
        callback: H,
        priorityLevel: S,
        startTime: U,
        expirationTime: A,
        sortIndex: -1
      }, U > vt ? (S.sortIndex = U, y(g, S), m(M) === null && S === m(g) && (st ? (G($), $ = -1) : st = !0, qt(I, U - vt))) : (S.sortIndex = A, y(M, S), ut || lt || (ut = !0, at || (at = !0, St()))), S;
    }, f.unstable_shouldYield = ue, f.unstable_wrapCallback = function(S) {
      var H = F;
      return function() {
        var U = F;
        F = H;
        try {
          return S.apply(this, arguments);
        } finally {
          F = U;
        }
      };
    };
  })(Nf)), Nf;
}
var Qd;
function Kh() {
  return Qd || (Qd = 1, xf.exports = kh()), xf.exports;
}
var Cf = { exports: {} }, ae = {};
var Vd;
function Jh() {
  if (Vd) return ae;
  Vd = 1;
  var f = qf();
  function y(M) {
    var g = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        g += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + M + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m() {
  }
  var o = {
    d: {
      f: m,
      r: function() {
        throw Error(y(522));
      },
      D: m,
      C: m,
      L: m,
      m,
      X: m,
      S: m,
      M: m
    },
    p: 0,
    findDOMNode: null
  }, _ = /* @__PURE__ */ Symbol.for("react.portal");
  function C(M, g, j) {
    var Y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: Y == null ? null : "" + Y,
      children: M,
      containerInfo: g,
      implementation: j
    };
  }
  var R = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(M, g) {
    if (M === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ae.createPortal = function(M, g) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(y(299));
    return C(M, g, null, j);
  }, ae.flushSync = function(M) {
    var g = R.T, j = o.p;
    try {
      if (R.T = null, o.p = 2, M) return M();
    } finally {
      R.T = g, o.p = j, o.d.f();
    }
  }, ae.preconnect = function(M, g) {
    typeof M == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(M, g));
  }, ae.prefetchDNS = function(M) {
    typeof M == "string" && o.d.D(M);
  }, ae.preinit = function(M, g) {
    if (typeof M == "string" && g && typeof g.as == "string") {
      var j = g.as, Y = B(j, g.crossOrigin), F = typeof g.integrity == "string" ? g.integrity : void 0, lt = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      j === "style" ? o.d.S(
        M,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: Y,
          integrity: F,
          fetchPriority: lt
        }
      ) : j === "script" && o.d.X(M, {
        crossOrigin: Y,
        integrity: F,
        fetchPriority: lt,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ae.preinitModule = function(M, g) {
    if (typeof M == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var j = B(
            g.as,
            g.crossOrigin
          );
          o.d.M(M, {
            crossOrigin: j,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(M);
  }, ae.preload = function(M, g) {
    if (typeof M == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var j = g.as, Y = B(j, g.crossOrigin);
      o.d.L(M, j, {
        crossOrigin: Y,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, ae.preloadModule = function(M, g) {
    if (typeof M == "string")
      if (g) {
        var j = B(g.as, g.crossOrigin);
        o.d.m(M, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: j,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(M);
  }, ae.requestFormReset = function(M) {
    o.d.r(M);
  }, ae.unstable_batchedUpdates = function(M, g) {
    return M(g);
  }, ae.useFormState = function(M, g, j) {
    return R.H.useFormState(M, g, j);
  }, ae.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, ae.version = "19.2.3", ae;
}
var Ld;
function Wh() {
  if (Ld) return Cf.exports;
  Ld = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), Cf.exports = Jh(), Cf.exports;
}
var Zd;
function $h() {
  if (Zd) return Yn;
  Zd = 1;
  var f = Kh(), y = qf(), m = Wh();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function C(t) {
    var e = t, l = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do
        e = t, (e.flags & 4098) !== 0 && (l = e.return), t = e.return;
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function R(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function B(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function M(t) {
    if (C(t) !== t)
      throw Error(o(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (e = C(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return M(n), t;
          if (u === a) return M(n), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, c = n.child; c; ) {
          if (c === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (c === a) {
            i = !0, a = n, l = u;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c; ) {
            if (c === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (c === a) {
              i = !0, a = u, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function j(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = j(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  var Y = Object.assign, F = /* @__PURE__ */ Symbol.for("react.element"), lt = /* @__PURE__ */ Symbol.for("react.transitional.element"), ut = /* @__PURE__ */ Symbol.for("react.portal"), st = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), At = /* @__PURE__ */ Symbol.for("react.profiler"), G = /* @__PURE__ */ Symbol.for("react.consumer"), w = /* @__PURE__ */ Symbol.for("react.context"), Z = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), at = /* @__PURE__ */ Symbol.for("react.suspense_list"), $ = /* @__PURE__ */ Symbol.for("react.memo"), L = /* @__PURE__ */ Symbol.for("react.lazy"), Nt = /* @__PURE__ */ Symbol.for("react.activity"), ue = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Rt = Symbol.iterator;
  function St(t) {
    return t === null || typeof t != "object" ? null : (t = Rt && t[Rt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Ht = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ft(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ht ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case st:
        return "Fragment";
      case At:
        return "Profiler";
      case ft:
        return "StrictMode";
      case I:
        return "Suspense";
      case at:
        return "SuspenseList";
      case Nt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case ut:
          return "Portal";
        case w:
          return t.displayName || "Context";
        case G:
          return (t._context.displayName || "Context") + ".Consumer";
        case Z:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case $:
          return e = t.displayName || null, e !== null ? e : Ft(t.type) || "Memo";
        case L:
          e = t._payload, t = t._init;
          try {
            return Ft(t(e));
          } catch {
          }
      }
    return null;
  }
  var qt = Array.isArray, S = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, vt = [], A = -1;
  function s(t) {
    return { current: t };
  }
  function T(t) {
    0 > A || (t.current = vt[A], vt[A] = null, A--);
  }
  function D(t, e) {
    A++, vt[A] = t.current, t.current = e;
  }
  var q = s(null), W = s(null), tt = s(null), K = s(null);
  function wt(t, e) {
    switch (D(tt, e), D(W, t), D(q, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? fd(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = fd(e), t = od(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    T(q), D(q, t);
  }
  function Et() {
    T(q), T(W), T(tt);
  }
  function Be(t) {
    t.memoizedState !== null && D(K, t);
    var e = q.current, l = od(e, t.type);
    e !== l && (D(W, t), D(q, l));
  }
  function il(t) {
    W.current === t && (T(q), T(W)), K.current === t && (T(K), Rn._currentValue = U);
  }
  var cl, Yf;
  function Hl(t) {
    if (cl === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        cl = e && e[1] || "", Yf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + cl + t + Yf;
  }
  var fi = !1;
  function oi(t, e) {
    if (!t || fi) return "";
    fi = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var N = function() {
                throw Error();
              };
              if (Object.defineProperty(N.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(N, []);
                } catch (z) {
                  var b = z;
                }
                Reflect.construct(t, [], N);
              } else {
                try {
                  N.call();
                } catch (z) {
                  b = z;
                }
                t.call(N.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                b = z;
              }
              (N = t()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (z) {
            if (z && b && typeof z.stack == "string")
              return [z.stack, b.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var r = i.split(`
`), p = c.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < p.length && !p[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === p.length)
          for (a = r.length - 1, n = p.length - 1; 1 <= a && 0 <= n && r[a] !== p[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== p[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== p[n]) {
                  var O = `
` + r[a].replace(" at new ", " at ");
                  return t.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", t.displayName)), O;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      fi = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Hl(l) : "";
  }
  function Em(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Hl(t.type);
      case 16:
        return Hl("Lazy");
      case 13:
        return t.child !== e && e !== null ? Hl("Suspense Fallback") : Hl("Suspense");
      case 19:
        return Hl("SuspenseList");
      case 0:
      case 15:
        return oi(t.type, !1);
      case 11:
        return oi(t.type.render, !1);
      case 1:
        return oi(t.type, !0);
      case 31:
        return Hl("Activity");
      default:
        return "";
    }
  }
  function jf(t) {
    try {
      var e = "", l = null;
      do
        e += Em(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var si = Object.prototype.hasOwnProperty, ri = f.unstable_scheduleCallback, di = f.unstable_cancelCallback, zm = f.unstable_shouldYield, Tm = f.unstable_requestPaint, me = f.unstable_now, Am = f.unstable_getCurrentPriorityLevel, Gf = f.unstable_ImmediatePriority, wf = f.unstable_UserBlockingPriority, wn = f.unstable_NormalPriority, _m = f.unstable_LowPriority, Xf = f.unstable_IdlePriority, Om = f.log, Mm = f.unstable_setDisableYieldValue, La = null, ye = null;
  function fl(t) {
    if (typeof Om == "function" && Mm(t), ye && typeof ye.setStrictMode == "function")
      try {
        ye.setStrictMode(La, t);
      } catch {
      }
  }
  var he = Math.clz32 ? Math.clz32 : Cm, xm = Math.log, Nm = Math.LN2;
  function Cm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (xm(t) / Nm | 0) | 0;
  }
  var Xn = 256, Qn = 262144, Vn = 4194304;
  function ql(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Ln(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = ql(a) : (i &= c, i !== 0 ? n = ql(i) : l || (l = c & ~t, l !== 0 && (n = ql(l))))) : (c = a & ~u, c !== 0 ? n = ql(c) : i !== 0 ? n = ql(i) : l || (l = a & ~t, l !== 0 && (n = ql(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Za(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Dm(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Qf() {
    var t = Vn;
    return Vn <<= 1, (Vn & 62914560) === 0 && (Vn = 4194304), t;
  }
  function mi(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function ka(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Um(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, r = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var O = 31 - he(l), N = 1 << O;
      c[O] = 0, r[O] = -1;
      var b = p[O];
      if (b !== null)
        for (p[O] = null, O = 0; O < b.length; O++) {
          var z = b[O];
          z !== null && (z.lane &= -536870913);
        }
      l &= ~N;
    }
    a !== 0 && Vf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function Vf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - he(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Lf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - he(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Zf(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : yi(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function yi(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function hi(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function kf() {
    var t = H.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Ud(t.type));
  }
  function Kf(t, e) {
    var l = H.p;
    try {
      return H.p = t, e();
    } finally {
      H.p = l;
    }
  }
  var ol = Math.random().toString(36).slice(2), It = "__reactFiber$" + ol, ie = "__reactProps$" + ol, aa = "__reactContainer$" + ol, vi = "__reactEvents$" + ol, Rm = "__reactListeners$" + ol, Hm = "__reactHandles$" + ol, Jf = "__reactResources$" + ol, Ka = "__reactMarker$" + ol;
  function gi(t) {
    delete t[It], delete t[ie], delete t[vi], delete t[Rm], delete t[Hm];
  }
  function na(t) {
    var e = t[It];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[aa] || l[It]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = vd(t); t !== null; ) {
            if (l = t[It]) return l;
            t = vd(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function ua(t) {
    if (t = t[It] || t[aa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ja(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function ia(t) {
    var e = t[Jf];
    return e || (e = t[Jf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Kt(t) {
    t[Ka] = !0;
  }
  var Wf = /* @__PURE__ */ new Set(), $f = {};
  function Bl(t, e) {
    ca(t, e), ca(t + "Capture", e);
  }
  function ca(t, e) {
    for ($f[t] = e, t = 0; t < e.length; t++)
      Wf.add(e[t]);
  }
  var qm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ff = {}, If = {};
  function Bm(t) {
    return si.call(If, t) ? !0 : si.call(Ff, t) ? !1 : qm.test(t) ? If[t] = !0 : (Ff[t] = !0, !1);
  }
  function Zn(t, e, l) {
    if (Bm(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + l);
      }
  }
  function kn(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function Xe(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + a);
    }
  }
  function Te(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Pf(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Ym(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function pi(t) {
    if (!t._valueTracker) {
      var e = Pf(t) ? "checked" : "value";
      t._valueTracker = Ym(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function to(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Pf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  function Kn(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var jm = /[\n"\\]/g;
  function Ae(t) {
    return t.replace(
      jm,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function bi(t, e, l, a, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Te(e)) : t.value !== "" + Te(e) && (t.value = "" + Te(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? Si(t, i, Te(e)) : l != null ? Si(t, i, Te(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + Te(c) : t.removeAttribute("name");
  }
  function eo(t, e, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        pi(t);
        return;
      }
      l = l != null ? "" + Te(l) : "", e = e != null ? "" + Te(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), pi(t);
  }
  function Si(t, e, l) {
    e === "number" && Kn(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l);
  }
  function fa(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Te(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function lo(t, e, l) {
    if (e != null && (e = "" + Te(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Te(l) : "";
  }
  function ao(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (qt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Te(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), pi(t);
  }
  function oa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Gm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function no(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Gm.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function uo(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && no(t, n, a);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && no(t, u, e[u]);
  }
  function Ei(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var wm = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Xm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Jn(t) {
    return Xm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Qe() {
  }
  var zi = null;
  function Ti(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var sa = null, ra = null;
  function io(t) {
    var e = ua(t);
    if (e && (t = e.stateNode)) {
      var l = t[ie] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (bi(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Ae(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[ie] || null;
                if (!n) throw Error(o(90));
                bi(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && to(a);
          }
          break t;
        case "textarea":
          lo(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && fa(t, !!l.multiple, e, !1);
      }
    }
  }
  var Ai = !1;
  function co(t, e, l) {
    if (Ai) return t(e, l);
    Ai = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Ai = !1, (sa !== null || ra !== null) && (qu(), sa && (e = sa, t = ra, ra = sa = null, io(e), t)))
        for (e = 0; e < t.length; e++) io(t[e]);
    }
  }
  function Wa(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[ie] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, e, typeof l)
      );
    return l;
  }
  var Ve = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), _i = !1;
  if (Ve)
    try {
      var $a = {};
      Object.defineProperty($a, "passive", {
        get: function() {
          _i = !0;
        }
      }), window.addEventListener("test", $a, $a), window.removeEventListener("test", $a, $a);
    } catch {
      _i = !1;
    }
  var sl = null, Oi = null, Wn = null;
  function fo() {
    if (Wn) return Wn;
    var t, e = Oi, l = e.length, a, n = "value" in sl ? sl.value : sl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Wn = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function $n(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Fn() {
    return !0;
  }
  function oo() {
    return !1;
  }
  function ce(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Fn : oo, this.isPropagationStopped = oo, this;
    }
    return Y(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Fn);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Fn);
      },
      persist: function() {
      },
      isPersistent: Fn
    }), e;
  }
  var Yl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, In = ce(Yl), Fa = Y({}, Yl, { view: 0, detail: 0 }), Qm = ce(Fa), Mi, xi, Ia, Pn = Y({}, Fa, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Ci,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Ia && (Ia && t.type === "mousemove" ? (Mi = t.screenX - Ia.screenX, xi = t.screenY - Ia.screenY) : xi = Mi = 0, Ia = t), Mi);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : xi;
    }
  }), so = ce(Pn), Vm = Y({}, Pn, { dataTransfer: 0 }), Lm = ce(Vm), Zm = Y({}, Fa, { relatedTarget: 0 }), Ni = ce(Zm), km = Y({}, Yl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Km = ce(km), Jm = Y({}, Yl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Wm = ce(Jm), $m = Y({}, Yl, { data: 0 }), ro = ce($m), Fm = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Im = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Pm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ty(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Pm[t]) ? !!e[t] : !1;
  }
  function Ci() {
    return ty;
  }
  var ey = Y({}, Fa, {
    key: function(t) {
      if (t.key) {
        var e = Fm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = $n(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Im[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ci,
    charCode: function(t) {
      return t.type === "keypress" ? $n(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? $n(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), ly = ce(ey), ay = Y({}, Pn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), mo = ce(ay), ny = Y({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ci
  }), uy = ce(ny), iy = Y({}, Yl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), cy = ce(iy), fy = Y({}, Pn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), oy = ce(fy), sy = Y({}, Yl, {
    newState: 0,
    oldState: 0
  }), ry = ce(sy), dy = [9, 13, 27, 32], Di = Ve && "CompositionEvent" in window, Pa = null;
  Ve && "documentMode" in document && (Pa = document.documentMode);
  var my = Ve && "TextEvent" in window && !Pa, yo = Ve && (!Di || Pa && 8 < Pa && 11 >= Pa), ho = " ", vo = !1;
  function go(t, e) {
    switch (t) {
      case "keyup":
        return dy.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function po(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var da = !1;
  function yy(t, e) {
    switch (t) {
      case "compositionend":
        return po(e);
      case "keypress":
        return e.which !== 32 ? null : (vo = !0, ho);
      case "textInput":
        return t = e.data, t === ho && vo ? null : t;
      default:
        return null;
    }
  }
  function hy(t, e) {
    if (da)
      return t === "compositionend" || !Di && go(t, e) ? (t = fo(), Wn = Oi = sl = null, da = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return yo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var vy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function bo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!vy[t.type] : e === "textarea";
  }
  function So(t, e, l, a) {
    sa ? ra ? ra.push(a) : ra = [a] : sa = a, e = Qu(e, "onChange"), 0 < e.length && (l = new In(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var tn = null, en = null;
  function gy(t) {
    ld(t, 0);
  }
  function tu(t) {
    var e = Ja(t);
    if (to(e)) return t;
  }
  function Eo(t, e) {
    if (t === "change") return e;
  }
  var zo = !1;
  if (Ve) {
    var Ui;
    if (Ve) {
      var Ri = "oninput" in document;
      if (!Ri) {
        var To = document.createElement("div");
        To.setAttribute("oninput", "return;"), Ri = typeof To.oninput == "function";
      }
      Ui = Ri;
    } else Ui = !1;
    zo = Ui && (!document.documentMode || 9 < document.documentMode);
  }
  function Ao() {
    tn && (tn.detachEvent("onpropertychange", _o), en = tn = null);
  }
  function _o(t) {
    if (t.propertyName === "value" && tu(en)) {
      var e = [];
      So(
        e,
        en,
        t,
        Ti(t)
      ), co(gy, e);
    }
  }
  function py(t, e, l) {
    t === "focusin" ? (Ao(), tn = e, en = l, tn.attachEvent("onpropertychange", _o)) : t === "focusout" && Ao();
  }
  function by(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tu(en);
  }
  function Sy(t, e) {
    if (t === "click") return tu(e);
  }
  function Ey(t, e) {
    if (t === "input" || t === "change")
      return tu(e);
  }
  function zy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ve = typeof Object.is == "function" ? Object.is : zy;
  function ln(t, e) {
    if (ve(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!si.call(e, n) || !ve(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Oo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Mo(t, e) {
    var l = Oo(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Oo(l);
    }
  }
  function xo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? xo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function No(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Kn(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Kn(t.document);
    }
    return e;
  }
  function Hi(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Ty = Ve && "documentMode" in document && 11 >= document.documentMode, ma = null, qi = null, an = null, Bi = !1;
  function Co(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Bi || ma == null || ma !== Kn(a) || (a = ma, "selectionStart" in a && Hi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), an && ln(an, a) || (an = a, a = Qu(qi, "onSelect"), 0 < a.length && (e = new In(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = ma)));
  }
  function jl(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var ya = {
    animationend: jl("Animation", "AnimationEnd"),
    animationiteration: jl("Animation", "AnimationIteration"),
    animationstart: jl("Animation", "AnimationStart"),
    transitionrun: jl("Transition", "TransitionRun"),
    transitionstart: jl("Transition", "TransitionStart"),
    transitioncancel: jl("Transition", "TransitionCancel"),
    transitionend: jl("Transition", "TransitionEnd")
  }, Yi = {}, Do = {};
  Ve && (Do = document.createElement("div").style, "AnimationEvent" in window || (delete ya.animationend.animation, delete ya.animationiteration.animation, delete ya.animationstart.animation), "TransitionEvent" in window || delete ya.transitionend.transition);
  function Gl(t) {
    if (Yi[t]) return Yi[t];
    if (!ya[t]) return t;
    var e = ya[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Do)
        return Yi[t] = e[l];
    return t;
  }
  var Uo = Gl("animationend"), Ro = Gl("animationiteration"), Ho = Gl("animationstart"), Ay = Gl("transitionrun"), _y = Gl("transitionstart"), Oy = Gl("transitioncancel"), qo = Gl("transitionend"), Bo = /* @__PURE__ */ new Map(), ji = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ji.push("scrollEnd");
  function Re(t, e) {
    Bo.set(t, e), Bl(e, [t]);
  }
  var eu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, _e = [], ha = 0, Gi = 0;
  function lu() {
    for (var t = ha, e = Gi = ha = 0; e < t; ) {
      var l = _e[e];
      _e[e++] = null;
      var a = _e[e];
      _e[e++] = null;
      var n = _e[e];
      _e[e++] = null;
      var u = _e[e];
      if (_e[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Yo(l, n, u);
    }
  }
  function au(t, e, l, a) {
    _e[ha++] = t, _e[ha++] = e, _e[ha++] = l, _e[ha++] = a, Gi |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function wi(t, e, l, a) {
    return au(t, e, l, a), nu(t);
  }
  function wl(t, e) {
    return au(t, null, null, e), nu(t);
  }
  function Yo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - he(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function nu(t) {
    if (50 < On)
      throw On = 0, Wc = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var va = {};
  function My(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ge(t, e, l, a) {
    return new My(t, e, l, a);
  }
  function Xi(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Le(t, e) {
    var l = t.alternate;
    return l === null ? (l = ge(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 65011712, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function jo(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function uu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof t == "function") Xi(t) && (i = 1);
    else if (typeof t == "string")
      i = Uh(
        t,
        l,
        q.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case Nt:
          return t = ge(31, l, e, n), t.elementType = Nt, t.lanes = u, t;
        case st:
          return Xl(l.children, n, u, e);
        case ft:
          i = 8, n |= 24;
          break;
        case At:
          return t = ge(12, l, e, n | 2), t.elementType = At, t.lanes = u, t;
        case I:
          return t = ge(13, l, e, n), t.elementType = I, t.lanes = u, t;
        case at:
          return t = ge(19, l, e, n), t.elementType = at, t.lanes = u, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case w:
                i = 10;
                break t;
              case G:
                i = 9;
                break t;
              case Z:
                i = 11;
                break t;
              case $:
                i = 14;
                break t;
              case L:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ge(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function Xl(t, e, l, a) {
    return t = ge(7, t, a, e), t.lanes = l, t;
  }
  function Qi(t, e, l) {
    return t = ge(6, t, null, e), t.lanes = l, t;
  }
  function Go(t) {
    var e = ge(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Vi(t, e, l) {
    return e = ge(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var wo = /* @__PURE__ */ new WeakMap();
  function Oe(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = wo.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: jf(e)
      }, wo.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: jf(e)
    };
  }
  var ga = [], pa = 0, iu = null, nn = 0, Me = [], xe = 0, rl = null, Ye = 1, je = "";
  function Ze(t, e) {
    ga[pa++] = nn, ga[pa++] = iu, iu = t, nn = e;
  }
  function Xo(t, e, l) {
    Me[xe++] = Ye, Me[xe++] = je, Me[xe++] = rl, rl = t;
    var a = Ye;
    t = je;
    var n = 32 - he(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - he(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Ye = 1 << 32 - he(e) + n | l << n | a, je = u + t;
    } else
      Ye = 1 << u | l << n | a, je = t;
  }
  function Li(t) {
    t.return !== null && (Ze(t, 1), Xo(t, 1, 0));
  }
  function Zi(t) {
    for (; t === iu; )
      iu = ga[--pa], ga[pa] = null, nn = ga[--pa], ga[pa] = null;
    for (; t === rl; )
      rl = Me[--xe], Me[xe] = null, je = Me[--xe], Me[xe] = null, Ye = Me[--xe], Me[xe] = null;
  }
  function Qo(t, e) {
    Me[xe++] = Ye, Me[xe++] = je, Me[xe++] = rl, Ye = e.id, je = e.overflow, rl = t;
  }
  var Pt = null, Ct = null, ht = !1, dl = null, Ne = !1, ki = Error(o(519));
  function ml(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw un(Oe(e, t)), ki;
  }
  function Vo(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[It] = t, e[ie] = a, l) {
      case "dialog":
        dt("cancel", e), dt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        dt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < xn.length; l++)
          dt(xn[l], e);
        break;
      case "source":
        dt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        dt("error", e), dt("load", e);
        break;
      case "details":
        dt("toggle", e);
        break;
      case "input":
        dt("invalid", e), eo(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        dt("invalid", e);
        break;
      case "textarea":
        dt("invalid", e), ao(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || id(e.textContent, l) ? (a.popover != null && (dt("beforetoggle", e), dt("toggle", e)), a.onScroll != null && dt("scroll", e), a.onScrollEnd != null && dt("scrollend", e), a.onClick != null && (e.onclick = Qe), e = !0) : e = !1, e || ml(t, !0);
  }
  function Lo(t) {
    for (Pt = t.return; Pt; )
      switch (Pt.tag) {
        case 5:
        case 31:
        case 13:
          Ne = !1;
          return;
        case 27:
        case 3:
          Ne = !0;
          return;
        default:
          Pt = Pt.return;
      }
  }
  function ba(t) {
    if (t !== Pt) return !1;
    if (!ht) return Lo(t), ht = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || rf(t.type, t.memoizedProps)), l = !l), l && Ct && ml(t), Lo(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ct = hd(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ct = hd(t);
    } else
      e === 27 ? (e = Ct, Ml(t.type) ? (t = vf, vf = null, Ct = t) : Ct = e) : Ct = Pt ? De(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ql() {
    Ct = Pt = null, ht = !1;
  }
  function Ki() {
    var t = dl;
    return t !== null && (re === null ? re = t : re.push.apply(
      re,
      t
    ), dl = null), t;
  }
  function un(t) {
    dl === null ? dl = [t] : dl.push(t);
  }
  var Ji = s(null), Vl = null, ke = null;
  function yl(t, e, l) {
    D(Ji, e._currentValue), e._currentValue = l;
  }
  function Ke(t) {
    t._currentValue = Ji.current, T(Ji);
  }
  function Wi(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function $i(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var r = 0; r < e.length; r++)
            if (c.context === e[r]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Wi(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Wi(i, l, t), i = null;
      } else i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function Sa(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          ve(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === K.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Rn) : t = [Rn]);
      }
      n = n.return;
    }
    t !== null && $i(
      e,
      t,
      l,
      a
    ), e.flags |= 262144;
  }
  function cu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ve(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Ll(t) {
    Vl = t, ke = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function te(t) {
    return Zo(Vl, t);
  }
  function fu(t, e) {
    return Vl === null && Ll(t), Zo(t, e);
  }
  function Zo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, ke === null) {
      if (t === null) throw Error(o(308));
      ke = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else ke = ke.next = e;
    return l;
  }
  var xy = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Ny = f.unstable_scheduleCallback, Cy = f.unstable_NormalPriority, Xt = {
    $$typeof: w,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fi() {
    return {
      controller: new xy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function cn(t) {
    t.refCount--, t.refCount === 0 && Ny(Cy, function() {
      t.controller.abort();
    });
  }
  var fn = null, Ii = 0, Ea = 0, za = null;
  function Dy(t, e) {
    if (fn === null) {
      var l = fn = [];
      Ii = 0, Ea = ef(), za = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Ii++, e.then(ko, ko), e;
  }
  function ko() {
    if (--Ii === 0 && fn !== null) {
      za !== null && (za.status = "fulfilled");
      var t = fn;
      fn = null, Ea = 0, za = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Uy(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Ko = S.S;
  S.S = function(t, e) {
    Cr = me(), typeof e == "object" && e !== null && typeof e.then == "function" && Dy(t, e), Ko !== null && Ko(t, e);
  };
  var Zl = s(null);
  function Pi() {
    var t = Zl.current;
    return t !== null ? t : xt.pooledCache;
  }
  function ou(t, e) {
    e === null ? D(Zl, Zl.current) : D(Zl, e.pool);
  }
  function Jo() {
    var t = Pi();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var Ta = Error(o(460)), tc = Error(o(474)), su = Error(o(542)), ru = { then: function() {
  } };
  function Wo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function $o(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Qe, Qe), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Io(t), t;
      default:
        if (typeof e.status == "string") e.then(Qe, Qe);
        else {
          if (t = xt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Io(t), t;
        }
        throw Kl = e, Ta;
    }
  }
  function kl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Kl = l, Ta) : l;
    }
  }
  var Kl = null;
  function Fo() {
    if (Kl === null) throw Error(o(459));
    var t = Kl;
    return Kl = null, t;
  }
  function Io(t) {
    if (t === Ta || t === su)
      throw Error(o(483));
  }
  var Aa = null, on = 0;
  function du(t) {
    var e = on;
    return on += 1, Aa === null && (Aa = []), $o(Aa, t, e);
  }
  function sn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function mu(t, e) {
    throw e.$$typeof === F ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Po(t) {
    function e(h, d) {
      if (t) {
        var v = h.deletions;
        v === null ? (h.deletions = [d], h.flags |= 16) : v.push(d);
      }
    }
    function l(h, d) {
      if (!t) return null;
      for (; d !== null; )
        e(h, d), d = d.sibling;
      return null;
    }
    function a(h) {
      for (var d = /* @__PURE__ */ new Map(); h !== null; )
        h.key !== null ? d.set(h.key, h) : d.set(h.index, h), h = h.sibling;
      return d;
    }
    function n(h, d) {
      return h = Le(h, d), h.index = 0, h.sibling = null, h;
    }
    function u(h, d, v) {
      return h.index = v, t ? (v = h.alternate, v !== null ? (v = v.index, v < d ? (h.flags |= 67108866, d) : v) : (h.flags |= 67108866, d)) : (h.flags |= 1048576, d);
    }
    function i(h) {
      return t && h.alternate === null && (h.flags |= 67108866), h;
    }
    function c(h, d, v, x) {
      return d === null || d.tag !== 6 ? (d = Qi(v, h.mode, x), d.return = h, d) : (d = n(d, v), d.return = h, d);
    }
    function r(h, d, v, x) {
      var J = v.type;
      return J === st ? O(
        h,
        d,
        v.props.children,
        x,
        v.key
      ) : d !== null && (d.elementType === J || typeof J == "object" && J !== null && J.$$typeof === L && kl(J) === d.type) ? (d = n(d, v.props), sn(d, v), d.return = h, d) : (d = uu(
        v.type,
        v.key,
        v.props,
        null,
        h.mode,
        x
      ), sn(d, v), d.return = h, d);
    }
    function p(h, d, v, x) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== v.containerInfo || d.stateNode.implementation !== v.implementation ? (d = Vi(v, h.mode, x), d.return = h, d) : (d = n(d, v.children || []), d.return = h, d);
    }
    function O(h, d, v, x, J) {
      return d === null || d.tag !== 7 ? (d = Xl(
        v,
        h.mode,
        x,
        J
      ), d.return = h, d) : (d = n(d, v), d.return = h, d);
    }
    function N(h, d, v) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Qi(
          "" + d,
          h.mode,
          v
        ), d.return = h, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case lt:
            return v = uu(
              d.type,
              d.key,
              d.props,
              null,
              h.mode,
              v
            ), sn(v, d), v.return = h, v;
          case ut:
            return d = Vi(
              d,
              h.mode,
              v
            ), d.return = h, d;
          case L:
            return d = kl(d), N(h, d, v);
        }
        if (qt(d) || St(d))
          return d = Xl(
            d,
            h.mode,
            v,
            null
          ), d.return = h, d;
        if (typeof d.then == "function")
          return N(h, du(d), v);
        if (d.$$typeof === w)
          return N(
            h,
            fu(h, d),
            v
          );
        mu(h, d);
      }
      return null;
    }
    function b(h, d, v, x) {
      var J = d !== null ? d.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return J !== null ? null : c(h, d, "" + v, x);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case lt:
            return v.key === J ? r(h, d, v, x) : null;
          case ut:
            return v.key === J ? p(h, d, v, x) : null;
          case L:
            return v = kl(v), b(h, d, v, x);
        }
        if (qt(v) || St(v))
          return J !== null ? null : O(h, d, v, x, null);
        if (typeof v.then == "function")
          return b(
            h,
            d,
            du(v),
            x
          );
        if (v.$$typeof === w)
          return b(
            h,
            d,
            fu(h, v),
            x
          );
        mu(h, v);
      }
      return null;
    }
    function z(h, d, v, x, J) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return h = h.get(v) || null, c(d, h, "" + x, J);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case lt:
            return h = h.get(
              x.key === null ? v : x.key
            ) || null, r(d, h, x, J);
          case ut:
            return h = h.get(
              x.key === null ? v : x.key
            ) || null, p(d, h, x, J);
          case L:
            return x = kl(x), z(
              h,
              d,
              v,
              x,
              J
            );
        }
        if (qt(x) || St(x))
          return h = h.get(v) || null, O(d, h, x, J, null);
        if (typeof x.then == "function")
          return z(
            h,
            d,
            v,
            du(x),
            J
          );
        if (x.$$typeof === w)
          return z(
            h,
            d,
            v,
            fu(d, x),
            J
          );
        mu(d, x);
      }
      return null;
    }
    function X(h, d, v, x) {
      for (var J = null, gt = null, k = d, ct = d = 0, yt = null; k !== null && ct < v.length; ct++) {
        k.index > ct ? (yt = k, k = null) : yt = k.sibling;
        var pt = b(
          h,
          k,
          v[ct],
          x
        );
        if (pt === null) {
          k === null && (k = yt);
          break;
        }
        t && k && pt.alternate === null && e(h, k), d = u(pt, d, ct), gt === null ? J = pt : gt.sibling = pt, gt = pt, k = yt;
      }
      if (ct === v.length)
        return l(h, k), ht && Ze(h, ct), J;
      if (k === null) {
        for (; ct < v.length; ct++)
          k = N(h, v[ct], x), k !== null && (d = u(
            k,
            d,
            ct
          ), gt === null ? J = k : gt.sibling = k, gt = k);
        return ht && Ze(h, ct), J;
      }
      for (k = a(k); ct < v.length; ct++)
        yt = z(
          k,
          h,
          ct,
          v[ct],
          x
        ), yt !== null && (t && yt.alternate !== null && k.delete(
          yt.key === null ? ct : yt.key
        ), d = u(
          yt,
          d,
          ct
        ), gt === null ? J = yt : gt.sibling = yt, gt = yt);
      return t && k.forEach(function(Ul) {
        return e(h, Ul);
      }), ht && Ze(h, ct), J;
    }
    function P(h, d, v, x) {
      if (v == null) throw Error(o(151));
      for (var J = null, gt = null, k = d, ct = d = 0, yt = null, pt = v.next(); k !== null && !pt.done; ct++, pt = v.next()) {
        k.index > ct ? (yt = k, k = null) : yt = k.sibling;
        var Ul = b(h, k, pt.value, x);
        if (Ul === null) {
          k === null && (k = yt);
          break;
        }
        t && k && Ul.alternate === null && e(h, k), d = u(Ul, d, ct), gt === null ? J = Ul : gt.sibling = Ul, gt = Ul, k = yt;
      }
      if (pt.done)
        return l(h, k), ht && Ze(h, ct), J;
      if (k === null) {
        for (; !pt.done; ct++, pt = v.next())
          pt = N(h, pt.value, x), pt !== null && (d = u(pt, d, ct), gt === null ? J = pt : gt.sibling = pt, gt = pt);
        return ht && Ze(h, ct), J;
      }
      for (k = a(k); !pt.done; ct++, pt = v.next())
        pt = z(k, h, ct, pt.value, x), pt !== null && (t && pt.alternate !== null && k.delete(pt.key === null ? ct : pt.key), d = u(pt, d, ct), gt === null ? J = pt : gt.sibling = pt, gt = pt);
      return t && k.forEach(function(Vh) {
        return e(h, Vh);
      }), ht && Ze(h, ct), J;
    }
    function Mt(h, d, v, x) {
      if (typeof v == "object" && v !== null && v.type === st && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case lt:
            t: {
              for (var J = v.key; d !== null; ) {
                if (d.key === J) {
                  if (J = v.type, J === st) {
                    if (d.tag === 7) {
                      l(
                        h,
                        d.sibling
                      ), x = n(
                        d,
                        v.props.children
                      ), x.return = h, h = x;
                      break t;
                    }
                  } else if (d.elementType === J || typeof J == "object" && J !== null && J.$$typeof === L && kl(J) === d.type) {
                    l(
                      h,
                      d.sibling
                    ), x = n(d, v.props), sn(x, v), x.return = h, h = x;
                    break t;
                  }
                  l(h, d);
                  break;
                } else e(h, d);
                d = d.sibling;
              }
              v.type === st ? (x = Xl(
                v.props.children,
                h.mode,
                x,
                v.key
              ), x.return = h, h = x) : (x = uu(
                v.type,
                v.key,
                v.props,
                null,
                h.mode,
                x
              ), sn(x, v), x.return = h, h = x);
            }
            return i(h);
          case ut:
            t: {
              for (J = v.key; d !== null; ) {
                if (d.key === J)
                  if (d.tag === 4 && d.stateNode.containerInfo === v.containerInfo && d.stateNode.implementation === v.implementation) {
                    l(
                      h,
                      d.sibling
                    ), x = n(d, v.children || []), x.return = h, h = x;
                    break t;
                  } else {
                    l(h, d);
                    break;
                  }
                else e(h, d);
                d = d.sibling;
              }
              x = Vi(v, h.mode, x), x.return = h, h = x;
            }
            return i(h);
          case L:
            return v = kl(v), Mt(
              h,
              d,
              v,
              x
            );
        }
        if (qt(v))
          return X(
            h,
            d,
            v,
            x
          );
        if (St(v)) {
          if (J = St(v), typeof J != "function") throw Error(o(150));
          return v = J.call(v), P(
            h,
            d,
            v,
            x
          );
        }
        if (typeof v.then == "function")
          return Mt(
            h,
            d,
            du(v),
            x
          );
        if (v.$$typeof === w)
          return Mt(
            h,
            d,
            fu(h, v),
            x
          );
        mu(h, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, d !== null && d.tag === 6 ? (l(h, d.sibling), x = n(d, v), x.return = h, h = x) : (l(h, d), x = Qi(v, h.mode, x), x.return = h, h = x), i(h)) : l(h, d);
    }
    return function(h, d, v, x) {
      try {
        on = 0;
        var J = Mt(
          h,
          d,
          v,
          x
        );
        return Aa = null, J;
      } catch (k) {
        if (k === Ta || k === su) throw k;
        var gt = ge(29, k, null, h.mode);
        return gt.lanes = x, gt.return = h, gt;
      }
    };
  }
  var Jl = Po(!0), ts = Po(!1), hl = !1;
  function ec(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function lc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function vl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function gl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (bt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = nu(t), Yo(t, null, l), e;
    }
    return au(t, a, e, l), nu(t);
  }
  function rn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Lf(t, l);
    }
  }
  function ac(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var nc = !1;
  function dn() {
    if (nc) {
      var t = za;
      if (t !== null) throw t;
    }
  }
  function mn(t, e, l, a) {
    nc = !1;
    var n = t.updateQueue;
    hl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var r = c, p = r.next;
      r.next = null, i === null ? u = p : i.next = p, i = r;
      var O = t.alternate;
      O !== null && (O = O.updateQueue, c = O.lastBaseUpdate, c !== i && (c === null ? O.firstBaseUpdate = p : c.next = p, O.lastBaseUpdate = r));
    }
    if (u !== null) {
      var N = n.baseState;
      i = 0, O = p = r = null, c = u;
      do {
        var b = c.lane & -536870913, z = b !== c.lane;
        if (z ? (mt & b) === b : (a & b) === b) {
          b !== 0 && b === Ea && (nc = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, P = c;
            b = e;
            var Mt = l;
            switch (P.tag) {
              case 1:
                if (X = P.payload, typeof X == "function") {
                  N = X.call(Mt, N, b);
                  break t;
                }
                N = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = P.payload, b = typeof X == "function" ? X.call(Mt, N, b) : X, b == null) break t;
                N = Y({}, N, b);
                break t;
              case 2:
                hl = !0;
            }
          }
          b = c.callback, b !== null && (t.flags |= 64, z && (t.flags |= 8192), z = n.callbacks, z === null ? n.callbacks = [b] : z.push(b));
        } else
          z = {
            lane: b,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, O === null ? (p = O = z, r = N) : O = O.next = z, i |= b;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          z = c, c = z.next, z.next = null, n.lastBaseUpdate = z, n.shared.pending = null;
        }
      } while (!0);
      O === null && (r = N), n.baseState = r, n.firstBaseUpdate = p, n.lastBaseUpdate = O, u === null && (n.shared.lanes = 0), zl |= i, t.lanes = i, t.memoizedState = N;
    }
  }
  function es(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function ls(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        es(l[t], e);
  }
  var _a = s(null), yu = s(0);
  function as(t, e) {
    t = ll, D(yu, t), D(_a, e), ll = t | e.baseLanes;
  }
  function uc() {
    D(yu, ll), D(_a, _a.current);
  }
  function ic() {
    ll = yu.current, T(_a), T(yu);
  }
  var pe = s(null), Ce = null;
  function pl(t) {
    var e = t.alternate;
    D(jt, jt.current & 1), D(pe, t), Ce === null && (e === null || _a.current !== null || e.memoizedState !== null) && (Ce = t);
  }
  function cc(t) {
    D(jt, jt.current), D(pe, t), Ce === null && (Ce = t);
  }
  function ns(t) {
    t.tag === 22 ? (D(jt, jt.current), D(pe, t), Ce === null && (Ce = t)) : bl();
  }
  function bl() {
    D(jt, jt.current), D(pe, pe.current);
  }
  function be(t) {
    T(pe), Ce === t && (Ce = null), T(jt);
  }
  var jt = s(0);
  function hu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || yf(l) || hf(l)))
          return e;
      } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Je = 0, it = null, _t = null, Qt = null, vu = !1, Oa = !1, Wl = !1, gu = 0, yn = 0, Ma = null, Ry = 0;
  function Bt() {
    throw Error(o(321));
  }
  function fc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ve(t[l], e[l])) return !1;
    return !0;
  }
  function oc(t, e, l, a, n, u) {
    return Je = u, it = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, S.H = t === null || t.memoizedState === null ? Xs : Ac, Wl = !1, u = l(a, n), Wl = !1, Oa && (u = is(
      e,
      l,
      a,
      n
    )), us(t), u;
  }
  function us(t) {
    S.H = gn;
    var e = _t !== null && _t.next !== null;
    if (Je = 0, Qt = _t = it = null, vu = !1, yn = 0, Ma = null, e) throw Error(o(300));
    t === null || Vt || (t = t.dependencies, t !== null && cu(t) && (Vt = !0));
  }
  function is(t, e, l, a) {
    it = t;
    var n = 0;
    do {
      if (Oa && (Ma = null), yn = 0, Oa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Qt = _t = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      S.H = Qs, u = e(l, a);
    } while (Oa);
    return u;
  }
  function Hy() {
    var t = S.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? hn(e) : e, t = t.useState()[0], (_t !== null ? _t.memoizedState : null) !== t && (it.flags |= 1024), e;
  }
  function sc() {
    var t = gu !== 0;
    return gu = 0, t;
  }
  function rc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function dc(t) {
    if (vu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      vu = !1;
    }
    Je = 0, Qt = _t = it = null, Oa = !1, yn = gu = 0, Ma = null;
  }
  function ne() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qt === null ? it.memoizedState = Qt = t : Qt = Qt.next = t, Qt;
  }
  function Gt() {
    if (_t === null) {
      var t = it.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Qt === null ? it.memoizedState : Qt.next;
    if (e !== null)
      Qt = e, _t = t;
    else {
      if (t === null)
        throw it.alternate === null ? Error(o(467)) : Error(o(310));
      _t = t, t = {
        memoizedState: _t.memoizedState,
        baseState: _t.baseState,
        baseQueue: _t.baseQueue,
        queue: _t.queue,
        next: null
      }, Qt === null ? it.memoizedState = Qt = t : Qt = Qt.next = t;
    }
    return Qt;
  }
  function pu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hn(t) {
    var e = yn;
    return yn += 1, Ma === null && (Ma = []), t = $o(Ma, t, e), e = it, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, S.H = e === null || e.memoizedState === null ? Xs : Ac), t;
  }
  function bu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return hn(t);
      if (t.$$typeof === w) return te(t);
    }
    throw Error(o(438, String(t)));
  }
  function mc(t) {
    var e = null, l = it.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = it.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = pu(), it.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = ue;
    return e.index++, l;
  }
  function We(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Su(t) {
    var e = Gt();
    return yc(e, _t, t);
  }
  function yc(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var c = i = null, r = null, p = e, O = !1;
      do {
        var N = p.lane & -536870913;
        if (N !== p.lane ? (mt & N) === N : (Je & N) === N) {
          var b = p.revertLane;
          if (b === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }), N === Ea && (O = !0);
          else if ((Je & b) === b) {
            p = p.next, b === Ea && (O = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, r === null ? (c = r = N, i = u) : r = r.next = N, it.lanes |= b, zl |= b;
          N = p.action, Wl && l(u, N), u = p.hasEagerState ? p.eagerState : l(u, N);
        } else
          b = {
            lane: N,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, r === null ? (c = r = b, i = u) : r = r.next = b, it.lanes |= N, zl |= N;
        p = p.next;
      } while (p !== null && p !== e);
      if (r === null ? i = u : r.next = c, !ve(u, t.memoizedState) && (Vt = !0, O && (l = za, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = r, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function hc(t) {
    var e = Gt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      ve(u, e.memoizedState) || (Vt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function cs(t, e, l) {
    var a = it, n = Gt(), u = ht;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !ve(
      (_t || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Vt = !0), n = n.queue, pc(ss.bind(null, a, n, t), [
      t
    ]), n.getSnapshot !== e || i || Qt !== null && Qt.memoizedState.tag & 1) {
      if (a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        os.bind(
          null,
          a,
          n,
          l,
          e
        ),
        null
      ), xt === null) throw Error(o(349));
      u || (Je & 127) !== 0 || fs(a, e, l);
    }
    return l;
  }
  function fs(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = it.updateQueue, e === null ? (e = pu(), it.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function os(t, e, l, a) {
    e.value = l, e.getSnapshot = a, rs(e) && ds(t);
  }
  function ss(t, e, l) {
    return l(function() {
      rs(e) && ds(t);
    });
  }
  function rs(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ve(t, l);
    } catch {
      return !0;
    }
  }
  function ds(t) {
    var e = wl(t, 2);
    e !== null && de(e, t, 2);
  }
  function vc(t) {
    var e = ne();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Wl) {
        fl(!0);
        try {
          l();
        } finally {
          fl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: We,
      lastRenderedState: t
    }, e;
  }
  function ms(t, e, l, a) {
    return t.baseState = l, yc(
      t,
      _t,
      typeof a == "function" ? a : We
    );
  }
  function qy(t, e, l, a, n) {
    if (Tu(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      S.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, ys(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function ys(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = S.T, i = {};
      S.T = i;
      try {
        var c = l(n, a), r = S.S;
        r !== null && r(i, c), hs(t, e, c);
      } catch (p) {
        gc(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), S.T = u;
      }
    } else
      try {
        u = l(n, a), hs(t, e, u);
      } catch (p) {
        gc(t, e, p);
      }
  }
  function hs(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        vs(t, e, a);
      },
      function(a) {
        return gc(t, e, a);
      }
    ) : vs(t, e, l);
  }
  function vs(t, e, l) {
    e.status = "fulfilled", e.value = l, gs(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, ys(t, l)));
  }
  function gc(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, gs(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function gs(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function ps(t, e) {
    return e;
  }
  function bs(t, e) {
    if (ht) {
      var l = xt.formState;
      if (l !== null) {
        t: {
          var a = it;
          if (ht) {
            if (Ct) {
              e: {
                for (var n = Ct, u = Ne; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = De(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Ct = De(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            ml(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ne(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ps,
      lastRenderedState: e
    }, l.queue = a, l = js.bind(
      null,
      it,
      a
    ), a.dispatch = l, a = vc(!1), u = Tc.bind(
      null,
      it,
      !1,
      a.queue
    ), a = ne(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = qy.bind(
      null,
      it,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Ss(t) {
    var e = Gt();
    return Es(e, _t, t);
  }
  function Es(t, e, l) {
    if (e = yc(
      t,
      e,
      ps
    )[0], t = Su(We)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = hn(e);
      } catch (i) {
        throw i === Ta ? su : i;
      }
    else a = e;
    e = Gt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (it.flags |= 2048, xa(
      9,
      { destroy: void 0 },
      By.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function By(t, e) {
    t.action = e;
  }
  function zs(t) {
    var e = Gt(), l = _t;
    if (l !== null)
      return Es(e, l, t);
    Gt(), e = e.memoizedState, l = Gt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function xa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = it.updateQueue, e === null && (e = pu(), it.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Ts() {
    return Gt().memoizedState;
  }
  function Eu(t, e, l, a) {
    var n = ne();
    it.flags |= t, n.memoizedState = xa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function zu(t, e, l, a) {
    var n = Gt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    _t !== null && a !== null && fc(a, _t.memoizedState.deps) ? n.memoizedState = xa(e, u, l, a) : (it.flags |= t, n.memoizedState = xa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function As(t, e) {
    Eu(8390656, 8, t, e);
  }
  function pc(t, e) {
    zu(2048, 8, t, e);
  }
  function Yy(t) {
    it.flags |= 4;
    var e = it.updateQueue;
    if (e === null)
      e = pu(), it.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function _s(t) {
    var e = Gt().memoizedState;
    return Yy({ ref: e, nextImpl: t }), function() {
      if ((bt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Os(t, e) {
    return zu(4, 2, t, e);
  }
  function Ms(t, e) {
    return zu(4, 4, t, e);
  }
  function xs(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Ns(t, e, l) {
    l = l != null ? l.concat([t]) : null, zu(4, 4, xs.bind(null, e, t), l);
  }
  function bc() {
  }
  function Cs(t, e) {
    var l = Gt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && fc(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Ds(t, e) {
    var l = Gt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && fc(e, a[1]))
      return a[0];
    if (a = t(), Wl) {
      fl(!0);
      try {
        t();
      } finally {
        fl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function Sc(t, e, l) {
    return l === void 0 || (Je & 1073741824) !== 0 && (mt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Ur(), it.lanes |= t, zl |= t, l);
  }
  function Us(t, e, l, a) {
    return ve(l, e) ? l : _a.current !== null ? (t = Sc(t, l, a), ve(t, e) || (Vt = !0), t) : (Je & 42) === 0 || (Je & 1073741824) !== 0 && (mt & 261930) === 0 ? (Vt = !0, t.memoizedState = l) : (t = Ur(), it.lanes |= t, zl |= t, e);
  }
  function Rs(t, e, l, a, n) {
    var u = H.p;
    H.p = u !== 0 && 8 > u ? u : 8;
    var i = S.T, c = {};
    S.T = c, Tc(t, !1, e, l);
    try {
      var r = n(), p = S.S;
      if (p !== null && p(c, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var O = Uy(
          r,
          a
        );
        vn(
          t,
          e,
          O,
          ze(t)
        );
      } else
        vn(
          t,
          e,
          a,
          ze(t)
        );
    } catch (N) {
      vn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: N },
        ze()
      );
    } finally {
      H.p = u, i !== null && c.types !== null && (i.types = c.types), S.T = i;
    }
  }
  function jy() {
  }
  function Ec(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Hs(t).queue;
    Rs(
      t,
      n,
      e,
      U,
      l === null ? jy : function() {
        return qs(t), l(a);
      }
    );
  }
  function Hs(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: U,
      baseState: U,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: We,
        lastRenderedState: U
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: We,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function qs(t) {
    var e = Hs(t);
    e.next === null && (e = t.alternate.memoizedState), vn(
      t,
      e.next.queue,
      {},
      ze()
    );
  }
  function zc() {
    return te(Rn);
  }
  function Bs() {
    return Gt().memoizedState;
  }
  function Ys() {
    return Gt().memoizedState;
  }
  function Gy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ze();
          t = vl(l);
          var a = gl(e, t, l);
          a !== null && (de(a, e, l), rn(a, e, l)), e = { cache: Fi() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function wy(t, e, l) {
    var a = ze();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Tu(t) ? Gs(e, l) : (l = wi(t, e, l, a), l !== null && (de(l, t, a), ws(l, e, a)));
  }
  function js(t, e, l) {
    var a = ze();
    vn(t, e, l, a);
  }
  function vn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Tu(t)) Gs(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, ve(c, i))
            return au(t, e, n, 0), xt === null && lu(), !1;
        } catch {
        }
      if (l = wi(t, e, n, a), l !== null)
        return de(l, t, a), ws(l, e, a), !0;
    }
    return !1;
  }
  function Tc(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: ef(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Tu(t)) {
      if (e) throw Error(o(479));
    } else
      e = wi(
        t,
        l,
        a,
        2
      ), e !== null && de(e, t, 2);
  }
  function Tu(t) {
    var e = t.alternate;
    return t === it || e !== null && e === it;
  }
  function Gs(t, e) {
    Oa = vu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ws(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Lf(t, l);
    }
  }
  var gn = {
    readContext: te,
    use: bu,
    useCallback: Bt,
    useContext: Bt,
    useEffect: Bt,
    useImperativeHandle: Bt,
    useLayoutEffect: Bt,
    useInsertionEffect: Bt,
    useMemo: Bt,
    useReducer: Bt,
    useRef: Bt,
    useState: Bt,
    useDebugValue: Bt,
    useDeferredValue: Bt,
    useTransition: Bt,
    useSyncExternalStore: Bt,
    useId: Bt,
    useHostTransitionStatus: Bt,
    useFormState: Bt,
    useActionState: Bt,
    useOptimistic: Bt,
    useMemoCache: Bt,
    useCacheRefresh: Bt
  };
  gn.useEffectEvent = Bt;
  var Xs = {
    readContext: te,
    use: bu,
    useCallback: function(t, e) {
      return ne().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: te,
    useEffect: As,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Eu(
        4194308,
        4,
        xs.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Eu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Eu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ne();
      e = e === void 0 ? null : e;
      var a = t();
      if (Wl) {
        fl(!0);
        try {
          t();
        } finally {
          fl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ne();
      if (l !== void 0) {
        var n = l(e);
        if (Wl) {
          fl(!0);
          try {
            l(e);
          } finally {
            fl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = wy.bind(
        null,
        it,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ne();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = vc(t);
      var e = t.queue, l = js.bind(null, it, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var l = ne();
      return Sc(l, t, e);
    },
    useTransition: function() {
      var t = vc(!1);
      return t = Rs.bind(
        null,
        it,
        t.queue,
        !0,
        !1
      ), ne().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = it, n = ne();
      if (ht) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), xt === null)
          throw Error(o(349));
        (mt & 127) !== 0 || fs(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, As(ss.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        os.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ne(), e = xt.identifierPrefix;
      if (ht) {
        var l = je, a = Ye;
        l = (a & ~(1 << 32 - he(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = gu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Ry++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: zc,
    useFormState: bs,
    useActionState: bs,
    useOptimistic: function(t) {
      var e = ne();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Tc.bind(
        null,
        it,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: mc,
    useCacheRefresh: function() {
      return ne().memoizedState = Gy.bind(
        null,
        it
      );
    },
    useEffectEvent: function(t) {
      var e = ne(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((bt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Ac = {
    readContext: te,
    use: bu,
    useCallback: Cs,
    useContext: te,
    useEffect: pc,
    useImperativeHandle: Ns,
    useInsertionEffect: Os,
    useLayoutEffect: Ms,
    useMemo: Ds,
    useReducer: Su,
    useRef: Ts,
    useState: function() {
      return Su(We);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var l = Gt();
      return Us(
        l,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Su(We)[0], e = Gt().memoizedState;
      return [
        typeof t == "boolean" ? t : hn(t),
        e
      ];
    },
    useSyncExternalStore: cs,
    useId: Bs,
    useHostTransitionStatus: zc,
    useFormState: Ss,
    useActionState: Ss,
    useOptimistic: function(t, e) {
      var l = Gt();
      return ms(l, _t, t, e);
    },
    useMemoCache: mc,
    useCacheRefresh: Ys
  };
  Ac.useEffectEvent = _s;
  var Qs = {
    readContext: te,
    use: bu,
    useCallback: Cs,
    useContext: te,
    useEffect: pc,
    useImperativeHandle: Ns,
    useInsertionEffect: Os,
    useLayoutEffect: Ms,
    useMemo: Ds,
    useReducer: hc,
    useRef: Ts,
    useState: function() {
      return hc(We);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var l = Gt();
      return _t === null ? Sc(l, t, e) : Us(
        l,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = hc(We)[0], e = Gt().memoizedState;
      return [
        typeof t == "boolean" ? t : hn(t),
        e
      ];
    },
    useSyncExternalStore: cs,
    useId: Bs,
    useHostTransitionStatus: zc,
    useFormState: zs,
    useActionState: zs,
    useOptimistic: function(t, e) {
      var l = Gt();
      return _t !== null ? ms(l, _t, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: mc,
    useCacheRefresh: Ys
  };
  Qs.useEffectEvent = _s;
  function _c(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : Y({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Oc = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = ze(), n = vl(a);
      n.payload = e, l != null && (n.callback = l), e = gl(t, n, a), e !== null && (de(e, t, a), rn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = ze(), n = vl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = gl(t, n, a), e !== null && (de(e, t, a), rn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = ze(), a = vl(l);
      a.tag = 2, e != null && (a.callback = e), e = gl(t, a, l), e !== null && (de(e, t, l), rn(e, t, l));
    }
  };
  function Vs(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !ln(l, a) || !ln(n, u) : !0;
  }
  function Ls(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Oc.enqueueReplaceState(e, e.state, null);
  }
  function $l(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = Y({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Zs(t) {
    eu(t);
  }
  function ks(t) {
    console.error(t);
  }
  function Ks(t) {
    eu(t);
  }
  function Au(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Js(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Mc(t, e, l) {
    return l = vl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Au(t, e);
    }, l;
  }
  function Ws(t) {
    return t = vl(t), t.tag = 3, t;
  }
  function $s(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        Js(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Js(e, l, a), typeof n != "function" && (Tl === null ? Tl = /* @__PURE__ */ new Set([this]) : Tl.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Xy(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && Sa(
        e,
        l,
        n,
        !0
      ), l = pe.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Ce === null ? Bu() : l.alternate === null && Yt === 0 && (Yt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ru ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Ic(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ru ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Ic(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return Ic(t, a, n), Bu(), !1;
    }
    if (ht)
      return e = pe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== ki && (t = Error(o(422), { cause: a }), un(Oe(t, l)))) : (a !== ki && (e = Error(o(423), {
        cause: a
      }), un(
        Oe(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Oe(a, l), n = Mc(
        t.stateNode,
        a,
        n
      ), ac(t, n), Yt !== 4 && (Yt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Oe(u, l), _n === null ? _n = [u] : _n.push(u), Yt !== 4 && (Yt = 2), e === null) return !0;
    a = Oe(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Mc(l.stateNode, a, t), ac(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Tl === null || !Tl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Ws(n), $s(
              n,
              t,
              l,
              a
            ), ac(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var xc = Error(o(461)), Vt = !1;
  function ee(t, e, l, a) {
    e.child = t === null ? ts(e, null, l, a) : Jl(
      e,
      t.child,
      l,
      a
    );
  }
  function Fs(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Ll(e), a = oc(
      t,
      e,
      l,
      i,
      u,
      n
    ), c = sc(), t !== null && !Vt ? (rc(t, e, n), $e(t, e, n)) : (ht && c && Li(e), e.flags |= 1, ee(t, e, a, n), e.child);
  }
  function Is(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Xi(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Ps(
        t,
        e,
        u,
        a,
        n
      )) : (t = uu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Bc(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ln, l(i, a) && t.ref === e.ref)
        return $e(t, e, n);
    }
    return e.flags |= 1, t = Le(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Ps(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (ln(u, a) && t.ref === e.ref)
        if (Vt = !1, e.pendingProps = a = u, Bc(t, n))
          (t.flags & 131072) !== 0 && (Vt = !0);
        else
          return e.lanes = t.lanes, $e(t, e, n);
    }
    return Nc(
      t,
      e,
      l,
      a,
      n
    );
  }
  function tr(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return er(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && ou(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? as(e, u) : uc(), ns(e);
      else
        return a = e.lanes = 536870912, er(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (ou(e, u.cachePool), as(e, u), bl(), e.memoizedState = null) : (t !== null && ou(e, null), uc(), bl());
    return ee(t, e, n, l), e.child;
  }
  function pn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function er(t, e, l, a, n) {
    var u = Pi();
    return u = u === null ? null : { parent: Xt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && ou(e, null), uc(), ns(e), t !== null && Sa(t, e, a, !0), e.childLanes = n, null;
  }
  function _u(t, e) {
    return e = Mu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function lr(t, e, l) {
    return Jl(e, t.child, null, l), t = _u(e, e.pendingProps), t.flags |= 2, be(e), e.memoizedState = null, t;
  }
  function Qy(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ht) {
        if (a.mode === "hidden")
          return t = _u(e, a), e.lanes = 536870912, pn(null, t);
        if (cc(e), (t = Ct) ? (t = yd(
          t,
          Ne
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: rl !== null ? { id: Ye, overflow: je } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(t), l.return = e, e.child = l, Pt = e, Ct = null)) : t = null, t === null) throw ml(e);
        return e.lanes = 536870912, null;
      }
      return _u(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (cc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = lr(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Vt || Sa(t, e, l, !1), n = (l & t.childLanes) !== 0, Vt || n) {
        if (a = xt, a !== null && (i = Zf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, wl(t, i), de(a, t, i), xc;
        Bu(), e = lr(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Ct = De(i.nextSibling), Pt = e, ht = !0, dl = null, Ne = !1, t !== null && Qo(e, t), e = _u(e, a), e.flags |= 4096;
      return e;
    }
    return t = Le(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ou(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Nc(t, e, l, a, n) {
    return Ll(e), l = oc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = sc(), t !== null && !Vt ? (rc(t, e, n), $e(t, e, n)) : (ht && a && Li(e), e.flags |= 1, ee(t, e, l, n), e.child);
  }
  function ar(t, e, l, a, n, u) {
    return Ll(e), e.updateQueue = null, l = is(
      e,
      a,
      l,
      n
    ), us(t), a = sc(), t !== null && !Vt ? (rc(t, e, u), $e(t, e, u)) : (ht && a && Li(e), e.flags |= 1, ee(t, e, l, u), e.child);
  }
  function nr(t, e, l, a, n) {
    if (Ll(e), e.stateNode === null) {
      var u = va, i = l.contextType;
      typeof i == "object" && i !== null && (u = te(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Oc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, ec(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? te(i) : va, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (_c(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Oc.enqueueReplaceState(u, u.state, null), mn(e, a, u, n), dn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, r = $l(l, c);
      u.props = r;
      var p = u.context, O = l.contextType;
      i = va, typeof O == "object" && O !== null && (i = te(O));
      var N = l.getDerivedStateFromProps;
      O = typeof N == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || p !== i) && Ls(
        e,
        u,
        a,
        i
      ), hl = !1;
      var b = e.memoizedState;
      u.state = b, mn(e, a, u, n), dn(), p = e.memoizedState, c || b !== p || hl ? (typeof N == "function" && (_c(
        e,
        l,
        N,
        a
      ), p = e.memoizedState), (r = hl || Vs(
        e,
        l,
        r,
        a,
        b,
        p,
        i
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, lc(t, e), i = e.memoizedProps, O = $l(l, i), u.props = O, N = e.pendingProps, b = u.context, p = l.contextType, r = va, typeof p == "object" && p !== null && (r = te(p)), c = l.getDerivedStateFromProps, (p = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== N || b !== r) && Ls(
        e,
        u,
        a,
        r
      ), hl = !1, b = e.memoizedState, u.state = b, mn(e, a, u, n), dn();
      var z = e.memoizedState;
      i !== N || b !== z || hl || t !== null && t.dependencies !== null && cu(t.dependencies) ? (typeof c == "function" && (_c(
        e,
        l,
        c,
        a
      ), z = e.memoizedState), (O = hl || Vs(
        e,
        l,
        O,
        a,
        b,
        z,
        r
      ) || t !== null && t.dependencies !== null && cu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, z, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        z,
        r
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = z), u.props = a, u.state = z, u.context = r, a = O) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Ou(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Jl(
      e,
      t.child,
      null,
      n
    ), e.child = Jl(
      e,
      null,
      l,
      n
    )) : ee(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = $e(
      t,
      e,
      n
    ), t;
  }
  function ur(t, e, l, a) {
    return Ql(), e.flags |= 256, ee(t, e, l, a), e.child;
  }
  var Cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Dc(t) {
    return { baseLanes: t, cachePool: Jo() };
  }
  function Uc(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ee), t;
  }
  function ir(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (jt.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ht) {
        if (n ? pl(e) : bl(), (t = Ct) ? (t = yd(
          t,
          Ne
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: rl !== null ? { id: Ye, overflow: je } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(t), l.return = e, e.child = l, Pt = e, Ct = null)) : t = null, t === null) throw ml(e);
        return hf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (bl(), n = e.mode, c = Mu(
        { mode: "hidden", children: c },
        n
      ), a = Xl(
        a,
        n,
        l,
        null
      ), c.return = e, a.return = e, c.sibling = a, e.child = c, a = e.child, a.memoizedState = Dc(l), a.childLanes = Uc(
        t,
        i,
        l
      ), e.memoizedState = Cc, pn(null, a)) : (pl(e), Rc(e, c));
    }
    var r = t.memoizedState;
    if (r !== null && (c = r.dehydrated, c !== null)) {
      if (u)
        e.flags & 256 ? (pl(e), e.flags &= -257, e = Hc(
          t,
          e,
          l
        )) : e.memoizedState !== null ? (bl(), e.child = t.child, e.flags |= 128, e = null) : (bl(), c = a.fallback, n = e.mode, a = Mu(
          { mode: "visible", children: a.children },
          n
        ), c = Xl(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = e, c.return = e, a.sibling = c, e.child = a, Jl(
          e,
          t.child,
          null,
          l
        ), a = e.child, a.memoizedState = Dc(l), a.childLanes = Uc(
          t,
          i,
          l
        ), e.memoizedState = Cc, e = pn(null, a));
      else if (pl(e), hf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var p = i.dgst;
        i = p, a = Error(o(419)), a.stack = "", a.digest = i, un({ value: a, source: null, stack: null }), e = Hc(
          t,
          e,
          l
        );
      } else if (Vt || Sa(t, e, l, !1), i = (l & t.childLanes) !== 0, Vt || i) {
        if (i = xt, i !== null && (a = Zf(i, l), a !== 0 && a !== r.retryLane))
          throw r.retryLane = a, wl(t, a), de(i, t, a), xc;
        yf(c) || Bu(), e = Hc(
          t,
          e,
          l
        );
      } else
        yf(c) ? (e.flags |= 192, e.child = t.child, e = null) : (t = r.treeContext, Ct = De(
          c.nextSibling
        ), Pt = e, ht = !0, dl = null, Ne = !1, t !== null && Qo(e, t), e = Rc(
          e,
          a.children
        ), e.flags |= 4096);
      return e;
    }
    return n ? (bl(), c = a.fallback, n = e.mode, r = t.child, p = r.sibling, a = Le(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 65011712, p !== null ? c = Le(
      p,
      c
    ) : (c = Xl(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = e, a.return = e, a.sibling = c, e.child = a, pn(null, a), a = e.child, c = t.child.memoizedState, c === null ? c = Dc(l) : (n = c.cachePool, n !== null ? (r = Xt._currentValue, n = n.parent !== r ? { parent: r, pool: r } : n) : n = Jo(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = Uc(
      t,
      i,
      l
    ), e.memoizedState = Cc, pn(t.child, a)) : (pl(e), l = t.child, t = l.sibling, l = Le(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Rc(t, e) {
    return e = Mu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Mu(t, e) {
    return t = ge(22, t, null, e), t.lanes = 0, t;
  }
  function Hc(t, e, l) {
    return Jl(e, t.child, null, l), t = Rc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function cr(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Wi(t.return, e, l);
  }
  function qc(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function fr(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = jt.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, D(jt, i), ee(t, e, a, l), a = ht ? nn : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && cr(t, l, e);
        else if (t.tag === 19)
          cr(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "forwards":
        for (l = e.child, n = null; l !== null; )
          t = l.alternate, t !== null && hu(t) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), qc(
          e,
          !1,
          n,
          l,
          u,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && hu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        qc(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        qc(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function $e(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), zl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Sa(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, l = Le(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Le(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Bc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && cu(t)));
  }
  function Vy(t, e, l) {
    switch (e.tag) {
      case 3:
        wt(e, e.stateNode.containerInfo), yl(e, Xt, t.memoizedState.cache), Ql();
        break;
      case 27:
      case 5:
        Be(e);
        break;
      case 4:
        wt(e, e.stateNode.containerInfo);
        break;
      case 10:
        yl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, cc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (pl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? ir(t, e, l) : (pl(e), t = $e(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        pl(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (a = (l & e.childLanes) !== 0, a || (Sa(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return fr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), D(jt, jt.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, tr(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        yl(e, Xt, t.memoizedState.cache);
    }
    return $e(t, e, l);
  }
  function or(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Vt = !0;
      else {
        if (!Bc(t, l) && (e.flags & 128) === 0)
          return Vt = !1, Vy(
            t,
            e,
            l
          );
        Vt = (t.flags & 131072) !== 0;
      }
    else
      Vt = !1, ht && (e.flags & 1048576) !== 0 && Xo(e, nn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = kl(e.elementType), e.type = t, typeof t == "function")
            Xi(t) ? (a = $l(t, a), e.tag = 1, e = nr(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Nc(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === Z) {
                e.tag = 11, e = Fs(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === $) {
                e.tag = 14, e = Is(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              }
            }
            throw e = Ft(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return Nc(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = $l(
          a,
          e.pendingProps
        ), nr(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (wt(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, lc(t, e), mn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, yl(e, Xt, a), a !== u.cache && $i(
            e,
            [Xt],
            l,
            !0
          ), dn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = ur(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Oe(
                Error(o(424)),
                e
              ), un(n), e = ur(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ct = De(t.firstChild), Pt = e, ht = !0, dl = null, Ne = !0, l = ts(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Ql(), a === n) {
              e = $e(
                t,
                e,
                l
              );
              break t;
            }
            ee(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ou(t, e), t === null ? (l = Sd(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ht || (l = e.type, t = e.pendingProps, a = Vu(
          tt.current
        ).createElement(l), a[It] = e, a[ie] = t, le(a, l, t), Kt(a), e.stateNode = a) : e.memoizedState = Sd(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Be(e), t === null && ht && (a = e.stateNode = gd(
          e.type,
          e.pendingProps,
          tt.current
        ), Pt = e, Ne = !0, n = Ct, Ml(e.type) ? (vf = n, Ct = De(a.firstChild)) : Ct = n), ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ou(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ht && ((n = a = Ct) && (a = bh(
          a,
          e.type,
          e.pendingProps,
          Ne
        ), a !== null ? (e.stateNode = a, Pt = e, Ct = De(a.firstChild), Ne = !1, n = !0) : n = !1), n || ml(e)), Be(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, rf(n, u) ? a = null : i !== null && rf(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = oc(
          t,
          e,
          Hy,
          null,
          null,
          l
        ), Rn._currentValue = n), Ou(t, e), ee(t, e, a, l), e.child;
      case 6:
        return t === null && ht && ((t = l = Ct) && (l = Sh(
          l,
          e.pendingProps,
          Ne
        ), l !== null ? (e.stateNode = l, Pt = e, Ct = null, t = !0) : t = !1), t || ml(e)), null;
      case 13:
        return ir(t, e, l);
      case 4:
        return wt(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Jl(
          e,
          null,
          a,
          l
        ) : ee(t, e, a, l), e.child;
      case 11:
        return Fs(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return ee(
          t,
          e,
          e.pendingProps,
          l
        ), e.child;
      case 8:
        return ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return a = e.pendingProps, yl(e, e.type, a.value), ee(t, e, a.children, l), e.child;
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Ll(e), n = te(n), a = a(n), e.flags |= 1, ee(t, e, a, l), e.child;
      case 14:
        return Is(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Ps(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return fr(t, e, l);
      case 31:
        return Qy(t, e, l);
      case 22:
        return tr(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Ll(e), a = te(Xt), t === null ? (n = Pi(), n === null && (n = xt, u = Fi(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, ec(e), yl(e, Xt, n)) : ((t.lanes & l) !== 0 && (lc(t, e), mn(e, null, null, l), dn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), yl(e, Xt, a)) : (a = u.cache, yl(e, Xt, a), a !== n.cache && $i(
          e,
          [Xt],
          l,
          !0
        ))), ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Fe(t) {
    t.flags |= 4;
  }
  function Yc(t, e, l, a, n) {
    if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Br()) t.flags |= 8192;
        else
          throw Kl = ru, tc;
    } else t.flags &= -16777217;
  }
  function sr(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !_d(e))
      if (Br()) t.flags |= 8192;
      else
        throw Kl = ru, tc;
  }
  function xu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Qf() : 536870912, t.lanes |= e, Ua |= e);
  }
  function bn(t, e) {
    if (!ht)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
          break;
        case "collapsed":
          l = t.tail;
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
      }
  }
  function Dt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Ly(t, e, l) {
    var a = e.pendingProps;
    switch (Zi(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Dt(e), null;
      case 1:
        return Dt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ke(Xt), Et(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (ba(e) ? Fe(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Ki())), Dt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Fe(e), u !== null ? (Dt(e), sr(e, u)) : (Dt(e), Yc(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Fe(e), Dt(e), sr(e, u)) : (Dt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Fe(e), Dt(e), Yc(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (il(e), l = tt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Fe(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Dt(e), null;
          }
          t = q.current, ba(e) ? Vo(e) : (t = gd(n, a, l), e.stateNode = t, Fe(e));
        }
        return Dt(e), null;
      case 5:
        if (il(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Fe(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Dt(e), null;
          }
          if (u = q.current, ba(e))
            Vo(e);
          else {
            var i = Vu(
              tt.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[It] = e, u[ie] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (le(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Fe(e);
          }
        }
        return Dt(e), Yc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Fe(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = tt.current, ba(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Pt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[It] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || id(t.nodeValue, l)), t || ml(e, !0);
          } else
            t = Vu(t).createTextNode(
              a
            ), t[It] = e, e.stateNode = t;
        }
        return Dt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = ba(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[It] = e;
            } else
              Ql(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Dt(e), t = !1;
          } else
            l = Ki(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (be(e), e) : (be(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Dt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = ba(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[It] = e;
            } else
              Ql(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Dt(e), n = !1;
          } else
            n = Ki(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (be(e), e) : (be(e), null);
        }
        return be(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), xu(e, e.updateQueue), Dt(e), null);
      case 4:
        return Et(), t === null && uf(e.stateNode.containerInfo), Dt(e), null;
      case 10:
        return Ke(e.type), Dt(e), null;
      case 19:
        if (T(jt), a = e.memoizedState, a === null) return Dt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) bn(a, !1);
          else {
            if (Yt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = hu(t), u !== null) {
                  for (e.flags |= 128, bn(a, !1), t = u.updateQueue, e.updateQueue = t, xu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    jo(l, t), l = l.sibling;
                  return D(
                    jt,
                    jt.current & 1 | 2
                  ), ht && Ze(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && me() > Ru && (e.flags |= 128, n = !0, bn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = hu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, xu(e, t), bn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !ht)
                return Dt(e), null;
            } else
              2 * me() - a.renderingStartTime > Ru && l !== 536870912 && (e.flags |= 128, n = !0, bn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = me(), t.sibling = null, l = jt.current, D(
          jt,
          n ? l & 1 | 2 : l & 1
        ), ht && Ze(e, a.treeForkCount), t) : (Dt(e), null);
      case 22:
      case 23:
        return be(e), ic(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Dt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Dt(e), l = e.updateQueue, l !== null && xu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && T(Zl), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Ke(Xt), Dt(e), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, e.tag));
  }
  function Zy(t, e) {
    switch (Zi(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Ke(Xt), Et(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return il(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (be(e), e.alternate === null)
            throw Error(o(340));
          Ql();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (be(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          Ql();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return T(jt), null;
      case 4:
        return Et(), null;
      case 10:
        return Ke(e.type), null;
      case 22:
      case 23:
        return be(e), ic(), t !== null && T(Zl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Ke(Xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function rr(t, e) {
    switch (Zi(e), e.tag) {
      case 3:
        Ke(Xt), Et();
        break;
      case 26:
      case 27:
      case 5:
        il(e);
        break;
      case 4:
        Et();
        break;
      case 31:
        e.memoizedState !== null && be(e);
        break;
      case 13:
        be(e);
        break;
      case 19:
        T(jt);
        break;
      case 10:
        Ke(e.type);
        break;
      case 22:
      case 23:
        be(e), ic(), t !== null && T(Zl);
        break;
      case 24:
        Ke(Xt);
    }
  }
  function Sn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      Tt(e, e.return, c);
    }
  }
  function Sl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = e;
              var r = l, p = c;
              try {
                p();
              } catch (O) {
                Tt(
                  n,
                  r,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (O) {
      Tt(e, e.return, O);
    }
  }
  function dr(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        ls(e, l);
      } catch (a) {
        Tt(t, t.return, a);
      }
    }
  }
  function mr(t, e, l) {
    l.props = $l(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Tt(t, e, a);
    }
  }
  function En(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (n) {
      Tt(t, e, n);
    }
  }
  function Ge(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Tt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Tt(t, e, n);
        }
      else l.current = null;
  }
  function yr(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function jc(t, e, l) {
    try {
      var a = t.stateNode;
      mh(a, t.type, l, e), a[ie] = e;
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function hr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ml(t.type) || t.tag === 4;
  }
  function Gc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || hr(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ml(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function wc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(t), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Qe));
    else if (a !== 4 && (a === 27 && Ml(t.type) && (l = t.stateNode, e = null), t = t.child, t !== null))
      for (wc(t, e, l), t = t.sibling; t !== null; )
        wc(t, e, l), t = t.sibling;
  }
  function Nu(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? l.insertBefore(t, e) : l.appendChild(t);
    else if (a !== 4 && (a === 27 && Ml(t.type) && (l = t.stateNode), t = t.child, t !== null))
      for (Nu(t, e, l), t = t.sibling; t !== null; )
        Nu(t, e, l), t = t.sibling;
  }
  function vr(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      le(e, a, l), e[It] = t, e[ie] = l;
    } catch (u) {
      Tt(t, t.return, u);
    }
  }
  var Ie = !1, Lt = !1, Xc = !1, gr = typeof WeakSet == "function" ? WeakSet : Set, Jt = null;
  function ky(t, e) {
    if (t = t.containerInfo, of = $u, t = No(t), Hi(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset, u = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break t;
            }
            var i = 0, c = -1, r = -1, p = 0, O = 0, N = t, b = null;
            e: for (; ; ) {
              for (var z; N !== l || n !== 0 && N.nodeType !== 3 || (c = i + n), N !== u || a !== 0 && N.nodeType !== 3 || (r = i + a), N.nodeType === 3 && (i += N.nodeValue.length), (z = N.firstChild) !== null; )
                b = N, N = z;
              for (; ; ) {
                if (N === t) break e;
                if (b === l && ++p === n && (c = i), b === u && ++O === a && (r = i), (z = N.nextSibling) !== null) break;
                N = b, b = N.parentNode;
              }
              N = z;
            }
            l = c === -1 || r === -1 ? null : { start: c, end: r };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (sf = { focusedElem: t, selectionRange: l }, $u = !1, Jt = e; Jt !== null; )
      if (e = Jt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null)
        t.return = e, Jt = t;
      else
        for (; Jt !== null; ) {
          switch (e = Jt, u = e.alternate, t = e.flags, e.tag) {
            case 0:
              if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
                for (l = 0; l < t.length; l++)
                  n = t[l], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                t = void 0, l = e, n = u.memoizedProps, u = u.memoizedState, a = l.stateNode;
                try {
                  var X = $l(
                    l.type,
                    n
                  );
                  t = a.getSnapshotBeforeUpdate(
                    X,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = t;
                } catch (P) {
                  Tt(
                    l,
                    l.return,
                    P
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = e.stateNode.containerInfo, l = t.nodeType, l === 9)
                  mf(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      mf(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(o(163));
          }
          if (t = e.sibling, t !== null) {
            t.return = e.return, Jt = t;
            break;
          }
          Jt = e.return;
        }
  }
  function pr(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        tl(t, l), a & 4 && Sn(5, l);
        break;
      case 1:
        if (tl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Tt(l, l.return, i);
            }
          else {
            var n = $l(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              Tt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && dr(l), a & 512 && En(l, l.return);
        break;
      case 3:
        if (tl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            ls(t, e);
          } catch (i) {
            Tt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && vr(l);
      case 26:
      case 5:
        tl(t, l), e === null && a & 4 && yr(l), a & 512 && En(l, l.return);
        break;
      case 12:
        tl(t, l);
        break;
      case 31:
        tl(t, l), a & 4 && Er(t, l);
        break;
      case 13:
        tl(t, l), a & 4 && zr(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = eh.bind(
          null,
          l
        ), Eh(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Ie, !a) {
          e = e !== null && e.memoizedState !== null || Lt, n = Ie;
          var u = Lt;
          Ie = a, (Lt = e) && !u ? el(
            t,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : tl(t, l), Ie = n, Lt = u;
        }
        break;
      case 30:
        break;
      default:
        tl(t, l);
    }
  }
  function br(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, br(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && gi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ut = null, fe = !1;
  function Pe(t, e, l) {
    for (l = l.child; l !== null; )
      Sr(t, e, l), l = l.sibling;
  }
  function Sr(t, e, l) {
    if (ye && typeof ye.onCommitFiberUnmount == "function")
      try {
        ye.onCommitFiberUnmount(La, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Lt || Ge(l, e), Pe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Lt || Ge(l, e);
        var a = Ut, n = fe;
        Ml(l.type) && (Ut = l.stateNode, fe = !1), Pe(
          t,
          e,
          l
        ), Cn(l.stateNode), Ut = a, fe = n;
        break;
      case 5:
        Lt || Ge(l, e);
      case 6:
        if (a = Ut, n = fe, Ut = null, Pe(
          t,
          e,
          l
        ), Ut = a, fe = n, Ut !== null)
          if (fe)
            try {
              (Ut.nodeType === 9 ? Ut.body : Ut.nodeName === "HTML" ? Ut.ownerDocument.body : Ut).removeChild(l.stateNode);
            } catch (u) {
              Tt(
                l,
                e,
                u
              );
            }
          else
            try {
              Ut.removeChild(l.stateNode);
            } catch (u) {
              Tt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Ut !== null && (fe ? (t = Ut, dd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), wa(t)) : dd(Ut, l.stateNode));
        break;
      case 4:
        a = Ut, n = fe, Ut = l.stateNode.containerInfo, fe = !0, Pe(
          t,
          e,
          l
        ), Ut = a, fe = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sl(2, l, e), Lt || Sl(4, l, e), Pe(
          t,
          e,
          l
        );
        break;
      case 1:
        Lt || (Ge(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && mr(
          l,
          e,
          a
        )), Pe(
          t,
          e,
          l
        );
        break;
      case 21:
        Pe(
          t,
          e,
          l
        );
        break;
      case 22:
        Lt = (a = Lt) || l.memoizedState !== null, Pe(
          t,
          e,
          l
        ), Lt = a;
        break;
      default:
        Pe(
          t,
          e,
          l
        );
    }
  }
  function Er(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        wa(t);
      } catch (l) {
        Tt(e, e.return, l);
      }
    }
  }
  function zr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        wa(t);
      } catch (l) {
        Tt(e, e.return, l);
      }
  }
  function Ky(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new gr()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new gr()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Cu(t, e) {
    var l = Ky(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = lh.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function oe(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = t, i = e, c = i;
        t: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Ml(c.type)) {
                Ut = c.stateNode, fe = !1;
                break t;
              }
              break;
            case 5:
              Ut = c.stateNode, fe = !1;
              break t;
            case 3:
            case 4:
              Ut = c.stateNode.containerInfo, fe = !0;
              break t;
          }
          c = c.return;
        }
        if (Ut === null) throw Error(o(160));
        Sr(u, i, n), Ut = null, fe = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Tr(e, t), e = e.sibling;
  }
  var He = null;
  function Tr(t, e) {
    var l = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        oe(e, t), se(t), a & 4 && (Sl(3, t, t.return), Sn(3, t), Sl(5, t, t.return));
        break;
      case 1:
        oe(e, t), se(t), a & 512 && (Lt || l === null || Ge(l, l.return)), a & 64 && Ie && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = He;
        if (oe(e, t), se(t), a & 512 && (Lt || l === null || Ge(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  a = t.type, l = t.memoizedProps, n = n.ownerDocument || n;
                  e: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[Ka] || u[It] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), le(u, a, l), u[It] = t, Kt(u), a = u;
                      break t;
                    case "link":
                      var i = Td(
                        "link",
                        "href",
                        n
                      ).get(a + (l.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (u = i[c], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            i.splice(c, 1);
                            break e;
                          }
                      }
                      u = n.createElement(a), le(u, a, l), n.head.appendChild(u);
                      break;
                    case "meta":
                      if (i = Td(
                        "meta",
                        "content",
                        n
                      ).get(a + (l.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (u = i[c], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            i.splice(c, 1);
                            break e;
                          }
                      }
                      u = n.createElement(a), le(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[It] = t, Kt(u), a = u;
                }
                t.stateNode = a;
              } else
                Ad(
                  n,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = zd(
                n,
                a,
                t.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? Ad(
              n,
              t.type,
              t.stateNode
            ) : zd(
              n,
              a,
              t.memoizedProps
            )) : a === null && t.stateNode !== null && jc(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        oe(e, t), se(t), a & 512 && (Lt || l === null || Ge(l, l.return)), l !== null && a & 4 && jc(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (oe(e, t), se(t), a & 512 && (Lt || l === null || Ge(l, l.return)), t.flags & 32) {
          n = t.stateNode;
          try {
            oa(n, "");
          } catch (X) {
            Tt(t, t.return, X);
          }
        }
        a & 4 && t.stateNode != null && (n = t.memoizedProps, jc(
          t,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Xc = !0);
        break;
      case 6:
        if (oe(e, t), se(t), a & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          a = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = a;
          } catch (X) {
            Tt(t, t.return, X);
          }
        }
        break;
      case 3:
        if (ku = null, n = He, He = Lu(e.containerInfo), oe(e, t), He = n, se(t), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            wa(e.containerInfo);
          } catch (X) {
            Tt(t, t.return, X);
          }
        Xc && (Xc = !1, Ar(t));
        break;
      case 4:
        a = He, He = Lu(
          t.stateNode.containerInfo
        ), oe(e, t), se(t), He = a;
        break;
      case 12:
        oe(e, t), se(t);
        break;
      case 31:
        oe(e, t), se(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Cu(t, a)));
        break;
      case 13:
        oe(e, t), se(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Uu = me()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Cu(t, a)));
        break;
      case 22:
        n = t.memoizedState !== null;
        var r = l !== null && l.memoizedState !== null, p = Ie, O = Lt;
        if (Ie = p || n, Lt = O || r, oe(e, t), Lt = O, Ie = p, se(t), a & 8192)
          t: for (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (l === null || r || Ie || Lt || Fl(t)), l = null, e = t; ; ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                r = l = e;
                try {
                  if (u = r.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = r.stateNode;
                    var N = r.memoizedProps.style, b = N != null && N.hasOwnProperty("display") ? N.display : null;
                    c.style.display = b == null || typeof b == "boolean" ? "" : ("" + b).trim();
                  }
                } catch (X) {
                  Tt(r, r.return, X);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                r = e;
                try {
                  r.stateNode.nodeValue = n ? "" : r.memoizedProps;
                } catch (X) {
                  Tt(r, r.return, X);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                r = e;
                try {
                  var z = r.stateNode;
                  n ? md(z, !0) : md(r.stateNode, !1);
                } catch (X) {
                  Tt(r, r.return, X);
                }
              }
            } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
              e.child.return = e, e = e.child;
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              l === e && (l = null), e = e.return;
            }
            l === e && (l = null), e.sibling.return = e.return, e = e.sibling;
          }
        a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Cu(t, l))));
        break;
      case 19:
        oe(e, t), se(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Cu(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        oe(e, t), se(t);
    }
  }
  function se(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (hr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = Gc(t);
            Nu(t, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (oa(i, ""), l.flags &= -33);
            var c = Gc(t);
            Nu(t, c, i);
            break;
          case 3:
          case 4:
            var r = l.stateNode.containerInfo, p = Gc(t);
            wc(
              t,
              p,
              r
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (O) {
        Tt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Ar(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Ar(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
      }
  }
  function tl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        pr(t, e.alternate, e), e = e.sibling;
  }
  function Fl(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Sl(4, e, e.return), Fl(e);
          break;
        case 1:
          Ge(e, e.return);
          var l = e.stateNode;
          typeof l.componentWillUnmount == "function" && mr(
            e,
            e.return,
            l
          ), Fl(e);
          break;
        case 27:
          Cn(e.stateNode);
        case 26:
        case 5:
          Ge(e, e.return), Fl(e);
          break;
        case 22:
          e.memoizedState === null && Fl(e);
          break;
        case 30:
          Fl(e);
          break;
        default:
          Fl(e);
      }
      t = t.sibling;
    }
  }
  function el(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          el(
            n,
            u,
            l
          ), Sn(4, u);
          break;
        case 1:
          if (el(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (p) {
              Tt(a, a.return, p);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var r = n.shared.hiddenCallbacks;
              if (r !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < r.length; n++)
                  es(r[n], c);
            } catch (p) {
              Tt(a, a.return, p);
            }
          }
          l && i & 64 && dr(u), En(u, u.return);
          break;
        case 27:
          vr(u);
        case 26:
        case 5:
          el(
            n,
            u,
            l
          ), l && a === null && i & 4 && yr(u), En(u, u.return);
          break;
        case 12:
          el(
            n,
            u,
            l
          );
          break;
        case 31:
          el(
            n,
            u,
            l
          ), l && i & 4 && Er(n, u);
          break;
        case 13:
          el(
            n,
            u,
            l
          ), l && i & 4 && zr(n, u);
          break;
        case 22:
          u.memoizedState === null && el(
            n,
            u,
            l
          ), En(u, u.return);
          break;
        case 30:
          break;
        default:
          el(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Qc(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && cn(l));
  }
  function Vc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && cn(t));
  }
  function qe(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        _r(
          t,
          e,
          l,
          a
        ), e = e.sibling;
  }
  function _r(t, e, l, a) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        qe(
          t,
          e,
          l,
          a
        ), n & 2048 && Sn(9, e);
        break;
      case 1:
        qe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        qe(
          t,
          e,
          l,
          a
        ), n & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && cn(t)));
        break;
      case 12:
        if (n & 2048) {
          qe(
            t,
            e,
            l,
            a
          ), t = e.stateNode;
          try {
            var u = e.memoizedProps, i = u.id, c = u.onPostCommit;
            typeof c == "function" && c(
              i,
              e.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (r) {
            Tt(e, e.return, r);
          }
        } else
          qe(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        qe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        qe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, i = e.alternate, e.memoizedState !== null ? u._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : zn(t, e) : u._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : (u._visibility |= 2, Na(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && Qc(i, e);
        break;
      case 24:
        qe(
          t,
          e,
          l,
          a
        ), n & 2048 && Vc(e.alternate, e);
        break;
      default:
        qe(
          t,
          e,
          l,
          a
        );
    }
  }
  function Na(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, c = l, r = a, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Na(
            u,
            i,
            c,
            r,
            n
          ), Sn(8, i);
          break;
        case 23:
          break;
        case 22:
          var O = i.stateNode;
          i.memoizedState !== null ? O._visibility & 2 ? Na(
            u,
            i,
            c,
            r,
            n
          ) : zn(
            u,
            i
          ) : (O._visibility |= 2, Na(
            u,
            i,
            c,
            r,
            n
          )), n && p & 2048 && Qc(
            i.alternate,
            i
          );
          break;
        case 24:
          Na(
            u,
            i,
            c,
            r,
            n
          ), n && p & 2048 && Vc(i.alternate, i);
          break;
        default:
          Na(
            u,
            i,
            c,
            r,
            n
          );
      }
      e = e.sibling;
    }
  }
  function zn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            zn(l, a), n & 2048 && Qc(
              a.alternate,
              a
            );
            break;
          case 24:
            zn(l, a), n & 2048 && Vc(a.alternate, a);
            break;
          default:
            zn(l, a);
        }
        e = e.sibling;
      }
  }
  var Tn = 8192;
  function Ca(t, e, l) {
    if (t.subtreeFlags & Tn)
      for (t = t.child; t !== null; )
        Or(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Or(t, e, l) {
    switch (t.tag) {
      case 26:
        Ca(
          t,
          e,
          l
        ), t.flags & Tn && t.memoizedState !== null && Rh(
          l,
          He,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Ca(
          t,
          e,
          l
        );
        break;
      case 3:
      case 4:
        var a = He;
        He = Lu(t.stateNode.containerInfo), Ca(
          t,
          e,
          l
        ), He = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Tn, Tn = 16777216, Ca(
          t,
          e,
          l
        ), Tn = a) : Ca(
          t,
          e,
          l
        ));
        break;
      default:
        Ca(
          t,
          e,
          l
        );
    }
  }
  function Mr(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function An(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Jt = a, Nr(
            a,
            t
          );
        }
      Mr(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        xr(t), t = t.sibling;
  }
  function xr(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        An(t), t.flags & 2048 && Sl(9, t, t.return);
        break;
      case 3:
        An(t);
        break;
      case 12:
        An(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Du(t)) : An(t);
        break;
      default:
        An(t);
    }
  }
  function Du(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Jt = a, Nr(
            a,
            t
          );
        }
      Mr(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Sl(8, e, e.return), Du(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Du(e));
          break;
        default:
          Du(e);
      }
      t = t.sibling;
    }
  }
  function Nr(t, e) {
    for (; Jt !== null; ) {
      var l = Jt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Sl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          cn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Jt = a;
      else
        t: for (l = t; Jt !== null; ) {
          a = Jt;
          var n = a.sibling, u = a.return;
          if (br(a), a === l) {
            Jt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Jt = n;
            break t;
          }
          Jt = u;
        }
    }
  }
  var Jy = {
    getCacheForType: function(t) {
      var e = te(Xt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return te(Xt).controller.signal;
    }
  }, Wy = typeof WeakMap == "function" ? WeakMap : Map, bt = 0, xt = null, rt = null, mt = 0, zt = 0, Se = null, El = !1, Da = !1, Lc = !1, ll = 0, Yt = 0, zl = 0, Il = 0, Zc = 0, Ee = 0, Ua = 0, _n = null, re = null, kc = !1, Uu = 0, Cr = 0, Ru = 1 / 0, Hu = null, Tl = null, Zt = 0, Al = null, Ra = null, al = 0, Kc = 0, Jc = null, Dr = null, On = 0, Wc = null;
  function ze() {
    return (bt & 2) !== 0 && mt !== 0 ? mt & -mt : S.T !== null ? ef() : kf();
  }
  function Ur() {
    if (Ee === 0)
      if ((mt & 536870912) === 0 || ht) {
        var t = Qn;
        Qn <<= 1, (Qn & 3932160) === 0 && (Qn = 262144), Ee = t;
      } else Ee = 536870912;
    return t = pe.current, t !== null && (t.flags |= 32), Ee;
  }
  function de(t, e, l) {
    (t === xt && (zt === 2 || zt === 9) || t.cancelPendingCommit !== null) && (Ha(t, 0), _l(
      t,
      mt,
      Ee,
      !1
    )), ka(t, l), ((bt & 2) === 0 || t !== xt) && (t === xt && ((bt & 2) === 0 && (Il |= l), Yt === 4 && _l(
      t,
      mt,
      Ee,
      !1
    )), we(t));
  }
  function Rr(t, e, l) {
    if ((bt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Za(t, e), n = a ? Iy(t, e) : Fc(t, e, !0), u = a;
    do {
      if (n === 0) {
        Da && !a && _l(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !$y(l)) {
          n = Fc(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var c = t;
              n = _n;
              var r = c.current.memoizedState.isDehydrated;
              if (r && (Ha(c, i).flags |= 256), i = Fc(
                c,
                i,
                !1
              ), i !== 2) {
                if (Lc && !r) {
                  c.errorRecoveryDisabledLanes |= u, Il |= u, n = 4;
                  break t;
                }
                u = re, re = n, u !== null && (re === null ? re = u : re.push.apply(
                  re,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ha(t, 0), _l(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              _l(
                a,
                e,
                Ee,
                !El
              );
              break t;
            case 2:
              re = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = Uu + 300 - me(), 10 < n)) {
            if (_l(
              a,
              e,
              Ee,
              !El
            ), Ln(a, 0, !0) !== 0) break t;
            al = e, a.timeoutHandle = sd(
              Hr.bind(
                null,
                a,
                l,
                re,
                Hu,
                kc,
                e,
                Ee,
                Il,
                Ua,
                El,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          Hr(
            a,
            l,
            re,
            Hu,
            kc,
            e,
            Ee,
            Il,
            Ua,
            El,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    we(t);
  }
  function Hr(t, e, l, a, n, u, i, c, r, p, O, N, b, z) {
    if (t.timeoutHandle = -1, N = e.subtreeFlags, N & 8192 || (N & 16785408) === 16785408) {
      N = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Qe
      }, Or(
        e,
        u,
        N
      );
      var X = (u & 62914560) === u ? Uu - me() : (u & 4194048) === u ? Cr - me() : 0;
      if (X = Hh(
        N,
        X
      ), X !== null) {
        al = u, t.cancelPendingCommit = X(
          Qr.bind(
            null,
            t,
            e,
            u,
            l,
            a,
            n,
            i,
            c,
            r,
            O,
            N,
            null,
            b,
            z
          )
        ), _l(t, u, i, !p);
        return;
      }
    }
    Qr(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      c,
      r
    );
  }
  function $y(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!ve(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function _l(t, e, l, a) {
    e &= ~Zc, e &= ~Il, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - he(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Vf(t, l, e);
  }
  function qu() {
    return (bt & 6) === 0 ? (Mn(0), !1) : !0;
  }
  function $c() {
    if (rt !== null) {
      if (zt === 0)
        var t = rt.return;
      else
        t = rt, ke = Vl = null, dc(t), Aa = null, on = 0, t = rt;
      for (; t !== null; )
        rr(t.alternate, t), t = t.return;
      rt = null;
    }
  }
  function Ha(t, e) {
    var l = t.timeoutHandle;
    l !== -1 && (t.timeoutHandle = -1, vh(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), al = 0, $c(), xt = t, rt = l = Le(t.current, null), mt = e, zt = 0, Se = null, El = !1, Da = Za(t, e), Lc = !1, Ua = Ee = Zc = Il = zl = Yt = 0, re = _n = null, kc = !1, (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var n = 31 - he(a), u = 1 << n;
        e |= t[n], a &= ~u;
      }
    return ll = e, lu(), l;
  }
  function qr(t, e) {
    it = null, S.H = gn, e === Ta || e === su ? (e = Fo(), zt = 3) : e === tc ? (e = Fo(), zt = 4) : zt = e === xc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Se = e, rt === null && (Yt = 1, Au(
      t,
      Oe(e, t.current)
    ));
  }
  function Br() {
    var t = pe.current;
    return t === null ? !0 : (mt & 4194048) === mt ? Ce === null : (mt & 62914560) === mt || (mt & 536870912) !== 0 ? t === Ce : !1;
  }
  function Yr() {
    var t = S.H;
    return S.H = gn, t === null ? gn : t;
  }
  function jr() {
    var t = S.A;
    return S.A = Jy, t;
  }
  function Bu() {
    Yt = 4, El || (mt & 4194048) !== mt && pe.current !== null || (Da = !0), (zl & 134217727) === 0 && (Il & 134217727) === 0 || xt === null || _l(
      xt,
      mt,
      Ee,
      !1
    );
  }
  function Fc(t, e, l) {
    var a = bt;
    bt |= 2;
    var n = Yr(), u = jr();
    (xt !== t || mt !== e) && (Hu = null, Ha(t, e)), e = !1;
    var i = Yt;
    t: do
      try {
        if (zt !== 0 && rt !== null) {
          var c = rt, r = Se;
          switch (zt) {
            case 8:
              $c(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              pe.current === null && (e = !0);
              var p = zt;
              if (zt = 0, Se = null, qa(t, c, r, p), l && Da) {
                i = 0;
                break t;
              }
              break;
            default:
              p = zt, zt = 0, Se = null, qa(t, c, r, p);
          }
        }
        Fy(), i = Yt;
        break;
      } catch (O) {
        qr(t, O);
      }
    while (!0);
    return e && t.shellSuspendCounter++, ke = Vl = null, bt = a, S.H = n, S.A = u, rt === null && (xt = null, mt = 0, lu()), i;
  }
  function Fy() {
    for (; rt !== null; ) Gr(rt);
  }
  function Iy(t, e) {
    var l = bt;
    bt |= 2;
    var a = Yr(), n = jr();
    xt !== t || mt !== e ? (Hu = null, Ru = me() + 500, Ha(t, e)) : Da = Za(
      t,
      e
    );
    t: do
      try {
        if (zt !== 0 && rt !== null) {
          e = rt;
          var u = Se;
          e: switch (zt) {
            case 1:
              zt = 0, Se = null, qa(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Wo(u)) {
                zt = 0, Se = null, wr(e);
                break;
              }
              e = function() {
                zt !== 2 && zt !== 9 || xt !== t || (zt = 7), we(t);
              }, u.then(e, e);
              break t;
            case 3:
              zt = 7;
              break t;
            case 4:
              zt = 5;
              break t;
            case 7:
              Wo(u) ? (zt = 0, Se = null, wr(e)) : (zt = 0, Se = null, qa(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (rt.tag) {
                case 26:
                  i = rt.memoizedState;
                case 5:
                case 27:
                  var c = rt;
                  if (i ? _d(i) : c.stateNode.complete) {
                    zt = 0, Se = null;
                    var r = c.sibling;
                    if (r !== null) rt = r;
                    else {
                      var p = c.return;
                      p !== null ? (rt = p, Yu(p)) : rt = null;
                    }
                    break e;
                  }
              }
              zt = 0, Se = null, qa(t, e, u, 5);
              break;
            case 6:
              zt = 0, Se = null, qa(t, e, u, 6);
              break;
            case 8:
              $c(), Yt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Py();
        break;
      } catch (O) {
        qr(t, O);
      }
    while (!0);
    return ke = Vl = null, S.H = a, S.A = n, bt = l, rt !== null ? 0 : (xt = null, mt = 0, lu(), Yt);
  }
  function Py() {
    for (; rt !== null && !zm(); )
      Gr(rt);
  }
  function Gr(t) {
    var e = or(t.alternate, t, ll);
    t.memoizedProps = t.pendingProps, e === null ? Yu(t) : rt = e;
  }
  function wr(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = ar(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          mt
        );
        break;
      case 11:
        e = ar(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          mt
        );
        break;
      case 5:
        dc(e);
      default:
        rr(l, e), e = rt = jo(e, ll), e = or(l, e, ll);
    }
    t.memoizedProps = t.pendingProps, e === null ? Yu(t) : rt = e;
  }
  function qa(t, e, l, a) {
    ke = Vl = null, dc(e), Aa = null, on = 0;
    var n = e.return;
    try {
      if (Xy(
        t,
        n,
        e,
        l,
        mt
      )) {
        Yt = 1, Au(
          t,
          Oe(l, t.current)
        ), rt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw rt = n, u;
      Yt = 1, Au(
        t,
        Oe(l, t.current)
      ), rt = null;
      return;
    }
    e.flags & 32768 ? (ht || a === 1 ? t = !0 : Da || (mt & 536870912) !== 0 ? t = !1 : (El = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = pe.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Xr(e, t)) : Yu(e);
  }
  function Yu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Xr(
          e,
          El
        );
        return;
      }
      t = e.return;
      var l = Ly(
        e.alternate,
        e,
        ll
      );
      if (l !== null) {
        rt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        rt = e;
        return;
      }
      rt = e = t;
    } while (e !== null);
    Yt === 0 && (Yt = 5);
  }
  function Xr(t, e) {
    do {
      var l = Zy(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, rt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        rt = t;
        return;
      }
      rt = t = l;
    } while (t !== null);
    Yt = 6, rt = null;
  }
  function Qr(t, e, l, a, n, u, i, c, r) {
    t.cancelPendingCommit = null;
    do
      ju();
    while (Zt !== 0);
    if ((bt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      if (u = e.lanes | e.childLanes, u |= Gi, Um(
        t,
        l,
        u,
        i,
        c,
        r
      ), t === xt && (rt = xt = null, mt = 0), Ra = e, Al = t, al = l, Kc = u, Jc = n, Dr = a, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ah(wn, function() {
        return Kr(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
        a = S.T, S.T = null, n = H.p, H.p = 2, i = bt, bt |= 4;
        try {
          ky(t, e, l);
        } finally {
          bt = i, H.p = n, S.T = a;
        }
      }
      Zt = 1, Vr(), Lr(), Zr();
    }
  }
  function Vr() {
    if (Zt === 1) {
      Zt = 0;
      var t = Al, e = Ra, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = S.T, S.T = null;
        var a = H.p;
        H.p = 2;
        var n = bt;
        bt |= 4;
        try {
          Tr(e, t);
          var u = sf, i = No(t.containerInfo), c = u.focusedElem, r = u.selectionRange;
          if (i !== c && c && c.ownerDocument && xo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (r !== null && Hi(c)) {
              var p = r.start, O = r.end;
              if (O === void 0 && (O = p), "selectionStart" in c)
                c.selectionStart = p, c.selectionEnd = Math.min(
                  O,
                  c.value.length
                );
              else {
                var N = c.ownerDocument || document, b = N && N.defaultView || window;
                if (b.getSelection) {
                  var z = b.getSelection(), X = c.textContent.length, P = Math.min(r.start, X), Mt = r.end === void 0 ? P : Math.min(r.end, X);
                  !z.extend && P > Mt && (i = Mt, Mt = P, P = i);
                  var h = Mo(
                    c,
                    P
                  ), d = Mo(
                    c,
                    Mt
                  );
                  if (h && d && (z.rangeCount !== 1 || z.anchorNode !== h.node || z.anchorOffset !== h.offset || z.focusNode !== d.node || z.focusOffset !== d.offset)) {
                    var v = N.createRange();
                    v.setStart(h.node, h.offset), z.removeAllRanges(), P > Mt ? (z.addRange(v), z.extend(d.node, d.offset)) : (v.setEnd(d.node, d.offset), z.addRange(v));
                  }
                }
              }
            }
            for (N = [], z = c; z = z.parentNode; )
              z.nodeType === 1 && N.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < N.length; c++) {
              var x = N[c];
              x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
            }
          }
          $u = !!of, sf = of = null;
        } finally {
          bt = n, H.p = a, S.T = l;
        }
      }
      t.current = e, Zt = 2;
    }
  }
  function Lr() {
    if (Zt === 2) {
      Zt = 0;
      var t = Al, e = Ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = S.T, S.T = null;
        var a = H.p;
        H.p = 2;
        var n = bt;
        bt |= 4;
        try {
          pr(t, e.alternate, e);
        } finally {
          bt = n, H.p = a, S.T = l;
        }
      }
      Zt = 3;
    }
  }
  function Zr() {
    if (Zt === 4 || Zt === 3) {
      Zt = 0, Tm();
      var t = Al, e = Ra, l = al, a = Dr;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Zt = 5 : (Zt = 0, Ra = Al = null, kr(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (n === 0 && (Tl = null), hi(l), e = e.stateNode, ye && typeof ye.onCommitFiberRoot == "function")
        try {
          ye.onCommitFiberRoot(
            La,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = S.T, n = H.p, H.p = 2, S.T = null;
        try {
          for (var u = t.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          S.T = e, H.p = n;
        }
      }
      (al & 3) !== 0 && ju(), we(t), n = t.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? t === Wc ? On++ : (On = 0, Wc = t) : On = 0, Mn(0);
    }
  }
  function kr(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, cn(e)));
  }
  function ju() {
    return Vr(), Lr(), Zr(), Kr();
  }
  function Kr() {
    if (Zt !== 5) return !1;
    var t = Al, e = Kc;
    Kc = 0;
    var l = hi(al), a = S.T, n = H.p;
    try {
      H.p = 32 > l ? 32 : l, S.T = null, l = Jc, Jc = null;
      var u = Al, i = al;
      if (Zt = 0, Ra = Al = null, al = 0, (bt & 6) !== 0) throw Error(o(331));
      var c = bt;
      if (bt |= 4, xr(u.current), _r(
        u,
        u.current,
        i,
        l
      ), bt = c, Mn(0, !1), ye && typeof ye.onPostCommitFiberRoot == "function")
        try {
          ye.onPostCommitFiberRoot(La, u);
        } catch {
        }
      return !0;
    } finally {
      H.p = n, S.T = a, kr(t, e);
    }
  }
  function Jr(t, e, l) {
    e = Oe(l, e), e = Mc(t.stateNode, e, 2), t = gl(t, e, 2), t !== null && (ka(t, 2), we(t));
  }
  function Tt(t, e, l) {
    if (t.tag === 3)
      Jr(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Jr(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Tl === null || !Tl.has(a))) {
            t = Oe(l, t), l = Ws(2), a = gl(e, l, 2), a !== null && ($s(
              l,
              a,
              e,
              t
            ), ka(a, 2), we(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Ic(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Wy();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Lc = !0, n.add(l), t = th.bind(null, t, e, l), e.then(t, t));
  }
  function th(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, xt === t && (mt & l) === l && (Yt === 4 || Yt === 3 && (mt & 62914560) === mt && 300 > me() - Uu ? (bt & 2) === 0 && Ha(t, 0) : Zc |= l, Ua === mt && (Ua = 0)), we(t);
  }
  function Wr(t, e) {
    e === 0 && (e = Qf()), t = wl(t, e), t !== null && (ka(t, e), we(t));
  }
  function eh(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Wr(t, l);
  }
  function lh(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(e), Wr(t, l);
  }
  function ah(t, e) {
    return ri(t, e);
  }
  var Gu = null, Ba = null, Pc = !1, wu = !1, tf = !1, Ol = 0;
  function we(t) {
    t !== Ba && t.next === null && (Ba === null ? Gu = Ba = t : Ba = Ba.next = t), wu = !0, Pc || (Pc = !0, uh());
  }
  function Mn(t, e) {
    if (!tf && wu) {
      tf = !0;
      do
        for (var l = !1, a = Gu; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - he(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Pr(a, u));
          } else
            u = mt, u = Ln(
              a,
              a === xt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Za(a, u) || (l = !0, Pr(a, u));
          a = a.next;
        }
      while (l);
      tf = !1;
    }
  }
  function nh() {
    $r();
  }
  function $r() {
    wu = Pc = !1;
    var t = 0;
    Ol !== 0 && hh() && (t = Ol);
    for (var e = me(), l = null, a = Gu; a !== null; ) {
      var n = a.next, u = Fr(a, e);
      u === 0 ? (a.next = null, l === null ? Gu = n : l.next = n, n === null && (Ba = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (wu = !0)), a = n;
    }
    Zt !== 0 && Zt !== 5 || Mn(t), Ol !== 0 && (Ol = 0);
  }
  function Fr(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - he(u), c = 1 << i, r = n[i];
      r === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Dm(c, e)) : r <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = xt, l = mt, l = Ln(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (zt === 2 || zt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && di(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Za(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && di(a), hi(l)) {
        case 2:
        case 8:
          l = wf;
          break;
        case 32:
          l = wn;
          break;
        case 268435456:
          l = Xf;
          break;
        default:
          l = wn;
      }
      return a = Ir.bind(null, t), l = ri(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && di(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Ir(t, e) {
    if (Zt !== 0 && Zt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (ju() && t.callbackNode !== l)
      return null;
    var a = mt;
    return a = Ln(
      t,
      t === xt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Rr(t, a, e), Fr(t, me()), t.callbackNode != null && t.callbackNode === l ? Ir.bind(null, t) : null);
  }
  function Pr(t, e) {
    if (ju()) return null;
    Rr(t, e, !0);
  }
  function uh() {
    gh(function() {
      (bt & 6) !== 0 ? ri(
        Gf,
        nh
      ) : $r();
    });
  }
  function ef() {
    if (Ol === 0) {
      var t = Ea;
      t === 0 && (t = Xn, Xn <<= 1, (Xn & 261888) === 0 && (Xn = 256)), Ol = t;
    }
    return Ol;
  }
  function td(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Jn("" + t);
  }
  function ed(t, e) {
    var l = e.ownerDocument.createElement("input");
    return l.name = e.name, l.value = e.value, t.id && l.setAttribute("form", t.id), e.parentNode.insertBefore(l, e), t = new FormData(t), l.parentNode.removeChild(l), t;
  }
  function ih(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = td(
        (n[ie] || null).action
      ), i = a.submitter;
      i && (e = (e = i[ie] || null) ? td(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var c = new In(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ol !== 0) {
                  var r = i ? ed(n, i) : new FormData(n);
                  Ec(
                    l,
                    {
                      pending: !0,
                      data: r,
                      method: n.method,
                      action: u
                    },
                    null,
                    r
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), r = i ? ed(n, i) : new FormData(n), Ec(
                  l,
                  {
                    pending: !0,
                    data: r,
                    method: n.method,
                    action: u
                  },
                  u,
                  r
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var lf = 0; lf < ji.length; lf++) {
    var af = ji[lf], ch = af.toLowerCase(), fh = af[0].toUpperCase() + af.slice(1);
    Re(
      ch,
      "on" + fh
    );
  }
  Re(Uo, "onAnimationEnd"), Re(Ro, "onAnimationIteration"), Re(Ho, "onAnimationStart"), Re("dblclick", "onDoubleClick"), Re("focusin", "onFocus"), Re("focusout", "onBlur"), Re(Ay, "onTransitionRun"), Re(_y, "onTransitionStart"), Re(Oy, "onTransitionCancel"), Re(qo, "onTransitionEnd"), ca("onMouseEnter", ["mouseout", "mouseover"]), ca("onMouseLeave", ["mouseout", "mouseover"]), ca("onPointerEnter", ["pointerout", "pointerover"]), ca("onPointerLeave", ["pointerout", "pointerover"]), Bl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Bl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Bl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Bl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Bl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Bl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var xn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), oh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xn)
  );
  function ld(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], r = c.instance, p = c.currentTarget;
            if (c = c.listener, r !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = p;
            try {
              u(n);
            } catch (O) {
              eu(O);
            }
            n.currentTarget = null, u = r;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], r = c.instance, p = c.currentTarget, c = c.listener, r !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = p;
            try {
              u(n);
            } catch (O) {
              eu(O);
            }
            n.currentTarget = null, u = r;
          }
      }
    }
  }
  function dt(t, e) {
    var l = e[vi];
    l === void 0 && (l = e[vi] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (ad(e, t, 2, !1), l.add(a));
  }
  function nf(t, e, l) {
    var a = 0;
    e && (a |= 4), ad(
      l,
      t,
      a,
      e
    );
  }
  var Xu = "_reactListening" + Math.random().toString(36).slice(2);
  function uf(t) {
    if (!t[Xu]) {
      t[Xu] = !0, Wf.forEach(function(l) {
        l !== "selectionchange" && (oh.has(l) || nf(l, !1, t), nf(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Xu] || (e[Xu] = !0, nf("selectionchange", !1, e));
    }
  }
  function ad(t, e, l, a) {
    switch (Ud(e)) {
      case 2:
        var n = Yh;
        break;
      case 8:
        n = jh;
        break;
      default:
        n = Ef;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !_i || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function cf(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var r = i.tag;
              if ((r === 3 || r === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = na(c), i === null) return;
            if (r = i.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    co(function() {
      var p = u, O = Ti(l), N = [];
      t: {
        var b = Bo.get(t);
        if (b !== void 0) {
          var z = In, X = t;
          switch (t) {
            case "keypress":
              if ($n(l) === 0) break t;
            case "keydown":
            case "keyup":
              z = ly;
              break;
            case "focusin":
              X = "focus", z = Ni;
              break;
            case "focusout":
              X = "blur", z = Ni;
              break;
            case "beforeblur":
            case "afterblur":
              z = Ni;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = so;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = Lm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = uy;
              break;
            case Uo:
            case Ro:
            case Ho:
              z = Km;
              break;
            case qo:
              z = cy;
              break;
            case "scroll":
            case "scrollend":
              z = Qm;
              break;
            case "wheel":
              z = oy;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = Wm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = mo;
              break;
            case "toggle":
            case "beforetoggle":
              z = ry;
          }
          var P = (e & 4) !== 0, Mt = !P && (t === "scroll" || t === "scrollend"), h = P ? b !== null ? b + "Capture" : null : b;
          P = [];
          for (var d = p, v; d !== null; ) {
            var x = d;
            if (v = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || v === null || h === null || (x = Wa(d, h), x != null && P.push(
              Nn(d, x, v)
            )), Mt) break;
            d = d.return;
          }
          0 < P.length && (b = new z(
            b,
            X,
            null,
            l,
            O
          ), N.push({ event: b, listeners: P }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (b = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", b && l !== zi && (X = l.relatedTarget || l.fromElement) && (na(X) || X[aa]))
            break t;
          if ((z || b) && (b = O.window === O ? O : (b = O.ownerDocument) ? b.defaultView || b.parentWindow : window, z ? (X = l.relatedTarget || l.toElement, z = p, X = X ? na(X) : null, X !== null && (Mt = C(X), P = X.tag, X !== Mt || P !== 5 && P !== 27 && P !== 6) && (X = null)) : (z = null, X = p), z !== X)) {
            if (P = so, x = "onMouseLeave", h = "onMouseEnter", d = "mouse", (t === "pointerout" || t === "pointerover") && (P = mo, x = "onPointerLeave", h = "onPointerEnter", d = "pointer"), Mt = z == null ? b : Ja(z), v = X == null ? b : Ja(X), b = new P(
              x,
              d + "leave",
              z,
              l,
              O
            ), b.target = Mt, b.relatedTarget = v, x = null, na(O) === p && (P = new P(
              h,
              d + "enter",
              X,
              l,
              O
            ), P.target = v, P.relatedTarget = Mt, x = P), Mt = x, z && X)
              e: {
                for (P = sh, h = z, d = X, v = 0, x = h; x; x = P(x))
                  v++;
                x = 0;
                for (var J = d; J; J = P(J))
                  x++;
                for (; 0 < v - x; )
                  h = P(h), v--;
                for (; 0 < x - v; )
                  d = P(d), x--;
                for (; v--; ) {
                  if (h === d || d !== null && h === d.alternate) {
                    P = h;
                    break e;
                  }
                  h = P(h), d = P(d);
                }
                P = null;
              }
            else P = null;
            z !== null && nd(
              N,
              b,
              z,
              P,
              !1
            ), X !== null && Mt !== null && nd(
              N,
              Mt,
              X,
              P,
              !0
            );
          }
        }
        t: {
          if (b = p ? Ja(p) : window, z = b.nodeName && b.nodeName.toLowerCase(), z === "select" || z === "input" && b.type === "file")
            var gt = Eo;
          else if (bo(b))
            if (zo)
              gt = Ey;
            else {
              gt = by;
              var k = py;
            }
          else
            z = b.nodeName, !z || z.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? p && Ei(p.elementType) && (gt = Eo) : gt = Sy;
          if (gt && (gt = gt(t, p))) {
            So(
              N,
              gt,
              l,
              O
            );
            break t;
          }
          k && k(t, b, p), t === "focusout" && p && b.type === "number" && p.memoizedProps.value != null && Si(b, "number", b.value);
        }
        switch (k = p ? Ja(p) : window, t) {
          case "focusin":
            (bo(k) || k.contentEditable === "true") && (ma = k, qi = p, an = null);
            break;
          case "focusout":
            an = qi = ma = null;
            break;
          case "mousedown":
            Bi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Bi = !1, Co(N, l, O);
            break;
          case "selectionchange":
            if (Ty) break;
          case "keydown":
          case "keyup":
            Co(N, l, O);
        }
        var ct;
        if (Di)
          t: {
            switch (t) {
              case "compositionstart":
                var yt = "onCompositionStart";
                break t;
              case "compositionend":
                yt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                yt = "onCompositionUpdate";
                break t;
            }
            yt = void 0;
          }
        else
          da ? go(t, l) && (yt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (yt = "onCompositionStart");
        yt && (yo && l.locale !== "ko" && (da || yt !== "onCompositionStart" ? yt === "onCompositionEnd" && da && (ct = fo()) : (sl = O, Oi = "value" in sl ? sl.value : sl.textContent, da = !0)), k = Qu(p, yt), 0 < k.length && (yt = new ro(
          yt,
          t,
          null,
          l,
          O
        ), N.push({ event: yt, listeners: k }), ct ? yt.data = ct : (ct = po(l), ct !== null && (yt.data = ct)))), (ct = my ? yy(t, l) : hy(t, l)) && (yt = Qu(p, "onBeforeInput"), 0 < yt.length && (k = new ro(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), N.push({
          event: k,
          listeners: yt
        }), k.data = ct)), ih(
          N,
          t,
          p,
          l,
          O
        );
      }
      ld(N, e);
    });
  }
  function Nn(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Qu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Wa(t, l), n != null && a.unshift(
        Nn(t, n, u)
      ), n = Wa(t, e), n != null && a.push(
        Nn(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function sh(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function nd(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var c = l, r = c.alternate, p = c.stateNode;
      if (c = c.tag, r !== null && r === a) break;
      c !== 5 && c !== 26 && c !== 27 || p === null || (r = p, n ? (p = Wa(l, u), p != null && i.unshift(
        Nn(l, p, r)
      )) : n || (p = Wa(l, u), p != null && i.push(
        Nn(l, p, r)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var rh = /\r\n?/g, dh = /\u0000|\uFFFD/g;
  function ud(t) {
    return (typeof t == "string" ? t : "" + t).replace(rh, `
`).replace(dh, "");
  }
  function id(t, e) {
    return e = ud(e), ud(t) === e;
  }
  function Ot(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? e === "body" || e === "textarea" && a === "" || oa(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && oa(t, "" + a);
        break;
      case "className":
        kn(t, "class", a);
        break;
      case "tabIndex":
        kn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        kn(t, l, a);
        break;
      case "style":
        uo(t, a, u);
        break;
      case "data":
        if (e !== "object") {
          kn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Jn("" + a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Ot(t, e, "name", n.name, n, null), Ot(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ot(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ot(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ot(t, e, "encType", n.encType, n, null), Ot(t, e, "method", n.method, n, null), Ot(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Jn("" + a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Qe);
        break;
      case "onScroll":
        a != null && dt("scroll", t);
        break;
      case "onScrollEnd":
        a != null && dt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Jn("" + a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "" + a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        dt("beforetoggle", t), dt("toggle", t), Zn(t, "popover", a);
        break;
      case "xlinkActuate":
        Xe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Xe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Xe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Xe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Xe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Xe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Xe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Xe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Xe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Zn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = wm.get(l) || l, Zn(t, l, a));
    }
  }
  function ff(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        uo(t, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? oa(t, a) : (typeof a == "number" || typeof a == "bigint") && oa(t, "" + a);
        break;
      case "onScroll":
        a != null && dt("scroll", t);
        break;
      case "onScrollEnd":
        a != null && dt("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Qe);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!$f.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), e = l.slice(2, n ? l.length - 7 : void 0), u = t[ie] || null, u = u != null ? u[l] : null, typeof u == "function" && t.removeEventListener(e, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(e, a, n);
              break t;
            }
            l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Zn(t, l, a);
          }
    }
  }
  function le(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        dt("error", t), dt("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ot(t, e, u, i, l, null);
              }
          }
        n && Ot(t, e, "srcSet", l.srcSet, l, null), a && Ot(t, e, "src", l.src, l, null);
        return;
      case "input":
        dt("invalid", t);
        var c = u = i = n = null, r = null, p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var O = l[a];
            if (O != null)
              switch (a) {
                case "name":
                  n = O;
                  break;
                case "type":
                  i = O;
                  break;
                case "checked":
                  r = O;
                  break;
                case "defaultChecked":
                  p = O;
                  break;
                case "value":
                  u = O;
                  break;
                case "defaultValue":
                  c = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ot(t, e, a, O, l, null);
              }
          }
        eo(
          t,
          u,
          c,
          r,
          p,
          i,
          n,
          !1
        );
        return;
      case "select":
        dt("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                Ot(t, e, n, c, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? fa(t, !!a, e, !1) : l != null && fa(t, !!a, l, !0);
        return;
      case "textarea":
        dt("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (c = l[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(o(91));
                break;
              default:
                Ot(t, e, i, c, l, null);
            }
        ao(t, a, n, u);
        return;
      case "option":
        for (r in l)
          l.hasOwnProperty(r) && (a = l[r], a != null) && (r === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ot(t, e, r, a, l, null));
        return;
      case "dialog":
        dt("beforetoggle", t), dt("toggle", t), dt("cancel", t), dt("close", t);
        break;
      case "iframe":
      case "object":
        dt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < xn.length; a++)
          dt(xn[a], t);
        break;
      case "image":
        dt("error", t), dt("load", t);
        break;
      case "details":
        dt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        dt("error", t), dt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (p in l)
          if (l.hasOwnProperty(p) && (a = l[p], a != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ot(t, e, p, a, l, null);
            }
        return;
      default:
        if (Ei(e)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && ff(
              t,
              e,
              O,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Ot(t, e, c, a, l, null));
  }
  function mh(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, i = null, c = null, r = null, p = null, O = null;
        for (z in l) {
          var N = l[z];
          if (l.hasOwnProperty(z) && N != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = N;
              default:
                a.hasOwnProperty(z) || Ot(t, e, z, null, a, N);
            }
        }
        for (var b in a) {
          var z = a[b];
          if (N = l[b], a.hasOwnProperty(b) && (z != null || N != null))
            switch (b) {
              case "type":
                u = z;
                break;
              case "name":
                n = z;
                break;
              case "checked":
                p = z;
                break;
              case "defaultChecked":
                O = z;
                break;
              case "value":
                i = z;
                break;
              case "defaultValue":
                c = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(o(137, e));
                break;
              default:
                z !== N && Ot(
                  t,
                  e,
                  b,
                  z,
                  a,
                  N
                );
            }
        }
        bi(
          t,
          i,
          c,
          r,
          p,
          O,
          u,
          n
        );
        return;
      case "select":
        z = i = c = b = null;
        for (u in l)
          if (r = l[u], l.hasOwnProperty(u) && r != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                z = r;
              default:
                a.hasOwnProperty(u) || Ot(
                  t,
                  e,
                  u,
                  null,
                  a,
                  r
                );
            }
        for (n in a)
          if (u = a[n], r = l[n], a.hasOwnProperty(n) && (u != null || r != null))
            switch (n) {
              case "value":
                b = u;
                break;
              case "defaultValue":
                c = u;
                break;
              case "multiple":
                i = u;
              default:
                u !== r && Ot(
                  t,
                  e,
                  n,
                  u,
                  a,
                  r
                );
            }
        e = c, l = i, a = z, b != null ? fa(t, !!l, b, !1) : !!a != !!l && (e != null ? fa(t, !!l, e, !0) : fa(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        z = b = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ot(t, e, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                b = n;
                break;
              case "defaultValue":
                z = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Ot(t, e, i, n, a, u);
            }
        lo(t, b, z);
        return;
      case "option":
        for (var X in l)
          b = l[X], l.hasOwnProperty(X) && b != null && !a.hasOwnProperty(X) && (X === "selected" ? t.selected = !1 : Ot(
            t,
            e,
            X,
            null,
            a,
            b
          ));
        for (r in a)
          b = a[r], z = l[r], a.hasOwnProperty(r) && b !== z && (b != null || z != null) && (r === "selected" ? t.selected = b && typeof b != "function" && typeof b != "symbol" : Ot(
            t,
            e,
            r,
            b,
            a,
            z
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var P in l)
          b = l[P], l.hasOwnProperty(P) && b != null && !a.hasOwnProperty(P) && Ot(t, e, P, null, a, b);
        for (p in a)
          if (b = a[p], z = l[p], a.hasOwnProperty(p) && b !== z && (b != null || z != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, e));
                break;
              default:
                Ot(
                  t,
                  e,
                  p,
                  b,
                  a,
                  z
                );
            }
        return;
      default:
        if (Ei(e)) {
          for (var Mt in l)
            b = l[Mt], l.hasOwnProperty(Mt) && b !== void 0 && !a.hasOwnProperty(Mt) && ff(
              t,
              e,
              Mt,
              void 0,
              a,
              b
            );
          for (O in a)
            b = a[O], z = l[O], !a.hasOwnProperty(O) || b === z || b === void 0 && z === void 0 || ff(
              t,
              e,
              O,
              b,
              a,
              z
            );
          return;
        }
    }
    for (var h in l)
      b = l[h], l.hasOwnProperty(h) && b != null && !a.hasOwnProperty(h) && Ot(t, e, h, null, a, b);
    for (N in a)
      b = a[N], z = l[N], !a.hasOwnProperty(N) || b === z || b == null && z == null || Ot(t, e, N, b, a, z);
  }
  function cd(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function yh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && cd(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], p = r.startTime;
            if (p > c) break;
            var O = r.transferSize, N = r.initiatorType;
            O && cd(N) && (r = r.responseEnd, i += O * (r < c ? 1 : (c - p) / (r - p)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var of = null, sf = null;
  function Vu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function fd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function od(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function rf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var df = null;
  function hh() {
    var t = window.event;
    return t && t.type === "popstate" ? t === df ? !1 : (df = t, !0) : (df = null, !1);
  }
  var sd = typeof setTimeout == "function" ? setTimeout : void 0, vh = typeof clearTimeout == "function" ? clearTimeout : void 0, rd = typeof Promise == "function" ? Promise : void 0, gh = typeof queueMicrotask == "function" ? queueMicrotask : typeof rd < "u" ? function(t) {
    return rd.resolve(null).then(t).catch(ph);
  } : sd;
  function ph(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ml(t) {
    return t === "head";
  }
  function dd(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), wa(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Cn(t.ownerDocument.documentElement);
        else if (l === "head") {
          l = t.ownerDocument.head, Cn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[Ka] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Cn(t.ownerDocument.body);
      l = n;
    } while (l);
    wa(e);
  }
  function md(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function mf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          mf(l), gi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function bh(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Ka])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = De(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Sh(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = De(t.nextSibling), t === null)) return null;
    return t;
  }
  function yd(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = De(t.nextSibling), t === null)) return null;
    return t;
  }
  function yf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function hf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Eh(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function De(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var vf = null;
  function hd(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return De(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function vd(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function gd(t, e, l) {
    switch (e = Vu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function Cn(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    gi(t);
  }
  var Ue = /* @__PURE__ */ new Map(), pd = /* @__PURE__ */ new Set();
  function Lu(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var nl = H.d;
  H.d = {
    f: zh,
    r: Th,
    D: Ah,
    C: _h,
    L: Oh,
    m: Mh,
    X: Nh,
    S: xh,
    M: Ch
  };
  function zh() {
    var t = nl.f(), e = qu();
    return t || e;
  }
  function Th(t) {
    var e = ua(t);
    e !== null && e.tag === 5 && e.type === "form" ? qs(e) : nl.r(t);
  }
  var Ya = typeof document > "u" ? null : document;
  function bd(t, e, l) {
    var a = Ya;
    if (a && typeof e == "string" && e) {
      var n = Ae(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), pd.has(n) || (pd.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), le(e, "link", t), Kt(e), a.head.appendChild(e)));
    }
  }
  function Ah(t) {
    nl.D(t), bd("dns-prefetch", t, null);
  }
  function _h(t, e) {
    nl.C(t, e), bd("preconnect", t, e);
  }
  function Oh(t, e, l) {
    nl.L(t, e, l);
    var a = Ya;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Ae(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ae(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ae(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ae(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = ja(t);
          break;
        case "script":
          u = Ga(t);
      }
      Ue.has(u) || (t = Y(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ue.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Dn(u)) || e === "script" && a.querySelector(Un(u)) || (e = a.createElement("link"), le(e, "link", t), Kt(e), a.head.appendChild(e)));
    }
  }
  function Mh(t, e) {
    nl.m(t, e);
    var l = Ya;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Ae(a) + '"][href="' + Ae(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ga(t);
      }
      if (!Ue.has(u) && (t = Y({ rel: "modulepreload", href: t }, e), Ue.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Un(u)))
              return;
        }
        a = l.createElement("link"), le(a, "link", t), Kt(a), l.head.appendChild(a);
      }
    }
  }
  function xh(t, e, l) {
    nl.S(t, e, l);
    var a = Ya;
    if (a && t) {
      var n = ia(a).hoistableStyles, u = ja(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Dn(u)
        ))
          c.loading = 5;
        else {
          t = Y(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ue.get(u)) && gf(t, l);
          var r = i = a.createElement("link");
          Kt(r), le(r, "link", t), r._p = new Promise(function(p, O) {
            r.onload = p, r.onerror = O;
          }), r.addEventListener("load", function() {
            c.loading |= 1;
          }), r.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Zu(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, n.set(u, i);
      }
    }
  }
  function Nh(t, e) {
    nl.X(t, e);
    var l = Ya;
    if (l && t) {
      var a = ia(l).hoistableScripts, n = Ga(t), u = a.get(n);
      u || (u = l.querySelector(Un(n)), u || (t = Y({ src: t, async: !0 }, e), (e = Ue.get(n)) && pf(t, e), u = l.createElement("script"), Kt(u), le(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ch(t, e) {
    nl.M(t, e);
    var l = Ya;
    if (l && t) {
      var a = ia(l).hoistableScripts, n = Ga(t), u = a.get(n);
      u || (u = l.querySelector(Un(n)), u || (t = Y({ src: t, async: !0, type: "module" }, e), (e = Ue.get(n)) && pf(t, e), u = l.createElement("script"), Kt(u), le(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Sd(t, e, l, a) {
    var n = (n = tt.current) ? Lu(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (e = ja(l.href), l = ia(
          n
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = ja(l.href);
          var u = ia(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            Dn(t)
          )) && !u._p && (i.instance = u, i.state.loading = 5), Ue.has(t) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ue.set(t, l), u || Dh(
            n,
            t,
            l,
            i.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = Ga(l), l = ia(
          n
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function ja(t) {
    return 'href="' + Ae(t) + '"';
  }
  function Dn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Ed(t) {
    return Y({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Dh(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"), a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    }), le(e, "link", l), Kt(e), t.head.appendChild(e));
  }
  function Ga(t) {
    return '[src="' + Ae(t) + '"]';
  }
  function Un(t) {
    return "script[async]" + t;
  }
  function zd(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Ae(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Kt(a), a;
          var n = Y({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Kt(a), le(a, "style", n), Zu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = ja(l.href);
          var u = t.querySelector(
            Dn(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Kt(u), u;
          a = Ed(l), (n = Ue.get(n)) && gf(a, n), u = (t.ownerDocument || t).createElement("link"), Kt(u);
          var i = u;
          return i._p = new Promise(function(c, r) {
            i.onload = c, i.onerror = r;
          }), le(u, "link", a), e.state.loading |= 4, Zu(u, l.precedence, t), e.instance = u;
        case "script":
          return u = Ga(l.src), (n = t.querySelector(
            Un(u)
          )) ? (e.instance = n, Kt(n), n) : (a = l, (n = Ue.get(u)) && (a = Y({}, l), pf(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Kt(n), le(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Zu(a, l.precedence, t));
    return e.instance;
  }
  function Zu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function gf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function pf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var ku = null;
  function Td(t, e, l) {
    if (ku === null) {
      var a = /* @__PURE__ */ new Map(), n = ku = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = ku, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Ka] || u[It] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Ad(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Uh(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function _d(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Rh(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = ja(a.href), u = e.querySelector(
          Dn(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Ku.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Kt(u);
          return;
        }
        u = e.ownerDocument || e, a = Ed(a), (n = Ue.get(n)) && gf(a, n), u = u.createElement("link"), Kt(u);
        var i = u;
        i._p = new Promise(function(c, r) {
          i.onload = c, i.onerror = r;
        }), le(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Ku.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var bf = 0;
  function Hh(t, e) {
    return t.stylesheets && t.count === 0 && Wu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Wu(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && bf === 0 && (bf = 62500 * yh());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Wu(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > bf ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Ku() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Wu(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var Ju = null;
  function Wu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ju = /* @__PURE__ */ new Map(), e.forEach(qh, t), Ju = null, Ku.call(t));
  }
  function qh(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ju.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ju.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = Ku.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Rn = {
    $$typeof: w,
    Provider: null,
    Consumer: null,
    _currentValue: U,
    _currentValue2: U,
    _threadCount: 0
  };
  function Bh(t, e, l, a, n, u, i, c, r) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = mi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mi(0), this.hiddenUpdates = mi(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Od(t, e, l, a, n, u, i, c, r, p, O, N) {
    return t = new Bh(
      t,
      e,
      l,
      i,
      r,
      p,
      O,
      N,
      c
    ), e = 1, u === !0 && (e |= 24), u = ge(3, null, null, e), t.current = u, u.stateNode = t, e = Fi(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, ec(u), t;
  }
  function Md(t) {
    return t ? (t = va, t) : va;
  }
  function xd(t, e, l, a, n, u) {
    n = Md(n), a.context === null ? a.context = n : a.pendingContext = n, a = vl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = gl(t, a, e), l !== null && (de(l, t, e), rn(l, t, e));
  }
  function Nd(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Sf(t, e) {
    Nd(t, e), (t = t.alternate) && Nd(t, e);
  }
  function Cd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = wl(t, 67108864);
      e !== null && de(e, t, 67108864), Sf(t, 67108864);
    }
  }
  function Dd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ze();
      e = yi(e);
      var l = wl(t, e);
      l !== null && de(l, t, e), Sf(t, e);
    }
  }
  var $u = !0;
  function Yh(t, e, l, a) {
    var n = S.T;
    S.T = null;
    var u = H.p;
    try {
      H.p = 2, Ef(t, e, l, a);
    } finally {
      H.p = u, S.T = n;
    }
  }
  function jh(t, e, l, a) {
    var n = S.T;
    S.T = null;
    var u = H.p;
    try {
      H.p = 8, Ef(t, e, l, a);
    } finally {
      H.p = u, S.T = n;
    }
  }
  function Ef(t, e, l, a) {
    if ($u) {
      var n = zf(a);
      if (n === null)
        cf(
          t,
          e,
          a,
          Fu,
          l
        ), Rd(t, a);
      else if (wh(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Rd(t, a), e & 4 && -1 < Gh.indexOf(t)) {
        for (; n !== null; ) {
          var u = ua(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = ql(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var r = 1 << 31 - he(i);
                      c.entanglements[1] |= r, i &= ~r;
                    }
                    we(u), (bt & 6) === 0 && (Ru = me() + 500, Mn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = wl(u, 2), c !== null && de(c, u, 2), qu(), Sf(u, 2);
            }
          if (u = zf(a), u === null && cf(
            t,
            e,
            a,
            Fu,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        cf(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function zf(t) {
    return t = Ti(t), Tf(t);
  }
  var Fu = null;
  function Tf(t) {
    if (Fu = null, t = na(t), t !== null) {
      var e = C(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = R(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = B(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Fu = t, null;
  }
  function Ud(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Am()) {
          case Gf:
            return 2;
          case wf:
            return 8;
          case wn:
          case _m:
            return 32;
          case Xf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Af = !1, xl = null, Nl = null, Cl = null, Hn = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), Dl = [], Gh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Rd(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        xl = null;
        break;
      case "dragenter":
      case "dragleave":
        Nl = null;
        break;
      case "mouseover":
      case "mouseout":
        Cl = null;
        break;
      case "pointerover":
      case "pointerout":
        Hn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        qn.delete(e.pointerId);
    }
  }
  function Bn(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = ua(e), e !== null && Cd(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function wh(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return xl = Bn(
          xl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Nl = Bn(
          Nl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Cl = Bn(
          Cl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Hn.set(
          u,
          Bn(
            Hn.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, qn.set(
          u,
          Bn(
            qn.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Hd(t) {
    var e = na(t.target);
    if (e !== null) {
      var l = C(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = R(l), e !== null) {
            t.blockedOn = e, Kf(t.priority, function() {
              Dd(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = B(l), e !== null) {
            t.blockedOn = e, Kf(t.priority, function() {
              Dd(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Iu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = zf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        zi = a, l.target.dispatchEvent(a), zi = null;
      } else
        return e = ua(l), e !== null && Cd(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function qd(t, e, l) {
    Iu(t) && l.delete(e);
  }
  function Xh() {
    Af = !1, xl !== null && Iu(xl) && (xl = null), Nl !== null && Iu(Nl) && (Nl = null), Cl !== null && Iu(Cl) && (Cl = null), Hn.forEach(qd), qn.forEach(qd);
  }
  function Pu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Af || (Af = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Xh
    )));
  }
  var ti = null;
  function Bd(t) {
    ti !== t && (ti = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        ti === t && (ti = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Tf(a || l) === null)
              continue;
            break;
          }
          var u = ua(l);
          u !== null && (t.splice(e, 3), e -= 3, Ec(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function wa(t) {
    function e(r) {
      return Pu(r, t);
    }
    xl !== null && Pu(xl, t), Nl !== null && Pu(Nl, t), Cl !== null && Pu(Cl, t), Hn.forEach(e), qn.forEach(e);
    for (var l = 0; l < Dl.length; l++) {
      var a = Dl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Dl.length && (l = Dl[0], l.blockedOn === null); )
      Hd(l), l.blockedOn === null && Dl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[ie] || null;
        if (typeof u == "function")
          i || Bd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ie] || null)
              c = i.formAction;
            else if (Tf(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), Bd(l);
        }
      }
  }
  function Yd() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function _f(t) {
    this._internalRoot = t;
  }
  ei.prototype.render = _f.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = ze();
    xd(l, a, t, e, null, null);
  }, ei.prototype.unmount = _f.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      xd(t.current, 2, null, t, null, null), qu(), e[aa] = null;
    }
  };
  function ei(t) {
    this._internalRoot = t;
  }
  ei.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = kf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Dl.length && e !== 0 && e < Dl[l].priority; l++) ;
      Dl.splice(l, 0, t), l === 0 && Hd(t);
    }
  };
  var jd = y.version;
  if (jd !== "19.2.3")
    throw Error(
      o(
        527,
        jd,
        "19.2.3"
      )
    );
  H.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = g(e), t = t !== null ? j(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Qh = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: S,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var li = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!li.isDisabled && li.supportsFiber)
      try {
        La = li.inject(
          Qh
        ), ye = li;
      } catch {
      }
  }
  return Yn.createRoot = function(t, e) {
    if (!_(t)) throw Error(o(299));
    var l = !1, a = "", n = Zs, u = ks, i = Ks;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = Od(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      Yd
    ), t[aa] = e.current, uf(t), new _f(e);
  }, Yn.hydrateRoot = function(t, e, l) {
    if (!_(t)) throw Error(o(299));
    var a = !1, n = "", u = Zs, i = ks, c = Ks, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), e = Od(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      r,
      u,
      i,
      c,
      Yd
    ), e.context = Md(null), l = e.current, a = ze(), a = yi(a), n = vl(a), n.callback = null, gl(l, n, a), l = a, e.current.lanes = l, ka(e, l), we(e), t[aa] = e.current, uf(t), new ei(e);
  }, Yn.version = "19.2.3", Yn;
}
var kd;
function Fh() {
  if (kd) return Mf.exports;
  kd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), Mf.exports = $h(), Mf.exports;
}
var Ih = Fh();
const um = (...f) => f.filter((y, m, o) => !!y && y.trim() !== "" && o.indexOf(y) === m).join(" ").trim();
const Ph = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const tv = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (y, m, o) => o ? o.toUpperCase() : m.toLowerCase()
);
const Kd = (f) => {
  const y = tv(f);
  return y.charAt(0).toUpperCase() + y.slice(1);
};
var ev = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const lv = (f) => {
  for (const y in f)
    if (y.startsWith("aria-") || y === "role" || y === "title")
      return !0;
  return !1;
};
const av = et.forwardRef(
  ({
    color: f = "currentColor",
    size: y = 24,
    strokeWidth: m = 2,
    absoluteStrokeWidth: o,
    className: _ = "",
    children: C,
    iconNode: R,
    ...B
  }, M) => et.createElement(
    "svg",
    {
      ref: M,
      ...ev,
      width: y,
      height: y,
      stroke: f,
      strokeWidth: o ? Number(m) * 24 / Number(y) : m,
      className: um("lucide", _),
      ...!C && !lv(B) && { "aria-hidden": "true" },
      ...B
    },
    [
      ...R.map(([g, j]) => et.createElement(g, j)),
      ...Array.isArray(C) ? C : [C]
    ]
  )
);
const ea = (f, y) => {
  const m = et.forwardRef(
    ({ className: o, ..._ }, C) => et.createElement(av, {
      ref: C,
      iconNode: y,
      className: um(
        `lucide-${Ph(Kd(f))}`,
        `lucide-${f}`,
        o
      ),
      ..._
    })
  );
  return m.displayName = Kd(f), m;
};
const nv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], uv = ea("copy", nv);
const iv = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], im = ea("key-round", iv);
const cv = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], fv = ea("monitor", cv);
const ov = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], sv = ea("refresh-cw", ov);
const rv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], dv = ea("settings", rv);
const mv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], yv = ea("shield-check", mv);
const hv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], vv = ea("usb", hv);
function cm(f) {
  var y, m, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var _ = f.length;
    for (y = 0; y < _; y++) f[y] && (m = cm(f[y])) && (o && (o += " "), o += m);
  } else for (m in f) f[m] && (o && (o += " "), o += m);
  return o;
}
function fm() {
  for (var f, y, m = 0, o = "", _ = arguments.length; m < _; m++) (f = arguments[m]) && (y = cm(f)) && (o && (o += " "), o += y);
  return o;
}
const Jd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, Wd = fm, gv = (f, y) => (m) => {
  var o;
  if (y?.variants == null) return Wd(f, m?.class, m?.className);
  const { variants: _, defaultVariants: C } = y, R = Object.keys(_).map((g) => {
    const j = m?.[g], Y = C?.[g];
    if (j === null) return null;
    const F = Jd(j) || Jd(Y);
    return _[g][F];
  }), B = m && Object.entries(m).reduce((g, j) => {
    let [Y, F] = j;
    return F === void 0 || (g[Y] = F), g;
  }, {}), M = y == null || (o = y.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((g, j) => {
    let { class: Y, className: F, ...lt } = j;
    return Object.entries(lt).every((ut) => {
      let [st, ft] = ut;
      return Array.isArray(ft) ? ft.includes({
        ...C,
        ...B
      }[st]) : {
        ...C,
        ...B
      }[st] === ft;
    }) ? [
      ...g,
      Y,
      F
    ] : g;
  }, []);
  return Wd(f, R, M, m?.class, m?.className);
}, pv = (f, y) => {
  const m = new Array(f.length + y.length);
  for (let o = 0; o < f.length; o++)
    m[o] = f[o];
  for (let o = 0; o < y.length; o++)
    m[f.length + o] = y[o];
  return m;
}, bv = (f, y) => ({
  classGroupId: f,
  validator: y
}), om = (f = /* @__PURE__ */ new Map(), y = null, m) => ({
  nextPart: f,
  validators: y,
  classGroupId: m
}), ci = "-", $d = [], Sv = "arbitrary..", Ev = (f) => {
  const y = Tv(f), {
    conflictingClassGroups: m,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (R) => {
      if (R.startsWith("[") && R.endsWith("]"))
        return zv(R);
      const B = R.split(ci), M = B[0] === "" && B.length > 1 ? 1 : 0;
      return sm(B, M, y);
    },
    getConflictingClassGroupIds: (R, B) => {
      if (B) {
        const M = o[R], g = m[R];
        return M ? g ? pv(g, M) : M : g || $d;
      }
      return m[R] || $d;
    }
  };
}, sm = (f, y, m) => {
  if (f.length - y === 0)
    return m.classGroupId;
  const _ = f[y], C = m.nextPart.get(_);
  if (C) {
    const g = sm(f, y + 1, C);
    if (g) return g;
  }
  const R = m.validators;
  if (R === null)
    return;
  const B = y === 0 ? f.join(ci) : f.slice(y).join(ci), M = R.length;
  for (let g = 0; g < M; g++) {
    const j = R[g];
    if (j.validator(B))
      return j.classGroupId;
  }
}, zv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const y = f.slice(1, -1), m = y.indexOf(":"), o = y.slice(0, m);
  return o ? Sv + o : void 0;
})(), Tv = (f) => {
  const {
    theme: y,
    classGroups: m
  } = f;
  return Av(m, y);
}, Av = (f, y) => {
  const m = om();
  for (const o in f) {
    const _ = f[o];
    Bf(_, m, o, y);
  }
  return m;
}, Bf = (f, y, m, o) => {
  const _ = f.length;
  for (let C = 0; C < _; C++) {
    const R = f[C];
    _v(R, y, m, o);
  }
}, _v = (f, y, m, o) => {
  if (typeof f == "string") {
    Ov(f, y, m);
    return;
  }
  if (typeof f == "function") {
    Mv(f, y, m, o);
    return;
  }
  xv(f, y, m, o);
}, Ov = (f, y, m) => {
  const o = f === "" ? y : rm(y, f);
  o.classGroupId = m;
}, Mv = (f, y, m, o) => {
  if (Nv(f)) {
    Bf(f(o), y, m, o);
    return;
  }
  y.validators === null && (y.validators = []), y.validators.push(bv(m, f));
}, xv = (f, y, m, o) => {
  const _ = Object.entries(f), C = _.length;
  for (let R = 0; R < C; R++) {
    const [B, M] = _[R];
    Bf(M, rm(y, B), m, o);
  }
}, rm = (f, y) => {
  let m = f;
  const o = y.split(ci), _ = o.length;
  for (let C = 0; C < _; C++) {
    const R = o[C];
    let B = m.nextPart.get(R);
    B || (B = om(), m.nextPart.set(R, B)), m = B;
  }
  return m;
}, Nv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, Cv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let y = 0, m = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  const _ = (C, R) => {
    m[C] = R, y++, y > f && (y = 0, o = m, m = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(C) {
      let R = m[C];
      if (R !== void 0)
        return R;
      if ((R = o[C]) !== void 0)
        return _(C, R), R;
    },
    set(C, R) {
      C in m ? m[C] = R : _(C, R);
    }
  };
}, Hf = "!", Fd = ":", Dv = [], Id = (f, y, m, o, _) => ({
  modifiers: f,
  hasImportantModifier: y,
  baseClassName: m,
  maybePostfixModifierPosition: o,
  isExternal: _
}), Uv = (f) => {
  const {
    prefix: y,
    experimentalParseClassName: m
  } = f;
  let o = (_) => {
    const C = [];
    let R = 0, B = 0, M = 0, g;
    const j = _.length;
    for (let st = 0; st < j; st++) {
      const ft = _[st];
      if (R === 0 && B === 0) {
        if (ft === Fd) {
          C.push(_.slice(M, st)), M = st + 1;
          continue;
        }
        if (ft === "/") {
          g = st;
          continue;
        }
      }
      ft === "[" ? R++ : ft === "]" ? R-- : ft === "(" ? B++ : ft === ")" && B--;
    }
    const Y = C.length === 0 ? _ : _.slice(M);
    let F = Y, lt = !1;
    Y.endsWith(Hf) ? (F = Y.slice(0, -1), lt = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      Y.startsWith(Hf) && (F = Y.slice(1), lt = !0)
    );
    const ut = g && g > M ? g - M : void 0;
    return Id(C, lt, F, ut);
  };
  if (y) {
    const _ = y + Fd, C = o;
    o = (R) => R.startsWith(_) ? C(R.slice(_.length)) : Id(Dv, !1, R, void 0, !0);
  }
  if (m) {
    const _ = o;
    o = (C) => m({
      className: C,
      parseClassName: _
    });
  }
  return o;
}, Rv = (f) => {
  const y = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((m, o) => {
    y.set(m, 1e6 + o);
  }), (m) => {
    const o = [];
    let _ = [];
    for (let C = 0; C < m.length; C++) {
      const R = m[C], B = R[0] === "[", M = y.has(R);
      B || M ? (_.length > 0 && (_.sort(), o.push(..._), _ = []), o.push(R)) : _.push(R);
    }
    return _.length > 0 && (_.sort(), o.push(..._)), o;
  };
}, Hv = (f) => ({
  cache: Cv(f.cacheSize),
  parseClassName: Uv(f),
  sortModifiers: Rv(f),
  ...Ev(f)
}), qv = /\s+/, Bv = (f, y) => {
  const {
    parseClassName: m,
    getClassGroupId: o,
    getConflictingClassGroupIds: _,
    sortModifiers: C
  } = y, R = [], B = f.trim().split(qv);
  let M = "";
  for (let g = B.length - 1; g >= 0; g -= 1) {
    const j = B[g], {
      isExternal: Y,
      modifiers: F,
      hasImportantModifier: lt,
      baseClassName: ut,
      maybePostfixModifierPosition: st
    } = m(j);
    if (Y) {
      M = j + (M.length > 0 ? " " + M : M);
      continue;
    }
    let ft = !!st, At = o(ft ? ut.substring(0, st) : ut);
    if (!At) {
      if (!ft) {
        M = j + (M.length > 0 ? " " + M : M);
        continue;
      }
      if (At = o(ut), !At) {
        M = j + (M.length > 0 ? " " + M : M);
        continue;
      }
      ft = !1;
    }
    const G = F.length === 0 ? "" : F.length === 1 ? F[0] : C(F).join(":"), w = lt ? G + Hf : G, Z = w + At;
    if (R.indexOf(Z) > -1)
      continue;
    R.push(Z);
    const I = _(At, ft);
    for (let at = 0; at < I.length; ++at) {
      const $ = I[at];
      R.push(w + $);
    }
    M = j + (M.length > 0 ? " " + M : M);
  }
  return M;
}, Yv = (...f) => {
  let y = 0, m, o, _ = "";
  for (; y < f.length; )
    (m = f[y++]) && (o = dm(m)) && (_ && (_ += " "), _ += o);
  return _;
}, dm = (f) => {
  if (typeof f == "string")
    return f;
  let y, m = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (y = dm(f[o])) && (m && (m += " "), m += y);
  return m;
}, jv = (f, ...y) => {
  let m, o, _, C;
  const R = (M) => {
    const g = y.reduce((j, Y) => Y(j), f());
    return m = Hv(g), o = m.cache.get, _ = m.cache.set, C = B, B(M);
  }, B = (M) => {
    const g = o(M);
    if (g)
      return g;
    const j = Bv(M, m);
    return _(M, j), j;
  };
  return C = R, (...M) => C(Yv(...M));
}, Gv = [], kt = (f) => {
  const y = (m) => m[f] || Gv;
  return y.isThemeGetter = !0, y;
}, mm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ym = /^\((?:(\w[\w-]*):)?(.+)\)$/i, wv = /^\d+\/\d+$/, Xv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Vv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Lv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Zv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Xa = (f) => wv.test(f), ot = (f) => !!f && !Number.isNaN(Number(f)), Rl = (f) => !!f && Number.isInteger(Number(f)), Df = (f) => f.endsWith("%") && ot(f.slice(0, -1)), ul = (f) => Xv.test(f), kv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Qv.test(f) && !Vv.test(f)
), hm = () => !1, Jv = (f) => Lv.test(f), Wv = (f) => Zv.test(f), $v = (f) => !Q(f) && !V(f), Fv = (f) => Qa(f, pm, hm), Q = (f) => mm.test(f), Pl = (f) => Qa(f, bm, Kv), Uf = (f) => Qa(f, l0, ot), Pd = (f) => Qa(f, vm, hm), Iv = (f) => Qa(f, gm, Wv), ai = (f) => Qa(f, Sm, Jv), V = (f) => ym.test(f), jn = (f) => Va(f, bm), Pv = (f) => Va(f, a0), tm = (f) => Va(f, vm), t0 = (f) => Va(f, pm), e0 = (f) => Va(f, gm), ni = (f) => Va(f, Sm, !0), Qa = (f, y, m) => {
  const o = mm.exec(f);
  return o ? o[1] ? y(o[1]) : m(o[2]) : !1;
}, Va = (f, y, m = !1) => {
  const o = ym.exec(f);
  return o ? o[1] ? y(o[1]) : m : !1;
}, vm = (f) => f === "position" || f === "percentage", gm = (f) => f === "image" || f === "url", pm = (f) => f === "length" || f === "size" || f === "bg-size", bm = (f) => f === "length", l0 = (f) => f === "number", a0 = (f) => f === "family-name", Sm = (f) => f === "shadow", n0 = () => {
  const f = kt("color"), y = kt("font"), m = kt("text"), o = kt("font-weight"), _ = kt("tracking"), C = kt("leading"), R = kt("breakpoint"), B = kt("container"), M = kt("spacing"), g = kt("radius"), j = kt("shadow"), Y = kt("inset-shadow"), F = kt("text-shadow"), lt = kt("drop-shadow"), ut = kt("blur"), st = kt("perspective"), ft = kt("aspect"), At = kt("ease"), G = kt("animate"), w = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], Z = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], I = () => [...Z(), V, Q], at = () => ["auto", "hidden", "clip", "visible", "scroll"], $ = () => ["auto", "contain", "none"], L = () => [V, Q, M], Nt = () => [Xa, "full", "auto", ...L()], ue = () => [Rl, "none", "subgrid", V, Q], Rt = () => ["auto", {
    span: ["full", Rl, V, Q]
  }, Rl, V, Q], St = () => [Rl, "auto", V, Q], Ht = () => ["auto", "min", "max", "fr", V, Q], Ft = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], qt = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], S = () => ["auto", ...L()], H = () => [Xa, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...L()], U = () => [f, V, Q], vt = () => [...Z(), tm, Pd, {
    position: [V, Q]
  }], A = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], s = () => ["auto", "cover", "contain", t0, Fv, {
    size: [V, Q]
  }], T = () => [Df, jn, Pl], D = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    g,
    V,
    Q
  ], q = () => ["", ot, jn, Pl], W = () => ["solid", "dashed", "dotted", "double"], tt = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], K = () => [ot, Df, tm, Pd], wt = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    ut,
    V,
    Q
  ], Et = () => ["none", ot, V, Q], Be = () => ["none", ot, V, Q], il = () => [ot, V, Q], cl = () => [Xa, "full", ...L()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ul],
      breakpoint: [ul],
      color: [kv],
      container: [ul],
      "drop-shadow": [ul],
      ease: ["in", "out", "in-out"],
      font: [$v],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ul],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ul],
      shadow: [ul],
      spacing: ["px", ot],
      text: [ul],
      "text-shadow": [ul],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", Xa, Q, V, ft]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [ot, Q, V, B]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": w()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": w()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: I()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: at()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": at()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": at()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: $()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": $()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": $()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: Nt()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": Nt()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": Nt()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: Nt()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: Nt()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: Nt()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: Nt()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: Nt()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: Nt()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Rl, "auto", V, Q]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Xa, "full", "auto", B, ...L()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [ot, Xa, "auto", "initial", "none", Q]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", ot, V, Q]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", ot, V, Q]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Rl, "first", "last", "none", V, Q]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ue()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: Rt()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": St()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": St()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ue()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: Rt()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": St()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": St()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": Ht()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Ht()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: L()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": L()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": L()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Ft(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...qt(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...qt()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Ft()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...qt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...qt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Ft()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...qt(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...qt()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: L()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: L()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: L()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: L()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: L()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: L()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: L()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: L()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: L()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: S()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: S()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: S()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: S()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: S()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: S()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: S()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: S()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: S()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": L()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": L()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: H()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [B, "screen", ...H()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          B,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...H()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          B,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [R]
          },
          ...H()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...H()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...H()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...H()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", m, jn, Pl]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [o, V, Uf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Df, Q]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Pv, Q, y]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [_, V, Q]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [ot, "none", V, Uf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          C,
          ...L()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", V, Q]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", V, Q]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: U()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: U()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...W(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [ot, "from-font", "auto", V, Pl]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: U()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [ot, "auto", V, Q]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: L()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", V, Q]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", V, Q]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: vt()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: A()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: s()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Rl, V, Q],
          radial: ["", V, Q],
          conic: [Rl, V, Q]
        }, e0, Iv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: U()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: T()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: T()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: T()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: U()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: U()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: U()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: D()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": D()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": D()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": D()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": D()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": D()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": D()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": D()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": D()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": D()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": D()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": D()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": D()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": D()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": D()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: q()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": q()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": q()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": q()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": q()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": q()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": q()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": q()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": q()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": q()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": q()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...W(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...W(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: U()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": U()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": U()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": U()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": U()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": U()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": U()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": U()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": U()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: U()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...W(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [ot, V, Q]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", ot, jn, Pl]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: U()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          j,
          ni,
          ai
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: U()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", Y, ni, ai]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": U()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: q()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: U()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [ot, Pl]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": U()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": q()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": U()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", F, ni, ai]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": U()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [ot, V, Q]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...tt(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": tt()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [ot]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": K()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": K()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": U()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": U()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": K()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": K()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": U()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": U()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": K()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": K()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": U()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": U()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": K()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": K()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": U()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": U()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": K()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": K()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": U()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": U()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": K()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": K()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": U()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": U()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": K()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": K()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": U()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": U()
      }],
      "mask-image-radial": [{
        "mask-radial": [V, Q]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": K()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": K()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": U()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": U()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": Z()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [ot]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": K()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": K()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": U()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": U()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: vt()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: A()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: s()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", V, Q]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          V,
          Q
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: wt()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [ot, V, Q]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [ot, V, Q]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          lt,
          ni,
          ai
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": U()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", ot, V, Q]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [ot, V, Q]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", ot, V, Q]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [ot, V, Q]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", ot, V, Q]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          V,
          Q
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": wt()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [ot, V, Q]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [ot, V, Q]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", ot, V, Q]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [ot, V, Q]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", ot, V, Q]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [ot, V, Q]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [ot, V, Q]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", ot, V, Q]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": L()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": L()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": L()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", V, Q]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [ot, "initial", V, Q]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", At, V, Q]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [ot, V, Q]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", G, V, Q]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [st, V, Q]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": I()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Et()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Et()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Et()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Et()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: Be()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": Be()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": Be()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": Be()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: il()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": il()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": il()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [V, Q, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: I()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: cl()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": cl()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": cl()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": cl()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: U()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: U()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", V, Q]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": L()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": L()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": L()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": L()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": L()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": L()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": L()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": L()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": L()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": L()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": L()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": L()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": L()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": L()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": L()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": L()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": L()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": L()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", V, Q]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...U()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [ot, jn, Pl, Uf]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...U()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, u0 = /* @__PURE__ */ jv(n0);
function la(...f) {
  return u0(fm(f));
}
function em(f, y) {
  if (typeof f == "function")
    return f(y);
  f != null && (f.current = y);
}
function i0(...f) {
  return (y) => {
    let m = !1;
    const o = f.map((_) => {
      const C = em(_, y);
      return !m && typeof C == "function" && (m = !0), C;
    });
    if (m)
      return () => {
        for (let _ = 0; _ < o.length; _++) {
          const C = o[_];
          typeof C == "function" ? C() : em(f[_], null);
        }
      };
  };
}
var Rf = { exports: {} }, Gn = {};
var lm;
function c0() {
  if (lm) return Gn;
  lm = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function m(o, _, C) {
    var R = null;
    if (C !== void 0 && (R = "" + C), _.key !== void 0 && (R = "" + _.key), "key" in _) {
      C = {};
      for (var B in _)
        B !== "key" && (C[B] = _[B]);
    } else C = _;
    return _ = C.ref, {
      $$typeof: f,
      type: o,
      key: R,
      ref: _ !== void 0 ? _ : null,
      props: C
    };
  }
  return Gn.Fragment = y, Gn.jsx = m, Gn.jsxs = m, Gn;
}
var am;
function f0() {
  return am || (am = 1, Rf.exports = c0()), Rf.exports;
}
var nm = f0();
// @__NO_SIDE_EFFECTS__
function o0(f) {
  const y = /* @__PURE__ */ r0(f), m = et.forwardRef((o, _) => {
    const { children: C, ...R } = o, B = et.Children.toArray(C), M = B.find(m0);
    if (M) {
      const g = M.props.children, j = B.map((Y) => Y === M ? et.Children.count(g) > 1 ? et.Children.only(null) : et.isValidElement(g) ? g.props.children : null : Y);
      return /* @__PURE__ */ nm.jsx(y, { ...R, ref: _, children: et.isValidElement(g) ? et.cloneElement(g, void 0, j) : null });
    }
    return /* @__PURE__ */ nm.jsx(y, { ...R, ref: _, children: C });
  });
  return m.displayName = `${f}.Slot`, m;
}
var s0 = /* @__PURE__ */ o0("Slot");
// @__NO_SIDE_EFFECTS__
function r0(f) {
  const y = et.forwardRef((m, o) => {
    const { children: _, ...C } = m;
    if (et.isValidElement(_)) {
      const R = h0(_), B = y0(C, _.props);
      return _.type !== et.Fragment && (B.ref = o ? i0(o, R) : R), et.cloneElement(_, B);
    }
    return et.Children.count(_) > 1 ? et.Children.only(null) : null;
  });
  return y.displayName = `${f}.SlotClone`, y;
}
var d0 = /* @__PURE__ */ Symbol("radix.slottable");
function m0(f) {
  return et.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === d0;
}
function y0(f, y) {
  const m = { ...y };
  for (const o in y) {
    const _ = f[o], C = y[o];
    /^on[A-Z]/.test(o) ? _ && C ? m[o] = (...B) => {
      const M = C(...B);
      return _(...B), M;
    } : _ && (m[o] = _) : o === "style" ? m[o] = { ..._, ...C } : o === "className" && (m[o] = [_, C].filter(Boolean).join(" "));
  }
  return { ...f, ...m };
}
function h0(f) {
  let y = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, m = y && "isReactWarning" in y && y.isReactWarning;
  return m ? f.ref : (y = Object.getOwnPropertyDescriptor(f, "ref")?.get, m = y && "isReactWarning" in y && y.isReactWarning, m ? f.props.ref : f.props.ref || f.ref);
}
const v0 = gv(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function $t({
  className: f,
  variant: y = "default",
  size: m = "default",
  asChild: o = !1,
  ..._
}) {
  const C = o ? s0 : "button";
  return /* @__PURE__ */ et.createElement(
    C,
    {
      "data-slot": "button",
      "data-variant": y,
      "data-size": m,
      className: la(v0({ variant: y, size: m, className: f })),
      ..._
    }
  );
}
function ii({ className: f, type: y, ...m }) {
  return /* @__PURE__ */ et.createElement(
    "input",
    {
      type: y,
      "data-slot": "input",
      className: la(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        f
      ),
      ...m
    }
  );
}
function g0({ className: f, ...y }) {
  return /* @__PURE__ */ et.createElement(
    "div",
    {
      "data-slot": "card",
      className: la(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        f
      ),
      ...y
    }
  );
}
function p0({ className: f, ...y }) {
  return /* @__PURE__ */ et.createElement(
    "div",
    {
      "data-slot": "card-header",
      className: la(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        f
      ),
      ...y
    }
  );
}
function b0({ className: f, ...y }) {
  return /* @__PURE__ */ et.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: la("leading-none font-semibold", f),
      ...y
    }
  );
}
function S0({ className: f, ...y }) {
  return /* @__PURE__ */ et.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: la("text-sm text-muted-foreground", f),
      ...y
    }
  );
}
function E0({ className: f, ...y }) {
  return /* @__PURE__ */ et.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: la("px-6", f),
      ...y
    }
  );
}
function z0({ value: f }) {
  const [y, m] = et.useState(""), [o, _] = et.useState(null), [C, R] = et.useState(!1), [B, M] = et.useState("");
  async function g(lt) {
    R(!0), M(
      lt ? "Checking card proof and mTLS identity. Approve the Windows prompt if requested." : "Checking saved certificate…"
    );
    try {
      const ut = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: lt }
      );
      _(ut), M(
        ut.enabled ? ut.path ? "Verified SSH certificate" : "Ready to enroll" : "SSH issuer not configured for this build."
      );
    } catch (ut) {
      _(null), M(String(ut));
    } finally {
      R(!1);
    }
  }
  E.useEffect(() => {
    g(!1);
  }, [f]);
  const [j, Y] = et.useState("");
  E.useEffect(() => {
    const lt = Uint8Array.from(
      atob(f.split(" ")[1]),
      (ut) => ut.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", lt).then((ut) => {
      Y(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(ut))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => m("Could not verify fingerprint."));
  }, [f]);
  async function F() {
    try {
      await navigator.clipboard.writeText(f), m("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      m("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ E.createElement("article", null, /* @__PURE__ */ E.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ E.createElement(im, { size: 18 }), " SSH access · Slot 9a"), /* @__PURE__ */ E.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ E.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ E.createElement("p", { className: "text-sm text-muted-foreground" }, "Your mTLS certificate stays on the card. The issuer checks the origin and PIN policy of its key before signing a temporary SSH certificate."), /* @__PURE__ */ E.createElement("p", { role: "status" }, B), o?.expires && /* @__PURE__ */ E.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ E.createElement("p", null, o.principal, " · Expires", " ", new Date(o.expires * 1e3).toLocaleString()), /* @__PURE__ */ E.createElement("code", { className: "block break-all text-xs select-all" }, o.path)), /* @__PURE__ */ E.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ E.createElement(
    $t,
    {
      disabled: C || !j || o?.enabled === !1,
      onClick: () => g(!0)
    },
    o?.path ? "Renew SSH certificate" : "Request SSH certificate"
  ), /* @__PURE__ */ E.createElement(
    $t,
    {
      variant: "outline",
      disabled: C,
      onClick: () => g(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ E.createElement("p", { className: "break-all font-mono text-xs" }, j), o?.enabled === !1 && /* @__PURE__ */ E.createElement(E.Fragment, null, /* @__PURE__ */ E.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ E.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ E.createElement($t, { disabled: !j, onClick: F }, /* @__PURE__ */ E.createElement(uv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ E.createElement("p", { "aria-live": "polite" }, y)), o && (!o.enabled || o.path) && /* @__PURE__ */ E.createElement(
    T0,
    {
      key: o.path || f,
      publicKey: f,
      principal: o.principal
    }
  ));
}
function T0({
  publicKey: f,
  principal: y
}) {
  const [m, o] = et.useState(!1), [_, C] = et.useState([]), [R, B] = et.useState(""), [M, g] = et.useState(""), j = _.length === 2 && _.every((lt) => lt.authenticated);
  function Y() {
    C([]), g(""), B("");
  }
  async function F(lt) {
    if (lt.preventDefault(), m) return;
    const ut = new FormData(lt.currentTarget), st = (G) => String(ut.get(G) || "").trim(), ft = [st("first"), st("second")], At = st("user");
    if (Y(), !At || ft.some((G) => !G) || ft[0].toLowerCase() === ft[1].toLowerCase()) {
      B("Enter your username and two different hosts.");
      return;
    }
    o(!0), B(
      "Checking the Windows agent, then each host. Count PIN prompts and approve only requests you expect. Touch the card if it flashes."
    );
    try {
      const G = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: At, hosts: ft, key: f, certificate: !!y }
      );
      C(G), B(
        G.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (G) {
      B(String(G));
    } finally {
      o(!1);
    }
  }
  return /* @__PURE__ */ E.createElement(
    "form",
    {
      onSubmit: F,
      onChange: Y,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ E.createElement("h2", { className: "font-semibold" }, y ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ E.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ E.createElement("fieldset", { className: "grid gap-3", disabled: m }, /* @__PURE__ */ E.createElement("label", null, y ? "Certificate principal" : "SSH username", /* @__PURE__ */ E.createElement(
      ii,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: y || "",
        readOnly: !!y,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ E.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ E.createElement("label", null, "First host", /* @__PURE__ */ E.createElement(
      ii,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ E.createElement("label", null, "Second host", /* @__PURE__ */ E.createElement(
      ii,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ E.createElement($t, { type: "submit", variant: "outline" }, m ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ E.createElement("p", { role: "status" }, R),
    _.map((lt) => /* @__PURE__ */ E.createElement("p", { key: lt.host, className: "break-all" }, /* @__PURE__ */ E.createElement("strong", null, lt.host), " · ", lt.detail)),
    j && /* @__PURE__ */ E.createElement("section", null, /* @__PURE__ */ E.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ E.createElement("p", null, "Only you can see agent prompts. Count PIN requests separately from hardware touches."), /* @__PURE__ */ E.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((lt) => /* @__PURE__ */ E.createElement(
      $t,
      {
        type: "button",
        key: lt,
        variant: M === lt ? "default" : "outline",
        "aria-pressed": M === lt,
        onClick: () => g(lt)
      },
      lt
    ))), /* @__PURE__ */ E.createElement("p", { "aria-live": "polite" }, M === "One" ? "One PIN covered both hosts in this test." : M === "None" ? "Both logins worked without a fresh PIN. The agent may already be unlocked." : M ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function A0(f, y) {
  function m(G) {
    const w = new Set(G.ekuOids ?? []), Z = [];
    return w.has("1.3.6.1.5.5.7.3.2") && Z.push("mTLS / client authentication"), w.has("1.3.6.1.5.5.7.3.4") && Z.push("S/MIME email protection"), w.has("1.3.6.1.4.1.311.10.3.12") && Z.push("Office document signing"), w.has("1.3.6.1.5.5.7.3.3") && Z.push("code signing"), !Z.length && w.size && Z.push("Other certificate usage"), Z.length || Z.push("No enhanced key usage listed"), Z.join(" / ");
  }
  function o(G) {
    const w = Date.parse(G);
    return Number.isNaN(w) ? G : new Date(w).toLocaleString();
  }
  function _(G) {
    const w = Date.parse(G.notAfter);
    return !Number.isNaN(w) && w <= Date.now();
  }
  function C(G) {
    return G.expected_eku_oids ?? G.expectedEkuOids ?? [];
  }
  function R(G, w) {
    if (!w) return !0;
    const Z = w.toLowerCase();
    return (G.simpleName ?? "").toLowerCase() === Z || (G.subject ?? "").split(",").some((I) => I.trim().toLowerCase() === `cn=${Z}`) || (G.dnsNames ?? []).some(
      (I) => I.toLowerCase() === Z
    ) || (G.emailNames ?? []).some(
      (I) => I.toLowerCase() === Z
    );
  }
  function B(G) {
    const w = f?.profiles ?? [], Z = new Map(
      (f?.profileIdentities ?? []).map((I) => [I.profileId, I])
    );
    return w.filter((I) => {
      const at = C(I), $ = Z.get(I.id), L = $ ? R(G, $.identity) || $.san && R(G, $.san) : !1, Nt = at.length > 0 ? at.every((ue) => (G.ekuOids ?? []).includes(ue)) : !0;
      return L || !f?.session && Nt;
    });
  }
  function M() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((G) => G.pki_mount ?? G.pkiMount).filter(Boolean)
      )
    ];
  }
  function g(G) {
    const Z = B(G).map((at) => at.pki_mount ?? at.pkiMount).find(Boolean);
    if (Z) return Z;
    const I = M();
    return I.length === 1 ? I[0] : null;
  }
  function j(G) {
    const w = (G.issuer ?? "").toLowerCase();
    return w.includes("northlake pki") || w.includes("northlake identity issuing ca") || w.includes("openbao");
  }
  function Y(G) {
    return B(G).length > 0 || j(G);
  }
  function F(G, w) {
    const Z = C(w);
    if (!Z.length) return "";
    const I = Z.filter(
      (at) => !(G.ekuOids ?? []).includes(at)
    );
    return I.length ? ` Missing expected EKU ${I.join(", ")}.` : "";
  }
  function lt(G) {
    const w = new Set(G.ekuOids ?? []);
    return w.has("1.3.6.1.5.5.7.3.2") ? { label: "TLS client-auth ready", className: "good", message: "" } : w.size ? {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication."
    } : {
      label: "No client-auth EKU",
      className: "warning",
      message: "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present."
    };
  }
  function ut(G) {
    return [...y.get(G) ?? []].filter((Z) => !_(Z)).sort((Z, I) => Date.parse(I.notAfter) - Date.parse(Z.notAfter))[0] ?? null;
  }
  function st(G) {
    if (_(G))
      return { label: "Expired", className: "expired" };
    const w = B(G);
    return w.length ? w.some((I) => ut(I.id)?.thumbprint?.toLowerCase() === G.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : j(G) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function ft(G, w = 14) {
    const Z = Date.parse(G.notAfter);
    return !Number.isNaN(Z) && Z > Date.now() && Z <= Date.now() + w * 24 * 60 * 60 * 1e3;
  }
  function At(G) {
    const w = B(G);
    if (!w.length)
      return j(G) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const Z = w.map(($) => $.label).join(", "), I = w.map(($) => F(G, $)).filter(Boolean).join(" "), at = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${w.length > 1 ? "s" : ""} on ${at}: ${Z}.${I}` : `Matches configured OpenBao profile EKU${w.length > 1 ? "s" : ""} on ${at}: ${Z}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: m,
    formatCertificateDate: o,
    isExpired: _,
    matchingConfiguredProfiles: B,
    pkiMountForCertificate: g,
    isAppManageableCertificate: Y,
    tlsReadiness: lt,
    certificateLifecycle: st,
    expiringSoon: ft,
    configuredProfileLabel: At
  };
}
const { invoke: Wt } = window.__TAURI__.core, _0 = [
  ["Windows", fv],
  ["YubiKey", vv],
  ["SSH keys", im],
  ["Trust", yv],
  ["Settings", dv]
], O0 = ["9a", "9c", "9d", "9e"];
function ui({ title: f, value: y, set: m, items: o }) {
  return /* @__PURE__ */ E.createElement("label", null, f, /* @__PURE__ */ E.createElement("select", { value: y, onChange: (_) => m(_.target.value) }, o.map((_) => /* @__PURE__ */ E.createElement("option", { key: _ }, _))));
}
function ta({ title: f, detail: y, children: m }) {
  return /* @__PURE__ */ E.createElement(g0, null, /* @__PURE__ */ E.createElement(p0, null, /* @__PURE__ */ E.createElement(b0, null, f), y && /* @__PURE__ */ E.createElement(S0, null, y)), /* @__PURE__ */ E.createElement(E0, { className: "space-y-4" }, m));
}
function M0() {
  const [f, y] = et.useState(null), [m, o] = et.useState("Windows"), [_, C] = et.useState(""), [R, B] = et.useState(!1), [M, g] = et.useState(!1), [j, Y] = et.useState("9a"), [F, lt] = et.useState("eccp256"), [ut, st] = et.useState("once"), [ft, At] = et.useState("never"), G = et.useRef(0), w = et.useRef(!1);
  async function Z() {
    const A = ++G.current;
    try {
      const s = await Wt("get_app_status"), [T, D, q, W] = await Promise.allSettled([
        Wt("list_embedded_roots"),
        Wt("list_all_personal_certificates"),
        Wt("list_yubikey_certificates"),
        s.session ? Wt("list_certificate_status") : Promise.resolve([])
      ]);
      if (A !== G.current) return;
      y({
        status: s,
        roots: T.value || [],
        personal: D.value || [],
        card: q.value || [],
        index: new Map(
          (W.value || []).map((tt) => [tt.profileId, tt.certificates])
        ),
        errors: [T, D, q, W].map(
          (tt) => tt.status === "rejected" ? String(tt.reason) : ""
        )
      });
    } catch (s) {
      A === G.current && (y(null), C(String(s)));
    }
  }
  et.useEffect(() => {
    let A = !1;
    const s = window.__TAURI__.event.listen("session-changed", () => {
      A || Z();
    });
    return Z(), () => {
      A = !0, s.then((T) => T());
    };
  }, []);
  async function I(A, s = "Working…") {
    if (!w.current) {
      w.current = !0, g(!0), C(s);
      try {
        C(await A() || "Done.");
      } catch (T) {
        C(String(T));
      } finally {
        await Z(), w.current = !1, g(!1);
      }
    }
  }
  if (!f)
    return /* @__PURE__ */ E.createElement("main", null, /* @__PURE__ */ E.createElement("p", null, _ || "Opening certificate stores…"), /* @__PURE__ */ E.createElement($t, { onClick: Z }, "Retry"));
  const { status: at, roots: $, personal: L, card: Nt, index: ue, errors: Rt } = f, St = at.session, Ht = A0(at, ue), Ft = Nt.find((A) => A.slot === "9a")?.sshPublicKey, qt = at.profiles || [], S = Nt.find((A) => A.slot === j);
  function H(A, s = null) {
    const T = s?.slot || j;
    confirm(
      s ? s.certificate ? "Reuse the key in " + T + " and replace certificate " + s.certificate.serialNumber + "?" : "Resume with the existing key in " + T + " for " + A.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + F + " key in " + T + "? PIN " + ut + ", touch " + ft + ". Interrupted issuance may leave a key on the card."
    ) && I(async () => {
      let D;
      try {
        D = await Wt("issue_yubikey_certificate", {
          request: {
            profileId: A.id,
            slot: T,
            algorithm: F,
            pinPolicy: ut,
            touchPolicy: ft,
            replaceExisting: !!s,
            expectedThumbprint: s?.certificate?.thumbprint ?? null
          }
        });
      } catch (q) {
        return String(q) + " · Check slot " + T + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + D.thumbprint + " · " + (D.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  function U(A, s = null) {
    const T = Ht.pkiMountForCertificate(A), D = Ht.isAppManageableCertificate(A), q = Ht.isExpired(A), W = Ht.tlsReadiness(A), tt = Ht.matchingConfiguredProfiles(A), K = !s && !D && q;
    function wt() {
      confirm(
        K ? "Remove this expired local Windows copy only?" : "Revoke " + A.serialNumber + " at " + T + " and remove the certificate? SSH access remains active. " + (s ? "The key remains in slot " + s.slot + "." : "")
      ) && I(async () => (s ? await Wt("remove_yubikey_certificate", {
        request: {
          slot: s.slot,
          serialNumber: A.serialNumber,
          pkiMount: T
        }
      }) : await Wt("remove_personal_certificate", {
        request: {
          thumbprint: A.thumbprint,
          serialNumber: K ? "" : A.serialNumber,
          pkiMount: K ? null : T,
          revoke: !K
        }
      }), K ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ E.createElement("article", { key: A.thumbprint }, /* @__PURE__ */ E.createElement("strong", null, A.simpleName || A.subject), /* @__PURE__ */ E.createElement("p", null, Ht.certificateLifecycle(A).label, " · ", W.label, " ", Ht.expiringSoon(A) && "· Expires soon"), /* @__PURE__ */ E.createElement("p", null, Ht.certificatePurpose(A), " ·", " ", A.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ E.createElement("p", null, "Expires ", Ht.formatCertificateDate(A.notAfter)), /* @__PURE__ */ E.createElement("p", null, Ht.configuredProfileLabel(A)), W.message && /* @__PURE__ */ E.createElement("p", { role: "alert" }, W.message), /* @__PURE__ */ E.createElement("details", null, /* @__PURE__ */ E.createElement("summary", null, "Certificate details"), /* @__PURE__ */ E.createElement("p", null, A.subject), /* @__PURE__ */ E.createElement("p", null, "Issuer · ", A.issuer), /* @__PURE__ */ E.createElement("p", null, "Serial · ", A.serialNumber), /* @__PURE__ */ E.createElement("p", null, A.thumbprint), /* @__PURE__ */ E.createElement("p", null, [...A.emailNames || [], ...A.dnsNames || []].join(", "))), /* @__PURE__ */ E.createElement("div", { className: "flex flex-wrap gap-2" }, s && D && s.hasPrivateKey && tt.map((Et) => /* @__PURE__ */ E.createElement(
      $t,
      {
        key: Et.id,
        disabled: !St,
        onClick: () => H(Et, s)
      },
      "Renew ",
      Et.label
    )), (D || K) && /* @__PURE__ */ E.createElement(
      $t,
      {
        variant: "destructive",
        disabled: !K && (!St || !T),
        onClick: wt
      },
      K ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function vt() {
    if (R) {
      try {
        await Wt("cancel_login");
      } catch (A) {
        C(String(A));
      }
      return;
    }
    B(!0), C("Finish sign-in in your browser.");
    try {
      await Wt("login"), C("Signed in.");
    } catch (A) {
      C(String(A));
    } finally {
      B(!1), await Z();
    }
  }
  return /* @__PURE__ */ E.createElement("main", null, /* @__PURE__ */ E.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ E.createElement("div", null, /* @__PURE__ */ E.createElement("small", null, at.deploymentName), /* @__PURE__ */ E.createElement("h1", null, "Certificates")), /* @__PURE__ */ E.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ E.createElement(
    $t,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: M || R,
      onClick: Z
    },
    /* @__PURE__ */ E.createElement(sv, { size: 16 })
  ), /* @__PURE__ */ E.createElement(
    $t,
    {
      disabled: M || !at.configured,
      onClick: () => St ? I(async () => (await Wt("logout"), "Signed out.")) : vt()
    },
    R ? "Cancel" : St ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ E.createElement("p", null, St ? St.identity + " · Session expires " + new Date(St.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke certificates."), !at.configured && /* @__PURE__ */ E.createElement("p", { role: "alert" }, at.configurationMessage), /* @__PURE__ */ E.createElement("nav", { className: "flex flex-wrap gap-1" }, _0.map(([A, s]) => /* @__PURE__ */ E.createElement(
    $t,
    {
      key: A,
      variant: m === A ? "default" : "ghost",
      "aria-pressed": m === A,
      onClick: () => o(A)
    },
    /* @__PURE__ */ E.createElement(s, { size: 15 }),
    A
  ))), _ && /* @__PURE__ */ E.createElement("p", { role: "status" }, _), /* @__PURE__ */ E.createElement("fieldset", { disabled: M || R }, m === "Windows" && /* @__PURE__ */ E.createElement(E.Fragment, null, /* @__PURE__ */ E.createElement(
    ta,
    {
      title: "Windows certificates",
      detail: "New private keys stay in the Windows software key store."
    },
    Rt[3] && /* @__PURE__ */ E.createElement("p", { role: "alert" }, Rt[3]),
    !qt.length && /* @__PURE__ */ E.createElement("p", null, "No profiles configured."),
    qt.map((A) => {
      const s = ue.get(A.id) || [];
      return /* @__PURE__ */ E.createElement("article", { key: A.id }, /* @__PURE__ */ E.createElement("strong", null, A.label), /* @__PURE__ */ E.createElement("p", null, A.description), /* @__PURE__ */ E.createElement("p", null, s.length, " installed ·", " ", s.filter(Ht.isExpired).length, " expired"), /* @__PURE__ */ E.createElement(
        $t,
        {
          disabled: !St || !!Rt[3],
          onClick: () => {
            confirm(
              s.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && I(async () => {
              const T = await Wt("issue_certificate", {
                profileId: A.id,
                replaceExisting: s.length > 0
              });
              return "Installed " + T.thumbprint + " " + (T.warnings || []).join(" ");
            });
          }
        },
        s.length ? "Replace" : "Request"
      ));
    })
  ), /* @__PURE__ */ E.createElement(
    ta,
    {
      title: "Installed certificates",
      detail: "Current user · Personal"
    },
    Rt[1] || L.filter((A) => A.hasPrivateKey || A.ekuOids?.length).map((A) => U(A)),
    !Rt[1] && !L.length && /* @__PURE__ */ E.createElement("p", null, "No personal certificates.")
  )), m === "YubiKey" && /* @__PURE__ */ E.createElement(E.Fragment, null, /* @__PURE__ */ E.createElement(
    ta,
    {
      title: "PIV enrollment",
      detail: "Connect one YubiKey. Enter your PIN only in the Windows PIV dialog. Touch the card if it flashes."
    },
    Rt[2] && /* @__PURE__ */ E.createElement("p", { role: "alert" }, Rt[2]),
    /* @__PURE__ */ E.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ E.createElement(
      ui,
      {
        title: "Slot",
        value: j,
        set: Y,
        items: O0
      }
    ), /* @__PURE__ */ E.createElement(
      "fieldset",
      {
        disabled: !S || S.hasPrivateKey || !!S.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ E.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ E.createElement(
        ui,
        {
          title: "Algorithm",
          value: F,
          set: lt,
          items: [
            "eccp256",
            "eccp384",
            "rsa2048",
            "rsa3072",
            "rsa4096"
          ]
        }
      ),
      /* @__PURE__ */ E.createElement(
        ui,
        {
          title: "PIN policy",
          value: ut,
          set: st,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ E.createElement(
        ui,
        {
          title: "Touch policy",
          value: ft,
          set: At,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    j !== "9a" && /* @__PURE__ */ E.createElement("p", { role: "alert" }, "Use 9a for browser authentication and SSH export."),
    !S?.hasPrivateKey && !S?.certificate && ft === "never" && /* @__PURE__ */ E.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !S?.hasPrivateKey && ut === "never" && /* @__PURE__ */ E.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    S && (S.hasPrivateKey || S.certificate) && /* @__PURE__ */ E.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    S?.hasPrivateKey && !S.certificate && /* @__PURE__ */ E.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    qt.map((A) => /* @__PURE__ */ E.createElement("article", { key: A.id }, /* @__PURE__ */ E.createElement("strong", null, A.label), /* @__PURE__ */ E.createElement("p", null, A.description), /* @__PURE__ */ E.createElement(
      $t,
      {
        disabled: !St || !S || !!S.certificate,
        onClick: () => H(A, S?.hasPrivateKey ? S : null)
      },
      S?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      j
    )))
  ), /* @__PURE__ */ E.createElement(ta, { title: "PIV slots" }, Nt.map((A) => /* @__PURE__ */ E.createElement("div", { key: A.slot }, /* @__PURE__ */ E.createElement("strong", null, A.slot, " · ", A.label), /* @__PURE__ */ E.createElement("p", null, A.hasPrivateKey ? [
    A.keyAlgorithm,
    "PIN " + A.pinPolicy,
    "Touch " + A.touchPolicy
  ].join(" · ") : "No private key detected"), A.certificate ? U(A.certificate, A) : /* @__PURE__ */ E.createElement("p", null, "No certificate"))))), m === "SSH keys" && /* @__PURE__ */ E.createElement(
    ta,
    {
      title: "Kanidm SSH keys",
      detail: "Only the public key is copied. Refresh after changing cards."
    },
    Rt[2] || (Ft ? /* @__PURE__ */ E.createElement(z0, { key: Ft, value: Ft }) : /* @__PURE__ */ E.createElement("p", null, "Insert a YubiKey with a P-256 or RSA-2048 authentication certificate in 9a and refresh. Use YubiKey to enroll a new card."))
  ), m === "Trust" && /* @__PURE__ */ E.createElement(
    ta,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    Rt[0] || ($.length ? $.map((A) => /* @__PURE__ */ E.createElement("article", { key: A.id }, /* @__PURE__ */ E.createElement("strong", null, A.subject), /* @__PURE__ */ E.createElement("p", { className: "font-mono break-all" }, A.fingerprint), /* @__PURE__ */ E.createElement("p", null, A.installed ? "Trusted for this user" : A.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", A.notBefore, " – ", A.notAfter), /* @__PURE__ */ E.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ E.createElement(
      $t,
      {
        variant: A.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (A.installed ? "Remove trust for " : "Trust ") + A.subject + `?
` + A.fingerprint
          ) && I(
            () => Wt(
              A.installed ? "remove_root" : "install_root",
              { rootId: A.id }
            )
          );
        }
      },
      A.installed ? "Remove" : "Trust"
    ), A.installed && A.refreshable && /* @__PURE__ */ E.createElement(
      $t,
      {
        variant: "outline",
        onClick: () => I(async () => {
          const s = await Wt("check_root_update", {
            rootId: A.id
          });
          return s.installed ? "Already current." : confirm(
            `Trust updated root?
` + s.subject + `
SHA256 ` + s.fingerprint
          ) ? (await Wt("approve_root_update", {
            rootId: s.id,
            expectedFingerprint: s.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  ), m === "Settings" && /* @__PURE__ */ E.createElement(
    ta,
    {
      title: "Server settings",
      detail: at.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ E.createElement(
      $t,
      {
        variant: "outline",
        disabled: !at.configured,
        onClick: () => I(async () => "Connection trusted. " + ((await Wt("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ E.createElement(
      "form",
      {
        key: JSON.stringify(at.serverSettings),
        onSubmit: (A) => {
          A.preventDefault();
          const s = Object.fromEntries(
            Array.from(new FormData(A.currentTarget), ([T, D]) => [
              T,
              String(D).trim() || null
            ])
          );
          I(async () => (await Wt("save_server_settings", {
            settings: { ...s, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ E.createElement("fieldset", { disabled: !!St || R, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([A, s]) => /* @__PURE__ */ E.createElement("label", { key: A }, s, /* @__PURE__ */ E.createElement(
        ii,
        {
          required: A !== "namespace",
          name: A,
          defaultValue: at.serverSettings[A] || ""
        }
      ))), /* @__PURE__ */ E.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ E.createElement($t, { type: "submit" }, "Save settings"), /* @__PURE__ */ E.createElement(
        $t,
        {
          type: "button",
          variant: "outline",
          disabled: !at.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && I(async () => (await Wt("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
Ih.createRoot(document.getElementById("root")).render(/* @__PURE__ */ E.createElement(M0, null));
