function Vh(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var _f = { exports: {} }, lt = {};
var jd;
function Zh() {
  if (jd) return lt;
  jd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), _ = /* @__PURE__ */ Symbol.for("react.profiler"), N = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), Y = /* @__PURE__ */ Symbol.for("react.activity"), P = Symbol.iterator;
  function Mt(s) {
    return s === null || typeof s != "object" ? null : (s = P && s[P] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var gt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, dt = Object.assign, mt = {};
  function Ct(s, z, D) {
    this.props = s, this.context = z, this.refs = mt, this.updater = D || gt;
  }
  Ct.prototype.isReactComponent = {}, Ct.prototype.setState = function(s, z) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, z, "setState");
  }, Ct.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function V() {
  }
  V.prototype = Ct.prototype;
  function G(s, z, D) {
    this.props = s, this.context = z, this.refs = mt, this.updater = D || gt;
  }
  var L = G.prototype = new V();
  L.constructor = G, dt(L, Ct.prototype), L.isPureReactComponent = !0;
  var F = Array.isArray;
  function et() {
  }
  var $ = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function xt(s, z, D) {
    var q = D.ref;
    return {
      $$typeof: f,
      type: s,
      key: z,
      ref: q !== void 0 ? q : null,
      props: D
    };
  }
  function ne(s, z) {
    return xt(s.type, z, s.props);
  }
  function Rt(s) {
    return typeof s == "object" && s !== null && s.$$typeof === f;
  }
  function pt(s) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(D) {
      return z[D];
    });
  }
  var Ht = /\/+/g;
  function $t(s, z) {
    return typeof s == "object" && s !== null && s.key != null ? pt("" + s.key) : z.toString(36);
  }
  function qt(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(et, et) : (s.status = "pending", s.then(
          function(z) {
            s.status === "pending" && (s.status = "fulfilled", s.value = z);
          },
          function(z) {
            s.status === "pending" && (s.status = "rejected", s.reason = z);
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
  function S(s, z, D, q, W) {
    var tt = typeof s;
    (tt === "undefined" || tt === "boolean") && (s = null);
    var k = !1;
    if (s === null) k = !0;
    else
      switch (tt) {
        case "bigint":
        case "string":
        case "number":
          k = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case f:
            case h:
              k = !0;
              break;
            case j:
              return k = s._init, S(
                k(s._payload),
                z,
                D,
                q,
                W
              );
          }
      }
    if (k)
      return W = W(s), k = q === "" ? "." + $t(s, 0) : q, F(W) ? (D = "", k != null && (D = k.replace(Ht, "$&/") + "/"), S(W, z, D, "", function(Be) {
        return Be;
      })) : W != null && (Rt(W) && (W = ne(
        W,
        D + (W.key == null || s && s.key === W.key ? "" : ("" + W.key).replace(
          Ht,
          "$&/"
        ) + "/") + k
      )), z.push(W)), 1;
    k = 0;
    var Xt = q === "" ? "." : q + ":";
    if (F(s))
      for (var St = 0; St < s.length; St++)
        q = s[St], tt = Xt + $t(q, St), k += S(
          q,
          z,
          D,
          tt,
          W
        );
    else if (St = Mt(s), typeof St == "function")
      for (s = St.call(s), St = 0; !(q = s.next()).done; )
        q = q.value, tt = Xt + $t(q, St++), k += S(
          q,
          z,
          D,
          tt,
          W
        );
    else if (tt === "object") {
      if (typeof s.then == "function")
        return S(
          qt(s),
          z,
          D,
          q,
          W
        );
      throw z = String(s), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return k;
  }
  function H(s, z, D) {
    if (s == null) return s;
    var q = [], W = 0;
    return S(s, q, "", "", function(tt) {
      return z.call(D, tt, W++);
    }), q;
  }
  function U(s) {
    if (s._status === -1) {
      var z = s._result;
      z = z(), z.then(
        function(D) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = D);
        },
        function(D) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = D);
        }
      ), s._status === -1 && (s._status = 0, s._result = z);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var yt = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  }, A = {
    map: H,
    forEach: function(s, z, D) {
      H(
        s,
        function() {
          z.apply(this, arguments);
        },
        D
      );
    },
    count: function(s) {
      var z = 0;
      return H(s, function() {
        z++;
      }), z;
    },
    toArray: function(s) {
      return H(s, function(z) {
        return z;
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
  return lt.Activity = Y, lt.Children = A, lt.Component = Ct, lt.Fragment = m, lt.Profiler = _, lt.PureComponent = G, lt.StrictMode = o, lt.Suspense = O, lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, lt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return $.H.useMemoCache(s);
    }
  }, lt.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, lt.cacheSignal = function() {
    return null;
  }, lt.cloneElement = function(s, z, D) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var q = dt({}, s.props), W = s.key;
    if (z != null)
      for (tt in z.key !== void 0 && (W = "" + z.key), z)
        !Z.call(z, tt) || tt === "key" || tt === "__self" || tt === "__source" || tt === "ref" && z.ref === void 0 || (q[tt] = z[tt]);
    var tt = arguments.length - 2;
    if (tt === 1) q.children = D;
    else if (1 < tt) {
      for (var k = Array(tt), Xt = 0; Xt < tt; Xt++)
        k[Xt] = arguments[Xt + 2];
      q.children = k;
    }
    return xt(s.type, W, q);
  }, lt.createContext = function(s) {
    return s = {
      $$typeof: R,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: N,
      _context: s
    }, s;
  }, lt.createElement = function(s, z, D) {
    var q, W = {}, tt = null;
    if (z != null)
      for (q in z.key !== void 0 && (tt = "" + z.key), z)
        Z.call(z, q) && q !== "key" && q !== "__self" && q !== "__source" && (W[q] = z[q]);
    var k = arguments.length - 2;
    if (k === 1) W.children = D;
    else if (1 < k) {
      for (var Xt = Array(k), St = 0; St < k; St++)
        Xt[St] = arguments[St + 2];
      W.children = Xt;
    }
    if (s && s.defaultProps)
      for (q in k = s.defaultProps, k)
        W[q] === void 0 && (W[q] = k[q]);
    return xt(s, tt, W);
  }, lt.createRef = function() {
    return { current: null };
  }, lt.forwardRef = function(s) {
    return { $$typeof: B, render: s };
  }, lt.isValidElement = Rt, lt.lazy = function(s) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: s },
      _init: U
    };
  }, lt.memo = function(s, z) {
    return {
      $$typeof: p,
      type: s,
      compare: z === void 0 ? null : z
    };
  }, lt.startTransition = function(s) {
    var z = $.T, D = {};
    $.T = D;
    try {
      var q = s(), W = $.S;
      W !== null && W(D, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(et, yt);
    } catch (tt) {
      yt(tt);
    } finally {
      z !== null && D.types !== null && (z.types = D.types), $.T = z;
    }
  }, lt.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, lt.use = function(s) {
    return $.H.use(s);
  }, lt.useActionState = function(s, z, D) {
    return $.H.useActionState(s, z, D);
  }, lt.useCallback = function(s, z) {
    return $.H.useCallback(s, z);
  }, lt.useContext = function(s) {
    return $.H.useContext(s);
  }, lt.useDebugValue = function() {
  }, lt.useDeferredValue = function(s, z) {
    return $.H.useDeferredValue(s, z);
  }, lt.useEffect = function(s, z) {
    return $.H.useEffect(s, z);
  }, lt.useEffectEvent = function(s) {
    return $.H.useEffectEvent(s);
  }, lt.useId = function() {
    return $.H.useId();
  }, lt.useImperativeHandle = function(s, z, D) {
    return $.H.useImperativeHandle(s, z, D);
  }, lt.useInsertionEffect = function(s, z) {
    return $.H.useInsertionEffect(s, z);
  }, lt.useLayoutEffect = function(s, z) {
    return $.H.useLayoutEffect(s, z);
  }, lt.useMemo = function(s, z) {
    return $.H.useMemo(s, z);
  }, lt.useOptimistic = function(s, z) {
    return $.H.useOptimistic(s, z);
  }, lt.useReducer = function(s, z, D) {
    return $.H.useReducer(s, z, D);
  }, lt.useRef = function(s) {
    return $.H.useRef(s);
  }, lt.useState = function(s) {
    return $.H.useState(s);
  }, lt.useSyncExternalStore = function(s, z, D) {
    return $.H.useSyncExternalStore(
      s,
      z,
      D
    );
  }, lt.useTransition = function() {
    return $.H.useTransition();
  }, lt.version = "19.2.3", lt;
}
var Gd;
function Hf() {
  return Gd || (Gd = 1, _f.exports = Zh()), _f.exports;
}
var ut = Hf();
const C = /* @__PURE__ */ Vh(ut);
var Mf = { exports: {} }, Yn = {}, Of = { exports: {} }, xf = {};
var Xd;
function Lh() {
  return Xd || (Xd = 1, (function(f) {
    function h(S, H) {
      var U = S.length;
      S.push(H);
      t: for (; 0 < U; ) {
        var yt = U - 1 >>> 1, A = S[yt];
        if (0 < _(A, H))
          S[yt] = H, S[U] = A, U = yt;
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
        t: for (var yt = 0, A = S.length, s = A >>> 1; yt < s; ) {
          var z = 2 * (yt + 1) - 1, D = S[z], q = z + 1, W = S[q];
          if (0 > _(D, U))
            q < A && 0 > _(W, D) ? (S[yt] = W, S[q] = U, yt = q) : (S[yt] = D, S[z] = U, yt = z);
          else if (q < A && 0 > _(W, U))
            S[yt] = W, S[q] = U, yt = q;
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
      var N = performance;
      f.unstable_now = function() {
        return N.now();
      };
    } else {
      var R = Date, B = R.now();
      f.unstable_now = function() {
        return R.now() - B;
      };
    }
    var O = [], p = [], j = 1, Y = null, P = 3, Mt = !1, gt = !1, dt = !1, mt = !1, Ct = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    function L(S) {
      for (var H = m(p); H !== null; ) {
        if (H.callback === null) o(p);
        else if (H.startTime <= S)
          o(p), H.sortIndex = H.expirationTime, h(O, H);
        else break;
        H = m(p);
      }
    }
    function F(S) {
      if (dt = !1, L(S), !gt)
        if (m(O) !== null)
          gt = !0, et || (et = !0, pt());
        else {
          var H = m(p);
          H !== null && qt(F, H.startTime - S);
        }
    }
    var et = !1, $ = -1, Z = 5, xt = -1;
    function ne() {
      return mt ? !0 : !(f.unstable_now() - xt < Z);
    }
    function Rt() {
      if (mt = !1, et) {
        var S = f.unstable_now();
        xt = S;
        var H = !0;
        try {
          t: {
            gt = !1, dt && (dt = !1, V($), $ = -1), Mt = !0;
            var U = P;
            try {
              e: {
                for (L(S), Y = m(O); Y !== null && !(Y.expirationTime > S && ne()); ) {
                  var yt = Y.callback;
                  if (typeof yt == "function") {
                    Y.callback = null, P = Y.priorityLevel;
                    var A = yt(
                      Y.expirationTime <= S
                    );
                    if (S = f.unstable_now(), typeof A == "function") {
                      Y.callback = A, L(S), H = !0;
                      break e;
                    }
                    Y === m(O) && o(O), L(S);
                  } else o(O);
                  Y = m(O);
                }
                if (Y !== null) H = !0;
                else {
                  var s = m(p);
                  s !== null && qt(
                    F,
                    s.startTime - S
                  ), H = !1;
                }
              }
              break t;
            } finally {
              Y = null, P = U, Mt = !1;
            }
            H = void 0;
          }
        } finally {
          H ? pt() : et = !1;
        }
      }
    }
    var pt;
    if (typeof G == "function")
      pt = function() {
        G(Rt);
      };
    else if (typeof MessageChannel < "u") {
      var Ht = new MessageChannel(), $t = Ht.port2;
      Ht.port1.onmessage = Rt, pt = function() {
        $t.postMessage(null);
      };
    } else
      pt = function() {
        Ct(Rt, 0);
      };
    function qt(S, H) {
      $ = Ct(function() {
        S(f.unstable_now());
      }, H);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(S) {
      S.callback = null;
    }, f.unstable_forceFrameRate = function(S) {
      0 > S || 125 < S ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Z = 0 < S ? Math.floor(1e3 / S) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return P;
    }, f.unstable_next = function(S) {
      switch (P) {
        case 1:
        case 2:
        case 3:
          var H = 3;
          break;
        default:
          H = P;
      }
      var U = P;
      P = H;
      try {
        return S();
      } finally {
        P = U;
      }
    }, f.unstable_requestPaint = function() {
      mt = !0;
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
      var U = P;
      P = S;
      try {
        return H();
      } finally {
        P = U;
      }
    }, f.unstable_scheduleCallback = function(S, H, U) {
      var yt = f.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? yt + U : yt) : U = yt, S) {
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
      }, U > yt ? (S.sortIndex = U, h(p, S), m(O) === null && S === m(p) && (dt ? (V($), $ = -1) : dt = !0, qt(F, U - yt))) : (S.sortIndex = A, h(O, S), gt || Mt || (gt = !0, et || (et = !0, pt()))), S;
    }, f.unstable_shouldYield = ne, f.unstable_wrapCallback = function(S) {
      var H = P;
      return function() {
        var U = P;
        P = H;
        try {
          return S.apply(this, arguments);
        } finally {
          P = U;
        }
      };
    };
  })(xf)), xf;
}
var Qd;
function Kh() {
  return Qd || (Qd = 1, Of.exports = Lh()), Of.exports;
}
var Cf = { exports: {} }, le = {};
var wd;
function kh() {
  if (wd) return le;
  wd = 1;
  var f = Hf();
  function h(O) {
    var p = "https://react.dev/errors/" + O;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        p += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + O + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m() {
  }
  var o = {
    d: {
      f: m,
      r: function() {
        throw Error(h(522));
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
  function N(O, p, j) {
    var Y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: Y == null ? null : "" + Y,
      children: O,
      containerInfo: p,
      implementation: j
    };
  }
  var R = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(O, p) {
    if (O === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return le.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, le.createPortal = function(O, p) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(h(299));
    return N(O, p, null, j);
  }, le.flushSync = function(O) {
    var p = R.T, j = o.p;
    try {
      if (R.T = null, o.p = 2, O) return O();
    } finally {
      R.T = p, o.p = j, o.d.f();
    }
  }, le.preconnect = function(O, p) {
    typeof O == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(O, p));
  }, le.prefetchDNS = function(O) {
    typeof O == "string" && o.d.D(O);
  }, le.preinit = function(O, p) {
    if (typeof O == "string" && p && typeof p.as == "string") {
      var j = p.as, Y = B(j, p.crossOrigin), P = typeof p.integrity == "string" ? p.integrity : void 0, Mt = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      j === "style" ? o.d.S(
        O,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: Y,
          integrity: P,
          fetchPriority: Mt
        }
      ) : j === "script" && o.d.X(O, {
        crossOrigin: Y,
        integrity: P,
        fetchPriority: Mt,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, le.preinitModule = function(O, p) {
    if (typeof O == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var j = B(
            p.as,
            p.crossOrigin
          );
          o.d.M(O, {
            crossOrigin: j,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0
          });
        }
      } else p == null && o.d.M(O);
  }, le.preload = function(O, p) {
    if (typeof O == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var j = p.as, Y = B(j, p.crossOrigin);
      o.d.L(O, j, {
        crossOrigin: Y,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, le.preloadModule = function(O, p) {
    if (typeof O == "string")
      if (p) {
        var j = B(p.as, p.crossOrigin);
        o.d.m(O, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: j,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0
        });
      } else o.d.m(O);
  }, le.requestFormReset = function(O) {
    o.d.r(O);
  }, le.unstable_batchedUpdates = function(O, p) {
    return O(p);
  }, le.useFormState = function(O, p, j) {
    return R.H.useFormState(O, p, j);
  }, le.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, le.version = "19.2.3", le;
}
var Vd;
function Jh() {
  if (Vd) return Cf.exports;
  Vd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (h) {
        console.error(h);
      }
  }
  return f(), Cf.exports = kh(), Cf.exports;
}
var Zd;
function Wh() {
  if (Zd) return Yn;
  Zd = 1;
  var f = Kh(), h = Hf(), m = Jh();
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
  function N(t) {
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
  function O(t) {
    if (N(t) !== t)
      throw Error(o(188));
  }
  function p(t) {
    var e = t.alternate;
    if (!e) {
      if (e = N(t), e === null) throw Error(o(188));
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
          if (u === l) return O(n), t;
          if (u === a) return O(n), e;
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
  var Y = Object.assign, P = /* @__PURE__ */ Symbol.for("react.element"), Mt = /* @__PURE__ */ Symbol.for("react.transitional.element"), gt = /* @__PURE__ */ Symbol.for("react.portal"), dt = /* @__PURE__ */ Symbol.for("react.fragment"), mt = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ct = /* @__PURE__ */ Symbol.for("react.profiler"), V = /* @__PURE__ */ Symbol.for("react.consumer"), G = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), F = /* @__PURE__ */ Symbol.for("react.suspense"), et = /* @__PURE__ */ Symbol.for("react.suspense_list"), $ = /* @__PURE__ */ Symbol.for("react.memo"), Z = /* @__PURE__ */ Symbol.for("react.lazy"), xt = /* @__PURE__ */ Symbol.for("react.activity"), ne = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Rt = Symbol.iterator;
  function pt(t) {
    return t === null || typeof t != "object" ? null : (t = Rt && t[Rt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Ht = /* @__PURE__ */ Symbol.for("react.client.reference");
  function $t(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ht ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case dt:
        return "Fragment";
      case Ct:
        return "Profiler";
      case mt:
        return "StrictMode";
      case F:
        return "Suspense";
      case et:
        return "SuspenseList";
      case xt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case gt:
          return "Portal";
        case G:
          return t.displayName || "Context";
        case V:
          return (t._context.displayName || "Context") + ".Consumer";
        case L:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case $:
          return e = t.displayName || null, e !== null ? e : $t(t.type) || "Memo";
        case Z:
          e = t._payload, t = t._init;
          try {
            return $t(t(e));
          } catch {
          }
      }
    return null;
  }
  var qt = Array.isArray, S = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, yt = [], A = -1;
  function s(t) {
    return { current: t };
  }
  function z(t) {
    0 > A || (t.current = yt[A], yt[A] = null, A--);
  }
  function D(t, e) {
    A++, yt[A] = t.current, t.current = e;
  }
  var q = s(null), W = s(null), tt = s(null), k = s(null);
  function Xt(t, e) {
    switch (D(tt, e), D(W, t), D(q, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? cd(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = cd(e), t = fd(e, t);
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
    z(q), D(q, t);
  }
  function St() {
    z(q), z(W), z(tt);
  }
  function Be(t) {
    t.memoizedState !== null && D(k, t);
    var e = q.current, l = fd(e, t.type);
    e !== l && (D(W, t), D(q, l));
  }
  function il(t) {
    W.current === t && (z(q), z(W)), k.current === t && (z(k), Rn._currentValue = U);
  }
  var cl, Bf;
  function Hl(t) {
    if (cl === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        cl = e && e[1] || "", Bf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + cl + t + Bf;
  }
  var ci = !1;
  function fi(t, e) {
    if (!t || ci) return "";
    ci = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var x = function() {
                throw Error();
              };
              if (Object.defineProperty(x.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(x, []);
                } catch (E) {
                  var b = E;
                }
                Reflect.construct(t, [], x);
              } else {
                try {
                  x.call();
                } catch (E) {
                  b = E;
                }
                t.call(x.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (E) {
                b = E;
              }
              (x = t()) && typeof x.catch == "function" && x.catch(function() {
              });
            }
          } catch (E) {
            if (E && b && typeof E.stack == "string")
              return [E.stack, b.stack];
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
`), g = c.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < g.length && !g[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === g.length)
          for (a = r.length - 1, n = g.length - 1; 1 <= a && 0 <= n && r[a] !== g[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== g[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== g[n]) {
                  var T = `
` + r[a].replace(" at new ", " at ");
                  return t.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", t.displayName)), T;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ci = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Hl(l) : "";
  }
  function Sm(t, e) {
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
        return fi(t.type, !1);
      case 11:
        return fi(t.type.render, !1);
      case 1:
        return fi(t.type, !0);
      case 31:
        return Hl("Activity");
      default:
        return "";
    }
  }
  function Yf(t) {
    try {
      var e = "", l = null;
      do
        e += Sm(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var oi = Object.prototype.hasOwnProperty, si = f.unstable_scheduleCallback, ri = f.unstable_cancelCallback, Em = f.unstable_shouldYield, zm = f.unstable_requestPaint, me = f.unstable_now, Am = f.unstable_getCurrentPriorityLevel, jf = f.unstable_ImmediatePriority, Gf = f.unstable_UserBlockingPriority, Xn = f.unstable_NormalPriority, Tm = f.unstable_LowPriority, Xf = f.unstable_IdlePriority, _m = f.log, Mm = f.unstable_setDisableYieldValue, Za = null, ye = null;
  function fl(t) {
    if (typeof _m == "function" && Mm(t), ye && typeof ye.setStrictMode == "function")
      try {
        ye.setStrictMode(Za, t);
      } catch {
      }
  }
  var he = Math.clz32 ? Math.clz32 : Cm, Om = Math.log, xm = Math.LN2;
  function Cm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Om(t) / xm | 0) | 0;
  }
  var Qn = 256, wn = 262144, Vn = 4194304;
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
  function Zn(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = ql(a) : (i &= c, i !== 0 ? n = ql(i) : l || (l = c & ~t, l !== 0 && (n = ql(l))))) : (c = a & ~u, c !== 0 ? n = ql(c) : i !== 0 ? n = ql(i) : l || (l = a & ~t, l !== 0 && (n = ql(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function La(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Nm(t, e) {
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
  function di(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Ka(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Dm(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, r = t.expirationTimes, g = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var T = 31 - he(l), x = 1 << T;
      c[T] = 0, r[T] = -1;
      var b = g[T];
      if (b !== null)
        for (g[T] = null, T = 0; T < b.length; T++) {
          var E = b[T];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~x;
    }
    a !== 0 && wf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function wf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - he(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Vf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - he(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Zf(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : mi(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function mi(t) {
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
  function yi(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Lf() {
    var t = H.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Dd(t.type));
  }
  function Kf(t, e) {
    var l = H.p;
    try {
      return H.p = t, e();
    } finally {
      H.p = l;
    }
  }
  var ol = Math.random().toString(36).slice(2), Ft = "__reactFiber$" + ol, ue = "__reactProps$" + ol, aa = "__reactContainer$" + ol, hi = "__reactEvents$" + ol, Um = "__reactListeners$" + ol, Rm = "__reactHandles$" + ol, kf = "__reactResources$" + ol, ka = "__reactMarker$" + ol;
  function vi(t) {
    delete t[Ft], delete t[ue], delete t[hi], delete t[Um], delete t[Rm];
  }
  function na(t) {
    var e = t[Ft];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[aa] || l[Ft]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = hd(t); t !== null; ) {
            if (l = t[Ft]) return l;
            t = hd(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function ua(t) {
    if (t = t[Ft] || t[aa]) {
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
    var e = t[kf];
    return e || (e = t[kf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function kt(t) {
    t[ka] = !0;
  }
  var Jf = /* @__PURE__ */ new Set(), Wf = {};
  function Bl(t, e) {
    ca(t, e), ca(t + "Capture", e);
  }
  function ca(t, e) {
    for (Wf[t] = e, t = 0; t < e.length; t++)
      Jf.add(e[t]);
  }
  var Hm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $f = {}, Ff = {};
  function qm(t) {
    return oi.call(Ff, t) ? !0 : oi.call($f, t) ? !1 : Hm.test(t) ? Ff[t] = !0 : ($f[t] = !0, !1);
  }
  function Ln(t, e, l) {
    if (qm(e))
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
  function Kn(t, e, l) {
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
  function Qe(t, e, l, a) {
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
  function Ae(t) {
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
  function If(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Bm(t, e, l) {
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
  function gi(t) {
    if (!t._valueTracker) {
      var e = If(t) ? "checked" : "value";
      t._valueTracker = Bm(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Pf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = If(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  function kn(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Ym = /[\n"\\]/g;
  function Te(t) {
    return t.replace(
      Ym,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function bi(t, e, l, a, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? pi(t, i, Ae(e)) : l != null ? pi(t, i, Ae(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + Ae(c) : t.removeAttribute("name");
  }
  function to(t, e, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        gi(t);
        return;
      }
      l = l != null ? "" + Ae(l) : "", e = e != null ? "" + Ae(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), gi(t);
  }
  function pi(t, e, l) {
    e === "number" && kn(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l);
  }
  function fa(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ae(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function eo(t, e, l) {
    if (e != null && (e = "" + Ae(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ae(l) : "";
  }
  function lo(t, e, l, a) {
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
    l = Ae(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), gi(t);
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
  var jm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ao(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || jm.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function no(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && ao(t, n, a);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && ao(t, u, e[u]);
  }
  function Si(t) {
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
  var Gm = /* @__PURE__ */ new Map([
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
  function we() {
  }
  var Ei = null;
  function zi(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var sa = null, ra = null;
  function uo(t) {
    var e = ua(t);
    if (e && (t = e.stateNode)) {
      var l = t[ue] || null;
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
              'input[name="' + Te(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[ue] || null;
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
              a = l[e], a.form === t.form && Pf(a);
          }
          break t;
        case "textarea":
          eo(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && fa(t, !!l.multiple, e, !1);
      }
    }
  }
  var Ai = !1;
  function io(t, e, l) {
    if (Ai) return t(e, l);
    Ai = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Ai = !1, (sa !== null || ra !== null) && (qu(), sa && (e = sa, t = ra, ra = sa = null, uo(e), t)))
        for (e = 0; e < t.length; e++) uo(t[e]);
    }
  }
  function Wa(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[ue] || null;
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
  var Ve = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ti = !1;
  if (Ve)
    try {
      var $a = {};
      Object.defineProperty($a, "passive", {
        get: function() {
          Ti = !0;
        }
      }), window.addEventListener("test", $a, $a), window.removeEventListener("test", $a, $a);
    } catch {
      Ti = !1;
    }
  var sl = null, _i = null, Wn = null;
  function co() {
    if (Wn) return Wn;
    var t, e = _i, l = e.length, a, n = "value" in sl ? sl.value : sl.textContent, u = n.length;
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
  function fo() {
    return !1;
  }
  function ie(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Fn : fo, this.isPropagationStopped = fo, this;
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
  }, In = ie(Yl), Fa = Y({}, Yl, { view: 0, detail: 0 }), Qm = ie(Fa), Mi, Oi, Ia, Pn = Y({}, Fa, {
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
      return "movementX" in t ? t.movementX : (t !== Ia && (Ia && t.type === "mousemove" ? (Mi = t.screenX - Ia.screenX, Oi = t.screenY - Ia.screenY) : Oi = Mi = 0, Ia = t), Mi);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Oi;
    }
  }), oo = ie(Pn), wm = Y({}, Pn, { dataTransfer: 0 }), Vm = ie(wm), Zm = Y({}, Fa, { relatedTarget: 0 }), xi = ie(Zm), Lm = Y({}, Yl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Km = ie(Lm), km = Y({}, Yl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Jm = ie(km), Wm = Y({}, Yl, { data: 0 }), so = ie(Wm), $m = {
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
  }, Fm = {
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
  }, Im = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Pm(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Im[t]) ? !!e[t] : !1;
  }
  function Ci() {
    return Pm;
  }
  var ty = Y({}, Fa, {
    key: function(t) {
      if (t.key) {
        var e = $m[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = $n(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Fm[t.keyCode] || "Unidentified" : "";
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
  }), ey = ie(ty), ly = Y({}, Pn, {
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
  }), ro = ie(ly), ay = Y({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ci
  }), ny = ie(ay), uy = Y({}, Yl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), iy = ie(uy), cy = Y({}, Pn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fy = ie(cy), oy = Y({}, Yl, {
    newState: 0,
    oldState: 0
  }), sy = ie(oy), ry = [9, 13, 27, 32], Ni = Ve && "CompositionEvent" in window, Pa = null;
  Ve && "documentMode" in document && (Pa = document.documentMode);
  var dy = Ve && "TextEvent" in window && !Pa, mo = Ve && (!Ni || Pa && 8 < Pa && 11 >= Pa), yo = " ", ho = !1;
  function vo(t, e) {
    switch (t) {
      case "keyup":
        return ry.indexOf(e.keyCode) !== -1;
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
  function go(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var da = !1;
  function my(t, e) {
    switch (t) {
      case "compositionend":
        return go(e);
      case "keypress":
        return e.which !== 32 ? null : (ho = !0, yo);
      case "textInput":
        return t = e.data, t === yo && ho ? null : t;
      default:
        return null;
    }
  }
  function yy(t, e) {
    if (da)
      return t === "compositionend" || !Ni && vo(t, e) ? (t = co(), Wn = _i = sl = null, da = !1, t) : null;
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
        return mo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var hy = {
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
    return e === "input" ? !!hy[t.type] : e === "textarea";
  }
  function po(t, e, l, a) {
    sa ? ra ? ra.push(a) : ra = [a] : sa = a, e = wu(e, "onChange"), 0 < e.length && (l = new In(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var tn = null, en = null;
  function vy(t) {
    ed(t, 0);
  }
  function tu(t) {
    var e = Ja(t);
    if (Pf(e)) return t;
  }
  function So(t, e) {
    if (t === "change") return e;
  }
  var Eo = !1;
  if (Ve) {
    var Di;
    if (Ve) {
      var Ui = "oninput" in document;
      if (!Ui) {
        var zo = document.createElement("div");
        zo.setAttribute("oninput", "return;"), Ui = typeof zo.oninput == "function";
      }
      Di = Ui;
    } else Di = !1;
    Eo = Di && (!document.documentMode || 9 < document.documentMode);
  }
  function Ao() {
    tn && (tn.detachEvent("onpropertychange", To), en = tn = null);
  }
  function To(t) {
    if (t.propertyName === "value" && tu(en)) {
      var e = [];
      po(
        e,
        en,
        t,
        zi(t)
      ), io(vy, e);
    }
  }
  function gy(t, e, l) {
    t === "focusin" ? (Ao(), tn = e, en = l, tn.attachEvent("onpropertychange", To)) : t === "focusout" && Ao();
  }
  function by(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tu(en);
  }
  function py(t, e) {
    if (t === "click") return tu(e);
  }
  function Sy(t, e) {
    if (t === "input" || t === "change")
      return tu(e);
  }
  function Ey(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ve = typeof Object.is == "function" ? Object.is : Ey;
  function ln(t, e) {
    if (ve(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!oi.call(e, n) || !ve(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function _o(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Mo(t, e) {
    var l = _o(t);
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
      l = _o(l);
    }
  }
  function Oo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Oo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function xo(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = kn(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = kn(t.document);
    }
    return e;
  }
  function Ri(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var zy = Ve && "documentMode" in document && 11 >= document.documentMode, ma = null, Hi = null, an = null, qi = !1;
  function Co(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qi || ma == null || ma !== kn(a) || (a = ma, "selectionStart" in a && Ri(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), an && ln(an, a) || (an = a, a = wu(Hi, "onSelect"), 0 < a.length && (e = new In(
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
  }, Bi = {}, No = {};
  Ve && (No = document.createElement("div").style, "AnimationEvent" in window || (delete ya.animationend.animation, delete ya.animationiteration.animation, delete ya.animationstart.animation), "TransitionEvent" in window || delete ya.transitionend.transition);
  function Gl(t) {
    if (Bi[t]) return Bi[t];
    if (!ya[t]) return t;
    var e = ya[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in No)
        return Bi[t] = e[l];
    return t;
  }
  var Do = Gl("animationend"), Uo = Gl("animationiteration"), Ro = Gl("animationstart"), Ay = Gl("transitionrun"), Ty = Gl("transitionstart"), _y = Gl("transitioncancel"), Ho = Gl("transitionend"), qo = /* @__PURE__ */ new Map(), Yi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Yi.push("scrollEnd");
  function Re(t, e) {
    qo.set(t, e), Bl(e, [t]);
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
  }, _e = [], ha = 0, ji = 0;
  function lu() {
    for (var t = ha, e = ji = ha = 0; e < t; ) {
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
      u !== 0 && Bo(l, n, u);
    }
  }
  function au(t, e, l, a) {
    _e[ha++] = t, _e[ha++] = e, _e[ha++] = l, _e[ha++] = a, ji |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Gi(t, e, l, a) {
    return au(t, e, l, a), nu(t);
  }
  function Xl(t, e) {
    return au(t, null, null, e), nu(t);
  }
  function Bo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - he(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function nu(t) {
    if (50 < Mn)
      throw Mn = 0, Jc = null, Error(o(185));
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
  function Ze(t, e) {
    var l = t.alternate;
    return l === null ? (l = ge(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 65011712, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Yo(t, e) {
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
      i = Dh(
        t,
        l,
        q.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case xt:
          return t = ge(31, l, e, n), t.elementType = xt, t.lanes = u, t;
        case dt:
          return Ql(l.children, n, u, e);
        case mt:
          i = 8, n |= 24;
          break;
        case Ct:
          return t = ge(12, l, e, n | 2), t.elementType = Ct, t.lanes = u, t;
        case F:
          return t = ge(13, l, e, n), t.elementType = F, t.lanes = u, t;
        case et:
          return t = ge(19, l, e, n), t.elementType = et, t.lanes = u, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case G:
                i = 10;
                break t;
              case V:
                i = 9;
                break t;
              case L:
                i = 11;
                break t;
              case $:
                i = 14;
                break t;
              case Z:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ge(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function Ql(t, e, l, a) {
    return t = ge(7, t, a, e), t.lanes = l, t;
  }
  function Qi(t, e, l) {
    return t = ge(6, t, null, e), t.lanes = l, t;
  }
  function jo(t) {
    var e = ge(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function wi(t, e, l) {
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
  var Go = /* @__PURE__ */ new WeakMap();
  function Me(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Go.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Yf(e)
      }, Go.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Yf(e)
    };
  }
  var ga = [], ba = 0, iu = null, nn = 0, Oe = [], xe = 0, rl = null, Ye = 1, je = "";
  function Le(t, e) {
    ga[ba++] = nn, ga[ba++] = iu, iu = t, nn = e;
  }
  function Xo(t, e, l) {
    Oe[xe++] = Ye, Oe[xe++] = je, Oe[xe++] = rl, rl = t;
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
  function Vi(t) {
    t.return !== null && (Le(t, 1), Xo(t, 1, 0));
  }
  function Zi(t) {
    for (; t === iu; )
      iu = ga[--ba], ga[ba] = null, nn = ga[--ba], ga[ba] = null;
    for (; t === rl; )
      rl = Oe[--xe], Oe[xe] = null, je = Oe[--xe], Oe[xe] = null, Ye = Oe[--xe], Oe[xe] = null;
  }
  function Qo(t, e) {
    Oe[xe++] = Ye, Oe[xe++] = je, Oe[xe++] = rl, Ye = e.id, je = e.overflow, rl = t;
  }
  var It = null, Nt = null, rt = !1, dl = null, Ce = !1, Li = Error(o(519));
  function ml(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw un(Me(e, t)), Li;
  }
  function wo(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Ft] = t, e[ue] = a, l) {
      case "dialog":
        ft("cancel", e), ft("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ft("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < xn.length; l++)
          ft(xn[l], e);
        break;
      case "source":
        ft("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ft("error", e), ft("load", e);
        break;
      case "details":
        ft("toggle", e);
        break;
      case "input":
        ft("invalid", e), to(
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
        ft("invalid", e);
        break;
      case "textarea":
        ft("invalid", e), lo(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || ud(e.textContent, l) ? (a.popover != null && (ft("beforetoggle", e), ft("toggle", e)), a.onScroll != null && ft("scroll", e), a.onScrollEnd != null && ft("scrollend", e), a.onClick != null && (e.onclick = we), e = !0) : e = !1, e || ml(t, !0);
  }
  function Vo(t) {
    for (It = t.return; It; )
      switch (It.tag) {
        case 5:
        case 31:
        case 13:
          Ce = !1;
          return;
        case 27:
        case 3:
          Ce = !0;
          return;
        default:
          It = It.return;
      }
  }
  function pa(t) {
    if (t !== It) return !1;
    if (!rt) return Vo(t), rt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || sf(t.type, t.memoizedProps)), l = !l), l && Nt && ml(t), Vo(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Nt = yd(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Nt = yd(t);
    } else
      e === 27 ? (e = Nt, Ol(t.type) ? (t = hf, hf = null, Nt = t) : Nt = e) : Nt = It ? De(t.stateNode.nextSibling) : null;
    return !0;
  }
  function wl() {
    Nt = It = null, rt = !1;
  }
  function Ki() {
    var t = dl;
    return t !== null && (se === null ? se = t : se.push.apply(
      se,
      t
    ), dl = null), t;
  }
  function un(t) {
    dl === null ? dl = [t] : dl.push(t);
  }
  var ki = s(null), Vl = null, Ke = null;
  function yl(t, e, l) {
    D(ki, e._currentValue), e._currentValue = l;
  }
  function ke(t) {
    t._currentValue = ki.current, z(ki);
  }
  function Ji(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Wi(t, e, l, a) {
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
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Ji(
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
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Ji(i, l, t), i = null;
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
      } else if (n === k.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Rn) : t = [Rn]);
      }
      n = n.return;
    }
    t !== null && Wi(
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
  function Zl(t) {
    Vl = t, Ke = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Pt(t) {
    return Zo(Vl, t);
  }
  function fu(t, e) {
    return Vl === null && Zl(t), Zo(t, e);
  }
  function Zo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Ke === null) {
      if (t === null) throw Error(o(308));
      Ke = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Ke = Ke.next = e;
    return l;
  }
  var Oy = typeof AbortController < "u" ? AbortController : function() {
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
  }, xy = f.unstable_scheduleCallback, Cy = f.unstable_NormalPriority, Qt = {
    $$typeof: G,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function $i() {
    return {
      controller: new Oy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function cn(t) {
    t.refCount--, t.refCount === 0 && xy(Cy, function() {
      t.controller.abort();
    });
  }
  var fn = null, Fi = 0, Ea = 0, za = null;
  function Ny(t, e) {
    if (fn === null) {
      var l = fn = [];
      Fi = 0, Ea = tf(), za = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Fi++, e.then(Lo, Lo), e;
  }
  function Lo() {
    if (--Fi === 0 && fn !== null) {
      za !== null && (za.status = "fulfilled");
      var t = fn;
      fn = null, Ea = 0, za = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Dy(t, e) {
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
    Cr = me(), typeof e == "object" && e !== null && typeof e.then == "function" && Ny(t, e), Ko !== null && Ko(t, e);
  };
  var Ll = s(null);
  function Ii() {
    var t = Ll.current;
    return t !== null ? t : Ot.pooledCache;
  }
  function ou(t, e) {
    e === null ? D(Ll, Ll.current) : D(Ll, e.pool);
  }
  function ko() {
    var t = Ii();
    return t === null ? null : { parent: Qt._currentValue, pool: t };
  }
  var Aa = Error(o(460)), Pi = Error(o(474)), su = Error(o(542)), ru = { then: function() {
  } };
  function Jo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Wo(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(we, we), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Fo(t), t;
      default:
        if (typeof e.status == "string") e.then(we, we);
        else {
          if (t = Ot, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Fo(t), t;
        }
        throw kl = e, Aa;
    }
  }
  function Kl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (kl = l, Aa) : l;
    }
  }
  var kl = null;
  function $o() {
    if (kl === null) throw Error(o(459));
    var t = kl;
    return kl = null, t;
  }
  function Fo(t) {
    if (t === Aa || t === su)
      throw Error(o(483));
  }
  var Ta = null, on = 0;
  function du(t) {
    var e = on;
    return on += 1, Ta === null && (Ta = []), Wo(Ta, t, e);
  }
  function sn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function mu(t, e) {
    throw e.$$typeof === P ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Io(t) {
    function e(y, d) {
      if (t) {
        var v = y.deletions;
        v === null ? (y.deletions = [d], y.flags |= 16) : v.push(d);
      }
    }
    function l(y, d) {
      if (!t) return null;
      for (; d !== null; )
        e(y, d), d = d.sibling;
      return null;
    }
    function a(y) {
      for (var d = /* @__PURE__ */ new Map(); y !== null; )
        y.key !== null ? d.set(y.key, y) : d.set(y.index, y), y = y.sibling;
      return d;
    }
    function n(y, d) {
      return y = Ze(y, d), y.index = 0, y.sibling = null, y;
    }
    function u(y, d, v) {
      return y.index = v, t ? (v = y.alternate, v !== null ? (v = v.index, v < d ? (y.flags |= 67108866, d) : v) : (y.flags |= 67108866, d)) : (y.flags |= 1048576, d);
    }
    function i(y) {
      return t && y.alternate === null && (y.flags |= 67108866), y;
    }
    function c(y, d, v, M) {
      return d === null || d.tag !== 6 ? (d = Qi(v, y.mode, M), d.return = y, d) : (d = n(d, v), d.return = y, d);
    }
    function r(y, d, v, M) {
      var J = v.type;
      return J === dt ? T(
        y,
        d,
        v.props.children,
        M,
        v.key
      ) : d !== null && (d.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Z && Kl(J) === d.type) ? (d = n(d, v.props), sn(d, v), d.return = y, d) : (d = uu(
        v.type,
        v.key,
        v.props,
        null,
        y.mode,
        M
      ), sn(d, v), d.return = y, d);
    }
    function g(y, d, v, M) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== v.containerInfo || d.stateNode.implementation !== v.implementation ? (d = wi(v, y.mode, M), d.return = y, d) : (d = n(d, v.children || []), d.return = y, d);
    }
    function T(y, d, v, M, J) {
      return d === null || d.tag !== 7 ? (d = Ql(
        v,
        y.mode,
        M,
        J
      ), d.return = y, d) : (d = n(d, v), d.return = y, d);
    }
    function x(y, d, v) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Qi(
          "" + d,
          y.mode,
          v
        ), d.return = y, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Mt:
            return v = uu(
              d.type,
              d.key,
              d.props,
              null,
              y.mode,
              v
            ), sn(v, d), v.return = y, v;
          case gt:
            return d = wi(
              d,
              y.mode,
              v
            ), d.return = y, d;
          case Z:
            return d = Kl(d), x(y, d, v);
        }
        if (qt(d) || pt(d))
          return d = Ql(
            d,
            y.mode,
            v,
            null
          ), d.return = y, d;
        if (typeof d.then == "function")
          return x(y, du(d), v);
        if (d.$$typeof === G)
          return x(
            y,
            fu(y, d),
            v
          );
        mu(y, d);
      }
      return null;
    }
    function b(y, d, v, M) {
      var J = d !== null ? d.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return J !== null ? null : c(y, d, "" + v, M);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Mt:
            return v.key === J ? r(y, d, v, M) : null;
          case gt:
            return v.key === J ? g(y, d, v, M) : null;
          case Z:
            return v = Kl(v), b(y, d, v, M);
        }
        if (qt(v) || pt(v))
          return J !== null ? null : T(y, d, v, M, null);
        if (typeof v.then == "function")
          return b(
            y,
            d,
            du(v),
            M
          );
        if (v.$$typeof === G)
          return b(
            y,
            d,
            fu(y, v),
            M
          );
        mu(y, v);
      }
      return null;
    }
    function E(y, d, v, M, J) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return y = y.get(v) || null, c(d, y, "" + M, J);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case Mt:
            return y = y.get(
              M.key === null ? v : M.key
            ) || null, r(d, y, M, J);
          case gt:
            return y = y.get(
              M.key === null ? v : M.key
            ) || null, g(d, y, M, J);
          case Z:
            return M = Kl(M), E(
              y,
              d,
              v,
              M,
              J
            );
        }
        if (qt(M) || pt(M))
          return y = y.get(v) || null, T(d, y, M, J, null);
        if (typeof M.then == "function")
          return E(
            y,
            d,
            v,
            du(M),
            J
          );
        if (M.$$typeof === G)
          return E(
            y,
            d,
            v,
            fu(d, M),
            J
          );
        mu(d, M);
      }
      return null;
    }
    function X(y, d, v, M) {
      for (var J = null, ht = null, K = d, nt = d = 0, st = null; K !== null && nt < v.length; nt++) {
        K.index > nt ? (st = K, K = null) : st = K.sibling;
        var vt = b(
          y,
          K,
          v[nt],
          M
        );
        if (vt === null) {
          K === null && (K = st);
          break;
        }
        t && K && vt.alternate === null && e(y, K), d = u(vt, d, nt), ht === null ? J = vt : ht.sibling = vt, ht = vt, K = st;
      }
      if (nt === v.length)
        return l(y, K), rt && Le(y, nt), J;
      if (K === null) {
        for (; nt < v.length; nt++)
          K = x(y, v[nt], M), K !== null && (d = u(
            K,
            d,
            nt
          ), ht === null ? J = K : ht.sibling = K, ht = K);
        return rt && Le(y, nt), J;
      }
      for (K = a(K); nt < v.length; nt++)
        st = E(
          K,
          y,
          nt,
          v[nt],
          M
        ), st !== null && (t && st.alternate !== null && K.delete(
          st.key === null ? nt : st.key
        ), d = u(
          st,
          d,
          nt
        ), ht === null ? J = st : ht.sibling = st, ht = st);
      return t && K.forEach(function(Ul) {
        return e(y, Ul);
      }), rt && Le(y, nt), J;
    }
    function I(y, d, v, M) {
      if (v == null) throw Error(o(151));
      for (var J = null, ht = null, K = d, nt = d = 0, st = null, vt = v.next(); K !== null && !vt.done; nt++, vt = v.next()) {
        K.index > nt ? (st = K, K = null) : st = K.sibling;
        var Ul = b(y, K, vt.value, M);
        if (Ul === null) {
          K === null && (K = st);
          break;
        }
        t && K && Ul.alternate === null && e(y, K), d = u(Ul, d, nt), ht === null ? J = Ul : ht.sibling = Ul, ht = Ul, K = st;
      }
      if (vt.done)
        return l(y, K), rt && Le(y, nt), J;
      if (K === null) {
        for (; !vt.done; nt++, vt = v.next())
          vt = x(y, vt.value, M), vt !== null && (d = u(vt, d, nt), ht === null ? J = vt : ht.sibling = vt, ht = vt);
        return rt && Le(y, nt), J;
      }
      for (K = a(K); !vt.done; nt++, vt = v.next())
        vt = E(K, y, nt, vt.value, M), vt !== null && (t && vt.alternate !== null && K.delete(vt.key === null ? nt : vt.key), d = u(vt, d, nt), ht === null ? J = vt : ht.sibling = vt, ht = vt);
      return t && K.forEach(function(wh) {
        return e(y, wh);
      }), rt && Le(y, nt), J;
    }
    function _t(y, d, v, M) {
      if (typeof v == "object" && v !== null && v.type === dt && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Mt:
            t: {
              for (var J = v.key; d !== null; ) {
                if (d.key === J) {
                  if (J = v.type, J === dt) {
                    if (d.tag === 7) {
                      l(
                        y,
                        d.sibling
                      ), M = n(
                        d,
                        v.props.children
                      ), M.return = y, y = M;
                      break t;
                    }
                  } else if (d.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Z && Kl(J) === d.type) {
                    l(
                      y,
                      d.sibling
                    ), M = n(d, v.props), sn(M, v), M.return = y, y = M;
                    break t;
                  }
                  l(y, d);
                  break;
                } else e(y, d);
                d = d.sibling;
              }
              v.type === dt ? (M = Ql(
                v.props.children,
                y.mode,
                M,
                v.key
              ), M.return = y, y = M) : (M = uu(
                v.type,
                v.key,
                v.props,
                null,
                y.mode,
                M
              ), sn(M, v), M.return = y, y = M);
            }
            return i(y);
          case gt:
            t: {
              for (J = v.key; d !== null; ) {
                if (d.key === J)
                  if (d.tag === 4 && d.stateNode.containerInfo === v.containerInfo && d.stateNode.implementation === v.implementation) {
                    l(
                      y,
                      d.sibling
                    ), M = n(d, v.children || []), M.return = y, y = M;
                    break t;
                  } else {
                    l(y, d);
                    break;
                  }
                else e(y, d);
                d = d.sibling;
              }
              M = wi(v, y.mode, M), M.return = y, y = M;
            }
            return i(y);
          case Z:
            return v = Kl(v), _t(
              y,
              d,
              v,
              M
            );
        }
        if (qt(v))
          return X(
            y,
            d,
            v,
            M
          );
        if (pt(v)) {
          if (J = pt(v), typeof J != "function") throw Error(o(150));
          return v = J.call(v), I(
            y,
            d,
            v,
            M
          );
        }
        if (typeof v.then == "function")
          return _t(
            y,
            d,
            du(v),
            M
          );
        if (v.$$typeof === G)
          return _t(
            y,
            d,
            fu(y, v),
            M
          );
        mu(y, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, d !== null && d.tag === 6 ? (l(y, d.sibling), M = n(d, v), M.return = y, y = M) : (l(y, d), M = Qi(v, y.mode, M), M.return = y, y = M), i(y)) : l(y, d);
    }
    return function(y, d, v, M) {
      try {
        on = 0;
        var J = _t(
          y,
          d,
          v,
          M
        );
        return Ta = null, J;
      } catch (K) {
        if (K === Aa || K === su) throw K;
        var ht = ge(29, K, null, y.mode);
        return ht.lanes = M, ht.return = y, ht;
      }
    };
  }
  var Jl = Io(!0), Po = Io(!1), hl = !1;
  function tc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ec(t, e) {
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
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = nu(t), Bo(t, null, l), e;
    }
    return au(t, a, e, l), nu(t);
  }
  function rn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Vf(t, l);
    }
  }
  function lc(t, e) {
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
  var ac = !1;
  function dn() {
    if (ac) {
      var t = za;
      if (t !== null) throw t;
    }
  }
  function mn(t, e, l, a) {
    ac = !1;
    var n = t.updateQueue;
    hl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var r = c, g = r.next;
      r.next = null, i === null ? u = g : i.next = g, i = r;
      var T = t.alternate;
      T !== null && (T = T.updateQueue, c = T.lastBaseUpdate, c !== i && (c === null ? T.firstBaseUpdate = g : c.next = g, T.lastBaseUpdate = r));
    }
    if (u !== null) {
      var x = n.baseState;
      i = 0, T = g = r = null, c = u;
      do {
        var b = c.lane & -536870913, E = b !== c.lane;
        if (E ? (ot & b) === b : (a & b) === b) {
          b !== 0 && b === Ea && (ac = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, I = c;
            b = e;
            var _t = l;
            switch (I.tag) {
              case 1:
                if (X = I.payload, typeof X == "function") {
                  x = X.call(_t, x, b);
                  break t;
                }
                x = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = I.payload, b = typeof X == "function" ? X.call(_t, x, b) : X, b == null) break t;
                x = Y({}, x, b);
                break t;
              case 2:
                hl = !0;
            }
          }
          b = c.callback, b !== null && (t.flags |= 64, E && (t.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [b] : E.push(b));
        } else
          E = {
            lane: b,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, T === null ? (g = T = E, r = x) : T = T.next = E, i |= b;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          E = c, c = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      T === null && (r = x), n.baseState = r, n.firstBaseUpdate = g, n.lastBaseUpdate = T, u === null && (n.shared.lanes = 0), zl |= i, t.lanes = i, t.memoizedState = x;
    }
  }
  function ts(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function es(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        ts(l[t], e);
  }
  var _a = s(null), yu = s(0);
  function ls(t, e) {
    t = ll, D(yu, t), D(_a, e), ll = t | e.baseLanes;
  }
  function nc() {
    D(yu, ll), D(_a, _a.current);
  }
  function uc() {
    ll = yu.current, z(_a), z(yu);
  }
  var be = s(null), Ne = null;
  function bl(t) {
    var e = t.alternate;
    D(jt, jt.current & 1), D(be, t), Ne === null && (e === null || _a.current !== null || e.memoizedState !== null) && (Ne = t);
  }
  function ic(t) {
    D(jt, jt.current), D(be, t), Ne === null && (Ne = t);
  }
  function as(t) {
    t.tag === 22 ? (D(jt, jt.current), D(be, t), Ne === null && (Ne = t)) : pl();
  }
  function pl() {
    D(jt, jt.current), D(be, be.current);
  }
  function pe(t) {
    z(be), Ne === t && (Ne = null), z(jt);
  }
  var jt = s(0);
  function hu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || mf(l) || yf(l)))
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
  var Je = 0, at = null, At = null, wt = null, vu = !1, Ma = !1, Wl = !1, gu = 0, yn = 0, Oa = null, Uy = 0;
  function Bt() {
    throw Error(o(321));
  }
  function cc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ve(t[l], e[l])) return !1;
    return !0;
  }
  function fc(t, e, l, a, n, u) {
    return Je = u, at = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, S.H = t === null || t.memoizedState === null ? Xs : Ac, Wl = !1, u = l(a, n), Wl = !1, Ma && (u = us(
      e,
      l,
      a,
      n
    )), ns(t), u;
  }
  function ns(t) {
    S.H = gn;
    var e = At !== null && At.next !== null;
    if (Je = 0, wt = At = at = null, vu = !1, yn = 0, Oa = null, e) throw Error(o(300));
    t === null || Vt || (t = t.dependencies, t !== null && cu(t) && (Vt = !0));
  }
  function us(t, e, l, a) {
    at = t;
    var n = 0;
    do {
      if (Ma && (Oa = null), yn = 0, Ma = !1, 25 <= n) throw Error(o(301));
      if (n += 1, wt = At = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      S.H = Qs, u = e(l, a);
    } while (Ma);
    return u;
  }
  function Ry() {
    var t = S.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? hn(e) : e, t = t.useState()[0], (At !== null ? At.memoizedState : null) !== t && (at.flags |= 1024), e;
  }
  function oc() {
    var t = gu !== 0;
    return gu = 0, t;
  }
  function sc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function rc(t) {
    if (vu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      vu = !1;
    }
    Je = 0, wt = At = at = null, Ma = !1, yn = gu = 0, Oa = null;
  }
  function ae() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return wt === null ? at.memoizedState = wt = t : wt = wt.next = t, wt;
  }
  function Gt() {
    if (At === null) {
      var t = at.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = At.next;
    var e = wt === null ? at.memoizedState : wt.next;
    if (e !== null)
      wt = e, At = t;
    else {
      if (t === null)
        throw at.alternate === null ? Error(o(467)) : Error(o(310));
      At = t, t = {
        memoizedState: At.memoizedState,
        baseState: At.baseState,
        baseQueue: At.baseQueue,
        queue: At.queue,
        next: null
      }, wt === null ? at.memoizedState = wt = t : wt = wt.next = t;
    }
    return wt;
  }
  function bu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hn(t) {
    var e = yn;
    return yn += 1, Oa === null && (Oa = []), t = Wo(Oa, t, e), e = at, (wt === null ? e.memoizedState : wt.next) === null && (e = e.alternate, S.H = e === null || e.memoizedState === null ? Xs : Ac), t;
  }
  function pu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return hn(t);
      if (t.$$typeof === G) return Pt(t);
    }
    throw Error(o(438, String(t)));
  }
  function dc(t) {
    var e = null, l = at.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = at.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bu(), at.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = ne;
    return e.index++, l;
  }
  function We(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Su(t) {
    var e = Gt();
    return mc(e, At, t);
  }
  function mc(t, e, l) {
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
      var c = i = null, r = null, g = e, T = !1;
      do {
        var x = g.lane & -536870913;
        if (x !== g.lane ? (ot & x) === x : (Je & x) === x) {
          var b = g.revertLane;
          if (b === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), x === Ea && (T = !0);
          else if ((Je & b) === b) {
            g = g.next, b === Ea && (T = !0);
            continue;
          } else
            x = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, r === null ? (c = r = x, i = u) : r = r.next = x, at.lanes |= b, zl |= b;
          x = g.action, Wl && l(u, x), u = g.hasEagerState ? g.eagerState : l(u, x);
        } else
          b = {
            lane: x,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, r === null ? (c = r = b, i = u) : r = r.next = b, at.lanes |= x, zl |= x;
        g = g.next;
      } while (g !== null && g !== e);
      if (r === null ? i = u : r.next = c, !ve(u, t.memoizedState) && (Vt = !0, T && (l = za, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = r, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function yc(t) {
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
  function is(t, e, l) {
    var a = at, n = Gt(), u = rt;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !ve(
      (At || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Vt = !0), n = n.queue, gc(os.bind(null, a, n, t), [
      t
    ]), n.getSnapshot !== e || i || wt !== null && wt.memoizedState.tag & 1) {
      if (a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        fs.bind(
          null,
          a,
          n,
          l,
          e
        ),
        null
      ), Ot === null) throw Error(o(349));
      u || (Je & 127) !== 0 || cs(a, e, l);
    }
    return l;
  }
  function cs(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = at.updateQueue, e === null ? (e = bu(), at.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function fs(t, e, l, a) {
    e.value = l, e.getSnapshot = a, ss(e) && rs(t);
  }
  function os(t, e, l) {
    return l(function() {
      ss(e) && rs(t);
    });
  }
  function ss(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ve(t, l);
    } catch {
      return !0;
    }
  }
  function rs(t) {
    var e = Xl(t, 2);
    e !== null && re(e, t, 2);
  }
  function hc(t) {
    var e = ae();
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
  function ds(t, e, l, a) {
    return t.baseState = l, mc(
      t,
      At,
      typeof a == "function" ? a : We
    );
  }
  function Hy(t, e, l, a, n) {
    if (Au(t)) throw Error(o(485));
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
      S.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, ms(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function ms(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = S.T, i = {};
      S.T = i;
      try {
        var c = l(n, a), r = S.S;
        r !== null && r(i, c), ys(t, e, c);
      } catch (g) {
        vc(t, e, g);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), S.T = u;
      }
    } else
      try {
        u = l(n, a), ys(t, e, u);
      } catch (g) {
        vc(t, e, g);
      }
  }
  function ys(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        hs(t, e, a);
      },
      function(a) {
        return vc(t, e, a);
      }
    ) : hs(t, e, l);
  }
  function hs(t, e, l) {
    e.status = "fulfilled", e.value = l, vs(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, ms(t, l)));
  }
  function vc(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, vs(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function vs(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function gs(t, e) {
    return e;
  }
  function bs(t, e) {
    if (rt) {
      var l = Ot.formState;
      if (l !== null) {
        t: {
          var a = at;
          if (rt) {
            if (Nt) {
              e: {
                for (var n = Nt, u = Ce; n.nodeType !== 8; ) {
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
                Nt = De(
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
    return l = ae(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: gs,
      lastRenderedState: e
    }, l.queue = a, l = Ys.bind(
      null,
      at,
      a
    ), a.dispatch = l, a = hc(!1), u = zc.bind(
      null,
      at,
      !1,
      a.queue
    ), a = ae(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Hy.bind(
      null,
      at,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function ps(t) {
    var e = Gt();
    return Ss(e, At, t);
  }
  function Ss(t, e, l) {
    if (e = mc(
      t,
      e,
      gs
    )[0], t = Su(We)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = hn(e);
      } catch (i) {
        throw i === Aa ? su : i;
      }
    else a = e;
    e = Gt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (at.flags |= 2048, xa(
      9,
      { destroy: void 0 },
      qy.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function qy(t, e) {
    t.action = e;
  }
  function Es(t) {
    var e = Gt(), l = At;
    if (l !== null)
      return Ss(e, l, t);
    Gt(), e = e.memoizedState, l = Gt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function xa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = at.updateQueue, e === null && (e = bu(), at.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function zs() {
    return Gt().memoizedState;
  }
  function Eu(t, e, l, a) {
    var n = ae();
    at.flags |= t, n.memoizedState = xa(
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
    At !== null && a !== null && cc(a, At.memoizedState.deps) ? n.memoizedState = xa(e, u, l, a) : (at.flags |= t, n.memoizedState = xa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function As(t, e) {
    Eu(8390656, 8, t, e);
  }
  function gc(t, e) {
    zu(2048, 8, t, e);
  }
  function By(t) {
    at.flags |= 4;
    var e = at.updateQueue;
    if (e === null)
      e = bu(), at.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Ts(t) {
    var e = Gt().memoizedState;
    return By({ ref: e, nextImpl: t }), function() {
      if ((bt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function _s(t, e) {
    return zu(4, 2, t, e);
  }
  function Ms(t, e) {
    return zu(4, 4, t, e);
  }
  function Os(t, e) {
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
  function xs(t, e, l) {
    l = l != null ? l.concat([t]) : null, zu(4, 4, Os.bind(null, e, t), l);
  }
  function bc() {
  }
  function Cs(t, e) {
    var l = Gt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && cc(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Ns(t, e) {
    var l = Gt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && cc(e, a[1]))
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
  function pc(t, e, l) {
    return l === void 0 || (Je & 1073741824) !== 0 && (ot & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Dr(), at.lanes |= t, zl |= t, l);
  }
  function Ds(t, e, l, a) {
    return ve(l, e) ? l : _a.current !== null ? (t = pc(t, l, a), ve(t, e) || (Vt = !0), t) : (Je & 42) === 0 || (Je & 1073741824) !== 0 && (ot & 261930) === 0 ? (Vt = !0, t.memoizedState = l) : (t = Dr(), at.lanes |= t, zl |= t, e);
  }
  function Us(t, e, l, a, n) {
    var u = H.p;
    H.p = u !== 0 && 8 > u ? u : 8;
    var i = S.T, c = {};
    S.T = c, zc(t, !1, e, l);
    try {
      var r = n(), g = S.S;
      if (g !== null && g(c, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var T = Dy(
          r,
          a
        );
        vn(
          t,
          e,
          T,
          ze(t)
        );
      } else
        vn(
          t,
          e,
          a,
          ze(t)
        );
    } catch (x) {
      vn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: x },
        ze()
      );
    } finally {
      H.p = u, i !== null && c.types !== null && (i.types = c.types), S.T = i;
    }
  }
  function Yy() {
  }
  function Sc(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Rs(t).queue;
    Us(
      t,
      n,
      e,
      U,
      l === null ? Yy : function() {
        return Hs(t), l(a);
      }
    );
  }
  function Rs(t) {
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
  function Hs(t) {
    var e = Rs(t);
    e.next === null && (e = t.alternate.memoizedState), vn(
      t,
      e.next.queue,
      {},
      ze()
    );
  }
  function Ec() {
    return Pt(Rn);
  }
  function qs() {
    return Gt().memoizedState;
  }
  function Bs() {
    return Gt().memoizedState;
  }
  function jy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ze();
          t = vl(l);
          var a = gl(e, t, l);
          a !== null && (re(a, e, l), rn(a, e, l)), e = { cache: $i() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Gy(t, e, l) {
    var a = ze();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Au(t) ? js(e, l) : (l = Gi(t, e, l, a), l !== null && (re(l, t, a), Gs(l, e, a)));
  }
  function Ys(t, e, l) {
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
    if (Au(t)) js(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, ve(c, i))
            return au(t, e, n, 0), Ot === null && lu(), !1;
        } catch {
        }
      if (l = Gi(t, e, n, a), l !== null)
        return re(l, t, a), Gs(l, e, a), !0;
    }
    return !1;
  }
  function zc(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: tf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Au(t)) {
      if (e) throw Error(o(479));
    } else
      e = Gi(
        t,
        l,
        a,
        2
      ), e !== null && re(e, t, 2);
  }
  function Au(t) {
    var e = t.alternate;
    return t === at || e !== null && e === at;
  }
  function js(t, e) {
    Ma = vu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Gs(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Vf(t, l);
    }
  }
  var gn = {
    readContext: Pt,
    use: pu,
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
    readContext: Pt,
    use: pu,
    useCallback: function(t, e) {
      return ae().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Pt,
    useEffect: As,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Eu(
        4194308,
        4,
        Os.bind(null, e, t),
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
      var l = ae();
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
      var a = ae();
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
      }, a.queue = t, t = t.dispatch = Gy.bind(
        null,
        at,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ae();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = hc(t);
      var e = t.queue, l = Ys.bind(null, at, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var l = ae();
      return pc(l, t, e);
    },
    useTransition: function() {
      var t = hc(!1);
      return t = Us.bind(
        null,
        at,
        t.queue,
        !0,
        !1
      ), ae().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = at, n = ae();
      if (rt) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), Ot === null)
          throw Error(o(349));
        (ot & 127) !== 0 || cs(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, As(os.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        fs.bind(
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
      var t = ae(), e = Ot.identifierPrefix;
      if (rt) {
        var l = je, a = Ye;
        l = (a & ~(1 << 32 - he(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = gu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Uy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Ec,
    useFormState: bs,
    useActionState: bs,
    useOptimistic: function(t) {
      var e = ae();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = zc.bind(
        null,
        at,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: dc,
    useCacheRefresh: function() {
      return ae().memoizedState = jy.bind(
        null,
        at
      );
    },
    useEffectEvent: function(t) {
      var e = ae(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((bt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Ac = {
    readContext: Pt,
    use: pu,
    useCallback: Cs,
    useContext: Pt,
    useEffect: gc,
    useImperativeHandle: xs,
    useInsertionEffect: _s,
    useLayoutEffect: Ms,
    useMemo: Ns,
    useReducer: Su,
    useRef: zs,
    useState: function() {
      return Su(We);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var l = Gt();
      return Ds(
        l,
        At.memoizedState,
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
    useSyncExternalStore: is,
    useId: qs,
    useHostTransitionStatus: Ec,
    useFormState: ps,
    useActionState: ps,
    useOptimistic: function(t, e) {
      var l = Gt();
      return ds(l, At, t, e);
    },
    useMemoCache: dc,
    useCacheRefresh: Bs
  };
  Ac.useEffectEvent = Ts;
  var Qs = {
    readContext: Pt,
    use: pu,
    useCallback: Cs,
    useContext: Pt,
    useEffect: gc,
    useImperativeHandle: xs,
    useInsertionEffect: _s,
    useLayoutEffect: Ms,
    useMemo: Ns,
    useReducer: yc,
    useRef: zs,
    useState: function() {
      return yc(We);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var l = Gt();
      return At === null ? pc(l, t, e) : Ds(
        l,
        At.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = yc(We)[0], e = Gt().memoizedState;
      return [
        typeof t == "boolean" ? t : hn(t),
        e
      ];
    },
    useSyncExternalStore: is,
    useId: qs,
    useHostTransitionStatus: Ec,
    useFormState: Es,
    useActionState: Es,
    useOptimistic: function(t, e) {
      var l = Gt();
      return At !== null ? ds(l, At, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: dc,
    useCacheRefresh: Bs
  };
  Qs.useEffectEvent = Ts;
  function Tc(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : Y({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var _c = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = ze(), n = vl(a);
      n.payload = e, l != null && (n.callback = l), e = gl(t, n, a), e !== null && (re(e, t, a), rn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = ze(), n = vl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = gl(t, n, a), e !== null && (re(e, t, a), rn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = ze(), a = vl(l);
      a.tag = 2, e != null && (a.callback = e), e = gl(t, a, l), e !== null && (re(e, t, l), rn(e, t, l));
    }
  };
  function ws(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !ln(l, a) || !ln(n, u) : !0;
  }
  function Vs(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && _c.enqueueReplaceState(e, e.state, null);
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
  function Ls(t) {
    console.error(t);
  }
  function Ks(t) {
    eu(t);
  }
  function Tu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function ks(t, e, l) {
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
      Tu(t, e);
    }, l;
  }
  function Js(t) {
    return t = vl(t), t.tag = 3, t;
  }
  function Ws(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        ks(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      ks(e, l, a), typeof n != "function" && (Al === null ? Al = /* @__PURE__ */ new Set([this]) : Al.add(this));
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
      ), l = be.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Ne === null ? Bu() : l.alternate === null && Yt === 0 && (Yt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ru ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Fc(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ru ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Fc(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return Fc(t, a, n), Bu(), !1;
    }
    if (rt)
      return e = be.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Li && (t = Error(o(422), { cause: a }), un(Me(t, l)))) : (a !== Li && (e = Error(o(423), {
        cause: a
      }), un(
        Me(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Me(a, l), n = Mc(
        t.stateNode,
        a,
        n
      ), lc(t, n), Yt !== 4 && (Yt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Me(u, l), _n === null ? _n = [u] : _n.push(u), Yt !== 4 && (Yt = 2), e === null) return !0;
    a = Me(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Mc(l.stateNode, a, t), lc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Al === null || !Al.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Js(n), Ws(
              n,
              t,
              l,
              a
            ), lc(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Oc = Error(o(461)), Vt = !1;
  function te(t, e, l, a) {
    e.child = t === null ? Po(e, null, l, a) : Jl(
      e,
      t.child,
      l,
      a
    );
  }
  function $s(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Zl(e), a = fc(
      t,
      e,
      l,
      i,
      u,
      n
    ), c = oc(), t !== null && !Vt ? (sc(t, e, n), $e(t, e, n)) : (rt && c && Vi(e), e.flags |= 1, te(t, e, a, n), e.child);
  }
  function Fs(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Xi(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Is(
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
    if (u = t.child, !qc(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ln, l(i, a) && t.ref === e.ref)
        return $e(t, e, n);
    }
    return e.flags |= 1, t = Ze(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Is(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (ln(u, a) && t.ref === e.ref)
        if (Vt = !1, e.pendingProps = a = u, qc(t, n))
          (t.flags & 131072) !== 0 && (Vt = !0);
        else
          return e.lanes = t.lanes, $e(t, e, n);
    }
    return xc(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Ps(t, e, l, a) {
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
        return tr(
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
        ), u !== null ? ls(e, u) : nc(), as(e);
      else
        return a = e.lanes = 536870912, tr(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (ou(e, u.cachePool), ls(e, u), pl(), e.memoizedState = null) : (t !== null && ou(e, null), nc(), pl());
    return te(t, e, n, l), e.child;
  }
  function bn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function tr(t, e, l, a, n) {
    var u = Ii();
    return u = u === null ? null : { parent: Qt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && ou(e, null), nc(), as(e), t !== null && Sa(t, e, a, !0), e.childLanes = n, null;
  }
  function _u(t, e) {
    return e = Ou(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function er(t, e, l) {
    return Jl(e, t.child, null, l), t = _u(e, e.pendingProps), t.flags |= 2, pe(e), e.memoizedState = null, t;
  }
  function Qy(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (rt) {
        if (a.mode === "hidden")
          return t = _u(e, a), e.lanes = 536870912, bn(null, t);
        if (ic(e), (t = Nt) ? (t = md(
          t,
          Ce
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: rl !== null ? { id: Ye, overflow: je } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = jo(t), l.return = e, e.child = l, It = e, Nt = null)) : t = null, t === null) throw ml(e);
        return e.lanes = 536870912, null;
      }
      return _u(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (ic(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = er(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Vt || Sa(t, e, l, !1), n = (l & t.childLanes) !== 0, Vt || n) {
        if (a = Ot, a !== null && (i = Zf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, Xl(t, i), re(a, t, i), Oc;
        Bu(), e = er(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Nt = De(i.nextSibling), It = e, rt = !0, dl = null, Ce = !1, t !== null && Qo(e, t), e = _u(e, a), e.flags |= 4096;
      return e;
    }
    return t = Ze(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Mu(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function xc(t, e, l, a, n) {
    return Zl(e), l = fc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = oc(), t !== null && !Vt ? (sc(t, e, n), $e(t, e, n)) : (rt && a && Vi(e), e.flags |= 1, te(t, e, l, n), e.child);
  }
  function lr(t, e, l, a, n, u) {
    return Zl(e), e.updateQueue = null, l = us(
      e,
      a,
      l,
      n
    ), ns(t), a = oc(), t !== null && !Vt ? (sc(t, e, u), $e(t, e, u)) : (rt && a && Vi(e), e.flags |= 1, te(t, e, l, u), e.child);
  }
  function ar(t, e, l, a, n) {
    if (Zl(e), e.stateNode === null) {
      var u = va, i = l.contextType;
      typeof i == "object" && i !== null && (u = Pt(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = _c, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, tc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? Pt(i) : va, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Tc(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && _c.enqueueReplaceState(u, u.state, null), mn(e, a, u, n), dn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, r = $l(l, c);
      u.props = r;
      var g = u.context, T = l.contextType;
      i = va, typeof T == "object" && T !== null && (i = Pt(T));
      var x = l.getDerivedStateFromProps;
      T = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, T || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || g !== i) && Vs(
        e,
        u,
        a,
        i
      ), hl = !1;
      var b = e.memoizedState;
      u.state = b, mn(e, a, u, n), dn(), g = e.memoizedState, c || b !== g || hl ? (typeof x == "function" && (Tc(
        e,
        l,
        x,
        a
      ), g = e.memoizedState), (r = hl || ws(
        e,
        l,
        r,
        a,
        b,
        g,
        i
      )) ? (T || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = g), u.props = a, u.state = g, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, ec(t, e), i = e.memoizedProps, T = $l(l, i), u.props = T, x = e.pendingProps, b = u.context, g = l.contextType, r = va, typeof g == "object" && g !== null && (r = Pt(g)), c = l.getDerivedStateFromProps, (g = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== x || b !== r) && Vs(
        e,
        u,
        a,
        r
      ), hl = !1, b = e.memoizedState, u.state = b, mn(e, a, u, n), dn();
      var E = e.memoizedState;
      i !== x || b !== E || hl || t !== null && t.dependencies !== null && cu(t.dependencies) ? (typeof c == "function" && (Tc(
        e,
        l,
        c,
        a
      ), E = e.memoizedState), (T = hl || ws(
        e,
        l,
        T,
        a,
        b,
        E,
        r
      ) || t !== null && t.dependencies !== null && cu(t.dependencies)) ? (g || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, E, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        E,
        r
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = E), u.props = a, u.state = E, u.context = r, a = T) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Mu(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Jl(
      e,
      t.child,
      null,
      n
    ), e.child = Jl(
      e,
      null,
      l,
      n
    )) : te(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = $e(
      t,
      e,
      n
    ), t;
  }
  function nr(t, e, l, a) {
    return wl(), e.flags |= 256, te(t, e, l, a), e.child;
  }
  var Cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Nc(t) {
    return { baseLanes: t, cachePool: ko() };
  }
  function Dc(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ee), t;
  }
  function ur(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (jt.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (rt) {
        if (n ? bl(e) : pl(), (t = Nt) ? (t = md(
          t,
          Ce
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: rl !== null ? { id: Ye, overflow: je } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = jo(t), l.return = e, e.child = l, It = e, Nt = null)) : t = null, t === null) throw ml(e);
        return yf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (pl(), n = e.mode, c = Ou(
        { mode: "hidden", children: c },
        n
      ), a = Ql(
        a,
        n,
        l,
        null
      ), c.return = e, a.return = e, c.sibling = a, e.child = c, a = e.child, a.memoizedState = Nc(l), a.childLanes = Dc(
        t,
        i,
        l
      ), e.memoizedState = Cc, bn(null, a)) : (bl(e), Uc(e, c));
    }
    var r = t.memoizedState;
    if (r !== null && (c = r.dehydrated, c !== null)) {
      if (u)
        e.flags & 256 ? (bl(e), e.flags &= -257, e = Rc(
          t,
          e,
          l
        )) : e.memoizedState !== null ? (pl(), e.child = t.child, e.flags |= 128, e = null) : (pl(), c = a.fallback, n = e.mode, a = Ou(
          { mode: "visible", children: a.children },
          n
        ), c = Ql(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = e, c.return = e, a.sibling = c, e.child = a, Jl(
          e,
          t.child,
          null,
          l
        ), a = e.child, a.memoizedState = Nc(l), a.childLanes = Dc(
          t,
          i,
          l
        ), e.memoizedState = Cc, e = bn(null, a));
      else if (bl(e), yf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var g = i.dgst;
        i = g, a = Error(o(419)), a.stack = "", a.digest = i, un({ value: a, source: null, stack: null }), e = Rc(
          t,
          e,
          l
        );
      } else if (Vt || Sa(t, e, l, !1), i = (l & t.childLanes) !== 0, Vt || i) {
        if (i = Ot, i !== null && (a = Zf(i, l), a !== 0 && a !== r.retryLane))
          throw r.retryLane = a, Xl(t, a), re(i, t, a), Oc;
        mf(c) || Bu(), e = Rc(
          t,
          e,
          l
        );
      } else
        mf(c) ? (e.flags |= 192, e.child = t.child, e = null) : (t = r.treeContext, Nt = De(
          c.nextSibling
        ), It = e, rt = !0, dl = null, Ce = !1, t !== null && Qo(e, t), e = Uc(
          e,
          a.children
        ), e.flags |= 4096);
      return e;
    }
    return n ? (pl(), c = a.fallback, n = e.mode, r = t.child, g = r.sibling, a = Ze(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 65011712, g !== null ? c = Ze(
      g,
      c
    ) : (c = Ql(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = e, a.return = e, a.sibling = c, e.child = a, bn(null, a), a = e.child, c = t.child.memoizedState, c === null ? c = Nc(l) : (n = c.cachePool, n !== null ? (r = Qt._currentValue, n = n.parent !== r ? { parent: r, pool: r } : n) : n = ko(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = Dc(
      t,
      i,
      l
    ), e.memoizedState = Cc, bn(t.child, a)) : (bl(e), l = t.child, t = l.sibling, l = Ze(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Uc(t, e) {
    return e = Ou(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Ou(t, e) {
    return t = ge(22, t, null, e), t.lanes = 0, t;
  }
  function Rc(t, e, l) {
    return Jl(e, t.child, null, l), t = Uc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function ir(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Ji(t.return, e, l);
  }
  function Hc(t, e, l, a, n, u) {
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
  function cr(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = jt.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, D(jt, i), te(t, e, a, l), a = rt ? nn : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && ir(t, l, e);
        else if (t.tag === 19)
          ir(t, l, e);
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
        l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Hc(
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
        Hc(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Hc(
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
      for (t = e.child, l = Ze(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Ze(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function qc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && cu(t)));
  }
  function wy(t, e, l) {
    switch (e.tag) {
      case 3:
        Xt(e, e.stateNode.containerInfo), yl(e, Qt, t.memoizedState.cache), wl();
        break;
      case 27:
      case 5:
        Be(e);
        break;
      case 4:
        Xt(e, e.stateNode.containerInfo);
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
          return e.flags |= 128, ic(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (bl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? ur(t, e, l) : (bl(e), t = $e(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        bl(e);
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
            return cr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), D(jt, jt.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Ps(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        yl(e, Qt, t.memoizedState.cache);
    }
    return $e(t, e, l);
  }
  function fr(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Vt = !0;
      else {
        if (!qc(t, l) && (e.flags & 128) === 0)
          return Vt = !1, wy(
            t,
            e,
            l
          );
        Vt = (t.flags & 131072) !== 0;
      }
    else
      Vt = !1, rt && (e.flags & 1048576) !== 0 && Xo(e, nn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Kl(e.elementType), e.type = t, typeof t == "function")
            Xi(t) ? (a = $l(t, a), e.tag = 1, e = ar(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = xc(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === L) {
                e.tag = 11, e = $s(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === $) {
                e.tag = 14, e = Fs(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              }
            }
            throw e = $t(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return xc(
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
        ), ar(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Xt(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, ec(t, e), mn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, yl(e, Qt, a), a !== u.cache && Wi(
            e,
            [Qt],
            l,
            !0
          ), dn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = nr(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Me(
                Error(o(424)),
                e
              ), un(n), e = nr(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Nt = De(t.firstChild), It = e, rt = !0, dl = null, Ce = !0, l = Po(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (wl(), a === n) {
              e = $e(
                t,
                e,
                l
              );
              break t;
            }
            te(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Mu(t, e), t === null ? (l = pd(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : rt || (l = e.type, t = e.pendingProps, a = Vu(
          tt.current
        ).createElement(l), a[Ft] = e, a[ue] = t, ee(a, l, t), kt(a), e.stateNode = a) : e.memoizedState = pd(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Be(e), t === null && rt && (a = e.stateNode = vd(
          e.type,
          e.pendingProps,
          tt.current
        ), It = e, Ce = !0, n = Nt, Ol(e.type) ? (hf = n, Nt = De(a.firstChild)) : Nt = n), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Mu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && rt && ((n = a = Nt) && (a = bh(
          a,
          e.type,
          e.pendingProps,
          Ce
        ), a !== null ? (e.stateNode = a, It = e, Nt = De(a.firstChild), Ce = !1, n = !0) : n = !1), n || ml(e)), Be(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, sf(n, u) ? a = null : i !== null && sf(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = fc(
          t,
          e,
          Ry,
          null,
          null,
          l
        ), Rn._currentValue = n), Mu(t, e), te(t, e, a, l), e.child;
      case 6:
        return t === null && rt && ((t = l = Nt) && (l = ph(
          l,
          e.pendingProps,
          Ce
        ), l !== null ? (e.stateNode = l, It = e, Nt = null, t = !0) : t = !1), t || ml(e)), null;
      case 13:
        return ur(t, e, l);
      case 4:
        return Xt(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Jl(
          e,
          null,
          a,
          l
        ) : te(t, e, a, l), e.child;
      case 11:
        return $s(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return te(
          t,
          e,
          e.pendingProps,
          l
        ), e.child;
      case 8:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return a = e.pendingProps, yl(e, e.type, a.value), te(t, e, a.children, l), e.child;
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Zl(e), n = Pt(n), a = a(n), e.flags |= 1, te(t, e, a, l), e.child;
      case 14:
        return Fs(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Is(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return cr(t, e, l);
      case 31:
        return Qy(t, e, l);
      case 22:
        return Ps(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Zl(e), a = Pt(Qt), t === null ? (n = Ii(), n === null && (n = Ot, u = $i(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, tc(e), yl(e, Qt, n)) : ((t.lanes & l) !== 0 && (ec(t, e), mn(e, null, null, l), dn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), yl(e, Qt, a)) : (a = u.cache, yl(e, Qt, a), a !== n.cache && Wi(
          e,
          [Qt],
          l,
          !0
        ))), te(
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
  function Bc(t, e, l, a, n) {
    if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (qr()) t.flags |= 8192;
        else
          throw kl = ru, Pi;
    } else t.flags &= -16777217;
  }
  function or(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Td(e))
      if (qr()) t.flags |= 8192;
      else
        throw kl = ru, Pi;
  }
  function xu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Qf() : 536870912, t.lanes |= e, Ua |= e);
  }
  function pn(t, e) {
    if (!rt)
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
  function Vy(t, e, l) {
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ke(Qt), St(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (pa(e) ? Fe(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Ki())), Dt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Fe(e), u !== null ? (Dt(e), or(e, u)) : (Dt(e), Bc(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Fe(e), Dt(e), or(e, u)) : (Dt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Fe(e), Dt(e), Bc(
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
          t = q.current, pa(e) ? wo(e) : (t = vd(n, a, l), e.stateNode = t, Fe(e));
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
          if (u = q.current, pa(e))
            wo(e);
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
            u[Ft] = e, u[ue] = a;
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
            t: switch (ee(u, n, a), n) {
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
        return Dt(e), Bc(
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
          if (t = tt.current, pa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = It, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Ft] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || ud(t.nodeValue, l)), t || ml(e, !0);
          } else
            t = Vu(t).createTextNode(
              a
            ), t[Ft] = e, e.stateNode = t;
        }
        return Dt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = pa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[Ft] = e;
            } else
              wl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Dt(e), t = !1;
          } else
            l = Ki(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (pe(e), e) : (pe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Dt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = pa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[Ft] = e;
            } else
              wl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Dt(e), n = !1;
          } else
            n = Ki(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (pe(e), e) : (pe(e), null);
        }
        return pe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), xu(e, e.updateQueue), Dt(e), null);
      case 4:
        return St(), t === null && nf(e.stateNode.containerInfo), Dt(e), null;
      case 10:
        return ke(e.type), Dt(e), null;
      case 19:
        if (z(jt), a = e.memoizedState, a === null) return Dt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) pn(a, !1);
          else {
            if (Yt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = hu(t), u !== null) {
                  for (e.flags |= 128, pn(a, !1), t = u.updateQueue, e.updateQueue = t, xu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Yo(l, t), l = l.sibling;
                  return D(
                    jt,
                    jt.current & 1 | 2
                  ), rt && Le(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && me() > Ru && (e.flags |= 128, n = !0, pn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = hu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, xu(e, t), pn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !rt)
                return Dt(e), null;
            } else
              2 * me() - a.renderingStartTime > Ru && l !== 536870912 && (e.flags |= 128, n = !0, pn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = me(), t.sibling = null, l = jt.current, D(
          jt,
          n ? l & 1 | 2 : l & 1
        ), rt && Le(e, a.treeForkCount), t) : (Dt(e), null);
      case 22:
      case 23:
        return pe(e), uc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Dt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Dt(e), l = e.updateQueue, l !== null && xu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && z(Ll), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ke(Qt), Dt(e), null;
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
        return ke(Qt), St(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return il(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (pe(e), e.alternate === null)
            throw Error(o(340));
          wl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (pe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          wl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return z(jt), null;
      case 4:
        return St(), null;
      case 10:
        return ke(e.type), null;
      case 22:
      case 23:
        return pe(e), uc(), t !== null && z(Ll), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ke(Qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function sr(t, e) {
    switch (Zi(e), e.tag) {
      case 3:
        ke(Qt), St();
        break;
      case 26:
      case 27:
      case 5:
        il(e);
        break;
      case 4:
        St();
        break;
      case 31:
        e.memoizedState !== null && pe(e);
        break;
      case 13:
        pe(e);
        break;
      case 19:
        z(jt);
        break;
      case 10:
        ke(e.type);
        break;
      case 22:
      case 23:
        pe(e), uc(), t !== null && z(Ll);
        break;
      case 24:
        ke(Qt);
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
      zt(e, e.return, c);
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
              var r = l, g = c;
              try {
                g();
              } catch (T) {
                zt(
                  n,
                  r,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (T) {
      zt(e, e.return, T);
    }
  }
  function rr(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        es(e, l);
      } catch (a) {
        zt(t, t.return, a);
      }
    }
  }
  function dr(t, e, l) {
    l.props = $l(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      zt(t, e, a);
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
      zt(t, e, n);
    }
  }
  function Ge(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          zt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          zt(t, e, n);
        }
      else l.current = null;
  }
  function mr(t) {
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
      zt(t, t.return, n);
    }
  }
  function Yc(t, e, l) {
    try {
      var a = t.stateNode;
      dh(a, t.type, l, e), a[ue] = e;
    } catch (n) {
      zt(t, t.return, n);
    }
  }
  function yr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ol(t.type) || t.tag === 4;
  }
  function jc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || yr(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ol(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Gc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(t), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = we));
    else if (a !== 4 && (a === 27 && Ol(t.type) && (l = t.stateNode, e = null), t = t.child, t !== null))
      for (Gc(t, e, l), t = t.sibling; t !== null; )
        Gc(t, e, l), t = t.sibling;
  }
  function Cu(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? l.insertBefore(t, e) : l.appendChild(t);
    else if (a !== 4 && (a === 27 && Ol(t.type) && (l = t.stateNode), t = t.child, t !== null))
      for (Cu(t, e, l), t = t.sibling; t !== null; )
        Cu(t, e, l), t = t.sibling;
  }
  function hr(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ee(e, a, l), e[Ft] = t, e[ue] = l;
    } catch (u) {
      zt(t, t.return, u);
    }
  }
  var Ie = !1, Zt = !1, Xc = !1, vr = typeof WeakSet == "function" ? WeakSet : Set, Jt = null;
  function Ly(t, e) {
    if (t = t.containerInfo, ff = $u, t = xo(t), Ri(t)) {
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
            var i = 0, c = -1, r = -1, g = 0, T = 0, x = t, b = null;
            e: for (; ; ) {
              for (var E; x !== l || n !== 0 && x.nodeType !== 3 || (c = i + n), x !== u || a !== 0 && x.nodeType !== 3 || (r = i + a), x.nodeType === 3 && (i += x.nodeValue.length), (E = x.firstChild) !== null; )
                b = x, x = E;
              for (; ; ) {
                if (x === t) break e;
                if (b === l && ++g === n && (c = i), b === u && ++T === a && (r = i), (E = x.nextSibling) !== null) break;
                x = b, b = x.parentNode;
              }
              x = E;
            }
            l = c === -1 || r === -1 ? null : { start: c, end: r };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (of = { focusedElem: t, selectionRange: l }, $u = !1, Jt = e; Jt !== null; )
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
                } catch (I) {
                  zt(
                    l,
                    l.return,
                    I
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = e.stateNode.containerInfo, l = t.nodeType, l === 9)
                  df(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      df(t);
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
  function gr(t, e, l) {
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
              zt(l, l.return, i);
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
              zt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && rr(l), a & 512 && En(l, l.return);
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
            es(t, e);
          } catch (i) {
            zt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && hr(l);
      case 26:
      case 5:
        tl(t, l), e === null && a & 4 && mr(l), a & 512 && En(l, l.return);
        break;
      case 12:
        tl(t, l);
        break;
      case 31:
        tl(t, l), a & 4 && Sr(t, l);
        break;
      case 13:
        tl(t, l), a & 4 && Er(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = th.bind(
          null,
          l
        ), Sh(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Ie, !a) {
          e = e !== null && e.memoizedState !== null || Zt, n = Ie;
          var u = Zt;
          Ie = a, (Zt = e) && !u ? el(
            t,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : tl(t, l), Ie = n, Zt = u;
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
    e !== null && (t.alternate = null, br(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && vi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ut = null, ce = !1;
  function Pe(t, e, l) {
    for (l = l.child; l !== null; )
      pr(t, e, l), l = l.sibling;
  }
  function pr(t, e, l) {
    if (ye && typeof ye.onCommitFiberUnmount == "function")
      try {
        ye.onCommitFiberUnmount(Za, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Zt || Ge(l, e), Pe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Zt || Ge(l, e);
        var a = Ut, n = ce;
        Ol(l.type) && (Ut = l.stateNode, ce = !1), Pe(
          t,
          e,
          l
        ), Nn(l.stateNode), Ut = a, ce = n;
        break;
      case 5:
        Zt || Ge(l, e);
      case 6:
        if (a = Ut, n = ce, Ut = null, Pe(
          t,
          e,
          l
        ), Ut = a, ce = n, Ut !== null)
          if (ce)
            try {
              (Ut.nodeType === 9 ? Ut.body : Ut.nodeName === "HTML" ? Ut.ownerDocument.body : Ut).removeChild(l.stateNode);
            } catch (u) {
              zt(
                l,
                e,
                u
              );
            }
          else
            try {
              Ut.removeChild(l.stateNode);
            } catch (u) {
              zt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Ut !== null && (ce ? (t = Ut, rd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Xa(t)) : rd(Ut, l.stateNode));
        break;
      case 4:
        a = Ut, n = ce, Ut = l.stateNode.containerInfo, ce = !0, Pe(
          t,
          e,
          l
        ), Ut = a, ce = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sl(2, l, e), Zt || Sl(4, l, e), Pe(
          t,
          e,
          l
        );
        break;
      case 1:
        Zt || (Ge(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && dr(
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
        Zt = (a = Zt) || l.memoizedState !== null, Pe(
          t,
          e,
          l
        ), Zt = a;
        break;
      default:
        Pe(
          t,
          e,
          l
        );
    }
  }
  function Sr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Xa(t);
      } catch (l) {
        zt(e, e.return, l);
      }
    }
  }
  function Er(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Xa(t);
      } catch (l) {
        zt(e, e.return, l);
      }
  }
  function Ky(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new vr()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new vr()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Nu(t, e) {
    var l = Ky(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = eh.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function fe(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = t, i = e, c = i;
        t: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Ol(c.type)) {
                Ut = c.stateNode, ce = !1;
                break t;
              }
              break;
            case 5:
              Ut = c.stateNode, ce = !1;
              break t;
            case 3:
            case 4:
              Ut = c.stateNode.containerInfo, ce = !0;
              break t;
          }
          c = c.return;
        }
        if (Ut === null) throw Error(o(160));
        pr(u, i, n), Ut = null, ce = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        zr(e, t), e = e.sibling;
  }
  var He = null;
  function zr(t, e) {
    var l = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        fe(e, t), oe(t), a & 4 && (Sl(3, t, t.return), Sn(3, t), Sl(5, t, t.return));
        break;
      case 1:
        fe(e, t), oe(t), a & 512 && (Zt || l === null || Ge(l, l.return)), a & 64 && Ie && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = He;
        if (fe(e, t), oe(t), a & 512 && (Zt || l === null || Ge(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  a = t.type, l = t.memoizedProps, n = n.ownerDocument || n;
                  e: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[ka] || u[Ft] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), ee(u, a, l), u[Ft] = t, kt(u), a = u;
                      break t;
                    case "link":
                      var i = zd(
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
                      u = n.createElement(a), ee(u, a, l), n.head.appendChild(u);
                      break;
                    case "meta":
                      if (i = zd(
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
                      u = n.createElement(a), ee(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[Ft] = t, kt(u), a = u;
                }
                t.stateNode = a;
              } else
                Ad(
                  n,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = Ed(
                n,
                a,
                t.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? Ad(
              n,
              t.type,
              t.stateNode
            ) : Ed(
              n,
              a,
              t.memoizedProps
            )) : a === null && t.stateNode !== null && Yc(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        fe(e, t), oe(t), a & 512 && (Zt || l === null || Ge(l, l.return)), l !== null && a & 4 && Yc(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (fe(e, t), oe(t), a & 512 && (Zt || l === null || Ge(l, l.return)), t.flags & 32) {
          n = t.stateNode;
          try {
            oa(n, "");
          } catch (X) {
            zt(t, t.return, X);
          }
        }
        a & 4 && t.stateNode != null && (n = t.memoizedProps, Yc(
          t,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Xc = !0);
        break;
      case 6:
        if (fe(e, t), oe(t), a & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          a = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = a;
          } catch (X) {
            zt(t, t.return, X);
          }
        }
        break;
      case 3:
        if (Ku = null, n = He, He = Zu(e.containerInfo), fe(e, t), He = n, oe(t), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Xa(e.containerInfo);
          } catch (X) {
            zt(t, t.return, X);
          }
        Xc && (Xc = !1, Ar(t));
        break;
      case 4:
        a = He, He = Zu(
          t.stateNode.containerInfo
        ), fe(e, t), oe(t), He = a;
        break;
      case 12:
        fe(e, t), oe(t);
        break;
      case 31:
        fe(e, t), oe(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Nu(t, a)));
        break;
      case 13:
        fe(e, t), oe(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Uu = me()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Nu(t, a)));
        break;
      case 22:
        n = t.memoizedState !== null;
        var r = l !== null && l.memoizedState !== null, g = Ie, T = Zt;
        if (Ie = g || n, Zt = T || r, fe(e, t), Zt = T, Ie = g, oe(t), a & 8192)
          t: for (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (l === null || r || Ie || Zt || Fl(t)), l = null, e = t; ; ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                r = l = e;
                try {
                  if (u = r.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = r.stateNode;
                    var x = r.memoizedProps.style, b = x != null && x.hasOwnProperty("display") ? x.display : null;
                    c.style.display = b == null || typeof b == "boolean" ? "" : ("" + b).trim();
                  }
                } catch (X) {
                  zt(r, r.return, X);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                r = e;
                try {
                  r.stateNode.nodeValue = n ? "" : r.memoizedProps;
                } catch (X) {
                  zt(r, r.return, X);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                r = e;
                try {
                  var E = r.stateNode;
                  n ? dd(E, !0) : dd(r.stateNode, !1);
                } catch (X) {
                  zt(r, r.return, X);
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
        a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Nu(t, l))));
        break;
      case 19:
        fe(e, t), oe(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Nu(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        fe(e, t), oe(t);
    }
  }
  function oe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (yr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = jc(t);
            Cu(t, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (oa(i, ""), l.flags &= -33);
            var c = jc(t);
            Cu(t, c, i);
            break;
          case 3:
          case 4:
            var r = l.stateNode.containerInfo, g = jc(t);
            Gc(
              t,
              g,
              r
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (T) {
        zt(t, t.return, T);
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
        gr(t, e.alternate, e), e = e.sibling;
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
          typeof l.componentWillUnmount == "function" && dr(
            e,
            e.return,
            l
          ), Fl(e);
          break;
        case 27:
          Nn(e.stateNode);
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
            } catch (g) {
              zt(a, a.return, g);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var r = n.shared.hiddenCallbacks;
              if (r !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < r.length; n++)
                  ts(r[n], c);
            } catch (g) {
              zt(a, a.return, g);
            }
          }
          l && i & 64 && rr(u), En(u, u.return);
          break;
        case 27:
          hr(u);
        case 26:
        case 5:
          el(
            n,
            u,
            l
          ), l && a === null && i & 4 && mr(u), En(u, u.return);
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
          ), l && i & 4 && Sr(n, u);
          break;
        case 13:
          el(
            n,
            u,
            l
          ), l && i & 4 && Er(n, u);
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
  function wc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && cn(t));
  }
  function qe(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Tr(
          t,
          e,
          l,
          a
        ), e = e.sibling;
  }
  function Tr(t, e, l, a) {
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
            zt(e, e.return, r);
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
        ) : (u._visibility |= 2, Ca(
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
        ), n & 2048 && wc(e.alternate, e);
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
  function Ca(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, c = l, r = a, g = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ca(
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
          var T = i.stateNode;
          i.memoizedState !== null ? T._visibility & 2 ? Ca(
            u,
            i,
            c,
            r,
            n
          ) : zn(
            u,
            i
          ) : (T._visibility |= 2, Ca(
            u,
            i,
            c,
            r,
            n
          )), n && g & 2048 && Qc(
            i.alternate,
            i
          );
          break;
        case 24:
          Ca(
            u,
            i,
            c,
            r,
            n
          ), n && g & 2048 && wc(i.alternate, i);
          break;
        default:
          Ca(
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
            zn(l, a), n & 2048 && wc(a.alternate, a);
            break;
          default:
            zn(l, a);
        }
        e = e.sibling;
      }
  }
  var An = 8192;
  function Na(t, e, l) {
    if (t.subtreeFlags & An)
      for (t = t.child; t !== null; )
        _r(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function _r(t, e, l) {
    switch (t.tag) {
      case 26:
        Na(
          t,
          e,
          l
        ), t.flags & An && t.memoizedState !== null && Uh(
          l,
          He,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Na(
          t,
          e,
          l
        );
        break;
      case 3:
      case 4:
        var a = He;
        He = Zu(t.stateNode.containerInfo), Na(
          t,
          e,
          l
        ), He = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = An, An = 16777216, Na(
          t,
          e,
          l
        ), An = a) : Na(
          t,
          e,
          l
        ));
        break;
      default:
        Na(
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
  function Tn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Jt = a, xr(
            a,
            t
          );
        }
      Mr(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Or(t), t = t.sibling;
  }
  function Or(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Tn(t), t.flags & 2048 && Sl(9, t, t.return);
        break;
      case 3:
        Tn(t);
        break;
      case 12:
        Tn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Du(t)) : Tn(t);
        break;
      default:
        Tn(t);
    }
  }
  function Du(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Jt = a, xr(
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
  function xr(t, e) {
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
  var ky = {
    getCacheForType: function(t) {
      var e = Pt(Qt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Pt(Qt).controller.signal;
    }
  }, Jy = typeof WeakMap == "function" ? WeakMap : Map, bt = 0, Ot = null, ct = null, ot = 0, Et = 0, Se = null, El = !1, Da = !1, Vc = !1, ll = 0, Yt = 0, zl = 0, Il = 0, Zc = 0, Ee = 0, Ua = 0, _n = null, se = null, Lc = !1, Uu = 0, Cr = 0, Ru = 1 / 0, Hu = null, Al = null, Lt = 0, Tl = null, Ra = null, al = 0, Kc = 0, kc = null, Nr = null, Mn = 0, Jc = null;
  function ze() {
    return (bt & 2) !== 0 && ot !== 0 ? ot & -ot : S.T !== null ? tf() : Lf();
  }
  function Dr() {
    if (Ee === 0)
      if ((ot & 536870912) === 0 || rt) {
        var t = wn;
        wn <<= 1, (wn & 3932160) === 0 && (wn = 262144), Ee = t;
      } else Ee = 536870912;
    return t = be.current, t !== null && (t.flags |= 32), Ee;
  }
  function re(t, e, l) {
    (t === Ot && (Et === 2 || Et === 9) || t.cancelPendingCommit !== null) && (Ha(t, 0), _l(
      t,
      ot,
      Ee,
      !1
    )), Ka(t, l), ((bt & 2) === 0 || t !== Ot) && (t === Ot && ((bt & 2) === 0 && (Il |= l), Yt === 4 && _l(
      t,
      ot,
      Ee,
      !1
    )), Xe(t));
  }
  function Ur(t, e, l) {
    if ((bt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || La(t, e), n = a ? Fy(t, e) : $c(t, e, !0), u = a;
    do {
      if (n === 0) {
        Da && !a && _l(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Wy(l)) {
          n = $c(t, e, !1), u = !1;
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
              if (r && (Ha(c, i).flags |= 256), i = $c(
                c,
                i,
                !1
              ), i !== 2) {
                if (Vc && !r) {
                  c.errorRecoveryDisabledLanes |= u, Il |= u, n = 4;
                  break t;
                }
                u = se, se = n, u !== null && (se === null ? se = u : se.push.apply(
                  se,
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
              se = null;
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
            ), Zn(a, 0, !0) !== 0) break t;
            al = e, a.timeoutHandle = od(
              Rr.bind(
                null,
                a,
                l,
                se,
                Hu,
                Lc,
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
          Rr(
            a,
            l,
            se,
            Hu,
            Lc,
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
    Xe(t);
  }
  function Rr(t, e, l, a, n, u, i, c, r, g, T, x, b, E) {
    if (t.timeoutHandle = -1, x = e.subtreeFlags, x & 8192 || (x & 16785408) === 16785408) {
      x = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: we
      }, _r(
        e,
        u,
        x
      );
      var X = (u & 62914560) === u ? Uu - me() : (u & 4194048) === u ? Cr - me() : 0;
      if (X = Rh(
        x,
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
            T,
            x,
            null,
            b,
            E
          )
        ), _l(t, u, i, !g);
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
  function Wy(t) {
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
    l !== 0 && wf(t, l, e);
  }
  function qu() {
    return (bt & 6) === 0 ? (On(0), !1) : !0;
  }
  function Wc() {
    if (ct !== null) {
      if (Et === 0)
        var t = ct.return;
      else
        t = ct, Ke = Vl = null, rc(t), Ta = null, on = 0, t = ct;
      for (; t !== null; )
        sr(t.alternate, t), t = t.return;
      ct = null;
    }
  }
  function Ha(t, e) {
    var l = t.timeoutHandle;
    l !== -1 && (t.timeoutHandle = -1, hh(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), al = 0, Wc(), Ot = t, ct = l = Ze(t.current, null), ot = e, Et = 0, Se = null, El = !1, Da = La(t, e), Vc = !1, Ua = Ee = Zc = Il = zl = Yt = 0, se = _n = null, Lc = !1, (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var n = 31 - he(a), u = 1 << n;
        e |= t[n], a &= ~u;
      }
    return ll = e, lu(), l;
  }
  function Hr(t, e) {
    at = null, S.H = gn, e === Aa || e === su ? (e = $o(), Et = 3) : e === Pi ? (e = $o(), Et = 4) : Et = e === Oc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Se = e, ct === null && (Yt = 1, Tu(
      t,
      Me(e, t.current)
    ));
  }
  function qr() {
    var t = be.current;
    return t === null ? !0 : (ot & 4194048) === ot ? Ne === null : (ot & 62914560) === ot || (ot & 536870912) !== 0 ? t === Ne : !1;
  }
  function Br() {
    var t = S.H;
    return S.H = gn, t === null ? gn : t;
  }
  function Yr() {
    var t = S.A;
    return S.A = ky, t;
  }
  function Bu() {
    Yt = 4, El || (ot & 4194048) !== ot && be.current !== null || (Da = !0), (zl & 134217727) === 0 && (Il & 134217727) === 0 || Ot === null || _l(
      Ot,
      ot,
      Ee,
      !1
    );
  }
  function $c(t, e, l) {
    var a = bt;
    bt |= 2;
    var n = Br(), u = Yr();
    (Ot !== t || ot !== e) && (Hu = null, Ha(t, e)), e = !1;
    var i = Yt;
    t: do
      try {
        if (Et !== 0 && ct !== null) {
          var c = ct, r = Se;
          switch (Et) {
            case 8:
              Wc(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              be.current === null && (e = !0);
              var g = Et;
              if (Et = 0, Se = null, qa(t, c, r, g), l && Da) {
                i = 0;
                break t;
              }
              break;
            default:
              g = Et, Et = 0, Se = null, qa(t, c, r, g);
          }
        }
        $y(), i = Yt;
        break;
      } catch (T) {
        Hr(t, T);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Ke = Vl = null, bt = a, S.H = n, S.A = u, ct === null && (Ot = null, ot = 0, lu()), i;
  }
  function $y() {
    for (; ct !== null; ) jr(ct);
  }
  function Fy(t, e) {
    var l = bt;
    bt |= 2;
    var a = Br(), n = Yr();
    Ot !== t || ot !== e ? (Hu = null, Ru = me() + 500, Ha(t, e)) : Da = La(
      t,
      e
    );
    t: do
      try {
        if (Et !== 0 && ct !== null) {
          e = ct;
          var u = Se;
          e: switch (Et) {
            case 1:
              Et = 0, Se = null, qa(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Jo(u)) {
                Et = 0, Se = null, Gr(e);
                break;
              }
              e = function() {
                Et !== 2 && Et !== 9 || Ot !== t || (Et = 7), Xe(t);
              }, u.then(e, e);
              break t;
            case 3:
              Et = 7;
              break t;
            case 4:
              Et = 5;
              break t;
            case 7:
              Jo(u) ? (Et = 0, Se = null, Gr(e)) : (Et = 0, Se = null, qa(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (ct.tag) {
                case 26:
                  i = ct.memoizedState;
                case 5:
                case 27:
                  var c = ct;
                  if (i ? Td(i) : c.stateNode.complete) {
                    Et = 0, Se = null;
                    var r = c.sibling;
                    if (r !== null) ct = r;
                    else {
                      var g = c.return;
                      g !== null ? (ct = g, Yu(g)) : ct = null;
                    }
                    break e;
                  }
              }
              Et = 0, Se = null, qa(t, e, u, 5);
              break;
            case 6:
              Et = 0, Se = null, qa(t, e, u, 6);
              break;
            case 8:
              Wc(), Yt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Iy();
        break;
      } catch (T) {
        Hr(t, T);
      }
    while (!0);
    return Ke = Vl = null, S.H = a, S.A = n, bt = l, ct !== null ? 0 : (Ot = null, ot = 0, lu(), Yt);
  }
  function Iy() {
    for (; ct !== null && !Em(); )
      jr(ct);
  }
  function jr(t) {
    var e = fr(t.alternate, t, ll);
    t.memoizedProps = t.pendingProps, e === null ? Yu(t) : ct = e;
  }
  function Gr(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = lr(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ot
        );
        break;
      case 11:
        e = lr(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ot
        );
        break;
      case 5:
        rc(e);
      default:
        sr(l, e), e = ct = Yo(e, ll), e = fr(l, e, ll);
    }
    t.memoizedProps = t.pendingProps, e === null ? Yu(t) : ct = e;
  }
  function qa(t, e, l, a) {
    Ke = Vl = null, rc(e), Ta = null, on = 0;
    var n = e.return;
    try {
      if (Xy(
        t,
        n,
        e,
        l,
        ot
      )) {
        Yt = 1, Tu(
          t,
          Me(l, t.current)
        ), ct = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw ct = n, u;
      Yt = 1, Tu(
        t,
        Me(l, t.current)
      ), ct = null;
      return;
    }
    e.flags & 32768 ? (rt || a === 1 ? t = !0 : Da || (ot & 536870912) !== 0 ? t = !1 : (El = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = be.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Xr(e, t)) : Yu(e);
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
      var l = Vy(
        e.alternate,
        e,
        ll
      );
      if (l !== null) {
        ct = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        ct = e;
        return;
      }
      ct = e = t;
    } while (e !== null);
    Yt === 0 && (Yt = 5);
  }
  function Xr(t, e) {
    do {
      var l = Zy(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, ct = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        ct = t;
        return;
      }
      ct = t = l;
    } while (t !== null);
    Yt = 6, ct = null;
  }
  function Qr(t, e, l, a, n, u, i, c, r) {
    t.cancelPendingCommit = null;
    do
      ju();
    while (Lt !== 0);
    if ((bt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      if (u = e.lanes | e.childLanes, u |= ji, Dm(
        t,
        l,
        u,
        i,
        c,
        r
      ), t === Ot && (ct = Ot = null, ot = 0), Ra = e, Tl = t, al = l, Kc = u, kc = n, Nr = a, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, lh(Xn, function() {
        return Kr(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
        a = S.T, S.T = null, n = H.p, H.p = 2, i = bt, bt |= 4;
        try {
          Ly(t, e, l);
        } finally {
          bt = i, H.p = n, S.T = a;
        }
      }
      Lt = 1, wr(), Vr(), Zr();
    }
  }
  function wr() {
    if (Lt === 1) {
      Lt = 0;
      var t = Tl, e = Ra, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = S.T, S.T = null;
        var a = H.p;
        H.p = 2;
        var n = bt;
        bt |= 4;
        try {
          zr(e, t);
          var u = of, i = xo(t.containerInfo), c = u.focusedElem, r = u.selectionRange;
          if (i !== c && c && c.ownerDocument && Oo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (r !== null && Ri(c)) {
              var g = r.start, T = r.end;
              if (T === void 0 && (T = g), "selectionStart" in c)
                c.selectionStart = g, c.selectionEnd = Math.min(
                  T,
                  c.value.length
                );
              else {
                var x = c.ownerDocument || document, b = x && x.defaultView || window;
                if (b.getSelection) {
                  var E = b.getSelection(), X = c.textContent.length, I = Math.min(r.start, X), _t = r.end === void 0 ? I : Math.min(r.end, X);
                  !E.extend && I > _t && (i = _t, _t = I, I = i);
                  var y = Mo(
                    c,
                    I
                  ), d = Mo(
                    c,
                    _t
                  );
                  if (y && d && (E.rangeCount !== 1 || E.anchorNode !== y.node || E.anchorOffset !== y.offset || E.focusNode !== d.node || E.focusOffset !== d.offset)) {
                    var v = x.createRange();
                    v.setStart(y.node, y.offset), E.removeAllRanges(), I > _t ? (E.addRange(v), E.extend(d.node, d.offset)) : (v.setEnd(d.node, d.offset), E.addRange(v));
                  }
                }
              }
            }
            for (x = [], E = c; E = E.parentNode; )
              E.nodeType === 1 && x.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < x.length; c++) {
              var M = x[c];
              M.element.scrollLeft = M.left, M.element.scrollTop = M.top;
            }
          }
          $u = !!ff, of = ff = null;
        } finally {
          bt = n, H.p = a, S.T = l;
        }
      }
      t.current = e, Lt = 2;
    }
  }
  function Vr() {
    if (Lt === 2) {
      Lt = 0;
      var t = Tl, e = Ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = S.T, S.T = null;
        var a = H.p;
        H.p = 2;
        var n = bt;
        bt |= 4;
        try {
          gr(t, e.alternate, e);
        } finally {
          bt = n, H.p = a, S.T = l;
        }
      }
      Lt = 3;
    }
  }
  function Zr() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0, zm();
      var t = Tl, e = Ra, l = al, a = Nr;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Lt = 5 : (Lt = 0, Ra = Tl = null, Lr(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (n === 0 && (Al = null), yi(l), e = e.stateNode, ye && typeof ye.onCommitFiberRoot == "function")
        try {
          ye.onCommitFiberRoot(
            Za,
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
      (al & 3) !== 0 && ju(), Xe(t), n = t.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? t === Jc ? Mn++ : (Mn = 0, Jc = t) : Mn = 0, On(0);
    }
  }
  function Lr(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, cn(e)));
  }
  function ju() {
    return wr(), Vr(), Zr(), Kr();
  }
  function Kr() {
    if (Lt !== 5) return !1;
    var t = Tl, e = Kc;
    Kc = 0;
    var l = yi(al), a = S.T, n = H.p;
    try {
      H.p = 32 > l ? 32 : l, S.T = null, l = kc, kc = null;
      var u = Tl, i = al;
      if (Lt = 0, Ra = Tl = null, al = 0, (bt & 6) !== 0) throw Error(o(331));
      var c = bt;
      if (bt |= 4, Or(u.current), Tr(
        u,
        u.current,
        i,
        l
      ), bt = c, On(0, !1), ye && typeof ye.onPostCommitFiberRoot == "function")
        try {
          ye.onPostCommitFiberRoot(Za, u);
        } catch {
        }
      return !0;
    } finally {
      H.p = n, S.T = a, Lr(t, e);
    }
  }
  function kr(t, e, l) {
    e = Me(l, e), e = Mc(t.stateNode, e, 2), t = gl(t, e, 2), t !== null && (Ka(t, 2), Xe(t));
  }
  function zt(t, e, l) {
    if (t.tag === 3)
      kr(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          kr(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Al === null || !Al.has(a))) {
            t = Me(l, t), l = Js(2), a = gl(e, l, 2), a !== null && (Ws(
              l,
              a,
              e,
              t
            ), Ka(a, 2), Xe(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Fc(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Jy();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Vc = !0, n.add(l), t = Py.bind(null, t, e, l), e.then(t, t));
  }
  function Py(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ot === t && (ot & l) === l && (Yt === 4 || Yt === 3 && (ot & 62914560) === ot && 300 > me() - Uu ? (bt & 2) === 0 && Ha(t, 0) : Zc |= l, Ua === ot && (Ua = 0)), Xe(t);
  }
  function Jr(t, e) {
    e === 0 && (e = Qf()), t = Xl(t, e), t !== null && (Ka(t, e), Xe(t));
  }
  function th(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Jr(t, l);
  }
  function eh(t, e) {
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
    a !== null && a.delete(e), Jr(t, l);
  }
  function lh(t, e) {
    return si(t, e);
  }
  var Gu = null, Ba = null, Ic = !1, Xu = !1, Pc = !1, Ml = 0;
  function Xe(t) {
    t !== Ba && t.next === null && (Ba === null ? Gu = Ba = t : Ba = Ba.next = t), Xu = !0, Ic || (Ic = !0, nh());
  }
  function On(t, e) {
    if (!Pc && Xu) {
      Pc = !0;
      do
        for (var l = !1, a = Gu; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - he(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Ir(a, u));
          } else
            u = ot, u = Zn(
              a,
              a === Ot ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || La(a, u) || (l = !0, Ir(a, u));
          a = a.next;
        }
      while (l);
      Pc = !1;
    }
  }
  function ah() {
    Wr();
  }
  function Wr() {
    Xu = Ic = !1;
    var t = 0;
    Ml !== 0 && yh() && (t = Ml);
    for (var e = me(), l = null, a = Gu; a !== null; ) {
      var n = a.next, u = $r(a, e);
      u === 0 ? (a.next = null, l === null ? Gu = n : l.next = n, n === null && (Ba = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Xu = !0)), a = n;
    }
    Lt !== 0 && Lt !== 5 || On(t), Ml !== 0 && (Ml = 0);
  }
  function $r(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - he(u), c = 1 << i, r = n[i];
      r === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Nm(c, e)) : r <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = Ot, l = ot, l = Zn(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Et === 2 || Et === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ri(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || La(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ri(a), yi(l)) {
        case 2:
        case 8:
          l = Gf;
          break;
        case 32:
          l = Xn;
          break;
        case 268435456:
          l = Xf;
          break;
        default:
          l = Xn;
      }
      return a = Fr.bind(null, t), l = si(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ri(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Fr(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (ju() && t.callbackNode !== l)
      return null;
    var a = ot;
    return a = Zn(
      t,
      t === Ot ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Ur(t, a, e), $r(t, me()), t.callbackNode != null && t.callbackNode === l ? Fr.bind(null, t) : null);
  }
  function Ir(t, e) {
    if (ju()) return null;
    Ur(t, e, !0);
  }
  function nh() {
    vh(function() {
      (bt & 6) !== 0 ? si(
        jf,
        ah
      ) : Wr();
    });
  }
  function tf() {
    if (Ml === 0) {
      var t = Ea;
      t === 0 && (t = Qn, Qn <<= 1, (Qn & 261888) === 0 && (Qn = 256)), Ml = t;
    }
    return Ml;
  }
  function Pr(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Jn("" + t);
  }
  function td(t, e) {
    var l = e.ownerDocument.createElement("input");
    return l.name = e.name, l.value = e.value, t.id && l.setAttribute("form", t.id), e.parentNode.insertBefore(l, e), t = new FormData(t), l.parentNode.removeChild(l), t;
  }
  function uh(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Pr(
        (n[ue] || null).action
      ), i = a.submitter;
      i && (e = (e = i[ue] || null) ? Pr(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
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
                if (Ml !== 0) {
                  var r = i ? td(n, i) : new FormData(n);
                  Sc(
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
                typeof u == "function" && (c.preventDefault(), r = i ? td(n, i) : new FormData(n), Sc(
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
  for (var ef = 0; ef < Yi.length; ef++) {
    var lf = Yi[ef], ih = lf.toLowerCase(), ch = lf[0].toUpperCase() + lf.slice(1);
    Re(
      ih,
      "on" + ch
    );
  }
  Re(Do, "onAnimationEnd"), Re(Uo, "onAnimationIteration"), Re(Ro, "onAnimationStart"), Re("dblclick", "onDoubleClick"), Re("focusin", "onFocus"), Re("focusout", "onBlur"), Re(Ay, "onTransitionRun"), Re(Ty, "onTransitionStart"), Re(_y, "onTransitionCancel"), Re(Ho, "onTransitionEnd"), ca("onMouseEnter", ["mouseout", "mouseover"]), ca("onMouseLeave", ["mouseout", "mouseover"]), ca("onPointerEnter", ["pointerout", "pointerover"]), ca("onPointerLeave", ["pointerout", "pointerover"]), Bl(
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
  ), fh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xn)
  );
  function ed(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], r = c.instance, g = c.currentTarget;
            if (c = c.listener, r !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = g;
            try {
              u(n);
            } catch (T) {
              eu(T);
            }
            n.currentTarget = null, u = r;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], r = c.instance, g = c.currentTarget, c = c.listener, r !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = g;
            try {
              u(n);
            } catch (T) {
              eu(T);
            }
            n.currentTarget = null, u = r;
          }
      }
    }
  }
  function ft(t, e) {
    var l = e[hi];
    l === void 0 && (l = e[hi] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (ld(e, t, 2, !1), l.add(a));
  }
  function af(t, e, l) {
    var a = 0;
    e && (a |= 4), ld(
      l,
      t,
      a,
      e
    );
  }
  var Qu = "_reactListening" + Math.random().toString(36).slice(2);
  function nf(t) {
    if (!t[Qu]) {
      t[Qu] = !0, Jf.forEach(function(l) {
        l !== "selectionchange" && (fh.has(l) || af(l, !1, t), af(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Qu] || (e[Qu] = !0, af("selectionchange", !1, e));
    }
  }
  function ld(t, e, l, a) {
    switch (Dd(e)) {
      case 2:
        var n = Bh;
        break;
      case 8:
        n = Yh;
        break;
      default:
        n = Sf;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Ti || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function uf(t, e, l, a, n) {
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
    io(function() {
      var g = u, T = zi(l), x = [];
      t: {
        var b = qo.get(t);
        if (b !== void 0) {
          var E = In, X = t;
          switch (t) {
            case "keypress":
              if ($n(l) === 0) break t;
            case "keydown":
            case "keyup":
              E = ey;
              break;
            case "focusin":
              X = "focus", E = xi;
              break;
            case "focusout":
              X = "blur", E = xi;
              break;
            case "beforeblur":
            case "afterblur":
              E = xi;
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
              E = oo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Vm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = ny;
              break;
            case Do:
            case Uo:
            case Ro:
              E = Km;
              break;
            case Ho:
              E = iy;
              break;
            case "scroll":
            case "scrollend":
              E = Qm;
              break;
            case "wheel":
              E = fy;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Jm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = ro;
              break;
            case "toggle":
            case "beforetoggle":
              E = sy;
          }
          var I = (e & 4) !== 0, _t = !I && (t === "scroll" || t === "scrollend"), y = I ? b !== null ? b + "Capture" : null : b;
          I = [];
          for (var d = g, v; d !== null; ) {
            var M = d;
            if (v = M.stateNode, M = M.tag, M !== 5 && M !== 26 && M !== 27 || v === null || y === null || (M = Wa(d, y), M != null && I.push(
              Cn(d, M, v)
            )), _t) break;
            d = d.return;
          }
          0 < I.length && (b = new E(
            b,
            X,
            null,
            l,
            T
          ), x.push({ event: b, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (b = t === "mouseover" || t === "pointerover", E = t === "mouseout" || t === "pointerout", b && l !== Ei && (X = l.relatedTarget || l.fromElement) && (na(X) || X[aa]))
            break t;
          if ((E || b) && (b = T.window === T ? T : (b = T.ownerDocument) ? b.defaultView || b.parentWindow : window, E ? (X = l.relatedTarget || l.toElement, E = g, X = X ? na(X) : null, X !== null && (_t = N(X), I = X.tag, X !== _t || I !== 5 && I !== 27 && I !== 6) && (X = null)) : (E = null, X = g), E !== X)) {
            if (I = oo, M = "onMouseLeave", y = "onMouseEnter", d = "mouse", (t === "pointerout" || t === "pointerover") && (I = ro, M = "onPointerLeave", y = "onPointerEnter", d = "pointer"), _t = E == null ? b : Ja(E), v = X == null ? b : Ja(X), b = new I(
              M,
              d + "leave",
              E,
              l,
              T
            ), b.target = _t, b.relatedTarget = v, M = null, na(T) === g && (I = new I(
              y,
              d + "enter",
              X,
              l,
              T
            ), I.target = v, I.relatedTarget = _t, M = I), _t = M, E && X)
              e: {
                for (I = oh, y = E, d = X, v = 0, M = y; M; M = I(M))
                  v++;
                M = 0;
                for (var J = d; J; J = I(J))
                  M++;
                for (; 0 < v - M; )
                  y = I(y), v--;
                for (; 0 < M - v; )
                  d = I(d), M--;
                for (; v--; ) {
                  if (y === d || d !== null && y === d.alternate) {
                    I = y;
                    break e;
                  }
                  y = I(y), d = I(d);
                }
                I = null;
              }
            else I = null;
            E !== null && ad(
              x,
              b,
              E,
              I,
              !1
            ), X !== null && _t !== null && ad(
              x,
              _t,
              X,
              I,
              !0
            );
          }
        }
        t: {
          if (b = g ? Ja(g) : window, E = b.nodeName && b.nodeName.toLowerCase(), E === "select" || E === "input" && b.type === "file")
            var ht = So;
          else if (bo(b))
            if (Eo)
              ht = Sy;
            else {
              ht = by;
              var K = gy;
            }
          else
            E = b.nodeName, !E || E.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? g && Si(g.elementType) && (ht = So) : ht = py;
          if (ht && (ht = ht(t, g))) {
            po(
              x,
              ht,
              l,
              T
            );
            break t;
          }
          K && K(t, b, g), t === "focusout" && g && b.type === "number" && g.memoizedProps.value != null && pi(b, "number", b.value);
        }
        switch (K = g ? Ja(g) : window, t) {
          case "focusin":
            (bo(K) || K.contentEditable === "true") && (ma = K, Hi = g, an = null);
            break;
          case "focusout":
            an = Hi = ma = null;
            break;
          case "mousedown":
            qi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qi = !1, Co(x, l, T);
            break;
          case "selectionchange":
            if (zy) break;
          case "keydown":
          case "keyup":
            Co(x, l, T);
        }
        var nt;
        if (Ni)
          t: {
            switch (t) {
              case "compositionstart":
                var st = "onCompositionStart";
                break t;
              case "compositionend":
                st = "onCompositionEnd";
                break t;
              case "compositionupdate":
                st = "onCompositionUpdate";
                break t;
            }
            st = void 0;
          }
        else
          da ? vo(t, l) && (st = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (st = "onCompositionStart");
        st && (mo && l.locale !== "ko" && (da || st !== "onCompositionStart" ? st === "onCompositionEnd" && da && (nt = co()) : (sl = T, _i = "value" in sl ? sl.value : sl.textContent, da = !0)), K = wu(g, st), 0 < K.length && (st = new so(
          st,
          t,
          null,
          l,
          T
        ), x.push({ event: st, listeners: K }), nt ? st.data = nt : (nt = go(l), nt !== null && (st.data = nt)))), (nt = dy ? my(t, l) : yy(t, l)) && (st = wu(g, "onBeforeInput"), 0 < st.length && (K = new so(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), x.push({
          event: K,
          listeners: st
        }), K.data = nt)), uh(
          x,
          t,
          g,
          l,
          T
        );
      }
      ed(x, e);
    });
  }
  function Cn(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function wu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Wa(t, l), n != null && a.unshift(
        Cn(t, n, u)
      ), n = Wa(t, e), n != null && a.push(
        Cn(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function oh(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function ad(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var c = l, r = c.alternate, g = c.stateNode;
      if (c = c.tag, r !== null && r === a) break;
      c !== 5 && c !== 26 && c !== 27 || g === null || (r = g, n ? (g = Wa(l, u), g != null && i.unshift(
        Cn(l, g, r)
      )) : n || (g = Wa(l, u), g != null && i.push(
        Cn(l, g, r)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var sh = /\r\n?/g, rh = /\u0000|\uFFFD/g;
  function nd(t) {
    return (typeof t == "string" ? t : "" + t).replace(sh, `
`).replace(rh, "");
  }
  function ud(t, e) {
    return e = nd(e), nd(t) === e;
  }
  function Tt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? e === "body" || e === "textarea" && a === "" || oa(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && oa(t, "" + a);
        break;
      case "className":
        Kn(t, "class", a);
        break;
      case "tabIndex":
        Kn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Kn(t, l, a);
        break;
      case "style":
        no(t, a, u);
        break;
      case "data":
        if (e !== "object") {
          Kn(t, "data", a);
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
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Tt(t, e, "name", n.name, n, null), Tt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Tt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Tt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Tt(t, e, "encType", n.encType, n, null), Tt(t, e, "method", n.method, n, null), Tt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Jn("" + a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = we);
        break;
      case "onScroll":
        a != null && ft("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ft("scrollend", t);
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
        ft("beforetoggle", t), ft("toggle", t), Ln(t, "popover", a);
        break;
      case "xlinkActuate":
        Qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Qe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Qe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Qe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ln(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Gm.get(l) || l, Ln(t, l, a));
    }
  }
  function cf(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        no(t, a, u);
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
        a != null && ft("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ft("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = we);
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
        if (!Wf.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), e = l.slice(2, n ? l.length - 7 : void 0), u = t[ue] || null, u = u != null ? u[l] : null, typeof u == "function" && t.removeEventListener(e, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(e, a, n);
              break t;
            }
            l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Ln(t, l, a);
          }
    }
  }
  function ee(t, e, l) {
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
        ft("error", t), ft("load", t);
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
                  Tt(t, e, u, i, l, null);
              }
          }
        n && Tt(t, e, "srcSet", l.srcSet, l, null), a && Tt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ft("invalid", t);
        var c = u = i = n = null, r = null, g = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var T = l[a];
            if (T != null)
              switch (a) {
                case "name":
                  n = T;
                  break;
                case "type":
                  i = T;
                  break;
                case "checked":
                  r = T;
                  break;
                case "defaultChecked":
                  g = T;
                  break;
                case "value":
                  u = T;
                  break;
                case "defaultValue":
                  c = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Tt(t, e, a, T, l, null);
              }
          }
        to(
          t,
          u,
          c,
          r,
          g,
          i,
          n,
          !1
        );
        return;
      case "select":
        ft("invalid", t), a = i = u = null;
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
                Tt(t, e, n, c, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? fa(t, !!a, e, !1) : l != null && fa(t, !!a, l, !0);
        return;
      case "textarea":
        ft("invalid", t), u = n = a = null;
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
                Tt(t, e, i, c, l, null);
            }
        lo(t, a, n, u);
        return;
      case "option":
        for (r in l)
          l.hasOwnProperty(r) && (a = l[r], a != null) && (r === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Tt(t, e, r, a, l, null));
        return;
      case "dialog":
        ft("beforetoggle", t), ft("toggle", t), ft("cancel", t), ft("close", t);
        break;
      case "iframe":
      case "object":
        ft("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < xn.length; a++)
          ft(xn[a], t);
        break;
      case "image":
        ft("error", t), ft("load", t);
        break;
      case "details":
        ft("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ft("error", t), ft("load", t);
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
        for (g in l)
          if (l.hasOwnProperty(g) && (a = l[g], a != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Tt(t, e, g, a, l, null);
            }
        return;
      default:
        if (Si(e)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && cf(
              t,
              e,
              T,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Tt(t, e, c, a, l, null));
  }
  function dh(t, e, l, a) {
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
        var n = null, u = null, i = null, c = null, r = null, g = null, T = null;
        for (E in l) {
          var x = l[E];
          if (l.hasOwnProperty(E) && x != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = x;
              default:
                a.hasOwnProperty(E) || Tt(t, e, E, null, a, x);
            }
        }
        for (var b in a) {
          var E = a[b];
          if (x = l[b], a.hasOwnProperty(b) && (E != null || x != null))
            switch (b) {
              case "type":
                u = E;
                break;
              case "name":
                n = E;
                break;
              case "checked":
                g = E;
                break;
              case "defaultChecked":
                T = E;
                break;
              case "value":
                i = E;
                break;
              case "defaultValue":
                c = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, e));
                break;
              default:
                E !== x && Tt(
                  t,
                  e,
                  b,
                  E,
                  a,
                  x
                );
            }
        }
        bi(
          t,
          i,
          c,
          r,
          g,
          T,
          u,
          n
        );
        return;
      case "select":
        E = i = c = b = null;
        for (u in l)
          if (r = l[u], l.hasOwnProperty(u) && r != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                E = r;
              default:
                a.hasOwnProperty(u) || Tt(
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
                u !== r && Tt(
                  t,
                  e,
                  n,
                  u,
                  a,
                  r
                );
            }
        e = c, l = i, a = E, b != null ? fa(t, !!l, b, !1) : !!a != !!l && (e != null ? fa(t, !!l, e, !0) : fa(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = b = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Tt(t, e, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                b = n;
                break;
              case "defaultValue":
                E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Tt(t, e, i, n, a, u);
            }
        eo(t, b, E);
        return;
      case "option":
        for (var X in l)
          b = l[X], l.hasOwnProperty(X) && b != null && !a.hasOwnProperty(X) && (X === "selected" ? t.selected = !1 : Tt(
            t,
            e,
            X,
            null,
            a,
            b
          ));
        for (r in a)
          b = a[r], E = l[r], a.hasOwnProperty(r) && b !== E && (b != null || E != null) && (r === "selected" ? t.selected = b && typeof b != "function" && typeof b != "symbol" : Tt(
            t,
            e,
            r,
            b,
            a,
            E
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
        for (var I in l)
          b = l[I], l.hasOwnProperty(I) && b != null && !a.hasOwnProperty(I) && Tt(t, e, I, null, a, b);
        for (g in a)
          if (b = a[g], E = l[g], a.hasOwnProperty(g) && b !== E && (b != null || E != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, e));
                break;
              default:
                Tt(
                  t,
                  e,
                  g,
                  b,
                  a,
                  E
                );
            }
        return;
      default:
        if (Si(e)) {
          for (var _t in l)
            b = l[_t], l.hasOwnProperty(_t) && b !== void 0 && !a.hasOwnProperty(_t) && cf(
              t,
              e,
              _t,
              void 0,
              a,
              b
            );
          for (T in a)
            b = a[T], E = l[T], !a.hasOwnProperty(T) || b === E || b === void 0 && E === void 0 || cf(
              t,
              e,
              T,
              b,
              a,
              E
            );
          return;
        }
    }
    for (var y in l)
      b = l[y], l.hasOwnProperty(y) && b != null && !a.hasOwnProperty(y) && Tt(t, e, y, null, a, b);
    for (x in a)
      b = a[x], E = l[x], !a.hasOwnProperty(x) || b === E || b == null && E == null || Tt(t, e, x, b, a, E);
  }
  function id(t) {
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
  function mh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && id(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], g = r.startTime;
            if (g > c) break;
            var T = r.transferSize, x = r.initiatorType;
            T && id(x) && (r = r.responseEnd, i += T * (r < c ? 1 : (c - g) / (r - g)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ff = null, of = null;
  function Vu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function cd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fd(t, e) {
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
  function sf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var rf = null;
  function yh() {
    var t = window.event;
    return t && t.type === "popstate" ? t === rf ? !1 : (rf = t, !0) : (rf = null, !1);
  }
  var od = typeof setTimeout == "function" ? setTimeout : void 0, hh = typeof clearTimeout == "function" ? clearTimeout : void 0, sd = typeof Promise == "function" ? Promise : void 0, vh = typeof queueMicrotask == "function" ? queueMicrotask : typeof sd < "u" ? function(t) {
    return sd.resolve(null).then(t).catch(gh);
  } : od;
  function gh(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ol(t) {
    return t === "head";
  }
  function rd(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), Xa(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Nn(t.ownerDocument.documentElement);
        else if (l === "head") {
          l = t.ownerDocument.head, Nn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[ka] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Nn(t.ownerDocument.body);
      l = n;
    } while (l);
    Xa(e);
  }
  function dd(t, e) {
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
  function df(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          df(l), vi(l);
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
        if (!t[ka])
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
  function ph(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = De(t.nextSibling), t === null)) return null;
    return t;
  }
  function md(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = De(t.nextSibling), t === null)) return null;
    return t;
  }
  function mf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function yf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Sh(t, e) {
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
  var hf = null;
  function yd(t) {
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
  function hd(t) {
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
  function vd(t, e, l) {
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
  function Nn(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    vi(t);
  }
  var Ue = /* @__PURE__ */ new Map(), gd = /* @__PURE__ */ new Set();
  function Zu(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var nl = H.d;
  H.d = {
    f: Eh,
    r: zh,
    D: Ah,
    C: Th,
    L: _h,
    m: Mh,
    X: xh,
    S: Oh,
    M: Ch
  };
  function Eh() {
    var t = nl.f(), e = qu();
    return t || e;
  }
  function zh(t) {
    var e = ua(t);
    e !== null && e.tag === 5 && e.type === "form" ? Hs(e) : nl.r(t);
  }
  var Ya = typeof document > "u" ? null : document;
  function bd(t, e, l) {
    var a = Ya;
    if (a && typeof e == "string" && e) {
      var n = Te(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), gd.has(n) || (gd.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ee(e, "link", t), kt(e), a.head.appendChild(e)));
    }
  }
  function Ah(t) {
    nl.D(t), bd("dns-prefetch", t, null);
  }
  function Th(t, e) {
    nl.C(t, e), bd("preconnect", t, e);
  }
  function _h(t, e, l) {
    nl.L(t, e, l);
    var a = Ya;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Te(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Te(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Te(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Te(t) + '"]';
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
      ), Ue.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Dn(u)) || e === "script" && a.querySelector(Un(u)) || (e = a.createElement("link"), ee(e, "link", t), kt(e), a.head.appendChild(e)));
    }
  }
  function Mh(t, e) {
    nl.m(t, e);
    var l = Ya;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Te(a) + '"][href="' + Te(t) + '"]', u = n;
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
        a = l.createElement("link"), ee(a, "link", t), kt(a), l.head.appendChild(a);
      }
    }
  }
  function Oh(t, e, l) {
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
          ), (l = Ue.get(u)) && vf(t, l);
          var r = i = a.createElement("link");
          kt(r), ee(r, "link", t), r._p = new Promise(function(g, T) {
            r.onload = g, r.onerror = T;
          }), r.addEventListener("load", function() {
            c.loading |= 1;
          }), r.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Lu(i, e, a);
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
  function xh(t, e) {
    nl.X(t, e);
    var l = Ya;
    if (l && t) {
      var a = ia(l).hoistableScripts, n = Ga(t), u = a.get(n);
      u || (u = l.querySelector(Un(n)), u || (t = Y({ src: t, async: !0 }, e), (e = Ue.get(n)) && gf(t, e), u = l.createElement("script"), kt(u), ee(u, "link", t), l.head.appendChild(u)), u = {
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
      u || (u = l.querySelector(Un(n)), u || (t = Y({ src: t, async: !0, type: "module" }, e), (e = Ue.get(n)) && gf(t, e), u = l.createElement("script"), kt(u), ee(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function pd(t, e, l, a) {
    var n = (n = tt.current) ? Zu(n) : null;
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
          }, Ue.set(t, l), u || Nh(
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
    return 'href="' + Te(t) + '"';
  }
  function Dn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Sd(t) {
    return Y({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Nh(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"), a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    }), ee(e, "link", l), kt(e), t.head.appendChild(e));
  }
  function Ga(t) {
    return '[src="' + Te(t) + '"]';
  }
  function Un(t) {
    return "script[async]" + t;
  }
  function Ed(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Te(l.href) + '"]'
          );
          if (a)
            return e.instance = a, kt(a), a;
          var n = Y({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), kt(a), ee(a, "style", n), Lu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = ja(l.href);
          var u = t.querySelector(
            Dn(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, kt(u), u;
          a = Sd(l), (n = Ue.get(n)) && vf(a, n), u = (t.ownerDocument || t).createElement("link"), kt(u);
          var i = u;
          return i._p = new Promise(function(c, r) {
            i.onload = c, i.onerror = r;
          }), ee(u, "link", a), e.state.loading |= 4, Lu(u, l.precedence, t), e.instance = u;
        case "script":
          return u = Ga(l.src), (n = t.querySelector(
            Un(u)
          )) ? (e.instance = n, kt(n), n) : (a = l, (n = Ue.get(u)) && (a = Y({}, l), gf(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), kt(n), ee(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Lu(a, l.precedence, t));
    return e.instance;
  }
  function Lu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function vf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function gf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Ku = null;
  function zd(t, e, l) {
    if (Ku === null) {
      var a = /* @__PURE__ */ new Map(), n = Ku = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ku, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[ka] || u[Ft] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function Dh(t, e, l) {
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
  function Td(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Uh(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = ja(a.href), u = e.querySelector(
          Dn(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ku.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, kt(u);
          return;
        }
        u = e.ownerDocument || e, a = Sd(a), (n = Ue.get(n)) && vf(a, n), u = u.createElement("link"), kt(u);
        var i = u;
        i._p = new Promise(function(c, r) {
          i.onload = c, i.onerror = r;
        }), ee(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = ku.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var bf = 0;
  function Rh(t, e) {
    return t.stylesheets && t.count === 0 && Wu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Wu(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && bf === 0 && (bf = 62500 * mh());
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
  function ku() {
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
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ju = /* @__PURE__ */ new Map(), e.forEach(Hh, t), Ju = null, ku.call(t));
  }
  function Hh(t, e) {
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
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = ku.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Rn = {
    $$typeof: G,
    Provider: null,
    Consumer: null,
    _currentValue: U,
    _currentValue2: U,
    _threadCount: 0
  };
  function qh(t, e, l, a, n, u, i, c, r) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = di(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = di(0), this.hiddenUpdates = di(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function _d(t, e, l, a, n, u, i, c, r, g, T, x) {
    return t = new qh(
      t,
      e,
      l,
      i,
      r,
      g,
      T,
      x,
      c
    ), e = 1, u === !0 && (e |= 24), u = ge(3, null, null, e), t.current = u, u.stateNode = t, e = $i(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, tc(u), t;
  }
  function Md(t) {
    return t ? (t = va, t) : va;
  }
  function Od(t, e, l, a, n, u) {
    n = Md(n), a.context === null ? a.context = n : a.pendingContext = n, a = vl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = gl(t, a, e), l !== null && (re(l, t, e), rn(l, t, e));
  }
  function xd(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function pf(t, e) {
    xd(t, e), (t = t.alternate) && xd(t, e);
  }
  function Cd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Xl(t, 67108864);
      e !== null && re(e, t, 67108864), pf(t, 67108864);
    }
  }
  function Nd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ze();
      e = mi(e);
      var l = Xl(t, e);
      l !== null && re(l, t, e), pf(t, e);
    }
  }
  var $u = !0;
  function Bh(t, e, l, a) {
    var n = S.T;
    S.T = null;
    var u = H.p;
    try {
      H.p = 2, Sf(t, e, l, a);
    } finally {
      H.p = u, S.T = n;
    }
  }
  function Yh(t, e, l, a) {
    var n = S.T;
    S.T = null;
    var u = H.p;
    try {
      H.p = 8, Sf(t, e, l, a);
    } finally {
      H.p = u, S.T = n;
    }
  }
  function Sf(t, e, l, a) {
    if ($u) {
      var n = Ef(a);
      if (n === null)
        uf(
          t,
          e,
          a,
          Fu,
          l
        ), Ud(t, a);
      else if (Gh(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Ud(t, a), e & 4 && -1 < jh.indexOf(t)) {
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
                    Xe(u), (bt & 6) === 0 && (Ru = me() + 500, On(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Xl(u, 2), c !== null && re(c, u, 2), qu(), pf(u, 2);
            }
          if (u = Ef(a), u === null && uf(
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
        uf(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Ef(t) {
    return t = zi(t), zf(t);
  }
  var Fu = null;
  function zf(t) {
    if (Fu = null, t = na(t), t !== null) {
      var e = N(t);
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
  function Dd(t) {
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
          case jf:
            return 2;
          case Gf:
            return 8;
          case Xn:
          case Tm:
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
  var Af = !1, xl = null, Cl = null, Nl = null, Hn = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), Dl = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ud(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        xl = null;
        break;
      case "dragenter":
      case "dragleave":
        Cl = null;
        break;
      case "mouseover":
      case "mouseout":
        Nl = null;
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
  function Gh(t, e, l, a, n) {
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
        return Cl = Bn(
          Cl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Nl = Bn(
          Nl,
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
  function Rd(t) {
    var e = na(t.target);
    if (e !== null) {
      var l = N(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = R(l), e !== null) {
            t.blockedOn = e, Kf(t.priority, function() {
              Nd(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = B(l), e !== null) {
            t.blockedOn = e, Kf(t.priority, function() {
              Nd(l);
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
      var l = Ef(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ei = a, l.target.dispatchEvent(a), Ei = null;
      } else
        return e = ua(l), e !== null && Cd(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Hd(t, e, l) {
    Iu(t) && l.delete(e);
  }
  function Xh() {
    Af = !1, xl !== null && Iu(xl) && (xl = null), Cl !== null && Iu(Cl) && (Cl = null), Nl !== null && Iu(Nl) && (Nl = null), Hn.forEach(Hd), qn.forEach(Hd);
  }
  function Pu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Af || (Af = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Xh
    )));
  }
  var ti = null;
  function qd(t) {
    ti !== t && (ti = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        ti === t && (ti = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (zf(a || l) === null)
              continue;
            break;
          }
          var u = ua(l);
          u !== null && (t.splice(e, 3), e -= 3, Sc(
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
  function Xa(t) {
    function e(r) {
      return Pu(r, t);
    }
    xl !== null && Pu(xl, t), Cl !== null && Pu(Cl, t), Nl !== null && Pu(Nl, t), Hn.forEach(e), qn.forEach(e);
    for (var l = 0; l < Dl.length; l++) {
      var a = Dl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Dl.length && (l = Dl[0], l.blockedOn === null); )
      Rd(l), l.blockedOn === null && Dl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[ue] || null;
        if (typeof u == "function")
          i || qd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ue] || null)
              c = i.formAction;
            else if (zf(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), qd(l);
        }
      }
  }
  function Bd() {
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
  function Tf(t) {
    this._internalRoot = t;
  }
  ei.prototype.render = Tf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = ze();
    Od(l, a, t, e, null, null);
  }, ei.prototype.unmount = Tf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Od(t.current, 2, null, t, null, null), qu(), e[aa] = null;
    }
  };
  function ei(t) {
    this._internalRoot = t;
  }
  ei.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Lf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Dl.length && e !== 0 && e < Dl[l].priority; l++) ;
      Dl.splice(l, 0, t), l === 0 && Rd(t);
    }
  };
  var Yd = h.version;
  if (Yd !== "19.2.3")
    throw Error(
      o(
        527,
        Yd,
        "19.2.3"
      )
    );
  H.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = p(e), t = t !== null ? j(t) : null, t = t === null ? null : t.stateNode, t;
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
        Za = li.inject(
          Qh
        ), ye = li;
      } catch {
      }
  }
  return Yn.createRoot = function(t, e) {
    if (!_(t)) throw Error(o(299));
    var l = !1, a = "", n = Zs, u = Ls, i = Ks;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = _d(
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
      Bd
    ), t[aa] = e.current, nf(t), new Tf(e);
  }, Yn.hydrateRoot = function(t, e, l) {
    if (!_(t)) throw Error(o(299));
    var a = !1, n = "", u = Zs, i = Ls, c = Ks, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), e = _d(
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
      Bd
    ), e.context = Md(null), l = e.current, a = ze(), a = mi(a), n = vl(a), n.callback = null, gl(l, n, a), l = a, e.current.lanes = l, Ka(e, l), Xe(e), t[aa] = e.current, nf(t), new ei(e);
  }, Yn.version = "19.2.3", Yn;
}
var Ld;
function $h() {
  if (Ld) return Mf.exports;
  Ld = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (h) {
        console.error(h);
      }
  }
  return f(), Mf.exports = Wh(), Mf.exports;
}
var Fh = $h();
const nm = (...f) => f.filter((h, m, o) => !!h && h.trim() !== "" && o.indexOf(h) === m).join(" ").trim();
const Ih = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Ph = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (h, m, o) => o ? o.toUpperCase() : m.toLowerCase()
);
const Kd = (f) => {
  const h = Ph(f);
  return h.charAt(0).toUpperCase() + h.slice(1);
};
var tv = {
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
const ev = (f) => {
  for (const h in f)
    if (h.startsWith("aria-") || h === "role" || h === "title")
      return !0;
  return !1;
};
const lv = ut.forwardRef(
  ({
    color: f = "currentColor",
    size: h = 24,
    strokeWidth: m = 2,
    absoluteStrokeWidth: o,
    className: _ = "",
    children: N,
    iconNode: R,
    ...B
  }, O) => ut.createElement(
    "svg",
    {
      ref: O,
      ...tv,
      width: h,
      height: h,
      stroke: f,
      strokeWidth: o ? Number(m) * 24 / Number(h) : m,
      className: nm("lucide", _),
      ...!N && !ev(B) && { "aria-hidden": "true" },
      ...B
    },
    [
      ...R.map(([p, j]) => ut.createElement(p, j)),
      ...Array.isArray(N) ? N : [N]
    ]
  )
);
const ea = (f, h) => {
  const m = ut.forwardRef(
    ({ className: o, ..._ }, N) => ut.createElement(lv, {
      ref: N,
      iconNode: h,
      className: nm(
        `lucide-${Ih(Kd(f))}`,
        `lucide-${f}`,
        o
      ),
      ..._
    })
  );
  return m.displayName = Kd(f), m;
};
const av = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], nv = ea("copy", av);
const uv = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], um = ea("key-round", uv);
const iv = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], cv = ea("monitor", iv);
const fv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ov = ea("refresh-cw", fv);
const sv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], rv = ea("settings", sv);
const dv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], mv = ea("shield-check", dv);
const yv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], hv = ea("usb", yv);
function im(f) {
  var h, m, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var _ = f.length;
    for (h = 0; h < _; h++) f[h] && (m = im(f[h])) && (o && (o += " "), o += m);
  } else for (m in f) f[m] && (o && (o += " "), o += m);
  return o;
}
function cm() {
  for (var f, h, m = 0, o = "", _ = arguments.length; m < _; m++) (f = arguments[m]) && (h = im(f)) && (o && (o += " "), o += h);
  return o;
}
const kd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, Jd = cm, vv = (f, h) => (m) => {
  var o;
  if (h?.variants == null) return Jd(f, m?.class, m?.className);
  const { variants: _, defaultVariants: N } = h, R = Object.keys(_).map((p) => {
    const j = m?.[p], Y = N?.[p];
    if (j === null) return null;
    const P = kd(j) || kd(Y);
    return _[p][P];
  }), B = m && Object.entries(m).reduce((p, j) => {
    let [Y, P] = j;
    return P === void 0 || (p[Y] = P), p;
  }, {}), O = h == null || (o = h.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((p, j) => {
    let { class: Y, className: P, ...Mt } = j;
    return Object.entries(Mt).every((gt) => {
      let [dt, mt] = gt;
      return Array.isArray(mt) ? mt.includes({
        ...N,
        ...B
      }[dt]) : {
        ...N,
        ...B
      }[dt] === mt;
    }) ? [
      ...p,
      Y,
      P
    ] : p;
  }, []);
  return Jd(f, R, O, m?.class, m?.className);
}, gv = (f, h) => {
  const m = new Array(f.length + h.length);
  for (let o = 0; o < f.length; o++)
    m[o] = f[o];
  for (let o = 0; o < h.length; o++)
    m[f.length + o] = h[o];
  return m;
}, bv = (f, h) => ({
  classGroupId: f,
  validator: h
}), fm = (f = /* @__PURE__ */ new Map(), h = null, m) => ({
  nextPart: f,
  validators: h,
  classGroupId: m
}), ii = "-", Wd = [], pv = "arbitrary..", Sv = (f) => {
  const h = zv(f), {
    conflictingClassGroups: m,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (R) => {
      if (R.startsWith("[") && R.endsWith("]"))
        return Ev(R);
      const B = R.split(ii), O = B[0] === "" && B.length > 1 ? 1 : 0;
      return om(B, O, h);
    },
    getConflictingClassGroupIds: (R, B) => {
      if (B) {
        const O = o[R], p = m[R];
        return O ? p ? gv(p, O) : O : p || Wd;
      }
      return m[R] || Wd;
    }
  };
}, om = (f, h, m) => {
  if (f.length - h === 0)
    return m.classGroupId;
  const _ = f[h], N = m.nextPart.get(_);
  if (N) {
    const p = om(f, h + 1, N);
    if (p) return p;
  }
  const R = m.validators;
  if (R === null)
    return;
  const B = h === 0 ? f.join(ii) : f.slice(h).join(ii), O = R.length;
  for (let p = 0; p < O; p++) {
    const j = R[p];
    if (j.validator(B))
      return j.classGroupId;
  }
}, Ev = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const h = f.slice(1, -1), m = h.indexOf(":"), o = h.slice(0, m);
  return o ? pv + o : void 0;
})(), zv = (f) => {
  const {
    theme: h,
    classGroups: m
  } = f;
  return Av(m, h);
}, Av = (f, h) => {
  const m = fm();
  for (const o in f) {
    const _ = f[o];
    qf(_, m, o, h);
  }
  return m;
}, qf = (f, h, m, o) => {
  const _ = f.length;
  for (let N = 0; N < _; N++) {
    const R = f[N];
    Tv(R, h, m, o);
  }
}, Tv = (f, h, m, o) => {
  if (typeof f == "string") {
    _v(f, h, m);
    return;
  }
  if (typeof f == "function") {
    Mv(f, h, m, o);
    return;
  }
  Ov(f, h, m, o);
}, _v = (f, h, m) => {
  const o = f === "" ? h : sm(h, f);
  o.classGroupId = m;
}, Mv = (f, h, m, o) => {
  if (xv(f)) {
    qf(f(o), h, m, o);
    return;
  }
  h.validators === null && (h.validators = []), h.validators.push(bv(m, f));
}, Ov = (f, h, m, o) => {
  const _ = Object.entries(f), N = _.length;
  for (let R = 0; R < N; R++) {
    const [B, O] = _[R];
    qf(O, sm(h, B), m, o);
  }
}, sm = (f, h) => {
  let m = f;
  const o = h.split(ii), _ = o.length;
  for (let N = 0; N < _; N++) {
    const R = o[N];
    let B = m.nextPart.get(R);
    B || (B = fm(), m.nextPart.set(R, B)), m = B;
  }
  return m;
}, xv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, Cv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let h = 0, m = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  const _ = (N, R) => {
    m[N] = R, h++, h > f && (h = 0, o = m, m = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(N) {
      let R = m[N];
      if (R !== void 0)
        return R;
      if ((R = o[N]) !== void 0)
        return _(N, R), R;
    },
    set(N, R) {
      N in m ? m[N] = R : _(N, R);
    }
  };
}, Rf = "!", $d = ":", Nv = [], Fd = (f, h, m, o, _) => ({
  modifiers: f,
  hasImportantModifier: h,
  baseClassName: m,
  maybePostfixModifierPosition: o,
  isExternal: _
}), Dv = (f) => {
  const {
    prefix: h,
    experimentalParseClassName: m
  } = f;
  let o = (_) => {
    const N = [];
    let R = 0, B = 0, O = 0, p;
    const j = _.length;
    for (let dt = 0; dt < j; dt++) {
      const mt = _[dt];
      if (R === 0 && B === 0) {
        if (mt === $d) {
          N.push(_.slice(O, dt)), O = dt + 1;
          continue;
        }
        if (mt === "/") {
          p = dt;
          continue;
        }
      }
      mt === "[" ? R++ : mt === "]" ? R-- : mt === "(" ? B++ : mt === ")" && B--;
    }
    const Y = N.length === 0 ? _ : _.slice(O);
    let P = Y, Mt = !1;
    Y.endsWith(Rf) ? (P = Y.slice(0, -1), Mt = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      Y.startsWith(Rf) && (P = Y.slice(1), Mt = !0)
    );
    const gt = p && p > O ? p - O : void 0;
    return Fd(N, Mt, P, gt);
  };
  if (h) {
    const _ = h + $d, N = o;
    o = (R) => R.startsWith(_) ? N(R.slice(_.length)) : Fd(Nv, !1, R, void 0, !0);
  }
  if (m) {
    const _ = o;
    o = (N) => m({
      className: N,
      parseClassName: _
    });
  }
  return o;
}, Uv = (f) => {
  const h = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((m, o) => {
    h.set(m, 1e6 + o);
  }), (m) => {
    const o = [];
    let _ = [];
    for (let N = 0; N < m.length; N++) {
      const R = m[N], B = R[0] === "[", O = h.has(R);
      B || O ? (_.length > 0 && (_.sort(), o.push(..._), _ = []), o.push(R)) : _.push(R);
    }
    return _.length > 0 && (_.sort(), o.push(..._)), o;
  };
}, Rv = (f) => ({
  cache: Cv(f.cacheSize),
  parseClassName: Dv(f),
  sortModifiers: Uv(f),
  ...Sv(f)
}), Hv = /\s+/, qv = (f, h) => {
  const {
    parseClassName: m,
    getClassGroupId: o,
    getConflictingClassGroupIds: _,
    sortModifiers: N
  } = h, R = [], B = f.trim().split(Hv);
  let O = "";
  for (let p = B.length - 1; p >= 0; p -= 1) {
    const j = B[p], {
      isExternal: Y,
      modifiers: P,
      hasImportantModifier: Mt,
      baseClassName: gt,
      maybePostfixModifierPosition: dt
    } = m(j);
    if (Y) {
      O = j + (O.length > 0 ? " " + O : O);
      continue;
    }
    let mt = !!dt, Ct = o(mt ? gt.substring(0, dt) : gt);
    if (!Ct) {
      if (!mt) {
        O = j + (O.length > 0 ? " " + O : O);
        continue;
      }
      if (Ct = o(gt), !Ct) {
        O = j + (O.length > 0 ? " " + O : O);
        continue;
      }
      mt = !1;
    }
    const V = P.length === 0 ? "" : P.length === 1 ? P[0] : N(P).join(":"), G = Mt ? V + Rf : V, L = G + Ct;
    if (R.indexOf(L) > -1)
      continue;
    R.push(L);
    const F = _(Ct, mt);
    for (let et = 0; et < F.length; ++et) {
      const $ = F[et];
      R.push(G + $);
    }
    O = j + (O.length > 0 ? " " + O : O);
  }
  return O;
}, Bv = (...f) => {
  let h = 0, m, o, _ = "";
  for (; h < f.length; )
    (m = f[h++]) && (o = rm(m)) && (_ && (_ += " "), _ += o);
  return _;
}, rm = (f) => {
  if (typeof f == "string")
    return f;
  let h, m = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (h = rm(f[o])) && (m && (m += " "), m += h);
  return m;
}, Yv = (f, ...h) => {
  let m, o, _, N;
  const R = (O) => {
    const p = h.reduce((j, Y) => Y(j), f());
    return m = Rv(p), o = m.cache.get, _ = m.cache.set, N = B, B(O);
  }, B = (O) => {
    const p = o(O);
    if (p)
      return p;
    const j = qv(O, m);
    return _(O, j), j;
  };
  return N = R, (...O) => N(Bv(...O));
}, jv = [], Kt = (f) => {
  const h = (m) => m[f] || jv;
  return h.isThemeGetter = !0, h;
}, dm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, mm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gv = /^\d+\/\d+$/, Xv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, wv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Vv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Zv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Qa = (f) => Gv.test(f), it = (f) => !!f && !Number.isNaN(Number(f)), Rl = (f) => !!f && Number.isInteger(Number(f)), Nf = (f) => f.endsWith("%") && it(f.slice(0, -1)), ul = (f) => Xv.test(f), Lv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Qv.test(f) && !wv.test(f)
), ym = () => !1, kv = (f) => Vv.test(f), Jv = (f) => Zv.test(f), Wv = (f) => !Q(f) && !w(f), $v = (f) => wa(f, gm, ym), Q = (f) => dm.test(f), Pl = (f) => wa(f, bm, Kv), Df = (f) => wa(f, e0, it), Id = (f) => wa(f, hm, ym), Fv = (f) => wa(f, vm, Jv), ai = (f) => wa(f, pm, kv), w = (f) => mm.test(f), jn = (f) => Va(f, bm), Iv = (f) => Va(f, l0), Pd = (f) => Va(f, hm), Pv = (f) => Va(f, gm), t0 = (f) => Va(f, vm), ni = (f) => Va(f, pm, !0), wa = (f, h, m) => {
  const o = dm.exec(f);
  return o ? o[1] ? h(o[1]) : m(o[2]) : !1;
}, Va = (f, h, m = !1) => {
  const o = mm.exec(f);
  return o ? o[1] ? h(o[1]) : m : !1;
}, hm = (f) => f === "position" || f === "percentage", vm = (f) => f === "image" || f === "url", gm = (f) => f === "length" || f === "size" || f === "bg-size", bm = (f) => f === "length", e0 = (f) => f === "number", l0 = (f) => f === "family-name", pm = (f) => f === "shadow", a0 = () => {
  const f = Kt("color"), h = Kt("font"), m = Kt("text"), o = Kt("font-weight"), _ = Kt("tracking"), N = Kt("leading"), R = Kt("breakpoint"), B = Kt("container"), O = Kt("spacing"), p = Kt("radius"), j = Kt("shadow"), Y = Kt("inset-shadow"), P = Kt("text-shadow"), Mt = Kt("drop-shadow"), gt = Kt("blur"), dt = Kt("perspective"), mt = Kt("aspect"), Ct = Kt("ease"), V = Kt("animate"), G = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], L = () => [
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
  ], F = () => [...L(), w, Q], et = () => ["auto", "hidden", "clip", "visible", "scroll"], $ = () => ["auto", "contain", "none"], Z = () => [w, Q, O], xt = () => [Qa, "full", "auto", ...Z()], ne = () => [Rl, "none", "subgrid", w, Q], Rt = () => ["auto", {
    span: ["full", Rl, w, Q]
  }, Rl, w, Q], pt = () => [Rl, "auto", w, Q], Ht = () => ["auto", "min", "max", "fr", w, Q], $t = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], qt = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], S = () => ["auto", ...Z()], H = () => [Qa, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...Z()], U = () => [f, w, Q], yt = () => [...L(), Pd, Id, {
    position: [w, Q]
  }], A = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], s = () => ["auto", "cover", "contain", Pv, $v, {
    size: [w, Q]
  }], z = () => [Nf, jn, Pl], D = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    w,
    Q
  ], q = () => ["", it, jn, Pl], W = () => ["solid", "dashed", "dotted", "double"], tt = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], k = () => [it, Nf, Pd, Id], Xt = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    gt,
    w,
    Q
  ], St = () => ["none", it, w, Q], Be = () => ["none", it, w, Q], il = () => [it, w, Q], cl = () => [Qa, "full", ...Z()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ul],
      breakpoint: [ul],
      color: [Lv],
      container: [ul],
      "drop-shadow": [ul],
      ease: ["in", "out", "in-out"],
      font: [Wv],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ul],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ul],
      shadow: [ul],
      spacing: ["px", it],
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
        aspect: ["auto", "square", Qa, Q, w, mt]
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
        columns: [it, Q, w, B]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": G()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": G()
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
        object: F()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: et()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": et()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": et()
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
        inset: xt()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": xt()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": xt()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: xt()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: xt()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: xt()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: xt()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: xt()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: xt()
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
        z: [Rl, "auto", w, Q]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Qa, "full", "auto", B, ...Z()]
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
        flex: [it, Qa, "auto", "initial", "none", Q]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", it, w, Q]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", it, w, Q]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Rl, "first", "last", "none", w, Q]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ne()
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
        "col-start": pt()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": pt()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ne()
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
        "row-start": pt()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": pt()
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
        gap: Z()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": Z()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": Z()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...$t(), "normal"]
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
        content: ["normal", ...$t()]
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
        "place-content": $t()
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
        p: Z()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: Z()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: Z()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: Z()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: Z()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: Z()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: Z()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: Z()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: Z()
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
        "space-x": Z()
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
        "space-y": Z()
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
        font: [o, w, Df]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Nf, Q]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Iv, Q, h]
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
        tracking: [_, w, Q]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [it, "none", w, Df]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          N,
          ...Z()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", w, Q]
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
        list: ["disc", "decimal", "none", w, Q]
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
        decoration: [it, "from-font", "auto", w, Pl]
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
        "underline-offset": [it, "auto", w, Q]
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
        indent: Z()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", w, Q]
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
        content: ["none", w, Q]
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
        bg: yt()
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
          }, Rl, w, Q],
          radial: ["", w, Q],
          conic: [Rl, w, Q]
        }, t0, Fv]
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
        from: z()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: z()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: z()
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
        "outline-offset": [it, w, Q]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", it, jn, Pl]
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
        "ring-offset": [it, Pl]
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
        "text-shadow": ["none", P, ni, ai]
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
        opacity: [it, w, Q]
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
        "mask-linear": [it]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": k()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": k()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": U()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": U()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": k()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": k()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": U()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": U()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": k()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": k()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": U()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": U()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": k()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": k()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": U()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": U()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": k()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": k()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": U()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": U()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": k()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": k()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": U()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": U()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": k()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": k()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": U()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": U()
      }],
      "mask-image-radial": [{
        "mask-radial": [w, Q]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": k()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": k()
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
        "mask-radial-at": L()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [it]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": k()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": k()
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
        mask: yt()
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
        mask: ["none", w, Q]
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
          w,
          Q
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Xt()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [it, w, Q]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [it, w, Q]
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
          Mt,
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
        grayscale: ["", it, w, Q]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [it, w, Q]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", it, w, Q]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [it, w, Q]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", it, w, Q]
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
          w,
          Q
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Xt()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [it, w, Q]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [it, w, Q]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", it, w, Q]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [it, w, Q]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", it, w, Q]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [it, w, Q]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [it, w, Q]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", it, w, Q]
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
        "border-spacing": Z()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": Z()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": Z()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", w, Q]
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
        duration: [it, "initial", w, Q]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", Ct, w, Q]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [it, w, Q]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", V, w, Q]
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
        perspective: [dt, w, Q]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": F()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: St()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": St()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": St()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": St()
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
        transform: [w, Q, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: F()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", w, Q]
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
        "scroll-m": Z()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": Z()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": Z()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": Z()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": Z()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": Z()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": Z()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": Z()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": Z()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": Z()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": Z()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": Z()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": Z()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": Z()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": Z()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": Z()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": Z()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": Z()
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
        "will-change": ["auto", "scroll", "contents", "transform", w, Q]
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
        stroke: [it, jn, Pl, Df]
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
}, n0 = /* @__PURE__ */ Yv(a0);
function la(...f) {
  return n0(cm(f));
}
function tm(f, h) {
  if (typeof f == "function")
    return f(h);
  f != null && (f.current = h);
}
function u0(...f) {
  return (h) => {
    let m = !1;
    const o = f.map((_) => {
      const N = tm(_, h);
      return !m && typeof N == "function" && (m = !0), N;
    });
    if (m)
      return () => {
        for (let _ = 0; _ < o.length; _++) {
          const N = o[_];
          typeof N == "function" ? N() : tm(f[_], null);
        }
      };
  };
}
var Uf = { exports: {} }, Gn = {};
var em;
function i0() {
  if (em) return Gn;
  em = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.fragment");
  function m(o, _, N) {
    var R = null;
    if (N !== void 0 && (R = "" + N), _.key !== void 0 && (R = "" + _.key), "key" in _) {
      N = {};
      for (var B in _)
        B !== "key" && (N[B] = _[B]);
    } else N = _;
    return _ = N.ref, {
      $$typeof: f,
      type: o,
      key: R,
      ref: _ !== void 0 ? _ : null,
      props: N
    };
  }
  return Gn.Fragment = h, Gn.jsx = m, Gn.jsxs = m, Gn;
}
var lm;
function c0() {
  return lm || (lm = 1, Uf.exports = i0()), Uf.exports;
}
var am = c0();
// @__NO_SIDE_EFFECTS__
function f0(f) {
  const h = /* @__PURE__ */ s0(f), m = ut.forwardRef((o, _) => {
    const { children: N, ...R } = o, B = ut.Children.toArray(N), O = B.find(d0);
    if (O) {
      const p = O.props.children, j = B.map((Y) => Y === O ? ut.Children.count(p) > 1 ? ut.Children.only(null) : ut.isValidElement(p) ? p.props.children : null : Y);
      return /* @__PURE__ */ am.jsx(h, { ...R, ref: _, children: ut.isValidElement(p) ? ut.cloneElement(p, void 0, j) : null });
    }
    return /* @__PURE__ */ am.jsx(h, { ...R, ref: _, children: N });
  });
  return m.displayName = `${f}.Slot`, m;
}
var o0 = /* @__PURE__ */ f0("Slot");
// @__NO_SIDE_EFFECTS__
function s0(f) {
  const h = ut.forwardRef((m, o) => {
    const { children: _, ...N } = m;
    if (ut.isValidElement(_)) {
      const R = y0(_), B = m0(N, _.props);
      return _.type !== ut.Fragment && (B.ref = o ? u0(o, R) : R), ut.cloneElement(_, B);
    }
    return ut.Children.count(_) > 1 ? ut.Children.only(null) : null;
  });
  return h.displayName = `${f}.SlotClone`, h;
}
var r0 = /* @__PURE__ */ Symbol("radix.slottable");
function d0(f) {
  return ut.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === r0;
}
function m0(f, h) {
  const m = { ...h };
  for (const o in h) {
    const _ = f[o], N = h[o];
    /^on[A-Z]/.test(o) ? _ && N ? m[o] = (...B) => {
      const O = N(...B);
      return _(...B), O;
    } : _ && (m[o] = _) : o === "style" ? m[o] = { ..._, ...N } : o === "className" && (m[o] = [_, N].filter(Boolean).join(" "));
  }
  return { ...f, ...m };
}
function y0(f) {
  let h = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, m = h && "isReactWarning" in h && h.isReactWarning;
  return m ? f.ref : (h = Object.getOwnPropertyDescriptor(f, "ref")?.get, m = h && "isReactWarning" in h && h.isReactWarning, m ? f.props.ref : f.props.ref || f.ref);
}
const h0 = vv(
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
function de({
  className: f,
  variant: h = "default",
  size: m = "default",
  asChild: o = !1,
  ..._
}) {
  const N = o ? o0 : "button";
  return /* @__PURE__ */ ut.createElement(
    N,
    {
      "data-slot": "button",
      "data-variant": h,
      "data-size": m,
      className: la(h0({ variant: h, size: m, className: f })),
      ..._
    }
  );
}
function v0({ className: f, type: h, ...m }) {
  return /* @__PURE__ */ ut.createElement(
    "input",
    {
      type: h,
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
function g0({ className: f, ...h }) {
  return /* @__PURE__ */ ut.createElement(
    "div",
    {
      "data-slot": "card",
      className: la(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        f
      ),
      ...h
    }
  );
}
function b0({ className: f, ...h }) {
  return /* @__PURE__ */ ut.createElement(
    "div",
    {
      "data-slot": "card-header",
      className: la(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        f
      ),
      ...h
    }
  );
}
function p0({ className: f, ...h }) {
  return /* @__PURE__ */ ut.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: la("leading-none font-semibold", f),
      ...h
    }
  );
}
function S0({ className: f, ...h }) {
  return /* @__PURE__ */ ut.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: la("text-sm text-muted-foreground", f),
      ...h
    }
  );
}
function E0({ className: f, ...h }) {
  return /* @__PURE__ */ ut.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: la("px-6", f),
      ...h
    }
  );
}
function z0({ value: f }) {
  const [h, m] = ut.useState(""), [o, _] = ut.useState("");
  C.useEffect(() => {
    const R = Uint8Array.from(
      atob(f.split(" ")[1]),
      (B) => B.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", R).then((B) => {
      _(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(B))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => m("Could not verify fingerprint."));
  }, [f]);
  async function N() {
    try {
      await navigator.clipboard.writeText(f), m("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      m("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ C.createElement("article", null, /* @__PURE__ */ C.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ C.createElement(um, { size: 18 }), " SSH access · Slot 9a"), /* @__PURE__ */ C.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ C.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ C.createElement("p", { className: "break-all font-mono text-xs" }, o), /* @__PURE__ */ C.createElement(de, { disabled: !o, onClick: N }, /* @__PURE__ */ C.createElement(nv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ C.createElement("p", { "aria-live": "polite" }, h));
}
function A0(f, h) {
  function m(V) {
    const G = new Set(V.ekuOids ?? []), L = [];
    return G.has("1.3.6.1.5.5.7.3.2") && L.push("mTLS / client authentication"), G.has("1.3.6.1.5.5.7.3.4") && L.push("S/MIME email protection"), G.has("1.3.6.1.4.1.311.10.3.12") && L.push("Office document signing"), G.has("1.3.6.1.5.5.7.3.3") && L.push("code signing"), !L.length && G.size && L.push("Other certificate usage"), L.length || L.push("No enhanced key usage listed"), L.join(" / ");
  }
  function o(V) {
    const G = Date.parse(V);
    return Number.isNaN(G) ? V : new Date(G).toLocaleString();
  }
  function _(V) {
    const G = Date.parse(V.notAfter);
    return !Number.isNaN(G) && G <= Date.now();
  }
  function N(V) {
    return V.expected_eku_oids ?? V.expectedEkuOids ?? [];
  }
  function R(V, G) {
    if (!G) return !0;
    const L = G.toLowerCase();
    return (V.simpleName ?? "").toLowerCase() === L || (V.subject ?? "").split(",").some((F) => F.trim().toLowerCase() === `cn=${L}`) || (V.dnsNames ?? []).some(
      (F) => F.toLowerCase() === L
    ) || (V.emailNames ?? []).some(
      (F) => F.toLowerCase() === L
    );
  }
  function B(V) {
    const G = f?.profiles ?? [], L = new Map(
      (f?.profileIdentities ?? []).map((F) => [F.profileId, F])
    );
    return G.filter((F) => {
      const et = N(F), $ = L.get(F.id), Z = $ ? R(V, $.identity) || $.san && R(V, $.san) : !1, xt = et.length > 0 ? et.every((ne) => (V.ekuOids ?? []).includes(ne)) : !0;
      return Z || !f?.session && xt;
    });
  }
  function O() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((V) => V.pki_mount ?? V.pkiMount).filter(Boolean)
      )
    ];
  }
  function p(V) {
    const L = B(V).map((et) => et.pki_mount ?? et.pkiMount).find(Boolean);
    if (L) return L;
    const F = O();
    return F.length === 1 ? F[0] : null;
  }
  function j(V) {
    const G = (V.issuer ?? "").toLowerCase();
    return G.includes("northlake pki") || G.includes("northlake identity issuing ca") || G.includes("openbao");
  }
  function Y(V) {
    return B(V).length > 0 || j(V);
  }
  function P(V, G) {
    const L = N(G);
    if (!L.length) return "";
    const F = L.filter(
      (et) => !(V.ekuOids ?? []).includes(et)
    );
    return F.length ? ` Missing expected EKU ${F.join(", ")}.` : "";
  }
  function Mt(V) {
    const G = new Set(V.ekuOids ?? []);
    return G.has("1.3.6.1.5.5.7.3.2") ? { label: "TLS client-auth ready", className: "good", message: "" } : G.size ? {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication."
    } : {
      label: "No client-auth EKU",
      className: "warning",
      message: "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present."
    };
  }
  function gt(V) {
    return [...h.get(V) ?? []].filter((L) => !_(L)).sort((L, F) => Date.parse(F.notAfter) - Date.parse(L.notAfter))[0] ?? null;
  }
  function dt(V) {
    if (_(V))
      return { label: "Expired", className: "expired" };
    const G = B(V);
    return G.length ? G.some((F) => gt(F.id)?.thumbprint?.toLowerCase() === V.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : j(V) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function mt(V, G = 14) {
    const L = Date.parse(V.notAfter);
    return !Number.isNaN(L) && L > Date.now() && L <= Date.now() + G * 24 * 60 * 60 * 1e3;
  }
  function Ct(V) {
    const G = B(V);
    if (!G.length)
      return j(V) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const L = G.map(($) => $.label).join(", "), F = G.map(($) => P(V, $)).filter(Boolean).join(" "), et = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${G.length > 1 ? "s" : ""} on ${et}: ${L}.${F}` : `Matches configured OpenBao profile EKU${G.length > 1 ? "s" : ""} on ${et}: ${L}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: m,
    formatCertificateDate: o,
    isExpired: _,
    matchingConfiguredProfiles: B,
    pkiMountForCertificate: p,
    isAppManageableCertificate: Y,
    tlsReadiness: Mt,
    certificateLifecycle: dt,
    expiringSoon: mt,
    configuredProfileLabel: Ct
  };
}
const { invoke: Wt } = window.__TAURI__.core, T0 = [
  ["Windows", cv],
  ["YubiKey", hv],
  ["SSH keys", um],
  ["Trust", mv],
  ["Settings", rv]
], _0 = ["9a", "9c", "9d", "9e"];
function ui({ title: f, value: h, set: m, items: o }) {
  return /* @__PURE__ */ C.createElement("label", null, f, /* @__PURE__ */ C.createElement("select", { value: h, onChange: (_) => m(_.target.value) }, o.map((_) => /* @__PURE__ */ C.createElement("option", { key: _ }, _))));
}
function ta({ title: f, detail: h, children: m }) {
  return /* @__PURE__ */ C.createElement(g0, null, /* @__PURE__ */ C.createElement(b0, null, /* @__PURE__ */ C.createElement(p0, null, f), h && /* @__PURE__ */ C.createElement(S0, null, h)), /* @__PURE__ */ C.createElement(E0, { className: "space-y-4" }, m));
}
function M0() {
  const [f, h] = ut.useState(null), [m, o] = ut.useState("Windows"), [_, N] = ut.useState(""), [R, B] = ut.useState(!1), [O, p] = ut.useState(!1), [j, Y] = ut.useState("9a"), [P, Mt] = ut.useState("eccp256"), [gt, dt] = ut.useState("once"), [mt, Ct] = ut.useState("cached"), V = ut.useRef(0), G = ut.useRef(!1);
  async function L() {
    const A = ++V.current;
    try {
      const s = await Wt("get_app_status"), [z, D, q, W] = await Promise.allSettled([
        Wt("list_embedded_roots"),
        Wt("list_all_personal_certificates"),
        Wt("list_yubikey_certificates"),
        s.session ? Wt("list_certificate_status") : Promise.resolve([])
      ]);
      if (A !== V.current) return;
      h({
        status: s,
        roots: z.value || [],
        personal: D.value || [],
        card: q.value || [],
        index: new Map(
          (W.value || []).map((tt) => [tt.profileId, tt.certificates])
        ),
        errors: [z, D, q, W].map(
          (tt) => tt.status === "rejected" ? String(tt.reason) : ""
        )
      });
    } catch (s) {
      A === V.current && (h(null), N(String(s)));
    }
  }
  ut.useEffect(() => {
    let A = !1;
    const s = window.__TAURI__.event.listen("session-changed", () => {
      A || L();
    });
    return L(), () => {
      A = !0, s.then((z) => z());
    };
  }, []);
  async function F(A, s = "Working…") {
    if (!G.current) {
      G.current = !0, p(!0), N(s);
      try {
        N(await A() || "Done.");
      } catch (z) {
        N(String(z));
      } finally {
        await L(), G.current = !1, p(!1);
      }
    }
  }
  if (!f)
    return /* @__PURE__ */ C.createElement("main", null, /* @__PURE__ */ C.createElement("p", null, _ || "Opening certificate stores…"), /* @__PURE__ */ C.createElement(de, { onClick: L }, "Retry"));
  const { status: et, roots: $, personal: Z, card: xt, index: ne, errors: Rt } = f, pt = et.session, Ht = A0(et, ne), $t = xt.find((A) => A.slot === "9a")?.sshPublicKey, qt = et.profiles || [], S = xt.find((A) => A.slot === j);
  function H(A, s = null) {
    const z = s?.slot || j;
    confirm(
      s ? "Reuse the key in " + z + " and replace its certificate?" : "Generate a new " + P + " key in " + z + "? PIN " + gt + ", touch " + mt + ". Interrupted issuance may leave a key on the card."
    ) && F(async () => {
      const D = await Wt("issue_yubikey_certificate", {
        request: {
          profileId: A.id,
          slot: z,
          algorithm: P,
          pinPolicy: gt,
          touchPolicy: mt,
          replaceExisting: !!s
        }
      });
      return "Imported " + D.thumbprint + " · " + (D.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  function U(A, s = null) {
    const z = Ht.pkiMountForCertificate(A), D = Ht.isAppManageableCertificate(A), q = Ht.isExpired(A), W = Ht.tlsReadiness(A), tt = Ht.matchingConfiguredProfiles(A), k = !s && !D && q;
    function Xt() {
      confirm(
        k ? "Remove this expired local Windows copy only?" : "Revoke " + A.serialNumber + " at " + z + " and remove the certificate? SSH access remains active. " + (s ? "The key remains in slot " + s.slot + "." : "")
      ) && F(async () => (s ? await Wt("remove_yubikey_certificate", {
        request: {
          slot: s.slot,
          serialNumber: A.serialNumber,
          pkiMount: z
        }
      }) : await Wt("remove_personal_certificate", {
        request: {
          thumbprint: A.thumbprint,
          serialNumber: k ? "" : A.serialNumber,
          pkiMount: k ? null : z,
          revoke: !k
        }
      }), k ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ C.createElement("article", { key: A.thumbprint }, /* @__PURE__ */ C.createElement("strong", null, A.simpleName || A.subject), /* @__PURE__ */ C.createElement("p", null, Ht.certificateLifecycle(A).label, " · ", W.label, " ", Ht.expiringSoon(A) && "· Expires soon"), /* @__PURE__ */ C.createElement("p", null, Ht.certificatePurpose(A), " ·", " ", A.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ C.createElement("p", null, "Expires ", Ht.formatCertificateDate(A.notAfter)), /* @__PURE__ */ C.createElement("p", null, Ht.configuredProfileLabel(A)), W.message && /* @__PURE__ */ C.createElement("p", { role: "alert" }, W.message), /* @__PURE__ */ C.createElement("details", null, /* @__PURE__ */ C.createElement("summary", null, "Certificate details"), /* @__PURE__ */ C.createElement("p", null, A.subject), /* @__PURE__ */ C.createElement("p", null, "Issuer · ", A.issuer), /* @__PURE__ */ C.createElement("p", null, "Serial · ", A.serialNumber), /* @__PURE__ */ C.createElement("p", null, A.thumbprint), /* @__PURE__ */ C.createElement("p", null, [...A.emailNames || [], ...A.dnsNames || []].join(", "))), /* @__PURE__ */ C.createElement("div", { className: "flex flex-wrap gap-2" }, s && D && s.hasPrivateKey && tt.map((St) => /* @__PURE__ */ C.createElement(
      de,
      {
        key: St.id,
        disabled: !pt,
        onClick: () => H(St, s)
      },
      "Renew ",
      St.label
    )), (D || k) && /* @__PURE__ */ C.createElement(
      de,
      {
        variant: "destructive",
        disabled: !k && (!pt || !z),
        onClick: Xt
      },
      k ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function yt() {
    if (R) {
      try {
        await Wt("cancel_login");
      } catch (A) {
        N(String(A));
      }
      return;
    }
    B(!0), N("Finish sign-in in your browser.");
    try {
      await Wt("login"), N("Signed in.");
    } catch (A) {
      N(String(A));
    } finally {
      B(!1), await L();
    }
  }
  return /* @__PURE__ */ C.createElement("main", null, /* @__PURE__ */ C.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ C.createElement("div", null, /* @__PURE__ */ C.createElement("small", null, et.deploymentName), /* @__PURE__ */ C.createElement("h1", null, "Certificates")), /* @__PURE__ */ C.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ C.createElement(
    de,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: O || R,
      onClick: L
    },
    /* @__PURE__ */ C.createElement(ov, { size: 16 })
  ), /* @__PURE__ */ C.createElement(
    de,
    {
      disabled: O || !et.configured,
      onClick: () => pt ? F(async () => (await Wt("logout"), "Signed out.")) : yt()
    },
    R ? "Cancel" : pt ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ C.createElement("p", null, pt ? pt.identity + " · Session expires " + new Date(pt.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke certificates."), !et.configured && /* @__PURE__ */ C.createElement("p", { role: "alert" }, et.configurationMessage), /* @__PURE__ */ C.createElement("nav", { className: "flex flex-wrap gap-1" }, T0.map(([A, s]) => /* @__PURE__ */ C.createElement(
    de,
    {
      key: A,
      variant: m === A ? "default" : "ghost",
      "aria-pressed": m === A,
      onClick: () => o(A)
    },
    /* @__PURE__ */ C.createElement(s, { size: 15 }),
    A
  ))), _ && /* @__PURE__ */ C.createElement("p", { role: "status" }, _), /* @__PURE__ */ C.createElement("fieldset", { disabled: O || R }, m === "Windows" && /* @__PURE__ */ C.createElement(C.Fragment, null, /* @__PURE__ */ C.createElement(
    ta,
    {
      title: "Windows certificates",
      detail: "New private keys stay in the Windows software key store."
    },
    Rt[3] && /* @__PURE__ */ C.createElement("p", { role: "alert" }, Rt[3]),
    !qt.length && /* @__PURE__ */ C.createElement("p", null, "No profiles configured."),
    qt.map((A) => {
      const s = ne.get(A.id) || [];
      return /* @__PURE__ */ C.createElement("article", { key: A.id }, /* @__PURE__ */ C.createElement("strong", null, A.label), /* @__PURE__ */ C.createElement("p", null, A.description), /* @__PURE__ */ C.createElement("p", null, s.length, " installed ·", " ", s.filter(Ht.isExpired).length, " expired"), /* @__PURE__ */ C.createElement(
        de,
        {
          disabled: !pt || !!Rt[3],
          onClick: () => {
            confirm(
              s.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && F(async () => {
              const z = await Wt("issue_certificate", {
                profileId: A.id,
                replaceExisting: s.length > 0
              });
              return "Installed " + z.thumbprint + " " + (z.warnings || []).join(" ");
            });
          }
        },
        s.length ? "Replace" : "Request"
      ));
    })
  ), /* @__PURE__ */ C.createElement(
    ta,
    {
      title: "Installed certificates",
      detail: "Current user · Personal"
    },
    Rt[1] || Z.filter((A) => A.hasPrivateKey || A.ekuOids?.length).map((A) => U(A)),
    !Rt[1] && !Z.length && /* @__PURE__ */ C.createElement("p", null, "No personal certificates.")
  )), m === "YubiKey" && /* @__PURE__ */ C.createElement(C.Fragment, null, /* @__PURE__ */ C.createElement(
    ta,
    {
      title: "PIV enrollment",
      detail: "Connect one YubiKey. Enter your PIN only in the Windows PIV dialog. Touch the card if it flashes."
    },
    Rt[2] && /* @__PURE__ */ C.createElement("p", { role: "alert" }, Rt[2]),
    /* @__PURE__ */ C.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ C.createElement(
      ui,
      {
        title: "Slot",
        value: j,
        set: Y,
        items: _0
      }
    ), /* @__PURE__ */ C.createElement(
      ui,
      {
        title: "Algorithm",
        value: P,
        set: Mt,
        items: [
          "eccp256",
          "eccp384",
          "rsa2048",
          "rsa3072",
          "rsa4096"
        ]
      }
    ), /* @__PURE__ */ C.createElement(
      ui,
      {
        title: "PIN policy",
        value: gt,
        set: dt,
        items: ["once", "always", "default", "never"]
      }
    ), /* @__PURE__ */ C.createElement(
      ui,
      {
        title: "Touch policy",
        value: mt,
        set: Ct,
        items: ["cached", "always", "default", "never"]
      }
    )),
    j !== "9a" && /* @__PURE__ */ C.createElement("p", { role: "alert" }, "Use 9a for browser authentication and SSH export."),
    gt === "never" && /* @__PURE__ */ C.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    S && (S.hasPrivateKey || S.certificate) && /* @__PURE__ */ C.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    S?.hasPrivateKey && !S.certificate && /* @__PURE__ */ C.createElement("p", null, "Key only. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."),
    qt.map((A) => /* @__PURE__ */ C.createElement("article", { key: A.id }, /* @__PURE__ */ C.createElement("strong", null, A.label), /* @__PURE__ */ C.createElement("p", null, A.description), /* @__PURE__ */ C.createElement(
      de,
      {
        disabled: !pt || !S || !!S.certificate,
        onClick: () => H(A, S?.hasPrivateKey ? S : null)
      },
      S?.hasPrivateKey ? "Reuse key on " : "Request on ",
      j
    )))
  ), /* @__PURE__ */ C.createElement(ta, { title: "PIV slots" }, xt.map((A) => /* @__PURE__ */ C.createElement("div", { key: A.slot }, /* @__PURE__ */ C.createElement("strong", null, A.slot, " · ", A.label), /* @__PURE__ */ C.createElement("p", null, A.hasPrivateKey ? [
    A.keyAlgorithm,
    "PIN " + A.pinPolicy,
    "Touch " + A.touchPolicy
  ].join(" · ") : "No private key detected"), A.certificate ? U(A.certificate, A) : /* @__PURE__ */ C.createElement("p", null, "No certificate"))))), m === "SSH keys" && /* @__PURE__ */ C.createElement(
    ta,
    {
      title: "Kanidm SSH keys",
      detail: "Only the public key is copied. Refresh after changing cards."
    },
    Rt[2] || ($t ? /* @__PURE__ */ C.createElement(z0, { key: $t, value: $t }) : /* @__PURE__ */ C.createElement("p", null, "Insert a YubiKey with a P-256 authentication certificate in 9a and refresh. Use YubiKey to enroll a new card."))
  ), m === "Trust" && /* @__PURE__ */ C.createElement(
    ta,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    Rt[0] || ($.length ? $.map((A) => /* @__PURE__ */ C.createElement("article", { key: A.id }, /* @__PURE__ */ C.createElement("strong", null, A.subject), /* @__PURE__ */ C.createElement("p", { className: "font-mono break-all" }, A.fingerprint), /* @__PURE__ */ C.createElement("p", null, A.installed ? "Trusted for this user" : A.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", A.notBefore, " – ", A.notAfter), /* @__PURE__ */ C.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ C.createElement(
      de,
      {
        variant: A.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (A.installed ? "Remove trust for " : "Trust ") + A.subject + `?
` + A.fingerprint
          ) && F(
            () => Wt(
              A.installed ? "remove_root" : "install_root",
              { rootId: A.id }
            )
          );
        }
      },
      A.installed ? "Remove" : "Trust"
    ), A.installed && A.refreshable && /* @__PURE__ */ C.createElement(
      de,
      {
        variant: "outline",
        onClick: () => F(async () => {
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
  ), m === "Settings" && /* @__PURE__ */ C.createElement(
    ta,
    {
      title: "Server settings",
      detail: et.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ C.createElement(
      de,
      {
        variant: "outline",
        disabled: !et.configured,
        onClick: () => F(async () => "Connection trusted. " + ((await Wt("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ C.createElement(
      "form",
      {
        key: JSON.stringify(et.serverSettings),
        onSubmit: (A) => {
          A.preventDefault();
          const s = Object.fromEntries(
            Array.from(new FormData(A.currentTarget), ([z, D]) => [
              z,
              String(D).trim() || null
            ])
          );
          F(async () => (await Wt("save_server_settings", {
            settings: { ...s, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ C.createElement("fieldset", { disabled: !!pt || R, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([A, s]) => /* @__PURE__ */ C.createElement("label", { key: A }, s, /* @__PURE__ */ C.createElement(
        v0,
        {
          required: A !== "namespace",
          name: A,
          defaultValue: et.serverSettings[A] || ""
        }
      ))), /* @__PURE__ */ C.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ C.createElement(de, { type: "submit" }, "Save settings"), /* @__PURE__ */ C.createElement(
        de,
        {
          type: "button",
          variant: "outline",
          disabled: !et.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && F(async () => (await Wt("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
Fh.createRoot(document.getElementById("root")).render(/* @__PURE__ */ C.createElement(M0, null));
