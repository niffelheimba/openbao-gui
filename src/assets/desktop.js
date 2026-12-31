function ky(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Mf = { exports: {} }, ue = {};
var Gd;
function Ky() {
  if (Gd) return ue;
  Gd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), A = /* @__PURE__ */ Symbol.for("react.profiler"), C = /* @__PURE__ */ Symbol.for("react.consumer"), U = /* @__PURE__ */ Symbol.for("react.context"), q = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), X = /* @__PURE__ */ Symbol.for("react.lazy"), w = /* @__PURE__ */ Symbol.for("react.activity"), W = Symbol.iterator;
  function ne(r) {
    return r === null || typeof r != "object" ? null : (r = W && r[W] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var ye = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ae = Object.assign, P = {};
  function Te(r, x, R) {
    this.props = r, this.context = x, this.refs = P, this.updater = R || ye;
  }
  Te.prototype.isReactComponent = {}, Te.prototype.setState = function(r, x) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, x, "setState");
  }, Te.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function Ee() {
  }
  Ee.prototype = Te.prototype;
  function G(r, x, R) {
    this.props = r, this.context = x, this.refs = P, this.updater = R || ye;
  }
  var L = G.prototype = new Ee();
  L.constructor = G, ae(L, Te.prototype), L.isPureReactComponent = !0;
  var $ = Array.isArray;
  function F() {
  }
  var V = { H: null, A: null, T: null, S: null }, Y = Object.prototype.hasOwnProperty;
  function Ce(r, x, R) {
    var j = R.ref;
    return {
      $$typeof: f,
      type: r,
      key: x,
      ref: j !== void 0 ? j : null,
      props: R
    };
  }
  function ct(r, x) {
    return Ce(r.type, x, r.props);
  }
  function Qe(r) {
    return typeof r == "object" && r !== null && r.$$typeof === f;
  }
  function Be(r) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(R) {
      return x[R];
    });
  }
  var qe = /\/+/g;
  function Re(r, x) {
    return typeof r == "object" && r !== null && r.key != null ? Be("" + r.key) : x.toString(36);
  }
  function ge(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(F, F) : (r.status = "pending", r.then(
          function(x) {
            r.status === "pending" && (r.status = "fulfilled", r.value = x);
          },
          function(x) {
            r.status === "pending" && (r.status = "rejected", r.reason = x);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function T(r, x, R, j, S) {
    var H = typeof r;
    (H === "undefined" || H === "boolean") && (r = null);
    var Q = !1;
    if (r === null) Q = !0;
    else
      switch (H) {
        case "bigint":
        case "string":
        case "number":
          Q = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case f:
            case h:
              Q = !0;
              break;
            case X:
              return Q = r._init, T(
                Q(r._payload),
                x,
                R,
                j,
                S
              );
          }
      }
    if (Q)
      return S = S(r), Q = j === "" ? "." + Re(r, 0) : j, $(S) ? (R = "", Q != null && (R = Q.replace(qe, "$&/") + "/"), T(S, x, R, "", function(at) {
        return at;
      })) : S != null && (Qe(S) && (S = ct(
        S,
        R + (S.key == null || r && r.key === S.key ? "" : ("" + S.key).replace(
          qe,
          "$&/"
        ) + "/") + Q
      )), x.push(S)), 1;
    Q = 0;
    var pe = j === "" ? "." : j + ":";
    if ($(r))
      for (var re = 0; re < r.length; re++)
        j = r[re], H = pe + Re(j, re), Q += T(
          j,
          x,
          R,
          H,
          S
        );
    else if (re = ne(r), typeof re == "function")
      for (r = re.call(r), re = 0; !(j = r.next()).done; )
        j = j.value, H = pe + Re(j, re++), Q += T(
          j,
          x,
          R,
          H,
          S
        );
    else if (H === "object") {
      if (typeof r.then == "function")
        return T(
          ge(r),
          x,
          R,
          j,
          S
        );
      throw x = String(r), Error(
        "Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Q;
  }
  function B(r, x, R) {
    if (r == null) return r;
    var j = [], S = 0;
    return T(r, j, "", "", function(H) {
      return x.call(R, H, S++);
    }), j;
  }
  function D(r) {
    if (r._status === -1) {
      var x = r._result;
      x = x(), x.then(
        function(R) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = R);
        },
        function(R) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = R);
        }
      ), r._status === -1 && (r._status = 0, r._result = x);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var ee = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var x = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(x)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  }, ve = {
    map: B,
    forEach: function(r, x, R) {
      B(
        r,
        function() {
          x.apply(this, arguments);
        },
        R
      );
    },
    count: function(r) {
      var x = 0;
      return B(r, function() {
        x++;
      }), x;
    },
    toArray: function(r) {
      return B(r, function(x) {
        return x;
      }) || [];
    },
    only: function(r) {
      if (!Qe(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return ue.Activity = w, ue.Children = ve, ue.Component = Te, ue.Fragment = m, ue.Profiler = A, ue.PureComponent = G, ue.StrictMode = o, ue.Suspense = _, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, ue.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return V.H.useMemoCache(r);
    }
  }, ue.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, ue.cacheSignal = function() {
    return null;
  }, ue.cloneElement = function(r, x, R) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var j = ae({}, r.props), S = r.key;
    if (x != null)
      for (H in x.key !== void 0 && (S = "" + x.key), x)
        !Y.call(x, H) || H === "key" || H === "__self" || H === "__source" || H === "ref" && x.ref === void 0 || (j[H] = x[H]);
    var H = arguments.length - 2;
    if (H === 1) j.children = R;
    else if (1 < H) {
      for (var Q = Array(H), pe = 0; pe < H; pe++)
        Q[pe] = arguments[pe + 2];
      j.children = Q;
    }
    return Ce(r.type, S, j);
  }, ue.createContext = function(r) {
    return r = {
      $$typeof: U,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: C,
      _context: r
    }, r;
  }, ue.createElement = function(r, x, R) {
    var j, S = {}, H = null;
    if (x != null)
      for (j in x.key !== void 0 && (H = "" + x.key), x)
        Y.call(x, j) && j !== "key" && j !== "__self" && j !== "__source" && (S[j] = x[j]);
    var Q = arguments.length - 2;
    if (Q === 1) S.children = R;
    else if (1 < Q) {
      for (var pe = Array(Q), re = 0; re < Q; re++)
        pe[re] = arguments[re + 2];
      S.children = pe;
    }
    if (r && r.defaultProps)
      for (j in Q = r.defaultProps, Q)
        S[j] === void 0 && (S[j] = Q[j]);
    return Ce(r, H, S);
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(r) {
    return { $$typeof: q, render: r };
  }, ue.isValidElement = Qe, ue.lazy = function(r) {
    return {
      $$typeof: X,
      _payload: { _status: -1, _result: r },
      _init: D
    };
  }, ue.memo = function(r, x) {
    return {
      $$typeof: g,
      type: r,
      compare: x === void 0 ? null : x
    };
  }, ue.startTransition = function(r) {
    var x = V.T, R = {};
    V.T = R;
    try {
      var j = r(), S = V.S;
      S !== null && S(R, j), typeof j == "object" && j !== null && typeof j.then == "function" && j.then(F, ee);
    } catch (H) {
      ee(H);
    } finally {
      x !== null && R.types !== null && (x.types = R.types), V.T = x;
    }
  }, ue.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, ue.use = function(r) {
    return V.H.use(r);
  }, ue.useActionState = function(r, x, R) {
    return V.H.useActionState(r, x, R);
  }, ue.useCallback = function(r, x) {
    return V.H.useCallback(r, x);
  }, ue.useContext = function(r) {
    return V.H.useContext(r);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(r, x) {
    return V.H.useDeferredValue(r, x);
  }, ue.useEffect = function(r, x) {
    return V.H.useEffect(r, x);
  }, ue.useEffectEvent = function(r) {
    return V.H.useEffectEvent(r);
  }, ue.useId = function() {
    return V.H.useId();
  }, ue.useImperativeHandle = function(r, x, R) {
    return V.H.useImperativeHandle(r, x, R);
  }, ue.useInsertionEffect = function(r, x) {
    return V.H.useInsertionEffect(r, x);
  }, ue.useLayoutEffect = function(r, x) {
    return V.H.useLayoutEffect(r, x);
  }, ue.useMemo = function(r, x) {
    return V.H.useMemo(r, x);
  }, ue.useOptimistic = function(r, x) {
    return V.H.useOptimistic(r, x);
  }, ue.useReducer = function(r, x, R) {
    return V.H.useReducer(r, x, R);
  }, ue.useRef = function(r) {
    return V.H.useRef(r);
  }, ue.useState = function(r) {
    return V.H.useState(r);
  }, ue.useSyncExternalStore = function(r, x, R) {
    return V.H.useSyncExternalStore(
      r,
      x,
      R
    );
  }, ue.useTransition = function() {
    return V.H.useTransition();
  }, ue.version = "19.2.3", ue;
}
var Xd;
function wf() {
  return Xd || (Xd = 1, Mf.exports = Ky()), Mf.exports;
}
var le = wf();
const y = /* @__PURE__ */ ky(le);
var Nf = { exports: {} }, Xn = {}, Cf = { exports: {} }, Df = {};
var Qd;
function Jy() {
  return Qd || (Qd = 1, (function(f) {
    function h(T, B) {
      var D = T.length;
      T.push(B);
      e: for (; 0 < D; ) {
        var ee = D - 1 >>> 1, ve = T[ee];
        if (0 < A(ve, B))
          T[ee] = B, T[D] = ve, D = ee;
        else break e;
      }
    }
    function m(T) {
      return T.length === 0 ? null : T[0];
    }
    function o(T) {
      if (T.length === 0) return null;
      var B = T[0], D = T.pop();
      if (D !== B) {
        T[0] = D;
        e: for (var ee = 0, ve = T.length, r = ve >>> 1; ee < r; ) {
          var x = 2 * (ee + 1) - 1, R = T[x], j = x + 1, S = T[j];
          if (0 > A(R, D))
            j < ve && 0 > A(S, R) ? (T[ee] = S, T[j] = D, ee = j) : (T[ee] = R, T[x] = D, ee = x);
          else if (j < ve && 0 > A(S, D))
            T[ee] = S, T[j] = D, ee = j;
          else break e;
        }
      }
      return B;
    }
    function A(T, B) {
      var D = T.sortIndex - B.sortIndex;
      return D !== 0 ? D : T.id - B.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var C = performance;
      f.unstable_now = function() {
        return C.now();
      };
    } else {
      var U = Date, q = U.now();
      f.unstable_now = function() {
        return U.now() - q;
      };
    }
    var _ = [], g = [], X = 1, w = null, W = 3, ne = !1, ye = !1, ae = !1, P = !1, Te = typeof setTimeout == "function" ? setTimeout : null, Ee = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    function L(T) {
      for (var B = m(g); B !== null; ) {
        if (B.callback === null) o(g);
        else if (B.startTime <= T)
          o(g), B.sortIndex = B.expirationTime, h(_, B);
        else break;
        B = m(g);
      }
    }
    function $(T) {
      if (ae = !1, L(T), !ye)
        if (m(_) !== null)
          ye = !0, F || (F = !0, Be());
        else {
          var B = m(g);
          B !== null && ge($, B.startTime - T);
        }
    }
    var F = !1, V = -1, Y = 5, Ce = -1;
    function ct() {
      return P ? !0 : !(f.unstable_now() - Ce < Y);
    }
    function Qe() {
      if (P = !1, F) {
        var T = f.unstable_now();
        Ce = T;
        var B = !0;
        try {
          e: {
            ye = !1, ae && (ae = !1, Ee(V), V = -1), ne = !0;
            var D = W;
            try {
              t: {
                for (L(T), w = m(_); w !== null && !(w.expirationTime > T && ct()); ) {
                  var ee = w.callback;
                  if (typeof ee == "function") {
                    w.callback = null, W = w.priorityLevel;
                    var ve = ee(
                      w.expirationTime <= T
                    );
                    if (T = f.unstable_now(), typeof ve == "function") {
                      w.callback = ve, L(T), B = !0;
                      break t;
                    }
                    w === m(_) && o(_), L(T);
                  } else o(_);
                  w = m(_);
                }
                if (w !== null) B = !0;
                else {
                  var r = m(g);
                  r !== null && ge(
                    $,
                    r.startTime - T
                  ), B = !1;
                }
              }
              break e;
            } finally {
              w = null, W = D, ne = !1;
            }
            B = void 0;
          }
        } finally {
          B ? Be() : F = !1;
        }
      }
    }
    var Be;
    if (typeof G == "function")
      Be = function() {
        G(Qe);
      };
    else if (typeof MessageChannel < "u") {
      var qe = new MessageChannel(), Re = qe.port2;
      qe.port1.onmessage = Qe, Be = function() {
        Re.postMessage(null);
      };
    } else
      Be = function() {
        Te(Qe, 0);
      };
    function ge(T, B) {
      V = Te(function() {
        T(f.unstable_now());
      }, B);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(T) {
      T.callback = null;
    }, f.unstable_forceFrameRate = function(T) {
      0 > T || 125 < T ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < T ? Math.floor(1e3 / T) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return W;
    }, f.unstable_next = function(T) {
      switch (W) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = W;
      }
      var D = W;
      W = B;
      try {
        return T();
      } finally {
        W = D;
      }
    }, f.unstable_requestPaint = function() {
      P = !0;
    }, f.unstable_runWithPriority = function(T, B) {
      switch (T) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          T = 3;
      }
      var D = W;
      W = T;
      try {
        return B();
      } finally {
        W = D;
      }
    }, f.unstable_scheduleCallback = function(T, B, D) {
      var ee = f.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? ee + D : ee) : D = ee, T) {
        case 1:
          var ve = -1;
          break;
        case 2:
          ve = 250;
          break;
        case 5:
          ve = 1073741823;
          break;
        case 4:
          ve = 1e4;
          break;
        default:
          ve = 5e3;
      }
      return ve = D + ve, T = {
        id: X++,
        callback: B,
        priorityLevel: T,
        startTime: D,
        expirationTime: ve,
        sortIndex: -1
      }, D > ee ? (T.sortIndex = D, h(g, T), m(_) === null && T === m(g) && (ae ? (Ee(V), V = -1) : ae = !0, ge($, D - ee))) : (T.sortIndex = ve, h(_, T), ye || ne || (ye = !0, F || (F = !0, Be()))), T;
    }, f.unstable_shouldYield = ct, f.unstable_wrapCallback = function(T) {
      var B = W;
      return function() {
        var D = W;
        W = B;
        try {
          return T.apply(this, arguments);
        } finally {
          W = D;
        }
      };
    };
  })(Df)), Df;
}
var Ld;
function Wy() {
  return Ld || (Ld = 1, Cf.exports = Jy()), Cf.exports;
}
var Uf = { exports: {} }, ut = {};
var Vd;
function $y() {
  if (Vd) return ut;
  Vd = 1;
  var f = wf();
  function h(_) {
    var g = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var X = 2; X < arguments.length; X++)
        g += "&args[]=" + encodeURIComponent(arguments[X]);
    }
    return "Minified React error #" + _ + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, A = /* @__PURE__ */ Symbol.for("react.portal");
  function C(_, g, X) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: A,
      key: w == null ? null : "" + w,
      children: _,
      containerInfo: g,
      implementation: X
    };
  }
  var U = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(_, g) {
    if (_ === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ut.createPortal = function(_, g) {
    var X = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(h(299));
    return C(_, g, null, X);
  }, ut.flushSync = function(_) {
    var g = U.T, X = o.p;
    try {
      if (U.T = null, o.p = 2, _) return _();
    } finally {
      U.T = g, o.p = X, o.d.f();
    }
  }, ut.preconnect = function(_, g) {
    typeof _ == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(_, g));
  }, ut.prefetchDNS = function(_) {
    typeof _ == "string" && o.d.D(_);
  }, ut.preinit = function(_, g) {
    if (typeof _ == "string" && g && typeof g.as == "string") {
      var X = g.as, w = q(X, g.crossOrigin), W = typeof g.integrity == "string" ? g.integrity : void 0, ne = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      X === "style" ? o.d.S(
        _,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: w,
          integrity: W,
          fetchPriority: ne
        }
      ) : X === "script" && o.d.X(_, {
        crossOrigin: w,
        integrity: W,
        fetchPriority: ne,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ut.preinitModule = function(_, g) {
    if (typeof _ == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var X = q(
            g.as,
            g.crossOrigin
          );
          o.d.M(_, {
            crossOrigin: X,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(_);
  }, ut.preload = function(_, g) {
    if (typeof _ == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var X = g.as, w = q(X, g.crossOrigin);
      o.d.L(_, X, {
        crossOrigin: w,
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
  }, ut.preloadModule = function(_, g) {
    if (typeof _ == "string")
      if (g) {
        var X = q(g.as, g.crossOrigin);
        o.d.m(_, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: X,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(_);
  }, ut.requestFormReset = function(_) {
    o.d.r(_);
  }, ut.unstable_batchedUpdates = function(_, g) {
    return _(g);
  }, ut.useFormState = function(_, g, X) {
    return U.H.useFormState(_, g, X);
  }, ut.useFormStatus = function() {
    return U.H.useHostTransitionStatus();
  }, ut.version = "19.2.3", ut;
}
var Zd;
function Fy() {
  if (Zd) return Uf.exports;
  Zd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (h) {
        console.error(h);
      }
  }
  return f(), Uf.exports = $y(), Uf.exports;
}
var kd;
function Iy() {
  if (kd) return Xn;
  kd = 1;
  var f = Wy(), h = wf(), m = Fy();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function A(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function C(e) {
    var t = e, l = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? l : null;
  }
  function U(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function q(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _(e) {
    if (C(e) !== e)
      throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = C(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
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
          if (u === l) return _(n), e;
          if (u === a) return _(n), t;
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
    return l.stateNode.current === l ? e : t;
  }
  function X(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = X(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var w = Object.assign, W = /* @__PURE__ */ Symbol.for("react.element"), ne = /* @__PURE__ */ Symbol.for("react.transitional.element"), ye = /* @__PURE__ */ Symbol.for("react.portal"), ae = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), Te = /* @__PURE__ */ Symbol.for("react.profiler"), Ee = /* @__PURE__ */ Symbol.for("react.consumer"), G = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), $ = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), V = /* @__PURE__ */ Symbol.for("react.memo"), Y = /* @__PURE__ */ Symbol.for("react.lazy"), Ce = /* @__PURE__ */ Symbol.for("react.activity"), ct = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Qe = Symbol.iterator;
  function Be(e) {
    return e === null || typeof e != "object" ? null : (e = Qe && e[Qe] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var qe = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Re(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === qe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case Te:
        return "Profiler";
      case P:
        return "StrictMode";
      case $:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Ce:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ye:
          return "Portal";
        case G:
          return e.displayName || "Context";
        case Ee:
          return (e._context.displayName || "Context") + ".Consumer";
        case L:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case V:
          return t = e.displayName || null, t !== null ? t : Re(e.type) || "Memo";
        case Y:
          t = e._payload, e = e._init;
          try {
            return Re(e(t));
          } catch {
          }
      }
    return null;
  }
  var ge = Array.isArray, T = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, B = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ee = [], ve = -1;
  function r(e) {
    return { current: e };
  }
  function x(e) {
    0 > ve || (e.current = ee[ve], ee[ve] = null, ve--);
  }
  function R(e, t) {
    ve++, ee[ve] = e.current, e.current = t;
  }
  var j = r(null), S = r(null), H = r(null), Q = r(null);
  function pe(e, t) {
    switch (R(H, t), R(S, e), R(j, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? od(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = od(t), e = sd(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    x(j), R(j, e);
  }
  function re() {
    x(j), x(S), x(H);
  }
  function at(e) {
    e.memoizedState !== null && R(Q, e);
    var t = j.current, l = sd(t, e.type);
    t !== l && (R(S, e), R(j, l));
  }
  function nt(e) {
    S.current === e && (x(j), x(S)), Q.current === e && (x(Q), wn._currentValue = D);
  }
  var jt, na;
  function Vt(e) {
    if (jt === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        jt = t && t[1] || "", na = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + jt + e + na;
  }
  var _t = !1;
  function ka(e, t) {
    if (!e || _t) return "";
    _t = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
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
                  var E = z;
                }
                Reflect.construct(e, [], N);
              } else {
                try {
                  N.call();
                } catch (z) {
                  E = z;
                }
                e.call(N.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                E = z;
              }
              (N = e()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (z) {
            if (z && E && typeof z.stack == "string")
              return [z.stack, E.stack];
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
        var s = i.split(`
`), b = c.split(`
`);
        for (n = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === s.length || n === b.length)
          for (a = s.length - 1, n = b.length - 1; 1 <= a && 0 <= n && s[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (s[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || s[a] !== b[n]) {
                  var O = `
` + s[a].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      _t = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Vt(l) : "";
  }
  function Ka(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Vt(e.type);
      case 16:
        return Vt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Vt("Suspense Fallback") : Vt("Suspense");
      case 19:
        return Vt("SuspenseList");
      case 0:
      case 15:
        return ka(e.type, !1);
      case 11:
        return ka(e.type.render, !1);
      case 1:
        return ka(e.type, !0);
      case 31:
        return Vt("Activity");
      default:
        return "";
    }
  }
  function jf(e) {
    try {
      var t = "", l = null;
      do
        t += Ka(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var di = Object.prototype.hasOwnProperty, mi = f.unstable_scheduleCallback, hi = f.unstable_cancelCallback, Am = f.unstable_shouldYield, _m = f.unstable_requestPaint, yt = f.unstable_now, Om = f.unstable_getCurrentPriorityLevel, Gf = f.unstable_ImmediatePriority, Xf = f.unstable_UserBlockingPriority, Vn = f.unstable_NormalPriority, xm = f.unstable_LowPriority, Qf = f.unstable_IdlePriority, Mm = f.log, Nm = f.unstable_setDisableYieldValue, Ja = null, vt = null;
  function sl(e) {
    if (typeof Mm == "function" && Nm(e), vt && typeof vt.setStrictMode == "function")
      try {
        vt.setStrictMode(Ja, e);
      } catch {
      }
  }
  var gt = Math.clz32 ? Math.clz32 : Um, Cm = Math.log, Dm = Math.LN2;
  function Um(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Cm(e) / Dm | 0) | 0;
  }
  var Zn = 256, kn = 262144, Kn = 4194304;
  function wl(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function Jn(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = e.suspendedLanes, i = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = wl(a) : (i &= c, i !== 0 ? n = wl(i) : l || (l = c & ~e, l !== 0 && (n = wl(l))))) : (c = a & ~u, c !== 0 ? n = wl(c) : i !== 0 ? n = wl(i) : l || (l = a & ~e, l !== 0 && (n = wl(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Wa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Rm(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function Lf() {
    var e = Kn;
    return Kn <<= 1, (Kn & 62914560) === 0 && (Kn = 4194304), e;
  }
  function yi(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function $a(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Hm(e, t, l, a, n, u) {
    var i = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, s = e.expirationTimes, b = e.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var O = 31 - gt(l), N = 1 << O;
      c[O] = 0, s[O] = -1;
      var E = b[O];
      if (E !== null)
        for (b[O] = null, O = 0; O < E.length; O++) {
          var z = E[O];
          z !== null && (z.lane &= -536870913);
        }
      l &= ~N;
    }
    a !== 0 && Vf(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t));
  }
  function Vf(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - gt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Zf(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - gt(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function kf(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : vi(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function vi(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function gi(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Kf() {
    var e = B.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Rd(e.type));
  }
  function Jf(e, t) {
    var l = B.p;
    try {
      return B.p = e, t();
    } finally {
      B.p = l;
    }
  }
  var rl = Math.random().toString(36).slice(2), Ie = "__reactFiber$" + rl, ft = "__reactProps$" + rl, ua = "__reactContainer$" + rl, pi = "__reactEvents$" + rl, qm = "__reactListeners$" + rl, Bm = "__reactHandles$" + rl, Wf = "__reactResources$" + rl, Fa = "__reactMarker$" + rl;
  function bi(e) {
    delete e[Ie], delete e[ft], delete e[pi], delete e[qm], delete e[Bm];
  }
  function ia(e) {
    var t = e[Ie];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[ua] || l[Ie]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = gd(e); e !== null; ) {
            if (l = e[Ie]) return l;
            e = gd(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function ca(e) {
    if (e = e[Ie] || e[ua]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Ia(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function fa(e) {
    var t = e[Wf];
    return t || (t = e[Wf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function We(e) {
    e[Fa] = !0;
  }
  var $f = /* @__PURE__ */ new Set(), Ff = {};
  function Yl(e, t) {
    oa(e, t), oa(e + "Capture", t);
  }
  function oa(e, t) {
    for (Ff[e] = t, e = 0; e < t.length; e++)
      $f.add(t[e]);
  }
  var wm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), If = {}, Pf = {};
  function Ym(e) {
    return di.call(Pf, e) ? !0 : di.call(If, e) ? !1 : wm.test(e) ? Pf[e] = !0 : (If[e] = !0, !1);
  }
  function Wn(e, t, l) {
    if (Ym(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function $n(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + l);
    }
  }
  function Zt(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + a);
    }
  }
  function Ot(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function eo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function jm(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Si(e) {
    if (!e._valueTracker) {
      var t = eo(e) ? "checked" : "value";
      e._valueTracker = jm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function to(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = eo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  function Fn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Gm = /[\n"\\]/g;
  function xt(e) {
    return e.replace(
      Gm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ei(e, t, l, a, n, u, i, c) {
    e.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? e.type = i : e.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)) : i !== "submit" && i !== "reset" || e.removeAttribute("value"), t != null ? zi(e, i, Ot(t)) : l != null ? zi(e, i, Ot(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Ot(c) : e.removeAttribute("name");
  }
  function lo(e, t, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Si(e);
        return;
      }
      l = l != null ? "" + Ot(l) : "", t = t != null ? "" + Ot(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.name = i), Si(e);
  }
  function zi(e, t, l) {
    t === "number" && Fn(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function sa(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Ot(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ao(e, t, l) {
    if (t != null && (t = "" + Ot(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Ot(l) : "";
  }
  function no(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (ge(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Ot(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Si(e);
  }
  function ra(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Xm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function uo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Xm.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function io(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && uo(e, n, a);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && uo(e, u, t[u]);
  }
  function Ti(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var Qm = /* @__PURE__ */ new Map([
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
  ]), Lm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function In(e) {
    return Lm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function kt() {
  }
  var Ai = null;
  function _i(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var da = null, ma = null;
  function co(e) {
    var t = ca(e);
    if (t && (e = t.stateNode)) {
      var l = e[ft] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ei(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + xt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[ft] || null;
                if (!n) throw Error(o(90));
                Ei(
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
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && to(a);
          }
          break e;
        case "textarea":
          ao(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && sa(e, !!l.multiple, t, !1);
      }
    }
  }
  var Oi = !1;
  function fo(e, t, l) {
    if (Oi) return e(t, l);
    Oi = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Oi = !1, (da !== null || ma !== null) && (ju(), da && (t = da, e = ma, ma = da = null, co(t), e)))
        for (t = 0; t < e.length; t++) co(e[t]);
    }
  }
  function Pa(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[ft] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, t, typeof l)
      );
    return l;
  }
  var Kt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), xi = !1;
  if (Kt)
    try {
      var en = {};
      Object.defineProperty(en, "passive", {
        get: function() {
          xi = !0;
        }
      }), window.addEventListener("test", en, en), window.removeEventListener("test", en, en);
    } catch {
      xi = !1;
    }
  var dl = null, Mi = null, Pn = null;
  function oo() {
    if (Pn) return Pn;
    var e, t = Mi, l = t.length, a, n = "value" in dl ? dl.value : dl.textContent, u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var i = l - e;
    for (a = 1; a <= i && t[l - a] === n[u - a]; a++) ;
    return Pn = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function eu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function tu() {
    return !0;
  }
  function so() {
    return !1;
  }
  function ot(e) {
    function t(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? tu : so, this.isPropagationStopped = so, this;
    }
    return w(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = tu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = tu);
      },
      persist: function() {
      },
      isPersistent: tu
    }), t;
  }
  var jl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, lu = ot(jl), tn = w({}, jl, { view: 0, detail: 0 }), Vm = ot(tn), Ni, Ci, ln, au = w({}, tn, {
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
    getModifierState: Ui,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ln && (ln && e.type === "mousemove" ? (Ni = e.screenX - ln.screenX, Ci = e.screenY - ln.screenY) : Ci = Ni = 0, ln = e), Ni);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ci;
    }
  }), ro = ot(au), Zm = w({}, au, { dataTransfer: 0 }), km = ot(Zm), Km = w({}, tn, { relatedTarget: 0 }), Di = ot(Km), Jm = w({}, jl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wm = ot(Jm), $m = w({}, jl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Fm = ot($m), Im = w({}, jl, { data: 0 }), mo = ot(Im), Pm = {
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
  }, eh = {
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
  }, th = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function lh(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = th[e]) ? !!t[e] : !1;
  }
  function Ui() {
    return lh;
  }
  var ah = w({}, tn, {
    key: function(e) {
      if (e.key) {
        var t = Pm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = eu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? eh[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ui,
    charCode: function(e) {
      return e.type === "keypress" ? eu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? eu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), nh = ot(ah), uh = w({}, au, {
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
  }), ho = ot(uh), ih = w({}, tn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ui
  }), ch = ot(ih), fh = w({}, jl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), oh = ot(fh), sh = w({}, au, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rh = ot(sh), dh = w({}, jl, {
    newState: 0,
    oldState: 0
  }), mh = ot(dh), hh = [9, 13, 27, 32], Ri = Kt && "CompositionEvent" in window, an = null;
  Kt && "documentMode" in document && (an = document.documentMode);
  var yh = Kt && "TextEvent" in window && !an, yo = Kt && (!Ri || an && 8 < an && 11 >= an), vo = " ", go = !1;
  function po(e, t) {
    switch (e) {
      case "keyup":
        return hh.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function bo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ha = !1;
  function vh(e, t) {
    switch (e) {
      case "compositionend":
        return bo(t);
      case "keypress":
        return t.which !== 32 ? null : (go = !0, vo);
      case "textInput":
        return e = t.data, e === vo && go ? null : e;
      default:
        return null;
    }
  }
  function gh(e, t) {
    if (ha)
      return e === "compositionend" || !Ri && po(e, t) ? (e = oo(), Pn = Mi = dl = null, ha = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return yo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ph = {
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
  function So(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ph[e.type] : t === "textarea";
  }
  function Eo(e, t, l, a) {
    da ? ma ? ma.push(a) : ma = [a] : da = a, t = ku(t, "onChange"), 0 < t.length && (l = new lu(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var nn = null, un = null;
  function bh(e) {
    ad(e, 0);
  }
  function nu(e) {
    var t = Ia(e);
    if (to(t)) return e;
  }
  function zo(e, t) {
    if (e === "change") return t;
  }
  var To = !1;
  if (Kt) {
    var Hi;
    if (Kt) {
      var qi = "oninput" in document;
      if (!qi) {
        var Ao = document.createElement("div");
        Ao.setAttribute("oninput", "return;"), qi = typeof Ao.oninput == "function";
      }
      Hi = qi;
    } else Hi = !1;
    To = Hi && (!document.documentMode || 9 < document.documentMode);
  }
  function _o() {
    nn && (nn.detachEvent("onpropertychange", Oo), un = nn = null);
  }
  function Oo(e) {
    if (e.propertyName === "value" && nu(un)) {
      var t = [];
      Eo(
        t,
        un,
        e,
        _i(e)
      ), fo(bh, t);
    }
  }
  function Sh(e, t, l) {
    e === "focusin" ? (_o(), nn = t, un = l, nn.attachEvent("onpropertychange", Oo)) : e === "focusout" && _o();
  }
  function Eh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return nu(un);
  }
  function zh(e, t) {
    if (e === "click") return nu(t);
  }
  function Th(e, t) {
    if (e === "input" || e === "change")
      return nu(t);
  }
  function Ah(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var pt = typeof Object.is == "function" ? Object.is : Ah;
  function cn(e, t) {
    if (pt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!di.call(t, n) || !pt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function xo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Mo(e, t) {
    var l = xo(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = xo(l);
    }
  }
  function No(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? No(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Co(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Fn(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Fn(e.document);
    }
    return t;
  }
  function Bi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _h = Kt && "documentMode" in document && 11 >= document.documentMode, ya = null, wi = null, fn = null, Yi = !1;
  function Do(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Yi || ya == null || ya !== Fn(a) || (a = ya, "selectionStart" in a && Bi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), fn && cn(fn, a) || (fn = a, a = ku(wi, "onSelect"), 0 < a.length && (t = new lu(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = ya)));
  }
  function Gl(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var va = {
    animationend: Gl("Animation", "AnimationEnd"),
    animationiteration: Gl("Animation", "AnimationIteration"),
    animationstart: Gl("Animation", "AnimationStart"),
    transitionrun: Gl("Transition", "TransitionRun"),
    transitionstart: Gl("Transition", "TransitionStart"),
    transitioncancel: Gl("Transition", "TransitionCancel"),
    transitionend: Gl("Transition", "TransitionEnd")
  }, ji = {}, Uo = {};
  Kt && (Uo = document.createElement("div").style, "AnimationEvent" in window || (delete va.animationend.animation, delete va.animationiteration.animation, delete va.animationstart.animation), "TransitionEvent" in window || delete va.transitionend.transition);
  function Xl(e) {
    if (ji[e]) return ji[e];
    if (!va[e]) return e;
    var t = va[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Uo)
        return ji[e] = t[l];
    return e;
  }
  var Ro = Xl("animationend"), Ho = Xl("animationiteration"), qo = Xl("animationstart"), Oh = Xl("transitionrun"), xh = Xl("transitionstart"), Mh = Xl("transitioncancel"), Bo = Xl("transitionend"), wo = /* @__PURE__ */ new Map(), Gi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Gi.push("scrollEnd");
  function Bt(e, t) {
    wo.set(e, t), Yl(t, [e]);
  }
  var uu = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Mt = [], ga = 0, Xi = 0;
  function iu() {
    for (var e = ga, t = Xi = ga = 0; t < e; ) {
      var l = Mt[t];
      Mt[t++] = null;
      var a = Mt[t];
      Mt[t++] = null;
      var n = Mt[t];
      Mt[t++] = null;
      var u = Mt[t];
      if (Mt[t++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Yo(l, n, u);
    }
  }
  function cu(e, t, l, a) {
    Mt[ga++] = e, Mt[ga++] = t, Mt[ga++] = l, Mt[ga++] = a, Xi |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Qi(e, t, l, a) {
    return cu(e, t, l, a), fu(e);
  }
  function Ql(e, t) {
    return cu(e, null, null, t), fu(e);
  }
  function Yo(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - gt(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function fu(e) {
    if (50 < Cn)
      throw Cn = 0, Fc = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var pa = {};
  function Nh(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function bt(e, t, l, a) {
    return new Nh(e, t, l, a);
  }
  function Li(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Jt(e, t) {
    var l = e.alternate;
    return l === null ? (l = bt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 65011712, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function jo(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ou(e, t, l, a, n, u) {
    var i = 0;
    if (a = e, typeof e == "function") Li(e) && (i = 1);
    else if (typeof e == "string")
      i = Hy(
        e,
        l,
        j.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case Ce:
          return e = bt(31, l, t, n), e.elementType = Ce, e.lanes = u, e;
        case ae:
          return Ll(l.children, n, u, t);
        case P:
          i = 8, n |= 24;
          break;
        case Te:
          return e = bt(12, l, t, n | 2), e.elementType = Te, e.lanes = u, e;
        case $:
          return e = bt(13, l, t, n), e.elementType = $, e.lanes = u, e;
        case F:
          return e = bt(19, l, t, n), e.elementType = F, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case G:
                i = 10;
                break e;
              case Ee:
                i = 9;
                break e;
              case L:
                i = 11;
                break e;
              case V:
                i = 14;
                break e;
              case Y:
                i = 16, a = null;
                break e;
            }
          i = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = bt(i, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Ll(e, t, l, a) {
    return e = bt(7, e, a, t), e.lanes = l, e;
  }
  function Vi(e, t, l) {
    return e = bt(6, e, null, t), e.lanes = l, e;
  }
  function Go(e) {
    var t = bt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Zi(e, t, l) {
    return t = bt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Xo = /* @__PURE__ */ new WeakMap();
  function Nt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Xo.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: jf(t)
      }, Xo.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: jf(t)
    };
  }
  var ba = [], Sa = 0, su = null, on = 0, Ct = [], Dt = 0, ml = null, Gt = 1, Xt = "";
  function Wt(e, t) {
    ba[Sa++] = on, ba[Sa++] = su, su = e, on = t;
  }
  function Qo(e, t, l) {
    Ct[Dt++] = Gt, Ct[Dt++] = Xt, Ct[Dt++] = ml, ml = e;
    var a = Gt;
    e = Xt;
    var n = 32 - gt(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - gt(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Gt = 1 << 32 - gt(t) + n | l << n | a, Xt = u + e;
    } else
      Gt = 1 << u | l << n | a, Xt = e;
  }
  function ki(e) {
    e.return !== null && (Wt(e, 1), Qo(e, 1, 0));
  }
  function Ki(e) {
    for (; e === su; )
      su = ba[--Sa], ba[Sa] = null, on = ba[--Sa], ba[Sa] = null;
    for (; e === ml; )
      ml = Ct[--Dt], Ct[Dt] = null, Xt = Ct[--Dt], Ct[Dt] = null, Gt = Ct[--Dt], Ct[Dt] = null;
  }
  function Lo(e, t) {
    Ct[Dt++] = Gt, Ct[Dt++] = Xt, Ct[Dt++] = ml, Gt = t.id, Xt = t.overflow, ml = e;
  }
  var Pe = null, De = null, he = !1, hl = null, Ut = !1, Ji = Error(o(519));
  function yl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw sn(Nt(t, e)), Ji;
  }
  function Vo(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[Ie] = e, t[ft] = a, l) {
      case "dialog":
        se("cancel", t), se("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        se("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Un.length; l++)
          se(Un[l], t);
        break;
      case "source":
        se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        se("error", t), se("load", t);
        break;
      case "details":
        se("toggle", t);
        break;
      case "input":
        se("invalid", t), lo(
          t,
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
        se("invalid", t);
        break;
      case "textarea":
        se("invalid", t), no(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || cd(t.textContent, l) ? (a.popover != null && (se("beforetoggle", t), se("toggle", t)), a.onScroll != null && se("scroll", t), a.onScrollEnd != null && se("scrollend", t), a.onClick != null && (t.onclick = kt), t = !0) : t = !1, t || yl(e, !0);
  }
  function Zo(e) {
    for (Pe = e.return; Pe; )
      switch (Pe.tag) {
        case 5:
        case 31:
        case 13:
          Ut = !1;
          return;
        case 27:
        case 3:
          Ut = !0;
          return;
        default:
          Pe = Pe.return;
      }
  }
  function Ea(e) {
    if (e !== Pe) return !1;
    if (!he) return Zo(e), he = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || mf(e.type, e.memoizedProps)), l = !l), l && De && yl(e), Zo(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      De = vd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      De = vd(e);
    } else
      t === 27 ? (t = De, Nl(e.type) ? (e = pf, pf = null, De = e) : De = t) : De = Pe ? Ht(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Vl() {
    De = Pe = null, he = !1;
  }
  function Wi() {
    var e = hl;
    return e !== null && (mt === null ? mt = e : mt.push.apply(
      mt,
      e
    ), hl = null), e;
  }
  function sn(e) {
    hl === null ? hl = [e] : hl.push(e);
  }
  var $i = r(null), Zl = null, $t = null;
  function vl(e, t, l) {
    R($i, t._currentValue), t._currentValue = l;
  }
  function Ft(e) {
    e._currentValue = $i.current, x($i);
  }
  function Fi(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Ii(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var s = 0; s < t.length; s++)
            if (c.context === t[s]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Fi(
                u.return,
                l,
                e
              ), a || (i = null);
              break e;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Fi(i, l, e), i = null;
      } else i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === e) {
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
  function za(e, t, l, a) {
    e = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          pt(n.pendingProps.value, i.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === Q.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(wn) : e = [wn]);
      }
      n = n.return;
    }
    e !== null && Ii(
      t,
      e,
      l,
      a
    ), t.flags |= 262144;
  }
  function ru(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!pt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function kl(e) {
    Zl = e, $t = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function et(e) {
    return ko(Zl, e);
  }
  function du(e, t) {
    return Zl === null && kl(e), ko(e, t);
  }
  function ko(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, $t === null) {
      if (e === null) throw Error(o(308));
      $t = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else $t = $t.next = t;
    return l;
  }
  var Ch = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Dh = f.unstable_scheduleCallback, Uh = f.unstable_NormalPriority, Le = {
    $$typeof: G,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Pi() {
    return {
      controller: new Ch(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function rn(e) {
    e.refCount--, e.refCount === 0 && Dh(Uh, function() {
      e.controller.abort();
    });
  }
  var dn = null, ec = 0, Ta = 0, Aa = null;
  function Rh(e, t) {
    if (dn === null) {
      var l = dn = [];
      ec = 0, Ta = af(), Aa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return ec++, t.then(Ko, Ko), t;
  }
  function Ko() {
    if (--ec === 0 && dn !== null) {
      Aa !== null && (Aa.status = "fulfilled");
      var e = dn;
      dn = null, Ta = 0, Aa = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Hh(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Jo = T.S;
  T.S = function(e, t) {
    Dr = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Rh(e, t), Jo !== null && Jo(e, t);
  };
  var Kl = r(null);
  function tc() {
    var e = Kl.current;
    return e !== null ? e : Ne.pooledCache;
  }
  function mu(e, t) {
    t === null ? R(Kl, Kl.current) : R(Kl, t.pool);
  }
  function Wo() {
    var e = tc();
    return e === null ? null : { parent: Le._currentValue, pool: e };
  }
  var _a = Error(o(460)), lc = Error(o(474)), hu = Error(o(542)), yu = { then: function() {
  } };
  function $o(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Fo(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(kt, kt), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Po(e), e;
      default:
        if (typeof t.status == "string") t.then(kt, kt);
        else {
          if (e = Ne, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Po(e), e;
        }
        throw Wl = t, _a;
    }
  }
  function Jl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Wl = l, _a) : l;
    }
  }
  var Wl = null;
  function Io() {
    if (Wl === null) throw Error(o(459));
    var e = Wl;
    return Wl = null, e;
  }
  function Po(e) {
    if (e === _a || e === hu)
      throw Error(o(483));
  }
  var Oa = null, mn = 0;
  function vu(e) {
    var t = mn;
    return mn += 1, Oa === null && (Oa = []), Fo(Oa, e, t);
  }
  function hn(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function gu(e, t) {
    throw t.$$typeof === W ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function es(e) {
    function t(v, d) {
      if (e) {
        var p = v.deletions;
        p === null ? (v.deletions = [d], v.flags |= 16) : p.push(d);
      }
    }
    function l(v, d) {
      if (!e) return null;
      for (; d !== null; )
        t(v, d), d = d.sibling;
      return null;
    }
    function a(v) {
      for (var d = /* @__PURE__ */ new Map(); v !== null; )
        v.key !== null ? d.set(v.key, v) : d.set(v.index, v), v = v.sibling;
      return d;
    }
    function n(v, d) {
      return v = Jt(v, d), v.index = 0, v.sibling = null, v;
    }
    function u(v, d, p) {
      return v.index = p, e ? (p = v.alternate, p !== null ? (p = p.index, p < d ? (v.flags |= 67108866, d) : p) : (v.flags |= 67108866, d)) : (v.flags |= 1048576, d);
    }
    function i(v) {
      return e && v.alternate === null && (v.flags |= 67108866), v;
    }
    function c(v, d, p, M) {
      return d === null || d.tag !== 6 ? (d = Vi(p, v.mode, M), d.return = v, d) : (d = n(d, p), d.return = v, d);
    }
    function s(v, d, p, M) {
      var I = p.type;
      return I === ae ? O(
        v,
        d,
        p.props.children,
        M,
        p.key
      ) : d !== null && (d.elementType === I || typeof I == "object" && I !== null && I.$$typeof === Y && Jl(I) === d.type) ? (d = n(d, p.props), hn(d, p), d.return = v, d) : (d = ou(
        p.type,
        p.key,
        p.props,
        null,
        v.mode,
        M
      ), hn(d, p), d.return = v, d);
    }
    function b(v, d, p, M) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== p.containerInfo || d.stateNode.implementation !== p.implementation ? (d = Zi(p, v.mode, M), d.return = v, d) : (d = n(d, p.children || []), d.return = v, d);
    }
    function O(v, d, p, M, I) {
      return d === null || d.tag !== 7 ? (d = Ll(
        p,
        v.mode,
        M,
        I
      ), d.return = v, d) : (d = n(d, p), d.return = v, d);
    }
    function N(v, d, p) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Vi(
          "" + d,
          v.mode,
          p
        ), d.return = v, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case ne:
            return p = ou(
              d.type,
              d.key,
              d.props,
              null,
              v.mode,
              p
            ), hn(p, d), p.return = v, p;
          case ye:
            return d = Zi(
              d,
              v.mode,
              p
            ), d.return = v, d;
          case Y:
            return d = Jl(d), N(v, d, p);
        }
        if (ge(d) || Be(d))
          return d = Ll(
            d,
            v.mode,
            p,
            null
          ), d.return = v, d;
        if (typeof d.then == "function")
          return N(v, vu(d), p);
        if (d.$$typeof === G)
          return N(
            v,
            du(v, d),
            p
          );
        gu(v, d);
      }
      return null;
    }
    function E(v, d, p, M) {
      var I = d !== null ? d.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return I !== null ? null : c(v, d, "" + p, M);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ne:
            return p.key === I ? s(v, d, p, M) : null;
          case ye:
            return p.key === I ? b(v, d, p, M) : null;
          case Y:
            return p = Jl(p), E(v, d, p, M);
        }
        if (ge(p) || Be(p))
          return I !== null ? null : O(v, d, p, M, null);
        if (typeof p.then == "function")
          return E(
            v,
            d,
            vu(p),
            M
          );
        if (p.$$typeof === G)
          return E(
            v,
            d,
            du(v, p),
            M
          );
        gu(v, p);
      }
      return null;
    }
    function z(v, d, p, M, I) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return v = v.get(p) || null, c(d, v, "" + M, I);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case ne:
            return v = v.get(
              M.key === null ? p : M.key
            ) || null, s(d, v, M, I);
          case ye:
            return v = v.get(
              M.key === null ? p : M.key
            ) || null, b(d, v, M, I);
          case Y:
            return M = Jl(M), z(
              v,
              d,
              p,
              M,
              I
            );
        }
        if (ge(M) || Be(M))
          return v = v.get(p) || null, O(d, v, M, I, null);
        if (typeof M.then == "function")
          return z(
            v,
            d,
            p,
            vu(M),
            I
          );
        if (M.$$typeof === G)
          return z(
            v,
            d,
            p,
            du(d, M),
            I
          );
        gu(d, M);
      }
      return null;
    }
    function Z(v, d, p, M) {
      for (var I = null, be = null, J = d, ce = d = 0, me = null; J !== null && ce < p.length; ce++) {
        J.index > ce ? (me = J, J = null) : me = J.sibling;
        var Se = E(
          v,
          J,
          p[ce],
          M
        );
        if (Se === null) {
          J === null && (J = me);
          break;
        }
        e && J && Se.alternate === null && t(v, J), d = u(Se, d, ce), be === null ? I = Se : be.sibling = Se, be = Se, J = me;
      }
      if (ce === p.length)
        return l(v, J), he && Wt(v, ce), I;
      if (J === null) {
        for (; ce < p.length; ce++)
          J = N(v, p[ce], M), J !== null && (d = u(
            J,
            d,
            ce
          ), be === null ? I = J : be.sibling = J, be = J);
        return he && Wt(v, ce), I;
      }
      for (J = a(J); ce < p.length; ce++)
        me = z(
          J,
          v,
          ce,
          p[ce],
          M
        ), me !== null && (e && me.alternate !== null && J.delete(
          me.key === null ? ce : me.key
        ), d = u(
          me,
          d,
          ce
        ), be === null ? I = me : be.sibling = me, be = me);
      return e && J.forEach(function(Hl) {
        return t(v, Hl);
      }), he && Wt(v, ce), I;
    }
    function te(v, d, p, M) {
      if (p == null) throw Error(o(151));
      for (var I = null, be = null, J = d, ce = d = 0, me = null, Se = p.next(); J !== null && !Se.done; ce++, Se = p.next()) {
        J.index > ce ? (me = J, J = null) : me = J.sibling;
        var Hl = E(v, J, Se.value, M);
        if (Hl === null) {
          J === null && (J = me);
          break;
        }
        e && J && Hl.alternate === null && t(v, J), d = u(Hl, d, ce), be === null ? I = Hl : be.sibling = Hl, be = Hl, J = me;
      }
      if (Se.done)
        return l(v, J), he && Wt(v, ce), I;
      if (J === null) {
        for (; !Se.done; ce++, Se = p.next())
          Se = N(v, Se.value, M), Se !== null && (d = u(Se, d, ce), be === null ? I = Se : be.sibling = Se, be = Se);
        return he && Wt(v, ce), I;
      }
      for (J = a(J); !Se.done; ce++, Se = p.next())
        Se = z(J, v, ce, Se.value, M), Se !== null && (e && Se.alternate !== null && J.delete(Se.key === null ? ce : Se.key), d = u(Se, d, ce), be === null ? I = Se : be.sibling = Se, be = Se);
      return e && J.forEach(function(Zy) {
        return t(v, Zy);
      }), he && Wt(v, ce), I;
    }
    function Me(v, d, p, M) {
      if (typeof p == "object" && p !== null && p.type === ae && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ne:
            e: {
              for (var I = p.key; d !== null; ) {
                if (d.key === I) {
                  if (I = p.type, I === ae) {
                    if (d.tag === 7) {
                      l(
                        v,
                        d.sibling
                      ), M = n(
                        d,
                        p.props.children
                      ), M.return = v, v = M;
                      break e;
                    }
                  } else if (d.elementType === I || typeof I == "object" && I !== null && I.$$typeof === Y && Jl(I) === d.type) {
                    l(
                      v,
                      d.sibling
                    ), M = n(d, p.props), hn(M, p), M.return = v, v = M;
                    break e;
                  }
                  l(v, d);
                  break;
                } else t(v, d);
                d = d.sibling;
              }
              p.type === ae ? (M = Ll(
                p.props.children,
                v.mode,
                M,
                p.key
              ), M.return = v, v = M) : (M = ou(
                p.type,
                p.key,
                p.props,
                null,
                v.mode,
                M
              ), hn(M, p), M.return = v, v = M);
            }
            return i(v);
          case ye:
            e: {
              for (I = p.key; d !== null; ) {
                if (d.key === I)
                  if (d.tag === 4 && d.stateNode.containerInfo === p.containerInfo && d.stateNode.implementation === p.implementation) {
                    l(
                      v,
                      d.sibling
                    ), M = n(d, p.children || []), M.return = v, v = M;
                    break e;
                  } else {
                    l(v, d);
                    break;
                  }
                else t(v, d);
                d = d.sibling;
              }
              M = Zi(p, v.mode, M), M.return = v, v = M;
            }
            return i(v);
          case Y:
            return p = Jl(p), Me(
              v,
              d,
              p,
              M
            );
        }
        if (ge(p))
          return Z(
            v,
            d,
            p,
            M
          );
        if (Be(p)) {
          if (I = Be(p), typeof I != "function") throw Error(o(150));
          return p = I.call(p), te(
            v,
            d,
            p,
            M
          );
        }
        if (typeof p.then == "function")
          return Me(
            v,
            d,
            vu(p),
            M
          );
        if (p.$$typeof === G)
          return Me(
            v,
            d,
            du(v, p),
            M
          );
        gu(v, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint" ? (p = "" + p, d !== null && d.tag === 6 ? (l(v, d.sibling), M = n(d, p), M.return = v, v = M) : (l(v, d), M = Vi(p, v.mode, M), M.return = v, v = M), i(v)) : l(v, d);
    }
    return function(v, d, p, M) {
      try {
        mn = 0;
        var I = Me(
          v,
          d,
          p,
          M
        );
        return Oa = null, I;
      } catch (J) {
        if (J === _a || J === hu) throw J;
        var be = bt(29, J, null, v.mode);
        return be.lanes = M, be.return = v, be;
      }
    };
  }
  var $l = es(!0), ts = es(!1), gl = !1;
  function ac(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function nc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function pl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function bl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ze & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = fu(e), Yo(e, null, l), t;
    }
    return cu(e, a, t, l), fu(e);
  }
  function yn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Zf(e, l);
    }
  }
  function uc(e, t) {
    var l = e.updateQueue, a = e.alternate;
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
        u === null ? n = u = t : u = u.next = t;
      } else n = u = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var ic = !1;
  function vn() {
    if (ic) {
      var e = Aa;
      if (e !== null) throw e;
    }
  }
  function gn(e, t, l, a) {
    ic = !1;
    var n = e.updateQueue;
    gl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var s = c, b = s.next;
      s.next = null, i === null ? u = b : i.next = b, i = s;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, c = O.lastBaseUpdate, c !== i && (c === null ? O.firstBaseUpdate = b : c.next = b, O.lastBaseUpdate = s));
    }
    if (u !== null) {
      var N = n.baseState;
      i = 0, O = b = s = null, c = u;
      do {
        var E = c.lane & -536870913, z = E !== c.lane;
        if (z ? (de & E) === E : (a & E) === E) {
          E !== 0 && E === Ta && (ic = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var Z = e, te = c;
            E = t;
            var Me = l;
            switch (te.tag) {
              case 1:
                if (Z = te.payload, typeof Z == "function") {
                  N = Z.call(Me, N, E);
                  break e;
                }
                N = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = te.payload, E = typeof Z == "function" ? Z.call(Me, N, E) : Z, E == null) break e;
                N = w({}, N, E);
                break e;
              case 2:
                gl = !0;
            }
          }
          E = c.callback, E !== null && (e.flags |= 64, z && (e.flags |= 8192), z = n.callbacks, z === null ? n.callbacks = [E] : z.push(E));
        } else
          z = {
            lane: E,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, O === null ? (b = O = z, s = N) : O = O.next = z, i |= E;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          z = c, c = z.next, z.next = null, n.lastBaseUpdate = z, n.shared.pending = null;
        }
      } while (!0);
      O === null && (s = N), n.baseState = s, n.firstBaseUpdate = b, n.lastBaseUpdate = O, u === null && (n.shared.lanes = 0), Al |= i, e.lanes = i, e.memoizedState = N;
    }
  }
  function ls(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function as(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        ls(l[e], t);
  }
  var xa = r(null), pu = r(0);
  function ns(e, t) {
    e = il, R(pu, e), R(xa, t), il = e | t.baseLanes;
  }
  function cc() {
    R(pu, il), R(xa, xa.current);
  }
  function fc() {
    il = pu.current, x(xa), x(pu);
  }
  var St = r(null), Rt = null;
  function Sl(e) {
    var t = e.alternate;
    R(Ge, Ge.current & 1), R(St, e), Rt === null && (t === null || xa.current !== null || t.memoizedState !== null) && (Rt = e);
  }
  function oc(e) {
    R(Ge, Ge.current), R(St, e), Rt === null && (Rt = e);
  }
  function us(e) {
    e.tag === 22 ? (R(Ge, Ge.current), R(St, e), Rt === null && (Rt = e)) : El();
  }
  function El() {
    R(Ge, Ge.current), R(St, St.current);
  }
  function Et(e) {
    x(St), Rt === e && (Rt = null), x(Ge);
  }
  var Ge = r(0);
  function bu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || vf(l) || gf(l)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var It = 0, ie = null, Oe = null, Ve = null, Su = !1, Ma = !1, Fl = !1, Eu = 0, pn = 0, Na = null, qh = 0;
  function we() {
    throw Error(o(321));
  }
  function sc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!pt(e[l], t[l])) return !1;
    return !0;
  }
  function rc(e, t, l, a, n, u) {
    return It = u, ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Qs : Oc, Fl = !1, u = l(a, n), Fl = !1, Ma && (u = cs(
      t,
      l,
      a,
      n
    )), is(e), u;
  }
  function is(e) {
    T.H = En;
    var t = Oe !== null && Oe.next !== null;
    if (It = 0, Ve = Oe = ie = null, Su = !1, pn = 0, Na = null, t) throw Error(o(300));
    e === null || Ze || (e = e.dependencies, e !== null && ru(e) && (Ze = !0));
  }
  function cs(e, t, l, a) {
    ie = e;
    var n = 0;
    do {
      if (Ma && (Na = null), pn = 0, Ma = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Ve = Oe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      T.H = Ls, u = t(l, a);
    } while (Ma);
    return u;
  }
  function Bh() {
    var e = T.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? bn(t) : t, e = e.useState()[0], (Oe !== null ? Oe.memoizedState : null) !== e && (ie.flags |= 1024), t;
  }
  function dc() {
    var e = Eu !== 0;
    return Eu = 0, e;
  }
  function mc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function hc(e) {
    if (Su) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Su = !1;
    }
    It = 0, Ve = Oe = ie = null, Ma = !1, pn = Eu = 0, Na = null;
  }
  function it() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ve === null ? ie.memoizedState = Ve = e : Ve = Ve.next = e, Ve;
  }
  function Xe() {
    if (Oe === null) {
      var e = ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Oe.next;
    var t = Ve === null ? ie.memoizedState : Ve.next;
    if (t !== null)
      Ve = t, Oe = e;
    else {
      if (e === null)
        throw ie.alternate === null ? Error(o(467)) : Error(o(310));
      Oe = e, e = {
        memoizedState: Oe.memoizedState,
        baseState: Oe.baseState,
        baseQueue: Oe.baseQueue,
        queue: Oe.queue,
        next: null
      }, Ve === null ? ie.memoizedState = Ve = e : Ve = Ve.next = e;
    }
    return Ve;
  }
  function zu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function bn(e) {
    var t = pn;
    return pn += 1, Na === null && (Na = []), e = Fo(Na, e, t), t = ie, (Ve === null ? t.memoizedState : Ve.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Qs : Oc), e;
  }
  function Tu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return bn(e);
      if (e.$$typeof === G) return et(e);
    }
    throw Error(o(438, String(e)));
  }
  function yc(e) {
    var t = null, l = ie.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = ie.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = zu(), ie.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = ct;
    return t.index++, l;
  }
  function Pt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Au(e) {
    var t = Xe();
    return vc(t, Oe, e);
  }
  function vc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      t.baseQueue = n = u, a.pending = null;
    }
    if (u = e.baseState, n === null) e.memoizedState = u;
    else {
      t = n.next;
      var c = i = null, s = null, b = t, O = !1;
      do {
        var N = b.lane & -536870913;
        if (N !== b.lane ? (de & N) === N : (It & N) === N) {
          var E = b.revertLane;
          if (E === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), N === Ta && (O = !0);
          else if ((It & E) === E) {
            b = b.next, E === Ta && (O = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, s === null ? (c = s = N, i = u) : s = s.next = N, ie.lanes |= E, Al |= E;
          N = b.action, Fl && l(u, N), u = b.hasEagerState ? b.eagerState : l(u, N);
        } else
          E = {
            lane: N,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, s === null ? (c = s = E, i = u) : s = s.next = E, ie.lanes |= N, Al |= N;
        b = b.next;
      } while (b !== null && b !== t);
      if (s === null ? i = u : s.next = c, !pt(u, e.memoizedState) && (Ze = !0, O && (l = Aa, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = i, e.baseQueue = s, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function gc(e) {
    var t = Xe(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = e(u, i.action), i = i.next;
      while (i !== n);
      pt(u, t.memoizedState) || (Ze = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function fs(e, t, l) {
    var a = ie, n = Xe(), u = he;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var i = !pt(
      (Oe || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Ze = !0), n = n.queue, Sc(rs.bind(null, a, n, e), [
      e
    ]), n.getSnapshot !== t || i || Ve !== null && Ve.memoizedState.tag & 1) {
      if (a.flags |= 2048, Ca(
        9,
        { destroy: void 0 },
        ss.bind(
          null,
          a,
          n,
          l,
          t
        ),
        null
      ), Ne === null) throw Error(o(349));
      u || (It & 127) !== 0 || os(a, t, l);
    }
    return l;
  }
  function os(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = ie.updateQueue, t === null ? (t = zu(), ie.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function ss(e, t, l, a) {
    t.value = l, t.getSnapshot = a, ds(t) && ms(e);
  }
  function rs(e, t, l) {
    return l(function() {
      ds(t) && ms(e);
    });
  }
  function ds(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !pt(e, l);
    } catch {
      return !0;
    }
  }
  function ms(e) {
    var t = Ql(e, 2);
    t !== null && ht(t, e, 2);
  }
  function pc(e) {
    var t = it();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Fl) {
        sl(!0);
        try {
          l();
        } finally {
          sl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Pt,
      lastRenderedState: e
    }, t;
  }
  function hs(e, t, l, a) {
    return e.baseState = l, vc(
      e,
      Oe,
      typeof a == "function" ? a : Pt
    );
  }
  function wh(e, t, l, a, n) {
    if (xu(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: n,
        action: e,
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
      T.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, ys(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function ys(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = T.T, i = {};
      T.T = i;
      try {
        var c = l(n, a), s = T.S;
        s !== null && s(i, c), vs(e, t, c);
      } catch (b) {
        bc(e, t, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), T.T = u;
      }
    } else
      try {
        u = l(n, a), vs(e, t, u);
      } catch (b) {
        bc(e, t, b);
      }
  }
  function vs(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        gs(e, t, a);
      },
      function(a) {
        return bc(e, t, a);
      }
    ) : gs(e, t, l);
  }
  function gs(e, t, l) {
    t.status = "fulfilled", t.value = l, ps(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, ys(e, l)));
  }
  function bc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, ps(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function ps(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function bs(e, t) {
    return t;
  }
  function Ss(e, t) {
    if (he) {
      var l = Ne.formState;
      if (l !== null) {
        e: {
          var a = ie;
          if (he) {
            if (De) {
              t: {
                for (var n = De, u = Ut; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = Ht(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                De = Ht(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            yl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = it(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: bs,
      lastRenderedState: t
    }, l.queue = a, l = js.bind(
      null,
      ie,
      a
    ), a.dispatch = l, a = pc(!1), u = _c.bind(
      null,
      ie,
      !1,
      a.queue
    ), a = it(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = wh.bind(
      null,
      ie,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Es(e) {
    var t = Xe();
    return zs(t, Oe, e);
  }
  function zs(e, t, l) {
    if (t = vc(
      e,
      t,
      bs
    )[0], e = Au(Pt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = bn(t);
      } catch (i) {
        throw i === _a ? hu : i;
      }
    else a = t;
    t = Xe();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (ie.flags |= 2048, Ca(
      9,
      { destroy: void 0 },
      Yh.bind(null, n, l),
      null
    )), [a, u, e];
  }
  function Yh(e, t) {
    e.action = t;
  }
  function Ts(e) {
    var t = Xe(), l = Oe;
    if (l !== null)
      return zs(t, l, e);
    Xe(), t = t.memoizedState, l = Xe();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Ca(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = ie.updateQueue, t === null && (t = zu(), ie.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function As() {
    return Xe().memoizedState;
  }
  function _u(e, t, l, a) {
    var n = it();
    ie.flags |= e, n.memoizedState = Ca(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Ou(e, t, l, a) {
    var n = Xe();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Oe !== null && a !== null && sc(a, Oe.memoizedState.deps) ? n.memoizedState = Ca(t, u, l, a) : (ie.flags |= e, n.memoizedState = Ca(
      1 | t,
      u,
      l,
      a
    ));
  }
  function _s(e, t) {
    _u(8390656, 8, e, t);
  }
  function Sc(e, t) {
    Ou(2048, 8, e, t);
  }
  function jh(e) {
    ie.flags |= 4;
    var t = ie.updateQueue;
    if (t === null)
      t = zu(), ie.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Os(e) {
    var t = Xe().memoizedState;
    return jh({ ref: t, nextImpl: e }), function() {
      if ((ze & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function xs(e, t) {
    return Ou(4, 2, e, t);
  }
  function Ms(e, t) {
    return Ou(4, 4, e, t);
  }
  function Ns(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Cs(e, t, l) {
    l = l != null ? l.concat([e]) : null, Ou(4, 4, Ns.bind(null, t, e), l);
  }
  function Ec() {
  }
  function Ds(e, t) {
    var l = Xe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && sc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Us(e, t) {
    var l = Xe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && sc(t, a[1]))
      return a[0];
    if (a = e(), Fl) {
      sl(!0);
      try {
        e();
      } finally {
        sl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function zc(e, t, l) {
    return l === void 0 || (It & 1073741824) !== 0 && (de & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Rr(), ie.lanes |= e, Al |= e, l);
  }
  function Rs(e, t, l, a) {
    return pt(l, t) ? l : xa.current !== null ? (e = zc(e, l, a), pt(e, t) || (Ze = !0), e) : (It & 42) === 0 || (It & 1073741824) !== 0 && (de & 261930) === 0 ? (Ze = !0, e.memoizedState = l) : (e = Rr(), ie.lanes |= e, Al |= e, t);
  }
  function Hs(e, t, l, a, n) {
    var u = B.p;
    B.p = u !== 0 && 8 > u ? u : 8;
    var i = T.T, c = {};
    T.T = c, _c(e, !1, t, l);
    try {
      var s = n(), b = T.S;
      if (b !== null && b(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var O = Hh(
          s,
          a
        );
        Sn(
          e,
          t,
          O,
          At(e)
        );
      } else
        Sn(
          e,
          t,
          a,
          At(e)
        );
    } catch (N) {
      Sn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        At()
      );
    } finally {
      B.p = u, i !== null && c.types !== null && (i.types = c.types), T.T = i;
    }
  }
  function Gh() {
  }
  function Tc(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = qs(e).queue;
    Hs(
      e,
      n,
      t,
      D,
      l === null ? Gh : function() {
        return Bs(e), l(a);
      }
    );
  }
  function qs(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: D,
      baseState: D,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Pt,
        lastRenderedState: D
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Pt,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Bs(e) {
    var t = qs(e);
    t.next === null && (t = e.alternate.memoizedState), Sn(
      e,
      t.next.queue,
      {},
      At()
    );
  }
  function Ac() {
    return et(wn);
  }
  function ws() {
    return Xe().memoizedState;
  }
  function Ys() {
    return Xe().memoizedState;
  }
  function Xh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = At();
          e = pl(l);
          var a = bl(t, e, l);
          a !== null && (ht(a, t, l), yn(a, t, l)), t = { cache: Pi() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Qh(e, t, l) {
    var a = At();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xu(e) ? Gs(t, l) : (l = Qi(e, t, l, a), l !== null && (ht(l, e, a), Xs(l, t, a)));
  }
  function js(e, t, l) {
    var a = At();
    Sn(e, t, l, a);
  }
  function Sn(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (xu(e)) Gs(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var i = t.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, pt(c, i))
            return cu(e, t, n, 0), Ne === null && iu(), !1;
        } catch {
        }
      if (l = Qi(e, t, n, a), l !== null)
        return ht(l, e, a), Xs(l, t, a), !0;
    }
    return !1;
  }
  function _c(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: af(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xu(e)) {
      if (t) throw Error(o(479));
    } else
      t = Qi(
        e,
        l,
        a,
        2
      ), t !== null && ht(t, e, 2);
  }
  function xu(e) {
    var t = e.alternate;
    return e === ie || t !== null && t === ie;
  }
  function Gs(e, t) {
    Ma = Su = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Xs(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Zf(e, l);
    }
  }
  var En = {
    readContext: et,
    use: Tu,
    useCallback: we,
    useContext: we,
    useEffect: we,
    useImperativeHandle: we,
    useLayoutEffect: we,
    useInsertionEffect: we,
    useMemo: we,
    useReducer: we,
    useRef: we,
    useState: we,
    useDebugValue: we,
    useDeferredValue: we,
    useTransition: we,
    useSyncExternalStore: we,
    useId: we,
    useHostTransitionStatus: we,
    useFormState: we,
    useActionState: we,
    useOptimistic: we,
    useMemoCache: we,
    useCacheRefresh: we
  };
  En.useEffectEvent = we;
  var Qs = {
    readContext: et,
    use: Tu,
    useCallback: function(e, t) {
      return it().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: et,
    useEffect: _s,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, _u(
        4194308,
        4,
        Ns.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return _u(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      _u(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = it();
      t = t === void 0 ? null : t;
      var a = e();
      if (Fl) {
        sl(!0);
        try {
          e();
        } finally {
          sl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = it();
      if (l !== void 0) {
        var n = l(t);
        if (Fl) {
          sl(!0);
          try {
            l(t);
          } finally {
            sl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = Qh.bind(
        null,
        ie,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = it();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = pc(e);
      var t = e.queue, l = js.bind(null, ie, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Ec,
    useDeferredValue: function(e, t) {
      var l = it();
      return zc(l, e, t);
    },
    useTransition: function() {
      var e = pc(!1);
      return e = Hs.bind(
        null,
        ie,
        e.queue,
        !0,
        !1
      ), it().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = ie, n = it();
      if (he) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), Ne === null)
          throw Error(o(349));
        (de & 127) !== 0 || os(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, _s(rs.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ca(
        9,
        { destroy: void 0 },
        ss.bind(
          null,
          a,
          u,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = it(), t = Ne.identifierPrefix;
      if (he) {
        var l = Xt, a = Gt;
        l = (a & ~(1 << 32 - gt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Eu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = qh++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ac,
    useFormState: Ss,
    useActionState: Ss,
    useOptimistic: function(e) {
      var t = it();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = _c.bind(
        null,
        ie,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: yc,
    useCacheRefresh: function() {
      return it().memoizedState = Xh.bind(
        null,
        ie
      );
    },
    useEffectEvent: function(e) {
      var t = it(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((ze & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Oc = {
    readContext: et,
    use: Tu,
    useCallback: Ds,
    useContext: et,
    useEffect: Sc,
    useImperativeHandle: Cs,
    useInsertionEffect: xs,
    useLayoutEffect: Ms,
    useMemo: Us,
    useReducer: Au,
    useRef: As,
    useState: function() {
      return Au(Pt);
    },
    useDebugValue: Ec,
    useDeferredValue: function(e, t) {
      var l = Xe();
      return Rs(
        l,
        Oe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Au(Pt)[0], t = Xe().memoizedState;
      return [
        typeof e == "boolean" ? e : bn(e),
        t
      ];
    },
    useSyncExternalStore: fs,
    useId: ws,
    useHostTransitionStatus: Ac,
    useFormState: Es,
    useActionState: Es,
    useOptimistic: function(e, t) {
      var l = Xe();
      return hs(l, Oe, e, t);
    },
    useMemoCache: yc,
    useCacheRefresh: Ys
  };
  Oc.useEffectEvent = Os;
  var Ls = {
    readContext: et,
    use: Tu,
    useCallback: Ds,
    useContext: et,
    useEffect: Sc,
    useImperativeHandle: Cs,
    useInsertionEffect: xs,
    useLayoutEffect: Ms,
    useMemo: Us,
    useReducer: gc,
    useRef: As,
    useState: function() {
      return gc(Pt);
    },
    useDebugValue: Ec,
    useDeferredValue: function(e, t) {
      var l = Xe();
      return Oe === null ? zc(l, e, t) : Rs(
        l,
        Oe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = gc(Pt)[0], t = Xe().memoizedState;
      return [
        typeof e == "boolean" ? e : bn(e),
        t
      ];
    },
    useSyncExternalStore: fs,
    useId: ws,
    useHostTransitionStatus: Ac,
    useFormState: Ts,
    useActionState: Ts,
    useOptimistic: function(e, t) {
      var l = Xe();
      return Oe !== null ? hs(l, Oe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: yc,
    useCacheRefresh: Ys
  };
  Ls.useEffectEvent = Os;
  function xc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : w({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Mc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = At(), n = pl(a);
      n.payload = t, l != null && (n.callback = l), t = bl(e, n, a), t !== null && (ht(t, e, a), yn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = At(), n = pl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = bl(e, n, a), t !== null && (ht(t, e, a), yn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = At(), a = pl(l);
      a.tag = 2, t != null && (a.callback = t), t = bl(e, a, l), t !== null && (ht(t, e, l), yn(t, e, l));
    }
  };
  function Vs(e, t, l, a, n, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, i) : t.prototype && t.prototype.isPureReactComponent ? !cn(l, a) || !cn(n, u) : !0;
  }
  function Zs(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Mc.enqueueReplaceState(t, t.state, null);
  }
  function Il(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = w({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function ks(e) {
    uu(e);
  }
  function Ks(e) {
    console.error(e);
  }
  function Js(e) {
    uu(e);
  }
  function Mu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Ws(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Nc(e, t, l) {
    return l = pl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Mu(e, t);
    }, l;
  }
  function $s(e) {
    return e = pl(e), e.tag = 3, e;
  }
  function Fs(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        Ws(t, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (e.callback = function() {
      Ws(t, l, a), typeof n != "function" && (_l === null ? _l = /* @__PURE__ */ new Set([this]) : _l.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Lh(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && za(
        t,
        l,
        n,
        !0
      ), l = St.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Rt === null ? Gu() : l.alternate === null && Ye === 0 && (Ye = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === yu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), ef(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === yu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), ef(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return ef(e, a, n), Gu(), !1;
    }
    if (he)
      return t = St.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Ji && (e = Error(o(422), { cause: a }), sn(Nt(e, l)))) : (a !== Ji && (t = Error(o(423), {
        cause: a
      }), sn(
        Nt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Nt(a, l), n = Nc(
        e.stateNode,
        a,
        n
      ), uc(e, n), Ye !== 4 && (Ye = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Nt(u, l), Nn === null ? Nn = [u] : Nn.push(u), Ye !== 4 && (Ye = 2), t === null) return !0;
    a = Nt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Nc(l.stateNode, a, e), uc(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (_l === null || !_l.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = $s(n), Fs(
              n,
              e,
              l,
              a
            ), uc(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Cc = Error(o(461)), Ze = !1;
  function tt(e, t, l, a) {
    t.child = e === null ? ts(t, null, l, a) : $l(
      t,
      e.child,
      l,
      a
    );
  }
  function Is(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return kl(t), a = rc(
      e,
      t,
      l,
      i,
      u,
      n
    ), c = dc(), e !== null && !Ze ? (mc(e, t, n), el(e, t, n)) : (he && c && ki(t), t.flags |= 1, tt(e, t, a, n), t.child);
  }
  function Ps(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !Li(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, er(
        e,
        t,
        u,
        a,
        n
      )) : (e = ou(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Yc(e, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : cn, l(i, a) && e.ref === t.ref)
        return el(e, t, n);
    }
    return t.flags |= 1, e = Jt(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function er(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (cn(u, a) && e.ref === t.ref)
        if (Ze = !1, t.pendingProps = a = u, Yc(e, n))
          (e.flags & 131072) !== 0 && (Ze = !0);
        else
          return t.lanes = e.lanes, el(e, t, n);
    }
    return Dc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function tr(e, t, l, a) {
    var n = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, t.child = null;
        return lr(
          e,
          t,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && mu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? ns(t, u) : cc(), us(t);
      else
        return a = t.lanes = 536870912, lr(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (mu(t, u.cachePool), ns(t, u), El(), t.memoizedState = null) : (e !== null && mu(t, null), cc(), El());
    return tt(e, t, n, l), t.child;
  }
  function zn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function lr(e, t, l, a, n) {
    var u = tc();
    return u = u === null ? null : { parent: Le._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && mu(t, null), cc(), us(t), e !== null && za(e, t, a, !0), t.childLanes = n, null;
  }
  function Nu(e, t) {
    return t = Du(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ar(e, t, l) {
    return $l(t, e.child, null, l), e = Nu(t, t.pendingProps), e.flags |= 2, Et(t), t.memoizedState = null, e;
  }
  function Vh(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (he) {
        if (a.mode === "hidden")
          return e = Nu(t, a), t.lanes = 536870912, zn(null, e);
        if (oc(t), (e = De) ? (e = yd(
          e,
          Ut
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ml !== null ? { id: Gt, overflow: Xt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(e), l.return = t, t.child = l, Pe = t, De = null)) : e = null, e === null) throw yl(t);
        return t.lanes = 536870912, null;
      }
      return Nu(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (oc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = ar(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Ze || za(e, t, l, !1), n = (l & e.childLanes) !== 0, Ze || n) {
        if (a = Ne, a !== null && (i = kf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, Ql(e, i), ht(a, e, i), Cc;
        Gu(), t = ar(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, De = Ht(i.nextSibling), Pe = t, he = !0, hl = null, Ut = !1, e !== null && Lo(t, e), t = Nu(t, a), t.flags |= 4096;
      return t;
    }
    return e = Jt(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Cu(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Dc(e, t, l, a, n) {
    return kl(t), l = rc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = dc(), e !== null && !Ze ? (mc(e, t, n), el(e, t, n)) : (he && a && ki(t), t.flags |= 1, tt(e, t, l, n), t.child);
  }
  function nr(e, t, l, a, n, u) {
    return kl(t), t.updateQueue = null, l = cs(
      t,
      a,
      l,
      n
    ), is(e), a = dc(), e !== null && !Ze ? (mc(e, t, u), el(e, t, u)) : (he && a && ki(t), t.flags |= 1, tt(e, t, l, u), t.child);
  }
  function ur(e, t, l, a, n) {
    if (kl(t), t.stateNode === null) {
      var u = pa, i = l.contextType;
      typeof i == "object" && i !== null && (u = et(i)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Mc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, ac(t), i = l.contextType, u.context = typeof i == "object" && i !== null ? et(i) : pa, u.state = t.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (xc(
        t,
        l,
        i,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Mc.enqueueReplaceState(u, u.state, null), gn(t, a, u, n), vn(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, s = Il(l, c);
      u.props = s;
      var b = u.context, O = l.contextType;
      i = pa, typeof O == "object" && O !== null && (i = et(O));
      var N = l.getDerivedStateFromProps;
      O = typeof N == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || b !== i) && Zs(
        t,
        u,
        a,
        i
      ), gl = !1;
      var E = t.memoizedState;
      u.state = E, gn(t, a, u, n), vn(), b = t.memoizedState, c || E !== b || gl ? (typeof N == "function" && (xc(
        t,
        l,
        N,
        a
      ), b = t.memoizedState), (s = gl || Vs(
        t,
        l,
        s,
        a,
        E,
        b,
        i
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = b), u.props = a, u.state = b, u.context = i, a = s) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, nc(e, t), i = t.memoizedProps, O = Il(l, i), u.props = O, N = t.pendingProps, E = u.context, b = l.contextType, s = pa, typeof b == "object" && b !== null && (s = et(b)), c = l.getDerivedStateFromProps, (b = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== N || E !== s) && Zs(
        t,
        u,
        a,
        s
      ), gl = !1, E = t.memoizedState, u.state = E, gn(t, a, u, n), vn();
      var z = t.memoizedState;
      i !== N || E !== z || gl || e !== null && e.dependencies !== null && ru(e.dependencies) ? (typeof c == "function" && (xc(
        t,
        l,
        c,
        a
      ), z = t.memoizedState), (O = gl || Vs(
        t,
        l,
        O,
        a,
        E,
        z,
        s
      ) || e !== null && e.dependencies !== null && ru(e.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, z, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        z,
        s
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = z), u.props = a, u.state = z, u.context = s, a = O) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Cu(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = $l(
      t,
      e.child,
      null,
      n
    ), t.child = $l(
      t,
      null,
      l,
      n
    )) : tt(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = el(
      e,
      t,
      n
    ), e;
  }
  function ir(e, t, l, a) {
    return Vl(), t.flags |= 256, tt(e, t, l, a), t.child;
  }
  var Uc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Rc(e) {
    return { baseLanes: e, cachePool: Wo() };
  }
  function Hc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Tt), e;
  }
  function cr(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? !1 : (Ge.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (he) {
        if (n ? Sl(t) : El(), (e = De) ? (e = yd(
          e,
          Ut
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ml !== null ? { id: Gt, overflow: Xt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(e), l.return = t, t.child = l, Pe = t, De = null)) : e = null, e === null) throw yl(t);
        return gf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (El(), n = t.mode, c = Du(
        { mode: "hidden", children: c },
        n
      ), a = Ll(
        a,
        n,
        l,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Rc(l), a.childLanes = Hc(
        e,
        i,
        l
      ), t.memoizedState = Uc, zn(null, a)) : (Sl(t), qc(t, c));
    }
    var s = e.memoizedState;
    if (s !== null && (c = s.dehydrated, c !== null)) {
      if (u)
        t.flags & 256 ? (Sl(t), t.flags &= -257, t = Bc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (El(), t.child = e.child, t.flags |= 128, t = null) : (El(), c = a.fallback, n = t.mode, a = Du(
          { mode: "visible", children: a.children },
          n
        ), c = Ll(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = t, c.return = t, a.sibling = c, t.child = a, $l(
          t,
          e.child,
          null,
          l
        ), a = t.child, a.memoizedState = Rc(l), a.childLanes = Hc(
          e,
          i,
          l
        ), t.memoizedState = Uc, t = zn(null, a));
      else if (Sl(t), gf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var b = i.dgst;
        i = b, a = Error(o(419)), a.stack = "", a.digest = i, sn({ value: a, source: null, stack: null }), t = Bc(
          e,
          t,
          l
        );
      } else if (Ze || za(e, t, l, !1), i = (l & e.childLanes) !== 0, Ze || i) {
        if (i = Ne, i !== null && (a = kf(i, l), a !== 0 && a !== s.retryLane))
          throw s.retryLane = a, Ql(e, a), ht(i, e, a), Cc;
        vf(c) || Gu(), t = Bc(
          e,
          t,
          l
        );
      } else
        vf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = s.treeContext, De = Ht(
          c.nextSibling
        ), Pe = t, he = !0, hl = null, Ut = !1, e !== null && Lo(t, e), t = qc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (El(), c = a.fallback, n = t.mode, s = e.child, b = s.sibling, a = Jt(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 65011712, b !== null ? c = Jt(
      b,
      c
    ) : (c = Ll(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = t, a.return = t, a.sibling = c, t.child = a, zn(null, a), a = t.child, c = e.child.memoizedState, c === null ? c = Rc(l) : (n = c.cachePool, n !== null ? (s = Le._currentValue, n = n.parent !== s ? { parent: s, pool: s } : n) : n = Wo(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = Hc(
      e,
      i,
      l
    ), t.memoizedState = Uc, zn(e.child, a)) : (Sl(t), l = e.child, e = l.sibling, l = Jt(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function qc(e, t) {
    return t = Du(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Du(e, t) {
    return e = bt(22, e, null, t), e.lanes = 0, e;
  }
  function Bc(e, t, l) {
    return $l(t, e.child, null, l), e = qc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function fr(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Fi(e.return, t, l);
  }
  function wc(e, t, l, a, n, u) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function or(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = Ge.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, R(Ge, i), tt(e, t, a, l), a = he ? on : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && fr(e, l, t);
        else if (e.tag === 19)
          fr(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "forwards":
        for (l = t.child, n = null; l !== null; )
          e = l.alternate, e !== null && bu(e) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), wc(
          t,
          !1,
          n,
          l,
          u,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && bu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        wc(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        wc(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function el(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Al |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (za(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, l = Jt(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Jt(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Yc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ru(e)));
  }
  function Zh(e, t, l) {
    switch (t.tag) {
      case 3:
        pe(t, t.stateNode.containerInfo), vl(t, Le, e.memoizedState.cache), Vl();
        break;
      case 27:
      case 5:
        at(t);
        break;
      case 4:
        pe(t, t.stateNode.containerInfo);
        break;
      case 10:
        vl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, oc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (Sl(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? cr(e, t, l) : (Sl(t), e = el(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        Sl(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (a = (l & t.childLanes) !== 0, a || (za(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return or(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), R(Ge, Ge.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, tr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        vl(t, Le, e.memoizedState.cache);
    }
    return el(e, t, l);
  }
  function sr(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ze = !0;
      else {
        if (!Yc(e, l) && (t.flags & 128) === 0)
          return Ze = !1, Zh(
            e,
            t,
            l
          );
        Ze = (e.flags & 131072) !== 0;
      }
    else
      Ze = !1, he && (t.flags & 1048576) !== 0 && Qo(t, on, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Jl(t.elementType), t.type = e, typeof e == "function")
            Li(e) ? (a = Il(e, a), t.tag = 1, t = ur(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Dc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === L) {
                t.tag = 11, t = Is(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === V) {
                t.tag = 14, t = Ps(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              }
            }
            throw t = Re(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Dc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Il(
          a,
          t.pendingProps
        ), ur(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (pe(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, nc(e, t), gn(t, a, null, l);
          var i = t.memoizedState;
          if (a = i.cache, vl(t, Le, a), a !== u.cache && Ii(
            t,
            [Le],
            l,
            !0
          ), vn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = ir(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Nt(
                Error(o(424)),
                t
              ), sn(n), t = ir(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, De = Ht(e.firstChild), Pe = t, he = !0, hl = null, Ut = !0, l = ts(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Vl(), a === n) {
              t = el(
                e,
                t,
                l
              );
              break e;
            }
            tt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Cu(e, t), e === null ? (l = Ed(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : he || (l = t.type, e = t.pendingProps, a = Ku(
          H.current
        ).createElement(l), a[Ie] = t, a[ft] = e, lt(a, l, e), We(a), t.stateNode = a) : t.memoizedState = Ed(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return at(t), e === null && he && (a = t.stateNode = pd(
          t.type,
          t.pendingProps,
          H.current
        ), Pe = t, Ut = !0, n = De, Nl(t.type) ? (pf = n, De = Ht(a.firstChild)) : De = n), tt(
          e,
          t,
          t.pendingProps.children,
          l
        ), Cu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && he && ((n = a = De) && (a = Ey(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, Pe = t, De = Ht(a.firstChild), Ut = !1, n = !0) : n = !1), n || yl(t)), at(t), n = t.type, u = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = u.children, mf(n, u) ? a = null : i !== null && mf(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = rc(
          e,
          t,
          Bh,
          null,
          null,
          l
        ), wn._currentValue = n), Cu(e, t), tt(e, t, a, l), t.child;
      case 6:
        return e === null && he && ((e = l = De) && (l = zy(
          l,
          t.pendingProps,
          Ut
        ), l !== null ? (t.stateNode = l, Pe = t, De = null, e = !0) : e = !1), e || yl(t)), null;
      case 13:
        return cr(e, t, l);
      case 4:
        return pe(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = $l(
          t,
          null,
          a,
          l
        ) : tt(e, t, a, l), t.child;
      case 11:
        return Is(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return tt(
          e,
          t,
          t.pendingProps,
          l
        ), t.child;
      case 8:
        return tt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return tt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return a = t.pendingProps, vl(t, t.type, a.value), tt(e, t, a.children, l), t.child;
      case 9:
        return n = t.type._context, a = t.pendingProps.children, kl(t), n = et(n), a = a(n), t.flags |= 1, tt(e, t, a, l), t.child;
      case 14:
        return Ps(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return er(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return or(e, t, l);
      case 31:
        return Vh(e, t, l);
      case 22:
        return tr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return kl(t), a = et(Le), e === null ? (n = tc(), n === null && (n = Ne, u = Pi(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, ac(t), vl(t, Le, n)) : ((e.lanes & l) !== 0 && (nc(e, t), gn(t, null, null, l), vn()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), vl(t, Le, a)) : (a = u.cache, vl(t, Le, a), a !== n.cache && Ii(
          t,
          [Le],
          l,
          !0
        ))), tt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function tl(e) {
    e.flags |= 4;
  }
  function jc(e, t, l, a, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (wr()) e.flags |= 8192;
        else
          throw Wl = yu, lc;
    } else e.flags &= -16777217;
  }
  function rr(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Od(t))
      if (wr()) e.flags |= 8192;
      else
        throw Wl = yu, lc;
  }
  function Uu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Lf() : 536870912, e.lanes |= t, Ha |= t);
  }
  function Tn(e, t) {
    if (!he)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
          break;
        case "collapsed":
          l = e.tail;
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
      }
  }
  function Ue(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function kh(e, t, l) {
    var a = t.pendingProps;
    switch (Ki(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ue(t), null;
      case 1:
        return Ue(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ft(Le), re(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Ea(t) ? tl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Wi())), Ue(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (tl(t), u !== null ? (Ue(t), rr(t, u)) : (Ue(t), jc(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (tl(t), Ue(t), rr(t, u)) : (Ue(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && tl(t), Ue(t), jc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (nt(t), l = H.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && tl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ue(t), null;
          }
          e = j.current, Ea(t) ? Vo(t) : (e = pd(n, a, l), t.stateNode = e, tl(t));
        }
        return Ue(t), null;
      case 5:
        if (nt(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && tl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ue(t), null;
          }
          if (u = j.current, Ea(t))
            Vo(t);
          else {
            var i = Ku(
              H.current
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
            u[Ie] = t, u[ft] = a;
            e: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break e;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break e;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = u;
            e: switch (lt(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && tl(t);
          }
        }
        return Ue(t), jc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && tl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = H.current, Ea(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = Pe, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[Ie] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || cd(e.nodeValue, l)), e || yl(t, !0);
          } else
            e = Ku(e).createTextNode(
              a
            ), e[Ie] = t, t.stateNode = e;
        }
        return Ue(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ea(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[Ie] = t;
            } else
              Vl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ue(t), e = !1;
          } else
            l = Wi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ue(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Ea(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[Ie] = t;
            } else
              Vl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ue(t), n = !1;
          } else
            n = Wi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
        }
        return Et(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Uu(t, t.updateQueue), Ue(t), null);
      case 4:
        return re(), e === null && ff(t.stateNode.containerInfo), Ue(t), null;
      case 10:
        return Ft(t.type), Ue(t), null;
      case 19:
        if (x(Ge), a = t.memoizedState, a === null) return Ue(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Tn(a, !1);
          else {
            if (Ye !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = bu(e), u !== null) {
                  for (t.flags |= 128, Tn(a, !1), e = u.updateQueue, t.updateQueue = e, Uu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    jo(l, e), l = l.sibling;
                  return R(
                    Ge,
                    Ge.current & 1 | 2
                  ), he && Wt(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && yt() > wu && (t.flags |= 128, n = !0, Tn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = bu(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Uu(t, e), Tn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !he)
                return Ue(t), null;
            } else
              2 * yt() - a.renderingStartTime > wu && l !== 536870912 && (t.flags |= 128, n = !0, Tn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = yt(), e.sibling = null, l = Ge.current, R(
          Ge,
          n ? l & 1 | 2 : l & 1
        ), he && Wt(t, a.treeForkCount), e) : (Ue(t), null);
      case 22:
      case 23:
        return Et(t), fc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ue(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ue(t), l = t.updateQueue, l !== null && Uu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && x(Kl), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Ft(Le), Ue(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Kh(e, t) {
    switch (Ki(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ft(Le), re(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return nt(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Et(t), t.alternate === null)
            throw Error(o(340));
          Vl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Et(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Vl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return x(Ge), null;
      case 4:
        return re(), null;
      case 10:
        return Ft(t.type), null;
      case 22:
      case 23:
        return Et(t), fc(), e !== null && x(Kl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ft(Le), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dr(e, t) {
    switch (Ki(t), t.tag) {
      case 3:
        Ft(Le), re();
        break;
      case 26:
      case 27:
      case 5:
        nt(t);
        break;
      case 4:
        re();
        break;
      case 31:
        t.memoizedState !== null && Et(t);
        break;
      case 13:
        Et(t);
        break;
      case 19:
        x(Ge);
        break;
      case 10:
        Ft(t.type);
        break;
      case 22:
      case 23:
        Et(t), fc(), e !== null && x(Kl);
        break;
      case 24:
        Ft(Le);
    }
  }
  function An(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      _e(t, t.return, c);
    }
  }
  function zl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = t;
              var s = l, b = c;
              try {
                b();
              } catch (O) {
                _e(
                  n,
                  s,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (O) {
      _e(t, t.return, O);
    }
  }
  function mr(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        as(t, l);
      } catch (a) {
        _e(e, e.return, a);
      }
    }
  }
  function hr(e, t, l) {
    l.props = Il(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      _e(e, t, a);
    }
  }
  function _n(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (n) {
      _e(e, t, n);
    }
  }
  function Qt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          _e(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          _e(e, t, n);
        }
      else l.current = null;
  }
  function yr(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      _e(e, e.return, n);
    }
  }
  function Gc(e, t, l) {
    try {
      var a = e.stateNode;
      yy(a, e.type, l, t), a[ft] = t;
    } catch (n) {
      _e(e, e.return, n);
    }
  }
  function vr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Nl(e.type) || e.tag === 4;
  }
  function Xc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || vr(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Nl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Qc(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = kt));
    else if (a !== 4 && (a === 27 && Nl(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (Qc(e, t, l), e = e.sibling; e !== null; )
        Qc(e, t, l), e = e.sibling;
  }
  function Ru(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (a !== 4 && (a === 27 && Nl(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (Ru(e, t, l), e = e.sibling; e !== null; )
        Ru(e, t, l), e = e.sibling;
  }
  function gr(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      lt(t, a, l), t[Ie] = e, t[ft] = l;
    } catch (u) {
      _e(e, e.return, u);
    }
  }
  var ll = !1, ke = !1, Lc = !1, pr = typeof WeakSet == "function" ? WeakSet : Set, $e = null;
  function Jh(e, t) {
    if (e = e.containerInfo, rf = ei, e = Co(e), Bi(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset, u = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break e;
            }
            var i = 0, c = -1, s = -1, b = 0, O = 0, N = e, E = null;
            t: for (; ; ) {
              for (var z; N !== l || n !== 0 && N.nodeType !== 3 || (c = i + n), N !== u || a !== 0 && N.nodeType !== 3 || (s = i + a), N.nodeType === 3 && (i += N.nodeValue.length), (z = N.firstChild) !== null; )
                E = N, N = z;
              for (; ; ) {
                if (N === e) break t;
                if (E === l && ++b === n && (c = i), E === u && ++O === a && (s = i), (z = N.nextSibling) !== null) break;
                N = E, E = N.parentNode;
              }
              N = z;
            }
            l = c === -1 || s === -1 ? null : { start: c, end: s };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (df = { focusedElem: e, selectionRange: l }, ei = !1, $e = t; $e !== null; )
      if (t = $e, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, $e = e;
      else
        for (; $e !== null; ) {
          switch (t = $e, u = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (l = 0; l < e.length; l++)
                  n = e[l], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                e = void 0, l = t, n = u.memoizedProps, u = u.memoizedState, a = l.stateNode;
                try {
                  var Z = Il(
                    l.type,
                    n
                  );
                  e = a.getSnapshotBeforeUpdate(
                    Z,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (te) {
                  _e(
                    l,
                    l.return,
                    te
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9)
                  yf(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      yf(e);
                      break;
                    default:
                      e.textContent = "";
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
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, $e = e;
            break;
          }
          $e = t.return;
        }
  }
  function br(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        nl(e, l), a & 4 && An(5, l);
        break;
      case 1:
        if (nl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (i) {
              _e(l, l.return, i);
            }
          else {
            var n = Il(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              _e(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && mr(l), a & 512 && _n(l, l.return);
        break;
      case 3:
        if (nl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            as(e, t);
          } catch (i) {
            _e(l, l.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && gr(l);
      case 26:
      case 5:
        nl(e, l), t === null && a & 4 && yr(l), a & 512 && _n(l, l.return);
        break;
      case 12:
        nl(e, l);
        break;
      case 31:
        nl(e, l), a & 4 && zr(e, l);
        break;
      case 13:
        nl(e, l), a & 4 && Tr(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = ay.bind(
          null,
          l
        ), Ty(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ll, !a) {
          t = t !== null && t.memoizedState !== null || ke, n = ll;
          var u = ke;
          ll = a, (ke = t) && !u ? ul(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : nl(e, l), ll = n, ke = u;
        }
        break;
      case 30:
        break;
      default:
        nl(e, l);
    }
  }
  function Sr(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Sr(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && bi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var He = null, st = !1;
  function al(e, t, l) {
    for (l = l.child; l !== null; )
      Er(e, t, l), l = l.sibling;
  }
  function Er(e, t, l) {
    if (vt && typeof vt.onCommitFiberUnmount == "function")
      try {
        vt.onCommitFiberUnmount(Ja, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        ke || Qt(l, t), al(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        ke || Qt(l, t);
        var a = He, n = st;
        Nl(l.type) && (He = l.stateNode, st = !1), al(
          e,
          t,
          l
        ), Hn(l.stateNode), He = a, st = n;
        break;
      case 5:
        ke || Qt(l, t);
      case 6:
        if (a = He, n = st, He = null, al(
          e,
          t,
          l
        ), He = a, st = n, He !== null)
          if (st)
            try {
              (He.nodeType === 9 ? He.body : He.nodeName === "HTML" ? He.ownerDocument.body : He).removeChild(l.stateNode);
            } catch (u) {
              _e(
                l,
                t,
                u
              );
            }
          else
            try {
              He.removeChild(l.stateNode);
            } catch (u) {
              _e(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        He !== null && (st ? (e = He, md(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Qa(e)) : md(He, l.stateNode));
        break;
      case 4:
        a = He, n = st, He = l.stateNode.containerInfo, st = !0, al(
          e,
          t,
          l
        ), He = a, st = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        zl(2, l, t), ke || zl(4, l, t), al(
          e,
          t,
          l
        );
        break;
      case 1:
        ke || (Qt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && hr(
          l,
          t,
          a
        )), al(
          e,
          t,
          l
        );
        break;
      case 21:
        al(
          e,
          t,
          l
        );
        break;
      case 22:
        ke = (a = ke) || l.memoizedState !== null, al(
          e,
          t,
          l
        ), ke = a;
        break;
      default:
        al(
          e,
          t,
          l
        );
    }
  }
  function zr(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Qa(e);
      } catch (l) {
        _e(t, t.return, l);
      }
    }
  }
  function Tr(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Qa(e);
      } catch (l) {
        _e(t, t.return, l);
      }
  }
  function Wh(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new pr()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new pr()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Hu(e, t) {
    var l = Wh(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = ny.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function rt(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = e, i = t, c = i;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Nl(c.type)) {
                He = c.stateNode, st = !1;
                break e;
              }
              break;
            case 5:
              He = c.stateNode, st = !1;
              break e;
            case 3:
            case 4:
              He = c.stateNode.containerInfo, st = !0;
              break e;
          }
          c = c.return;
        }
        if (He === null) throw Error(o(160));
        Er(u, i, n), He = null, st = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ar(t, e), t = t.sibling;
  }
  var wt = null;
  function Ar(e, t) {
    var l = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        rt(t, e), dt(e), a & 4 && (zl(3, e, e.return), An(3, e), zl(5, e, e.return));
        break;
      case 1:
        rt(t, e), dt(e), a & 512 && (ke || l === null || Qt(l, l.return)), a & 64 && ll && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = wt;
        if (rt(t, e), dt(e), a & 512 && (ke || l === null || Qt(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, l = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[Fa] || u[Ie] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), lt(u, a, l), u[Ie] = e, We(u), a = u;
                      break e;
                    case "link":
                      var i = Ad(
                        "link",
                        "href",
                        n
                      ).get(a + (l.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (u = i[c], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      u = n.createElement(a), lt(u, a, l), n.head.appendChild(u);
                      break;
                    case "meta":
                      if (i = Ad(
                        "meta",
                        "content",
                        n
                      ).get(a + (l.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (u = i[c], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      u = n.createElement(a), lt(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[Ie] = e, We(u), a = u;
                }
                e.stateNode = a;
              } else
                _d(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Td(
                n,
                a,
                e.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? _d(
              n,
              e.type,
              e.stateNode
            ) : Td(
              n,
              a,
              e.memoizedProps
            )) : a === null && e.stateNode !== null && Gc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        rt(t, e), dt(e), a & 512 && (ke || l === null || Qt(l, l.return)), l !== null && a & 4 && Gc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (rt(t, e), dt(e), a & 512 && (ke || l === null || Qt(l, l.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            ra(n, "");
          } catch (Z) {
            _e(e, e.return, Z);
          }
        }
        a & 4 && e.stateNode != null && (n = e.memoizedProps, Gc(
          e,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Lc = !0);
        break;
      case 6:
        if (rt(t, e), dt(e), a & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          a = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = a;
          } catch (Z) {
            _e(e, e.return, Z);
          }
        }
        break;
      case 3:
        if ($u = null, n = wt, wt = Ju(t.containerInfo), rt(t, e), wt = n, dt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Qa(t.containerInfo);
          } catch (Z) {
            _e(e, e.return, Z);
          }
        Lc && (Lc = !1, _r(e));
        break;
      case 4:
        a = wt, wt = Ju(
          e.stateNode.containerInfo
        ), rt(t, e), dt(e), wt = a;
        break;
      case 12:
        rt(t, e), dt(e);
        break;
      case 31:
        rt(t, e), dt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Hu(e, a)));
        break;
      case 13:
        rt(t, e), dt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Bu = yt()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Hu(e, a)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var s = l !== null && l.memoizedState !== null, b = ll, O = ke;
        if (ll = b || n, ke = O || s, rt(t, e), ke = O, ll = b, dt(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (l === null || s || ll || ke || Pl(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                s = l = t;
                try {
                  if (u = s.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = s.stateNode;
                    var N = s.memoizedProps.style, E = N != null && N.hasOwnProperty("display") ? N.display : null;
                    c.style.display = E == null || typeof E == "boolean" ? "" : ("" + E).trim();
                  }
                } catch (Z) {
                  _e(s, s.return, Z);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                s = t;
                try {
                  s.stateNode.nodeValue = n ? "" : s.memoizedProps;
                } catch (Z) {
                  _e(s, s.return, Z);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                s = t;
                try {
                  var z = s.stateNode;
                  n ? hd(z, !0) : hd(s.stateNode, !1);
                } catch (Z) {
                  _e(s, s.return, Z);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              l === t && (l = null), t = t.return;
            }
            l === t && (l = null), t.sibling.return = t.return, t = t.sibling;
          }
        a & 4 && (a = e.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Hu(e, l))));
        break;
      case 19:
        rt(t, e), dt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Hu(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        rt(t, e), dt(e);
    }
  }
  function dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (vr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = Xc(e);
            Ru(e, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (ra(i, ""), l.flags &= -33);
            var c = Xc(e);
            Ru(e, c, i);
            break;
          case 3:
          case 4:
            var s = l.stateNode.containerInfo, b = Xc(e);
            Qc(
              e,
              b,
              s
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (O) {
        _e(e, e.return, O);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function _r(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        _r(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function nl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        br(e, t.alternate, t), t = t.sibling;
  }
  function Pl(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          zl(4, t, t.return), Pl(t);
          break;
        case 1:
          Qt(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && hr(
            t,
            t.return,
            l
          ), Pl(t);
          break;
        case 27:
          Hn(t.stateNode);
        case 26:
        case 5:
          Qt(t, t.return), Pl(t);
          break;
        case 22:
          t.memoizedState === null && Pl(t);
          break;
        case 30:
          Pl(t);
          break;
        default:
          Pl(t);
      }
      e = e.sibling;
    }
  }
  function ul(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ul(
            n,
            u,
            l
          ), An(4, u);
          break;
        case 1:
          if (ul(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (b) {
              _e(a, a.return, b);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var s = n.shared.hiddenCallbacks;
              if (s !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < s.length; n++)
                  ls(s[n], c);
            } catch (b) {
              _e(a, a.return, b);
            }
          }
          l && i & 64 && mr(u), _n(u, u.return);
          break;
        case 27:
          gr(u);
        case 26:
        case 5:
          ul(
            n,
            u,
            l
          ), l && a === null && i & 4 && yr(u), _n(u, u.return);
          break;
        case 12:
          ul(
            n,
            u,
            l
          );
          break;
        case 31:
          ul(
            n,
            u,
            l
          ), l && i & 4 && zr(n, u);
          break;
        case 13:
          ul(
            n,
            u,
            l
          ), l && i & 4 && Tr(n, u);
          break;
        case 22:
          u.memoizedState === null && ul(
            n,
            u,
            l
          ), _n(u, u.return);
          break;
        case 30:
          break;
        default:
          ul(
            n,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Vc(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && rn(l));
  }
  function Zc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && rn(e));
  }
  function Yt(e, t, l, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Or(
          e,
          t,
          l,
          a
        ), t = t.sibling;
  }
  function Or(e, t, l, a) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Yt(
          e,
          t,
          l,
          a
        ), n & 2048 && An(9, t);
        break;
      case 1:
        Yt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Yt(
          e,
          t,
          l,
          a
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && rn(e)));
        break;
      case 12:
        if (n & 2048) {
          Yt(
            e,
            t,
            l,
            a
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, i = u.id, c = u.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (s) {
            _e(t, t.return, s);
          }
        } else
          Yt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Yt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Yt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, i = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Yt(
          e,
          t,
          l,
          a
        ) : On(e, t) : u._visibility & 2 ? Yt(
          e,
          t,
          l,
          a
        ) : (u._visibility |= 2, Da(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && Vc(i, t);
        break;
      case 24:
        Yt(
          e,
          t,
          l,
          a
        ), n & 2048 && Zc(t.alternate, t);
        break;
      default:
        Yt(
          e,
          t,
          l,
          a
        );
    }
  }
  function Da(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, i = t, c = l, s = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Da(
            u,
            i,
            c,
            s,
            n
          ), An(8, i);
          break;
        case 23:
          break;
        case 22:
          var O = i.stateNode;
          i.memoizedState !== null ? O._visibility & 2 ? Da(
            u,
            i,
            c,
            s,
            n
          ) : On(
            u,
            i
          ) : (O._visibility |= 2, Da(
            u,
            i,
            c,
            s,
            n
          )), n && b & 2048 && Vc(
            i.alternate,
            i
          );
          break;
        case 24:
          Da(
            u,
            i,
            c,
            s,
            n
          ), n && b & 2048 && Zc(i.alternate, i);
          break;
        default:
          Da(
            u,
            i,
            c,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function On(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            On(l, a), n & 2048 && Vc(
              a.alternate,
              a
            );
            break;
          case 24:
            On(l, a), n & 2048 && Zc(a.alternate, a);
            break;
          default:
            On(l, a);
        }
        t = t.sibling;
      }
  }
  var xn = 8192;
  function Ua(e, t, l) {
    if (e.subtreeFlags & xn)
      for (e = e.child; e !== null; )
        xr(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function xr(e, t, l) {
    switch (e.tag) {
      case 26:
        Ua(
          e,
          t,
          l
        ), e.flags & xn && e.memoizedState !== null && qy(
          l,
          wt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Ua(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var a = wt;
        wt = Ju(e.stateNode.containerInfo), Ua(
          e,
          t,
          l
        ), wt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = xn, xn = 16777216, Ua(
          e,
          t,
          l
        ), xn = a) : Ua(
          e,
          t,
          l
        ));
        break;
      default:
        Ua(
          e,
          t,
          l
        );
    }
  }
  function Mr(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Mn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          $e = a, Cr(
            a,
            e
          );
        }
      Mr(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Nr(e), e = e.sibling;
  }
  function Nr(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Mn(e), e.flags & 2048 && zl(9, e, e.return);
        break;
      case 3:
        Mn(e);
        break;
      case 12:
        Mn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, qu(e)) : Mn(e);
        break;
      default:
        Mn(e);
    }
  }
  function qu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          $e = a, Cr(
            a,
            e
          );
        }
      Mr(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, t, t.return), qu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, qu(t));
          break;
        default:
          qu(t);
      }
      e = e.sibling;
    }
  }
  function Cr(e, t) {
    for (; $e !== null; ) {
      var l = $e;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          rn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, $e = a;
      else
        e: for (l = e; $e !== null; ) {
          a = $e;
          var n = a.sibling, u = a.return;
          if (Sr(a), a === l) {
            $e = null;
            break e;
          }
          if (n !== null) {
            n.return = u, $e = n;
            break e;
          }
          $e = u;
        }
    }
  }
  var $h = {
    getCacheForType: function(e) {
      var t = et(Le), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return et(Le).controller.signal;
    }
  }, Fh = typeof WeakMap == "function" ? WeakMap : Map, ze = 0, Ne = null, oe = null, de = 0, Ae = 0, zt = null, Tl = !1, Ra = !1, kc = !1, il = 0, Ye = 0, Al = 0, ea = 0, Kc = 0, Tt = 0, Ha = 0, Nn = null, mt = null, Jc = !1, Bu = 0, Dr = 0, wu = 1 / 0, Yu = null, _l = null, Ke = 0, Ol = null, qa = null, cl = 0, Wc = 0, $c = null, Ur = null, Cn = 0, Fc = null;
  function At() {
    return (ze & 2) !== 0 && de !== 0 ? de & -de : T.T !== null ? af() : Kf();
  }
  function Rr() {
    if (Tt === 0)
      if ((de & 536870912) === 0 || he) {
        var e = kn;
        kn <<= 1, (kn & 3932160) === 0 && (kn = 262144), Tt = e;
      } else Tt = 536870912;
    return e = St.current, e !== null && (e.flags |= 32), Tt;
  }
  function ht(e, t, l) {
    (e === Ne && (Ae === 2 || Ae === 9) || e.cancelPendingCommit !== null) && (Ba(e, 0), xl(
      e,
      de,
      Tt,
      !1
    )), $a(e, l), ((ze & 2) === 0 || e !== Ne) && (e === Ne && ((ze & 2) === 0 && (ea |= l), Ye === 4 && xl(
      e,
      de,
      Tt,
      !1
    )), Lt(e));
  }
  function Hr(e, t, l) {
    if ((ze & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Wa(e, t), n = a ? ey(e, t) : Pc(e, t, !0), u = a;
    do {
      if (n === 0) {
        Ra && !a && xl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !Ih(l)) {
          n = Pc(e, t, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = e.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            e: {
              var c = e;
              n = Nn;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ba(c, i).flags |= 256), i = Pc(
                c,
                i,
                !1
              ), i !== 2) {
                if (kc && !s) {
                  c.errorRecoveryDisabledLanes |= u, ea |= u, n = 4;
                  break e;
                }
                u = mt, mt = n, u !== null && (mt === null ? mt = u : mt.push.apply(
                  mt,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ba(e, 0), xl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = n, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              xl(
                a,
                t,
                Tt,
                !Tl
              );
              break e;
            case 2:
              mt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Bu + 300 - yt(), 10 < n)) {
            if (xl(
              a,
              t,
              Tt,
              !Tl
            ), Jn(a, 0, !0) !== 0) break e;
            cl = t, a.timeoutHandle = rd(
              qr.bind(
                null,
                a,
                l,
                mt,
                Yu,
                Jc,
                t,
                Tt,
                ea,
                Ha,
                Tl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          qr(
            a,
            l,
            mt,
            Yu,
            Jc,
            t,
            Tt,
            ea,
            Ha,
            Tl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Lt(e);
  }
  function qr(e, t, l, a, n, u, i, c, s, b, O, N, E, z) {
    if (e.timeoutHandle = -1, N = t.subtreeFlags, N & 8192 || (N & 16785408) === 16785408) {
      N = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: kt
      }, xr(
        t,
        u,
        N
      );
      var Z = (u & 62914560) === u ? Bu - yt() : (u & 4194048) === u ? Dr - yt() : 0;
      if (Z = By(
        N,
        Z
      ), Z !== null) {
        cl = u, e.cancelPendingCommit = Z(
          Lr.bind(
            null,
            e,
            t,
            u,
            l,
            a,
            n,
            i,
            c,
            s,
            O,
            N,
            null,
            E,
            z
          )
        ), xl(e, u, i, !b);
        return;
      }
    }
    Lr(
      e,
      t,
      u,
      l,
      a,
      n,
      i,
      c,
      s
    );
  }
  function Ih(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!pt(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function xl(e, t, l, a) {
    t &= ~Kc, t &= ~ea, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - gt(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Vf(e, l, t);
  }
  function ju() {
    return (ze & 6) === 0 ? (Dn(0), !1) : !0;
  }
  function Ic() {
    if (oe !== null) {
      if (Ae === 0)
        var e = oe.return;
      else
        e = oe, $t = Zl = null, hc(e), Oa = null, mn = 0, e = oe;
      for (; e !== null; )
        dr(e.alternate, e), e = e.return;
      oe = null;
    }
  }
  function Ba(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, py(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), cl = 0, Ic(), Ne = e, oe = l = Jt(e.current, null), de = t, Ae = 0, zt = null, Tl = !1, Ra = Wa(e, t), kc = !1, Ha = Tt = Kc = ea = Al = Ye = 0, mt = Nn = null, Jc = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - gt(a), u = 1 << n;
        t |= e[n], a &= ~u;
      }
    return il = t, iu(), l;
  }
  function Br(e, t) {
    ie = null, T.H = En, t === _a || t === hu ? (t = Io(), Ae = 3) : t === lc ? (t = Io(), Ae = 4) : Ae = t === Cc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, zt = t, oe === null && (Ye = 1, Mu(
      e,
      Nt(t, e.current)
    ));
  }
  function wr() {
    var e = St.current;
    return e === null ? !0 : (de & 4194048) === de ? Rt === null : (de & 62914560) === de || (de & 536870912) !== 0 ? e === Rt : !1;
  }
  function Yr() {
    var e = T.H;
    return T.H = En, e === null ? En : e;
  }
  function jr() {
    var e = T.A;
    return T.A = $h, e;
  }
  function Gu() {
    Ye = 4, Tl || (de & 4194048) !== de && St.current !== null || (Ra = !0), (Al & 134217727) === 0 && (ea & 134217727) === 0 || Ne === null || xl(
      Ne,
      de,
      Tt,
      !1
    );
  }
  function Pc(e, t, l) {
    var a = ze;
    ze |= 2;
    var n = Yr(), u = jr();
    (Ne !== e || de !== t) && (Yu = null, Ba(e, t)), t = !1;
    var i = Ye;
    e: do
      try {
        if (Ae !== 0 && oe !== null) {
          var c = oe, s = zt;
          switch (Ae) {
            case 8:
              Ic(), i = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var b = Ae;
              if (Ae = 0, zt = null, wa(e, c, s, b), l && Ra) {
                i = 0;
                break e;
              }
              break;
            default:
              b = Ae, Ae = 0, zt = null, wa(e, c, s, b);
          }
        }
        Ph(), i = Ye;
        break;
      } catch (O) {
        Br(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, $t = Zl = null, ze = a, T.H = n, T.A = u, oe === null && (Ne = null, de = 0, iu()), i;
  }
  function Ph() {
    for (; oe !== null; ) Gr(oe);
  }
  function ey(e, t) {
    var l = ze;
    ze |= 2;
    var a = Yr(), n = jr();
    Ne !== e || de !== t ? (Yu = null, wu = yt() + 500, Ba(e, t)) : Ra = Wa(
      e,
      t
    );
    e: do
      try {
        if (Ae !== 0 && oe !== null) {
          t = oe;
          var u = zt;
          t: switch (Ae) {
            case 1:
              Ae = 0, zt = null, wa(e, t, u, 1);
              break;
            case 2:
            case 9:
              if ($o(u)) {
                Ae = 0, zt = null, Xr(t);
                break;
              }
              t = function() {
                Ae !== 2 && Ae !== 9 || Ne !== e || (Ae = 7), Lt(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ae = 7;
              break e;
            case 4:
              Ae = 5;
              break e;
            case 7:
              $o(u) ? (Ae = 0, zt = null, Xr(t)) : (Ae = 0, zt = null, wa(e, t, u, 7));
              break;
            case 5:
              var i = null;
              switch (oe.tag) {
                case 26:
                  i = oe.memoizedState;
                case 5:
                case 27:
                  var c = oe;
                  if (i ? Od(i) : c.stateNode.complete) {
                    Ae = 0, zt = null;
                    var s = c.sibling;
                    if (s !== null) oe = s;
                    else {
                      var b = c.return;
                      b !== null ? (oe = b, Xu(b)) : oe = null;
                    }
                    break t;
                  }
              }
              Ae = 0, zt = null, wa(e, t, u, 5);
              break;
            case 6:
              Ae = 0, zt = null, wa(e, t, u, 6);
              break;
            case 8:
              Ic(), Ye = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        ty();
        break;
      } catch (O) {
        Br(e, O);
      }
    while (!0);
    return $t = Zl = null, T.H = a, T.A = n, ze = l, oe !== null ? 0 : (Ne = null, de = 0, iu(), Ye);
  }
  function ty() {
    for (; oe !== null && !Am(); )
      Gr(oe);
  }
  function Gr(e) {
    var t = sr(e.alternate, e, il);
    e.memoizedProps = e.pendingProps, t === null ? Xu(e) : oe = t;
  }
  function Xr(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = nr(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          de
        );
        break;
      case 11:
        t = nr(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          de
        );
        break;
      case 5:
        hc(t);
      default:
        dr(l, t), t = oe = jo(t, il), t = sr(l, t, il);
    }
    e.memoizedProps = e.pendingProps, t === null ? Xu(e) : oe = t;
  }
  function wa(e, t, l, a) {
    $t = Zl = null, hc(t), Oa = null, mn = 0;
    var n = t.return;
    try {
      if (Lh(
        e,
        n,
        t,
        l,
        de
      )) {
        Ye = 1, Mu(
          e,
          Nt(l, e.current)
        ), oe = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw oe = n, u;
      Ye = 1, Mu(
        e,
        Nt(l, e.current)
      ), oe = null;
      return;
    }
    t.flags & 32768 ? (he || a === 1 ? e = !0 : Ra || (de & 536870912) !== 0 ? e = !1 : (Tl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = St.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Qr(t, e)) : Xu(t);
  }
  function Xu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Qr(
          t,
          Tl
        );
        return;
      }
      e = t.return;
      var l = kh(
        t.alternate,
        t,
        il
      );
      if (l !== null) {
        oe = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        oe = t;
        return;
      }
      oe = t = e;
    } while (t !== null);
    Ye === 0 && (Ye = 5);
  }
  function Qr(e, t) {
    do {
      var l = Kh(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, oe = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        oe = e;
        return;
      }
      oe = e = l;
    } while (e !== null);
    Ye = 6, oe = null;
  }
  function Lr(e, t, l, a, n, u, i, c, s) {
    e.cancelPendingCommit = null;
    do
      Qu();
    while (Ke !== 0);
    if ((ze & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= Xi, Hm(
        e,
        l,
        u,
        i,
        c,
        s
      ), e === Ne && (oe = Ne = null, de = 0), qa = t, Ol = e, cl = l, Wc = u, $c = n, Ur = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, uy(Vn, function() {
        return Jr(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = T.T, T.T = null, n = B.p, B.p = 2, i = ze, ze |= 4;
        try {
          Jh(e, t, l);
        } finally {
          ze = i, B.p = n, T.T = a;
        }
      }
      Ke = 1, Vr(), Zr(), kr();
    }
  }
  function Vr() {
    if (Ke === 1) {
      Ke = 0;
      var e = Ol, t = qa, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = T.T, T.T = null;
        var a = B.p;
        B.p = 2;
        var n = ze;
        ze |= 4;
        try {
          Ar(t, e);
          var u = df, i = Co(e.containerInfo), c = u.focusedElem, s = u.selectionRange;
          if (i !== c && c && c.ownerDocument && No(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && Bi(c)) {
              var b = s.start, O = s.end;
              if (O === void 0 && (O = b), "selectionStart" in c)
                c.selectionStart = b, c.selectionEnd = Math.min(
                  O,
                  c.value.length
                );
              else {
                var N = c.ownerDocument || document, E = N && N.defaultView || window;
                if (E.getSelection) {
                  var z = E.getSelection(), Z = c.textContent.length, te = Math.min(s.start, Z), Me = s.end === void 0 ? te : Math.min(s.end, Z);
                  !z.extend && te > Me && (i = Me, Me = te, te = i);
                  var v = Mo(
                    c,
                    te
                  ), d = Mo(
                    c,
                    Me
                  );
                  if (v && d && (z.rangeCount !== 1 || z.anchorNode !== v.node || z.anchorOffset !== v.offset || z.focusNode !== d.node || z.focusOffset !== d.offset)) {
                    var p = N.createRange();
                    p.setStart(v.node, v.offset), z.removeAllRanges(), te > Me ? (z.addRange(p), z.extend(d.node, d.offset)) : (p.setEnd(d.node, d.offset), z.addRange(p));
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
              var M = N[c];
              M.element.scrollLeft = M.left, M.element.scrollTop = M.top;
            }
          }
          ei = !!rf, df = rf = null;
        } finally {
          ze = n, B.p = a, T.T = l;
        }
      }
      e.current = t, Ke = 2;
    }
  }
  function Zr() {
    if (Ke === 2) {
      Ke = 0;
      var e = Ol, t = qa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = T.T, T.T = null;
        var a = B.p;
        B.p = 2;
        var n = ze;
        ze |= 4;
        try {
          br(e, t.alternate, t);
        } finally {
          ze = n, B.p = a, T.T = l;
        }
      }
      Ke = 3;
    }
  }
  function kr() {
    if (Ke === 4 || Ke === 3) {
      Ke = 0, _m();
      var e = Ol, t = qa, l = cl, a = Ur;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ke = 5 : (Ke = 0, qa = Ol = null, Kr(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (_l = null), gi(l), t = t.stateNode, vt && typeof vt.onCommitFiberRoot == "function")
        try {
          vt.onCommitFiberRoot(
            Ja,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = T.T, n = B.p, B.p = 2, T.T = null;
        try {
          for (var u = e.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          T.T = t, B.p = n;
        }
      }
      (cl & 3) !== 0 && Qu(), Lt(e), n = e.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? e === Fc ? Cn++ : (Cn = 0, Fc = e) : Cn = 0, Dn(0);
    }
  }
  function Kr(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, rn(t)));
  }
  function Qu() {
    return Vr(), Zr(), kr(), Jr();
  }
  function Jr() {
    if (Ke !== 5) return !1;
    var e = Ol, t = Wc;
    Wc = 0;
    var l = gi(cl), a = T.T, n = B.p;
    try {
      B.p = 32 > l ? 32 : l, T.T = null, l = $c, $c = null;
      var u = Ol, i = cl;
      if (Ke = 0, qa = Ol = null, cl = 0, (ze & 6) !== 0) throw Error(o(331));
      var c = ze;
      if (ze |= 4, Nr(u.current), Or(
        u,
        u.current,
        i,
        l
      ), ze = c, Dn(0, !1), vt && typeof vt.onPostCommitFiberRoot == "function")
        try {
          vt.onPostCommitFiberRoot(Ja, u);
        } catch {
        }
      return !0;
    } finally {
      B.p = n, T.T = a, Kr(e, t);
    }
  }
  function Wr(e, t, l) {
    t = Nt(l, t), t = Nc(e.stateNode, t, 2), e = bl(e, t, 2), e !== null && ($a(e, 2), Lt(e));
  }
  function _e(e, t, l) {
    if (e.tag === 3)
      Wr(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Wr(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (_l === null || !_l.has(a))) {
            e = Nt(l, e), l = $s(2), a = bl(t, l, 2), a !== null && (Fs(
              l,
              a,
              t,
              e
            ), $a(a, 2), Lt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function ef(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Fh();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (kc = !0, n.add(l), e = ly.bind(null, e, t, l), t.then(e, e));
  }
  function ly(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ne === e && (de & l) === l && (Ye === 4 || Ye === 3 && (de & 62914560) === de && 300 > yt() - Bu ? (ze & 2) === 0 && Ba(e, 0) : Kc |= l, Ha === de && (Ha = 0)), Lt(e);
  }
  function $r(e, t) {
    t === 0 && (t = Lf()), e = Ql(e, t), e !== null && ($a(e, t), Lt(e));
  }
  function ay(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), $r(e, l);
  }
  function ny(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), $r(e, l);
  }
  function uy(e, t) {
    return mi(e, t);
  }
  var Lu = null, Ya = null, tf = !1, Vu = !1, lf = !1, Ml = 0;
  function Lt(e) {
    e !== Ya && e.next === null && (Ya === null ? Lu = Ya = e : Ya = Ya.next = e), Vu = !0, tf || (tf = !0, cy());
  }
  function Dn(e, t) {
    if (!lf && Vu) {
      lf = !0;
      do
        for (var l = !1, a = Lu; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - gt(42 | e) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, ed(a, u));
          } else
            u = de, u = Jn(
              a,
              a === Ne ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Wa(a, u) || (l = !0, ed(a, u));
          a = a.next;
        }
      while (l);
      lf = !1;
    }
  }
  function iy() {
    Fr();
  }
  function Fr() {
    Vu = tf = !1;
    var e = 0;
    Ml !== 0 && gy() && (e = Ml);
    for (var t = yt(), l = null, a = Lu; a !== null; ) {
      var n = a.next, u = Ir(a, t);
      u === 0 ? (a.next = null, l === null ? Lu = n : l.next = n, n === null && (Ya = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (Vu = !0)), a = n;
    }
    Ke !== 0 && Ke !== 5 || Dn(e), Ml !== 0 && (Ml = 0);
  }
  function Ir(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - gt(u), c = 1 << i, s = n[i];
      s === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Rm(c, t)) : s <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = Ne, l = de, l = Jn(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ae === 2 || Ae === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && hi(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Wa(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && hi(a), gi(l)) {
        case 2:
        case 8:
          l = Xf;
          break;
        case 32:
          l = Vn;
          break;
        case 268435456:
          l = Qf;
          break;
        default:
          l = Vn;
      }
      return a = Pr.bind(null, e), l = mi(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && hi(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Pr(e, t) {
    if (Ke !== 0 && Ke !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Qu() && e.callbackNode !== l)
      return null;
    var a = de;
    return a = Jn(
      e,
      e === Ne ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Hr(e, a, t), Ir(e, yt()), e.callbackNode != null && e.callbackNode === l ? Pr.bind(null, e) : null);
  }
  function ed(e, t) {
    if (Qu()) return null;
    Hr(e, t, !0);
  }
  function cy() {
    by(function() {
      (ze & 6) !== 0 ? mi(
        Gf,
        iy
      ) : Fr();
    });
  }
  function af() {
    if (Ml === 0) {
      var e = Ta;
      e === 0 && (e = Zn, Zn <<= 1, (Zn & 261888) === 0 && (Zn = 256)), Ml = e;
    }
    return Ml;
  }
  function td(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : In("" + e);
  }
  function ld(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function fy(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = td(
        (n[ft] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ft] || null) ? td(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
      var c = new lu(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ml !== 0) {
                  var s = i ? ld(n, i) : new FormData(n);
                  Tc(
                    l,
                    {
                      pending: !0,
                      data: s,
                      method: n.method,
                      action: u
                    },
                    null,
                    s
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), s = i ? ld(n, i) : new FormData(n), Tc(
                  l,
                  {
                    pending: !0,
                    data: s,
                    method: n.method,
                    action: u
                  },
                  u,
                  s
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var nf = 0; nf < Gi.length; nf++) {
    var uf = Gi[nf], oy = uf.toLowerCase(), sy = uf[0].toUpperCase() + uf.slice(1);
    Bt(
      oy,
      "on" + sy
    );
  }
  Bt(Ro, "onAnimationEnd"), Bt(Ho, "onAnimationIteration"), Bt(qo, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(Oh, "onTransitionRun"), Bt(xh, "onTransitionStart"), Bt(Mh, "onTransitionCancel"), Bt(Bo, "onTransitionEnd"), oa("onMouseEnter", ["mouseout", "mouseover"]), oa("onMouseLeave", ["mouseout", "mouseover"]), oa("onPointerEnter", ["pointerout", "pointerover"]), oa("onPointerLeave", ["pointerout", "pointerover"]), Yl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Yl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Yl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Yl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Yl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Yl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Un = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ry = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Un)
  );
  function ad(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, b = c.currentTarget;
            if (c = c.listener, s !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = b;
            try {
              u(n);
            } catch (O) {
              uu(O);
            }
            n.currentTarget = null, u = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, b = c.currentTarget, c = c.listener, s !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = b;
            try {
              u(n);
            } catch (O) {
              uu(O);
            }
            n.currentTarget = null, u = s;
          }
      }
    }
  }
  function se(e, t) {
    var l = t[pi];
    l === void 0 && (l = t[pi] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (nd(t, e, 2, !1), l.add(a));
  }
  function cf(e, t, l) {
    var a = 0;
    t && (a |= 4), nd(
      l,
      e,
      a,
      t
    );
  }
  var Zu = "_reactListening" + Math.random().toString(36).slice(2);
  function ff(e) {
    if (!e[Zu]) {
      e[Zu] = !0, $f.forEach(function(l) {
        l !== "selectionchange" && (ry.has(l) || cf(l, !1, e), cf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Zu] || (t[Zu] = !0, cf("selectionchange", !1, t));
    }
  }
  function nd(e, t, l, a) {
    switch (Rd(t)) {
      case 2:
        var n = jy;
        break;
      case 8:
        n = Gy;
        break;
      default:
        n = Tf;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !xi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function of(e, t, l, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = ia(c), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = u = i;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    fo(function() {
      var b = u, O = _i(l), N = [];
      e: {
        var E = wo.get(e);
        if (E !== void 0) {
          var z = lu, Z = e;
          switch (e) {
            case "keypress":
              if (eu(l) === 0) break e;
            case "keydown":
            case "keyup":
              z = nh;
              break;
            case "focusin":
              Z = "focus", z = Di;
              break;
            case "focusout":
              Z = "blur", z = Di;
              break;
            case "beforeblur":
            case "afterblur":
              z = Di;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = ro;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = km;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = ch;
              break;
            case Ro:
            case Ho:
            case qo:
              z = Wm;
              break;
            case Bo:
              z = oh;
              break;
            case "scroll":
            case "scrollend":
              z = Vm;
              break;
            case "wheel":
              z = rh;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = Fm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = ho;
              break;
            case "toggle":
            case "beforetoggle":
              z = mh;
          }
          var te = (t & 4) !== 0, Me = !te && (e === "scroll" || e === "scrollend"), v = te ? E !== null ? E + "Capture" : null : E;
          te = [];
          for (var d = b, p; d !== null; ) {
            var M = d;
            if (p = M.stateNode, M = M.tag, M !== 5 && M !== 26 && M !== 27 || p === null || v === null || (M = Pa(d, v), M != null && te.push(
              Rn(d, M, p)
            )), Me) break;
            d = d.return;
          }
          0 < te.length && (E = new z(
            E,
            Z,
            null,
            l,
            O
          ), N.push({ event: E, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (E = e === "mouseover" || e === "pointerover", z = e === "mouseout" || e === "pointerout", E && l !== Ai && (Z = l.relatedTarget || l.fromElement) && (ia(Z) || Z[ua]))
            break e;
          if ((z || E) && (E = O.window === O ? O : (E = O.ownerDocument) ? E.defaultView || E.parentWindow : window, z ? (Z = l.relatedTarget || l.toElement, z = b, Z = Z ? ia(Z) : null, Z !== null && (Me = C(Z), te = Z.tag, Z !== Me || te !== 5 && te !== 27 && te !== 6) && (Z = null)) : (z = null, Z = b), z !== Z)) {
            if (te = ro, M = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (te = ho, M = "onPointerLeave", v = "onPointerEnter", d = "pointer"), Me = z == null ? E : Ia(z), p = Z == null ? E : Ia(Z), E = new te(
              M,
              d + "leave",
              z,
              l,
              O
            ), E.target = Me, E.relatedTarget = p, M = null, ia(O) === b && (te = new te(
              v,
              d + "enter",
              Z,
              l,
              O
            ), te.target = p, te.relatedTarget = Me, M = te), Me = M, z && Z)
              t: {
                for (te = dy, v = z, d = Z, p = 0, M = v; M; M = te(M))
                  p++;
                M = 0;
                for (var I = d; I; I = te(I))
                  M++;
                for (; 0 < p - M; )
                  v = te(v), p--;
                for (; 0 < M - p; )
                  d = te(d), M--;
                for (; p--; ) {
                  if (v === d || d !== null && v === d.alternate) {
                    te = v;
                    break t;
                  }
                  v = te(v), d = te(d);
                }
                te = null;
              }
            else te = null;
            z !== null && ud(
              N,
              E,
              z,
              te,
              !1
            ), Z !== null && Me !== null && ud(
              N,
              Me,
              Z,
              te,
              !0
            );
          }
        }
        e: {
          if (E = b ? Ia(b) : window, z = E.nodeName && E.nodeName.toLowerCase(), z === "select" || z === "input" && E.type === "file")
            var be = zo;
          else if (So(E))
            if (To)
              be = Th;
            else {
              be = Eh;
              var J = Sh;
            }
          else
            z = E.nodeName, !z || z.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? b && Ti(b.elementType) && (be = zo) : be = zh;
          if (be && (be = be(e, b))) {
            Eo(
              N,
              be,
              l,
              O
            );
            break e;
          }
          J && J(e, E, b), e === "focusout" && b && E.type === "number" && b.memoizedProps.value != null && zi(E, "number", E.value);
        }
        switch (J = b ? Ia(b) : window, e) {
          case "focusin":
            (So(J) || J.contentEditable === "true") && (ya = J, wi = b, fn = null);
            break;
          case "focusout":
            fn = wi = ya = null;
            break;
          case "mousedown":
            Yi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Yi = !1, Do(N, l, O);
            break;
          case "selectionchange":
            if (_h) break;
          case "keydown":
          case "keyup":
            Do(N, l, O);
        }
        var ce;
        if (Ri)
          e: {
            switch (e) {
              case "compositionstart":
                var me = "onCompositionStart";
                break e;
              case "compositionend":
                me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                me = "onCompositionUpdate";
                break e;
            }
            me = void 0;
          }
        else
          ha ? po(e, l) && (me = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (me = "onCompositionStart");
        me && (yo && l.locale !== "ko" && (ha || me !== "onCompositionStart" ? me === "onCompositionEnd" && ha && (ce = oo()) : (dl = O, Mi = "value" in dl ? dl.value : dl.textContent, ha = !0)), J = ku(b, me), 0 < J.length && (me = new mo(
          me,
          e,
          null,
          l,
          O
        ), N.push({ event: me, listeners: J }), ce ? me.data = ce : (ce = bo(l), ce !== null && (me.data = ce)))), (ce = yh ? vh(e, l) : gh(e, l)) && (me = ku(b, "onBeforeInput"), 0 < me.length && (J = new mo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), N.push({
          event: J,
          listeners: me
        }), J.data = ce)), fy(
          N,
          e,
          b,
          l,
          O
        );
      }
      ad(N, t);
    });
  }
  function Rn(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function ku(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Pa(e, l), n != null && a.unshift(
        Rn(e, n, u)
      ), n = Pa(e, t), n != null && a.push(
        Rn(e, n, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function dy(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ud(e, t, l, a, n) {
    for (var u = t._reactName, i = []; l !== null && l !== a; ) {
      var c = l, s = c.alternate, b = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || b === null || (s = b, n ? (b = Pa(l, u), b != null && i.unshift(
        Rn(l, b, s)
      )) : n || (b = Pa(l, u), b != null && i.push(
        Rn(l, b, s)
      ))), l = l.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var my = /\r\n?/g, hy = /\u0000|\uFFFD/g;
  function id(e) {
    return (typeof e == "string" ? e : "" + e).replace(my, `
`).replace(hy, "");
  }
  function cd(e, t) {
    return t = id(t), id(e) === t;
  }
  function xe(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || ra(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && ra(e, "" + a);
        break;
      case "className":
        $n(e, "class", a);
        break;
      case "tabIndex":
        $n(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        $n(e, l, a);
        break;
      case "style":
        io(e, a, u);
        break;
      case "data":
        if (t !== "object") {
          $n(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = In("" + a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (t !== "input" && xe(e, t, "name", n.name, n, null), xe(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), xe(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), xe(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (xe(e, t, "encType", n.encType, n, null), xe(e, t, "method", n.method, n, null), xe(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = In("" + a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = kt);
        break;
      case "onScroll":
        a != null && se("scroll", e);
        break;
      case "onScrollEnd":
        a != null && se("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        l = In("" + a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "" + a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        se("beforetoggle", e), se("toggle", e), Wn(e, "popover", a);
        break;
      case "xlinkActuate":
        Zt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Zt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Zt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Zt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Zt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Zt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Zt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Zt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Zt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Wn(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Qm.get(l) || l, Wn(e, l, a));
    }
  }
  function sf(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        io(e, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? ra(e, a) : (typeof a == "number" || typeof a == "bigint") && ra(e, "" + a);
        break;
      case "onScroll":
        a != null && se("scroll", e);
        break;
      case "onScrollEnd":
        a != null && se("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = kt);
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
        if (!Ff.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), t = l.slice(2, n ? l.length - 7 : void 0), u = e[ft] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, n);
              break e;
            }
            l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Wn(e, l, a);
          }
    }
  }
  function lt(e, t, l) {
    switch (t) {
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
        se("error", e), se("load", e);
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
                  throw Error(o(137, t));
                default:
                  xe(e, t, u, i, l, null);
              }
          }
        n && xe(e, t, "srcSet", l.srcSet, l, null), a && xe(e, t, "src", l.src, l, null);
        return;
      case "input":
        se("invalid", e);
        var c = u = i = n = null, s = null, b = null;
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
                  s = O;
                  break;
                case "defaultChecked":
                  b = O;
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
                    throw Error(o(137, t));
                  break;
                default:
                  xe(e, t, a, O, l, null);
              }
          }
        lo(
          e,
          u,
          c,
          s,
          b,
          i,
          n,
          !1
        );
        return;
      case "select":
        se("invalid", e), a = i = u = null;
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
                xe(e, t, n, c, l, null);
            }
        t = u, l = i, e.multiple = !!a, t != null ? sa(e, !!a, t, !1) : l != null && sa(e, !!a, l, !0);
        return;
      case "textarea":
        se("invalid", e), u = n = a = null;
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
                xe(e, t, i, c, l, null);
            }
        no(e, a, n, u);
        return;
      case "option":
        for (s in l)
          l.hasOwnProperty(s) && (a = l[s], a != null) && (s === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : xe(e, t, s, a, l, null));
        return;
      case "dialog":
        se("beforetoggle", e), se("toggle", e), se("cancel", e), se("close", e);
        break;
      case "iframe":
      case "object":
        se("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Un.length; a++)
          se(Un[a], e);
        break;
      case "image":
        se("error", e), se("load", e);
        break;
      case "details":
        se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        se("error", e), se("load", e);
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
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                xe(e, t, b, a, l, null);
            }
        return;
      default:
        if (Ti(t)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && sf(
              e,
              t,
              O,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && xe(e, t, c, a, l, null));
  }
  function yy(e, t, l, a) {
    switch (t) {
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
        var n = null, u = null, i = null, c = null, s = null, b = null, O = null;
        for (z in l) {
          var N = l[z];
          if (l.hasOwnProperty(z) && N != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = N;
              default:
                a.hasOwnProperty(z) || xe(e, t, z, null, a, N);
            }
        }
        for (var E in a) {
          var z = a[E];
          if (N = l[E], a.hasOwnProperty(E) && (z != null || N != null))
            switch (E) {
              case "type":
                u = z;
                break;
              case "name":
                n = z;
                break;
              case "checked":
                b = z;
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
                  throw Error(o(137, t));
                break;
              default:
                z !== N && xe(
                  e,
                  t,
                  E,
                  z,
                  a,
                  N
                );
            }
        }
        Ei(
          e,
          i,
          c,
          s,
          b,
          O,
          u,
          n
        );
        return;
      case "select":
        z = i = c = E = null;
        for (u in l)
          if (s = l[u], l.hasOwnProperty(u) && s != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                z = s;
              default:
                a.hasOwnProperty(u) || xe(
                  e,
                  t,
                  u,
                  null,
                  a,
                  s
                );
            }
        for (n in a)
          if (u = a[n], s = l[n], a.hasOwnProperty(n) && (u != null || s != null))
            switch (n) {
              case "value":
                E = u;
                break;
              case "defaultValue":
                c = u;
                break;
              case "multiple":
                i = u;
              default:
                u !== s && xe(
                  e,
                  t,
                  n,
                  u,
                  a,
                  s
                );
            }
        t = c, l = i, a = z, E != null ? sa(e, !!l, E, !1) : !!a != !!l && (t != null ? sa(e, !!l, t, !0) : sa(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        z = E = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                xe(e, t, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                E = n;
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
                n !== u && xe(e, t, i, n, a, u);
            }
        ao(e, E, z);
        return;
      case "option":
        for (var Z in l)
          E = l[Z], l.hasOwnProperty(Z) && E != null && !a.hasOwnProperty(Z) && (Z === "selected" ? e.selected = !1 : xe(
            e,
            t,
            Z,
            null,
            a,
            E
          ));
        for (s in a)
          E = a[s], z = l[s], a.hasOwnProperty(s) && E !== z && (E != null || z != null) && (s === "selected" ? e.selected = E && typeof E != "function" && typeof E != "symbol" : xe(
            e,
            t,
            s,
            E,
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
        for (var te in l)
          E = l[te], l.hasOwnProperty(te) && E != null && !a.hasOwnProperty(te) && xe(e, t, te, null, a, E);
        for (b in a)
          if (E = a[b], z = l[b], a.hasOwnProperty(b) && E !== z && (E != null || z != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, t));
                break;
              default:
                xe(
                  e,
                  t,
                  b,
                  E,
                  a,
                  z
                );
            }
        return;
      default:
        if (Ti(t)) {
          for (var Me in l)
            E = l[Me], l.hasOwnProperty(Me) && E !== void 0 && !a.hasOwnProperty(Me) && sf(
              e,
              t,
              Me,
              void 0,
              a,
              E
            );
          for (O in a)
            E = a[O], z = l[O], !a.hasOwnProperty(O) || E === z || E === void 0 && z === void 0 || sf(
              e,
              t,
              O,
              E,
              a,
              z
            );
          return;
        }
    }
    for (var v in l)
      E = l[v], l.hasOwnProperty(v) && E != null && !a.hasOwnProperty(v) && xe(e, t, v, null, a, E);
    for (N in a)
      E = a[N], z = l[N], !a.hasOwnProperty(N) || E === z || E == null && z == null || xe(e, t, N, E, a, z);
  }
  function fd(e) {
    switch (e) {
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
  function vy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && fd(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var s = l[a], b = s.startTime;
            if (b > c) break;
            var O = s.transferSize, N = s.initiatorType;
            O && fd(N) && (s = s.responseEnd, i += O * (s < c ? 1 : (c - b) / (s - b)));
          }
          if (--a, t += 8 * (u + i) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var rf = null, df = null;
  function Ku(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function od(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function sd(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function mf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var hf = null;
  function gy() {
    var e = window.event;
    return e && e.type === "popstate" ? e === hf ? !1 : (hf = e, !0) : (hf = null, !1);
  }
  var rd = typeof setTimeout == "function" ? setTimeout : void 0, py = typeof clearTimeout == "function" ? clearTimeout : void 0, dd = typeof Promise == "function" ? Promise : void 0, by = typeof queueMicrotask == "function" ? queueMicrotask : typeof dd < "u" ? function(e) {
    return dd.resolve(null).then(e).catch(Sy);
  } : rd;
  function Sy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Nl(e) {
    return e === "head";
  }
  function md(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Qa(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Hn(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, Hn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[Fa] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Hn(e.ownerDocument.body);
      l = n;
    } while (l);
    Qa(t);
  }
  function hd(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function yf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          yf(l), bi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function Ey(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Fa])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Ht(e.nextSibling), e === null) break;
    }
    return null;
  }
  function zy(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Ht(e.nextSibling), e === null)) return null;
    return e;
  }
  function yd(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ht(e.nextSibling), e === null)) return null;
    return e;
  }
  function vf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function gf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Ty(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Ht(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var pf = null;
  function vd(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Ht(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function gd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function pd(e, t, l) {
    switch (t = Ku(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function Hn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    bi(e);
  }
  var qt = /* @__PURE__ */ new Map(), bd = /* @__PURE__ */ new Set();
  function Ju(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var fl = B.d;
  B.d = {
    f: Ay,
    r: _y,
    D: Oy,
    C: xy,
    L: My,
    m: Ny,
    X: Dy,
    S: Cy,
    M: Uy
  };
  function Ay() {
    var e = fl.f(), t = ju();
    return e || t;
  }
  function _y(e) {
    var t = ca(e);
    t !== null && t.tag === 5 && t.type === "form" ? Bs(t) : fl.r(e);
  }
  var ja = typeof document > "u" ? null : document;
  function Sd(e, t, l) {
    var a = ja;
    if (a && typeof t == "string" && t) {
      var n = xt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), bd.has(n) || (bd.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), lt(t, "link", e), We(t), a.head.appendChild(t)));
    }
  }
  function Oy(e) {
    fl.D(e), Sd("dns-prefetch", e, null);
  }
  function xy(e, t) {
    fl.C(e, t), Sd("preconnect", e, t);
  }
  function My(e, t, l) {
    fl.L(e, t, l);
    var a = ja;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + xt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + xt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + xt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + xt(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = Ga(e);
          break;
        case "script":
          u = Xa(e);
      }
      qt.has(u) || (e = w(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), qt.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(qn(u)) || t === "script" && a.querySelector(Bn(u)) || (t = a.createElement("link"), lt(t, "link", e), We(t), a.head.appendChild(t)));
    }
  }
  function Ny(e, t) {
    fl.m(e, t);
    var l = ja;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + xt(a) + '"][href="' + xt(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Xa(e);
      }
      if (!qt.has(u) && (e = w({ rel: "modulepreload", href: e }, t), qt.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Bn(u)))
              return;
        }
        a = l.createElement("link"), lt(a, "link", e), We(a), l.head.appendChild(a);
      }
    }
  }
  function Cy(e, t, l) {
    fl.S(e, t, l);
    var a = ja;
    if (a && e) {
      var n = fa(a).hoistableStyles, u = Ga(e);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          qn(u)
        ))
          c.loading = 5;
        else {
          e = w(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = qt.get(u)) && bf(e, l);
          var s = i = a.createElement("link");
          We(s), lt(s, "link", e), s._p = new Promise(function(b, O) {
            s.onload = b, s.onerror = O;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Wu(i, t, a);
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
  function Dy(e, t) {
    fl.X(e, t);
    var l = ja;
    if (l && e) {
      var a = fa(l).hoistableScripts, n = Xa(e), u = a.get(n);
      u || (u = l.querySelector(Bn(n)), u || (e = w({ src: e, async: !0 }, t), (t = qt.get(n)) && Sf(e, t), u = l.createElement("script"), We(u), lt(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Uy(e, t) {
    fl.M(e, t);
    var l = ja;
    if (l && e) {
      var a = fa(l).hoistableScripts, n = Xa(e), u = a.get(n);
      u || (u = l.querySelector(Bn(n)), u || (e = w({ src: e, async: !0, type: "module" }, t), (t = qt.get(n)) && Sf(e, t), u = l.createElement("script"), We(u), lt(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ed(e, t, l, a) {
    var n = (n = H.current) ? Ju(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = Ga(l.href), l = fa(
          n
        ).hoistableStyles, a = l.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Ga(l.href);
          var u = fa(
            n
          ).hoistableStyles, i = u.get(e);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, i), (u = n.querySelector(
            qn(e)
          )) && !u._p && (i.instance = u, i.state.loading = 5), qt.has(e) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, qt.set(e, l), u || Ry(
            n,
            e,
            l,
            i.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Xa(l), l = fa(
          n
        ).hoistableScripts, a = l.get(t), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function Ga(e) {
    return 'href="' + xt(e) + '"';
  }
  function qn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function zd(e) {
    return w({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ry(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), lt(t, "link", l), We(t), e.head.appendChild(t));
  }
  function Xa(e) {
    return '[src="' + xt(e) + '"]';
  }
  function Bn(e) {
    return "script[async]" + e;
  }
  function Td(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + xt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, We(a), a;
          var n = w({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), We(a), lt(a, "style", n), Wu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = Ga(l.href);
          var u = e.querySelector(
            qn(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, We(u), u;
          a = zd(l), (n = qt.get(n)) && bf(a, n), u = (e.ownerDocument || e).createElement("link"), We(u);
          var i = u;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), lt(u, "link", a), t.state.loading |= 4, Wu(u, l.precedence, e), t.instance = u;
        case "script":
          return u = Xa(l.src), (n = e.querySelector(
            Bn(u)
          )) ? (t.instance = n, We(n), n) : (a = l, (n = qt.get(u)) && (a = w({}, l), Sf(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), We(n), lt(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Wu(a, l.precedence, e));
    return t.instance;
  }
  function Wu(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function bf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Sf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var $u = null;
  function Ad(e, t, l) {
    if ($u === null) {
      var a = /* @__PURE__ */ new Map(), n = $u = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = $u, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Fa] || u[Ie] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(t) || "";
        i = e + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function _d(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Hy(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Od(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function qy(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Ga(a.href), u = t.querySelector(
          qn(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Fu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, We(u);
          return;
        }
        u = t.ownerDocument || t, a = zd(a), (n = qt.get(n)) && bf(a, n), u = u.createElement("link"), We(u);
        var i = u;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), lt(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Fu.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ef = 0;
  function By(e, t) {
    return e.stylesheets && e.count === 0 && Pu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Pu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ef === 0 && (Ef = 62500 * vy());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Pu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Ef ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Fu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Pu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Iu = null;
  function Pu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Iu = /* @__PURE__ */ new Map(), t.forEach(wy, e), Iu = null, Fu.call(e));
  }
  function wy(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Iu.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Iu.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = t.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = Fu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var wn = {
    $$typeof: G,
    Provider: null,
    Consumer: null,
    _currentValue: D,
    _currentValue2: D,
    _threadCount: 0
  };
  function Yy(e, t, l, a, n, u, i, c, s) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = yi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = yi(0), this.hiddenUpdates = yi(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function xd(e, t, l, a, n, u, i, c, s, b, O, N) {
    return e = new Yy(
      e,
      t,
      l,
      i,
      s,
      b,
      O,
      N,
      c
    ), t = 1, u === !0 && (t |= 24), u = bt(3, null, null, t), e.current = u, u.stateNode = e, t = Pi(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ac(u), e;
  }
  function Md(e) {
    return e ? (e = pa, e) : pa;
  }
  function Nd(e, t, l, a, n, u) {
    n = Md(n), a.context === null ? a.context = n : a.pendingContext = n, a = pl(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = bl(e, a, t), l !== null && (ht(l, e, t), yn(l, e, t));
  }
  function Cd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function zf(e, t) {
    Cd(e, t), (e = e.alternate) && Cd(e, t);
  }
  function Dd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ql(e, 67108864);
      t !== null && ht(t, e, 67108864), zf(e, 67108864);
    }
  }
  function Ud(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = At();
      t = vi(t);
      var l = Ql(e, t);
      l !== null && ht(l, e, t), zf(e, t);
    }
  }
  var ei = !0;
  function jy(e, t, l, a) {
    var n = T.T;
    T.T = null;
    var u = B.p;
    try {
      B.p = 2, Tf(e, t, l, a);
    } finally {
      B.p = u, T.T = n;
    }
  }
  function Gy(e, t, l, a) {
    var n = T.T;
    T.T = null;
    var u = B.p;
    try {
      B.p = 8, Tf(e, t, l, a);
    } finally {
      B.p = u, T.T = n;
    }
  }
  function Tf(e, t, l, a) {
    if (ei) {
      var n = Af(a);
      if (n === null)
        of(
          e,
          t,
          a,
          ti,
          l
        ), Hd(e, a);
      else if (Qy(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Hd(e, a), t & 4 && -1 < Xy.indexOf(e)) {
        for (; n !== null; ) {
          var u = ca(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = wl(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - gt(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Lt(u), (ze & 6) === 0 && (wu = yt() + 500, Dn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Ql(u, 2), c !== null && ht(c, u, 2), ju(), zf(u, 2);
            }
          if (u = Af(a), u === null && of(
            e,
            t,
            a,
            ti,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        of(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Af(e) {
    return e = _i(e), _f(e);
  }
  var ti = null;
  function _f(e) {
    if (ti = null, e = ia(e), e !== null) {
      var t = C(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = U(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = q(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ti = e, null;
  }
  function Rd(e) {
    switch (e) {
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
        switch (Om()) {
          case Gf:
            return 2;
          case Xf:
            return 8;
          case Vn:
          case xm:
            return 32;
          case Qf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Of = !1, Cl = null, Dl = null, Ul = null, Yn = /* @__PURE__ */ new Map(), jn = /* @__PURE__ */ new Map(), Rl = [], Xy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Hd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Cl = null;
        break;
      case "dragenter":
      case "dragleave":
        Dl = null;
        break;
      case "mouseover":
      case "mouseout":
        Ul = null;
        break;
      case "pointerover":
      case "pointerout":
        Yn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        jn.delete(t.pointerId);
    }
  }
  function Gn(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = ca(t), t !== null && Dd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Qy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Cl = Gn(
          Cl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Dl = Gn(
          Dl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Ul = Gn(
          Ul,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Yn.set(
          u,
          Gn(
            Yn.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, jn.set(
          u,
          Gn(
            jn.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function qd(e) {
    var t = ia(e.target);
    if (t !== null) {
      var l = C(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = U(l), t !== null) {
            e.blockedOn = t, Jf(e.priority, function() {
              Ud(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = q(l), t !== null) {
            e.blockedOn = t, Jf(e.priority, function() {
              Ud(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function li(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Af(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ai = a, l.target.dispatchEvent(a), Ai = null;
      } else
        return t = ca(l), t !== null && Dd(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Bd(e, t, l) {
    li(e) && l.delete(t);
  }
  function Ly() {
    Of = !1, Cl !== null && li(Cl) && (Cl = null), Dl !== null && li(Dl) && (Dl = null), Ul !== null && li(Ul) && (Ul = null), Yn.forEach(Bd), jn.forEach(Bd);
  }
  function ai(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Of || (Of = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Ly
    )));
  }
  var ni = null;
  function wd(e) {
    ni !== e && (ni = e, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        ni === e && (ni = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (_f(a || l) === null)
              continue;
            break;
          }
          var u = ca(l);
          u !== null && (e.splice(t, 3), t -= 3, Tc(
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
  function Qa(e) {
    function t(s) {
      return ai(s, e);
    }
    Cl !== null && ai(Cl, e), Dl !== null && ai(Dl, e), Ul !== null && ai(Ul, e), Yn.forEach(t), jn.forEach(t);
    for (var l = 0; l < Rl.length; l++) {
      var a = Rl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Rl.length && (l = Rl[0], l.blockedOn === null); )
      qd(l), l.blockedOn === null && Rl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[ft] || null;
        if (typeof u == "function")
          i || wd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ft] || null)
              c = i.formAction;
            else if (_f(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), wd(l);
        }
      }
  }
  function Yd() {
    function e(u) {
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
    function t() {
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
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function xf(e) {
    this._internalRoot = e;
  }
  ui.prototype.render = xf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = At();
    Nd(l, a, e, t, null, null);
  }, ui.prototype.unmount = xf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nd(e.current, 2, null, e, null, null), ju(), t[ua] = null;
    }
  };
  function ui(e) {
    this._internalRoot = e;
  }
  ui.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Kf();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Rl.length && t !== 0 && t < Rl[l].priority; l++) ;
      Rl.splice(l, 0, e), l === 0 && qd(e);
    }
  };
  var jd = h.version;
  if (jd !== "19.2.3")
    throw Error(
      o(
        527,
        jd,
        "19.2.3"
      )
    );
  B.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = g(t), e = e !== null ? X(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vy = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: T,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ii = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ii.isDisabled && ii.supportsFiber)
      try {
        Ja = ii.inject(
          Vy
        ), vt = ii;
      } catch {
      }
  }
  return Xn.createRoot = function(e, t) {
    if (!A(e)) throw Error(o(299));
    var l = !1, a = "", n = ks, u = Ks, i = Js;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = xd(
      e,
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
    ), e[ua] = t.current, ff(e), new xf(t);
  }, Xn.hydrateRoot = function(e, t, l) {
    if (!A(e)) throw Error(o(299));
    var a = !1, n = "", u = ks, i = Ks, c = Js, s = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (s = l.formState)), t = xd(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      s,
      u,
      i,
      c,
      Yd
    ), t.context = Md(null), l = t.current, a = At(), a = vi(a), n = pl(a), n.callback = null, bl(l, n, a), l = a, t.current.lanes = l, $a(t, l), Lt(t), e[ua] = t.current, ff(e), new ui(t);
  }, Xn.version = "19.2.3", Xn;
}
var Kd;
function Py() {
  if (Kd) return Nf.exports;
  Kd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (h) {
        console.error(h);
      }
  }
  return f(), Nf.exports = Iy(), Nf.exports;
}
var ev = Py();
const im = (...f) => f.filter((h, m, o) => !!h && h.trim() !== "" && o.indexOf(h) === m).join(" ").trim();
const tv = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const lv = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (h, m, o) => o ? o.toUpperCase() : m.toLowerCase()
);
const Jd = (f) => {
  const h = lv(f);
  return h.charAt(0).toUpperCase() + h.slice(1);
};
var av = {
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
const nv = (f) => {
  for (const h in f)
    if (h.startsWith("aria-") || h === "role" || h === "title")
      return !0;
  return !1;
};
const uv = le.forwardRef(
  ({
    color: f = "currentColor",
    size: h = 24,
    strokeWidth: m = 2,
    absoluteStrokeWidth: o,
    className: A = "",
    children: C,
    iconNode: U,
    ...q
  }, _) => le.createElement(
    "svg",
    {
      ref: _,
      ...av,
      width: h,
      height: h,
      stroke: f,
      strokeWidth: o ? Number(m) * 24 / Number(h) : m,
      className: im("lucide", A),
      ...!C && !nv(q) && { "aria-hidden": "true" },
      ...q
    },
    [
      ...U.map(([g, X]) => le.createElement(g, X)),
      ...Array.isArray(C) ? C : [C]
    ]
  )
);
const la = (f, h) => {
  const m = le.forwardRef(
    ({ className: o, ...A }, C) => le.createElement(uv, {
      ref: C,
      iconNode: h,
      className: im(
        `lucide-${tv(Jd(f))}`,
        `lucide-${f}`,
        o
      ),
      ...A
    })
  );
  return m.displayName = Jd(f), m;
};
const iv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], cv = la("copy", iv);
const fv = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], cm = la("key-round", fv);
const ov = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], fm = la("monitor", ov);
const sv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], rv = la("refresh-cw", sv);
const dv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], mv = la("settings", dv);
const hv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], yv = la("shield-check", hv);
const vv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], om = la("usb", vv);
function sm(f) {
  var h, m, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var A = f.length;
    for (h = 0; h < A; h++) f[h] && (m = sm(f[h])) && (o && (o += " "), o += m);
  } else for (m in f) f[m] && (o && (o += " "), o += m);
  return o;
}
function rm() {
  for (var f, h, m = 0, o = "", A = arguments.length; m < A; m++) (f = arguments[m]) && (h = sm(f)) && (o && (o += " "), o += h);
  return o;
}
const Wd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, $d = rm, gv = (f, h) => (m) => {
  var o;
  if (h?.variants == null) return $d(f, m?.class, m?.className);
  const { variants: A, defaultVariants: C } = h, U = Object.keys(A).map((g) => {
    const X = m?.[g], w = C?.[g];
    if (X === null) return null;
    const W = Wd(X) || Wd(w);
    return A[g][W];
  }), q = m && Object.entries(m).reduce((g, X) => {
    let [w, W] = X;
    return W === void 0 || (g[w] = W), g;
  }, {}), _ = h == null || (o = h.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((g, X) => {
    let { class: w, className: W, ...ne } = X;
    return Object.entries(ne).every((ye) => {
      let [ae, P] = ye;
      return Array.isArray(P) ? P.includes({
        ...C,
        ...q
      }[ae]) : {
        ...C,
        ...q
      }[ae] === P;
    }) ? [
      ...g,
      w,
      W
    ] : g;
  }, []);
  return $d(f, U, _, m?.class, m?.className);
}, pv = (f, h) => {
  const m = new Array(f.length + h.length);
  for (let o = 0; o < f.length; o++)
    m[o] = f[o];
  for (let o = 0; o < h.length; o++)
    m[f.length + o] = h[o];
  return m;
}, bv = (f, h) => ({
  classGroupId: f,
  validator: h
}), dm = (f = /* @__PURE__ */ new Map(), h = null, m) => ({
  nextPart: f,
  validators: h,
  classGroupId: m
}), ri = "-", Fd = [], Sv = "arbitrary..", Ev = (f) => {
  const h = Tv(f), {
    conflictingClassGroups: m,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (U) => {
      if (U.startsWith("[") && U.endsWith("]"))
        return zv(U);
      const q = U.split(ri), _ = q[0] === "" && q.length > 1 ? 1 : 0;
      return mm(q, _, h);
    },
    getConflictingClassGroupIds: (U, q) => {
      if (q) {
        const _ = o[U], g = m[U];
        return _ ? g ? pv(g, _) : _ : g || Fd;
      }
      return m[U] || Fd;
    }
  };
}, mm = (f, h, m) => {
  if (f.length - h === 0)
    return m.classGroupId;
  const A = f[h], C = m.nextPart.get(A);
  if (C) {
    const g = mm(f, h + 1, C);
    if (g) return g;
  }
  const U = m.validators;
  if (U === null)
    return;
  const q = h === 0 ? f.join(ri) : f.slice(h).join(ri), _ = U.length;
  for (let g = 0; g < _; g++) {
    const X = U[g];
    if (X.validator(q))
      return X.classGroupId;
  }
}, zv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const h = f.slice(1, -1), m = h.indexOf(":"), o = h.slice(0, m);
  return o ? Sv + o : void 0;
})(), Tv = (f) => {
  const {
    theme: h,
    classGroups: m
  } = f;
  return Av(m, h);
}, Av = (f, h) => {
  const m = dm();
  for (const o in f) {
    const A = f[o];
    Yf(A, m, o, h);
  }
  return m;
}, Yf = (f, h, m, o) => {
  const A = f.length;
  for (let C = 0; C < A; C++) {
    const U = f[C];
    _v(U, h, m, o);
  }
}, _v = (f, h, m, o) => {
  if (typeof f == "string") {
    Ov(f, h, m);
    return;
  }
  if (typeof f == "function") {
    xv(f, h, m, o);
    return;
  }
  Mv(f, h, m, o);
}, Ov = (f, h, m) => {
  const o = f === "" ? h : hm(h, f);
  o.classGroupId = m;
}, xv = (f, h, m, o) => {
  if (Nv(f)) {
    Yf(f(o), h, m, o);
    return;
  }
  h.validators === null && (h.validators = []), h.validators.push(bv(m, f));
}, Mv = (f, h, m, o) => {
  const A = Object.entries(f), C = A.length;
  for (let U = 0; U < C; U++) {
    const [q, _] = A[U];
    Yf(_, hm(h, q), m, o);
  }
}, hm = (f, h) => {
  let m = f;
  const o = h.split(ri), A = o.length;
  for (let C = 0; C < A; C++) {
    const U = o[C];
    let q = m.nextPart.get(U);
    q || (q = dm(), m.nextPart.set(U, q)), m = q;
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
  let h = 0, m = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  const A = (C, U) => {
    m[C] = U, h++, h > f && (h = 0, o = m, m = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(C) {
      let U = m[C];
      if (U !== void 0)
        return U;
      if ((U = o[C]) !== void 0)
        return A(C, U), U;
    },
    set(C, U) {
      C in m ? m[C] = U : A(C, U);
    }
  };
}, Bf = "!", Id = ":", Dv = [], Pd = (f, h, m, o, A) => ({
  modifiers: f,
  hasImportantModifier: h,
  baseClassName: m,
  maybePostfixModifierPosition: o,
  isExternal: A
}), Uv = (f) => {
  const {
    prefix: h,
    experimentalParseClassName: m
  } = f;
  let o = (A) => {
    const C = [];
    let U = 0, q = 0, _ = 0, g;
    const X = A.length;
    for (let ae = 0; ae < X; ae++) {
      const P = A[ae];
      if (U === 0 && q === 0) {
        if (P === Id) {
          C.push(A.slice(_, ae)), _ = ae + 1;
          continue;
        }
        if (P === "/") {
          g = ae;
          continue;
        }
      }
      P === "[" ? U++ : P === "]" ? U-- : P === "(" ? q++ : P === ")" && q--;
    }
    const w = C.length === 0 ? A : A.slice(_);
    let W = w, ne = !1;
    w.endsWith(Bf) ? (W = w.slice(0, -1), ne = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      w.startsWith(Bf) && (W = w.slice(1), ne = !0)
    );
    const ye = g && g > _ ? g - _ : void 0;
    return Pd(C, ne, W, ye);
  };
  if (h) {
    const A = h + Id, C = o;
    o = (U) => U.startsWith(A) ? C(U.slice(A.length)) : Pd(Dv, !1, U, void 0, !0);
  }
  if (m) {
    const A = o;
    o = (C) => m({
      className: C,
      parseClassName: A
    });
  }
  return o;
}, Rv = (f) => {
  const h = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((m, o) => {
    h.set(m, 1e6 + o);
  }), (m) => {
    const o = [];
    let A = [];
    for (let C = 0; C < m.length; C++) {
      const U = m[C], q = U[0] === "[", _ = h.has(U);
      q || _ ? (A.length > 0 && (A.sort(), o.push(...A), A = []), o.push(U)) : A.push(U);
    }
    return A.length > 0 && (A.sort(), o.push(...A)), o;
  };
}, Hv = (f) => ({
  cache: Cv(f.cacheSize),
  parseClassName: Uv(f),
  sortModifiers: Rv(f),
  ...Ev(f)
}), qv = /\s+/, Bv = (f, h) => {
  const {
    parseClassName: m,
    getClassGroupId: o,
    getConflictingClassGroupIds: A,
    sortModifiers: C
  } = h, U = [], q = f.trim().split(qv);
  let _ = "";
  for (let g = q.length - 1; g >= 0; g -= 1) {
    const X = q[g], {
      isExternal: w,
      modifiers: W,
      hasImportantModifier: ne,
      baseClassName: ye,
      maybePostfixModifierPosition: ae
    } = m(X);
    if (w) {
      _ = X + (_.length > 0 ? " " + _ : _);
      continue;
    }
    let P = !!ae, Te = o(P ? ye.substring(0, ae) : ye);
    if (!Te) {
      if (!P) {
        _ = X + (_.length > 0 ? " " + _ : _);
        continue;
      }
      if (Te = o(ye), !Te) {
        _ = X + (_.length > 0 ? " " + _ : _);
        continue;
      }
      P = !1;
    }
    const Ee = W.length === 0 ? "" : W.length === 1 ? W[0] : C(W).join(":"), G = ne ? Ee + Bf : Ee, L = G + Te;
    if (U.indexOf(L) > -1)
      continue;
    U.push(L);
    const $ = A(Te, P);
    for (let F = 0; F < $.length; ++F) {
      const V = $[F];
      U.push(G + V);
    }
    _ = X + (_.length > 0 ? " " + _ : _);
  }
  return _;
}, wv = (...f) => {
  let h = 0, m, o, A = "";
  for (; h < f.length; )
    (m = f[h++]) && (o = ym(m)) && (A && (A += " "), A += o);
  return A;
}, ym = (f) => {
  if (typeof f == "string")
    return f;
  let h, m = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (h = ym(f[o])) && (m && (m += " "), m += h);
  return m;
}, Yv = (f, ...h) => {
  let m, o, A, C;
  const U = (_) => {
    const g = h.reduce((X, w) => w(X), f());
    return m = Hv(g), o = m.cache.get, A = m.cache.set, C = q, q(_);
  }, q = (_) => {
    const g = o(_);
    if (g)
      return g;
    const X = Bv(_, m);
    return A(_, X), X;
  };
  return C = U, (..._) => C(wv(..._));
}, jv = [], Je = (f) => {
  const h = (m) => m[f] || jv;
  return h.isThemeGetter = !0, h;
}, vm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, gm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gv = /^\d+\/\d+$/, Xv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Lv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Vv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Zv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, La = (f) => Gv.test(f), fe = (f) => !!f && !Number.isNaN(Number(f)), ql = (f) => !!f && Number.isInteger(Number(f)), Rf = (f) => f.endsWith("%") && fe(f.slice(0, -1)), ol = (f) => Xv.test(f), kv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Qv.test(f) && !Lv.test(f)
), pm = () => !1, Jv = (f) => Vv.test(f), Wv = (f) => Zv.test(f), $v = (f) => !k(f) && !K(f), Fv = (f) => Va(f, Em, pm), k = (f) => vm.test(f), ta = (f) => Va(f, zm, Kv), Hf = (f) => Va(f, lg, fe), em = (f) => Va(f, bm, pm), Iv = (f) => Va(f, Sm, Wv), ci = (f) => Va(f, Tm, Jv), K = (f) => gm.test(f), Qn = (f) => Za(f, zm), Pv = (f) => Za(f, ag), tm = (f) => Za(f, bm), eg = (f) => Za(f, Em), tg = (f) => Za(f, Sm), fi = (f) => Za(f, Tm, !0), Va = (f, h, m) => {
  const o = vm.exec(f);
  return o ? o[1] ? h(o[1]) : m(o[2]) : !1;
}, Za = (f, h, m = !1) => {
  const o = gm.exec(f);
  return o ? o[1] ? h(o[1]) : m : !1;
}, bm = (f) => f === "position" || f === "percentage", Sm = (f) => f === "image" || f === "url", Em = (f) => f === "length" || f === "size" || f === "bg-size", zm = (f) => f === "length", lg = (f) => f === "number", ag = (f) => f === "family-name", Tm = (f) => f === "shadow", ng = () => {
  const f = Je("color"), h = Je("font"), m = Je("text"), o = Je("font-weight"), A = Je("tracking"), C = Je("leading"), U = Je("breakpoint"), q = Je("container"), _ = Je("spacing"), g = Je("radius"), X = Je("shadow"), w = Je("inset-shadow"), W = Je("text-shadow"), ne = Je("drop-shadow"), ye = Je("blur"), ae = Je("perspective"), P = Je("aspect"), Te = Je("ease"), Ee = Je("animate"), G = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], L = () => [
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
  ], $ = () => [...L(), K, k], F = () => ["auto", "hidden", "clip", "visible", "scroll"], V = () => ["auto", "contain", "none"], Y = () => [K, k, _], Ce = () => [La, "full", "auto", ...Y()], ct = () => [ql, "none", "subgrid", K, k], Qe = () => ["auto", {
    span: ["full", ql, K, k]
  }, ql, K, k], Be = () => [ql, "auto", K, k], qe = () => ["auto", "min", "max", "fr", K, k], Re = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], ge = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], T = () => ["auto", ...Y()], B = () => [La, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...Y()], D = () => [f, K, k], ee = () => [...L(), tm, em, {
    position: [K, k]
  }], ve = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], r = () => ["auto", "cover", "contain", eg, Fv, {
    size: [K, k]
  }], x = () => [Rf, Qn, ta], R = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    g,
    K,
    k
  ], j = () => ["", fe, Qn, ta], S = () => ["solid", "dashed", "dotted", "double"], H = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], Q = () => [fe, Rf, tm, em], pe = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    ye,
    K,
    k
  ], re = () => ["none", fe, K, k], at = () => ["none", fe, K, k], nt = () => [fe, K, k], jt = () => [La, "full", ...Y()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ol],
      breakpoint: [ol],
      color: [kv],
      container: [ol],
      "drop-shadow": [ol],
      ease: ["in", "out", "in-out"],
      font: [$v],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ol],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ol],
      shadow: [ol],
      spacing: ["px", fe],
      text: [ol],
      "text-shadow": [ol],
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
        aspect: ["auto", "square", La, k, K, P]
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
        columns: [fe, k, K, q]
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
        object: $()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: F()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": F()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": F()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: V()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": V()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": V()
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
        inset: Ce()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": Ce()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": Ce()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: Ce()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: Ce()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: Ce()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: Ce()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: Ce()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: Ce()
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
        z: [ql, "auto", K, k]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [La, "full", "auto", q, ...Y()]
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
        flex: [fe, La, "auto", "initial", "none", k]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", fe, K, k]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", fe, K, k]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [ql, "first", "last", "none", K, k]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ct()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: Qe()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Be()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Be()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ct()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: Qe()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Be()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Be()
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
        "auto-cols": qe()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": qe()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: Y()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": Y()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": Y()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Re(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...ge(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...ge()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Re()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...ge(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...ge(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Re()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...ge(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...ge()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: Y()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: Y()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: Y()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: Y()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: Y()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: Y()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: Y()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: Y()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: Y()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: T()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: T()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: T()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: T()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: T()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: T()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: T()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: T()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: T()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": Y()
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
        "space-y": Y()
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
        size: B()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [q, "screen", ...B()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          q,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...B()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          q,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [U]
          },
          ...B()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...B()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...B()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...B()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", m, Qn, ta]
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
        font: [o, K, Hf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Rf, k]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Pv, k, h]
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
        tracking: [A, K, k]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [fe, "none", K, Hf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          C,
          ...Y()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", K, k]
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
        list: ["disc", "decimal", "none", K, k]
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
        placeholder: D()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: D()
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
        decoration: [...S(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [fe, "from-font", "auto", K, ta]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: D()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [fe, "auto", K, k]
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
        indent: Y()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", K, k]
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
        content: ["none", K, k]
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
        bg: ee()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ve()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: r()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, ql, K, k],
          radial: ["", K, k],
          conic: [ql, K, k]
        }, tg, Iv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: D()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: x()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: x()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: x()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: D()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: D()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: D()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: R()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": R()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": R()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": R()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": R()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": R()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": R()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": R()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": R()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": R()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": R()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": R()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": R()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": R()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": R()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: j()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": j()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": j()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": j()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": j()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": j()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": j()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": j()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": j()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": j()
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
        "divide-y": j()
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
        border: [...S(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...S(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: D()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": D()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": D()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": D()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": D()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": D()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": D()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": D()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": D()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: D()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...S(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [fe, K, k]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", fe, Qn, ta]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: D()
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
          X,
          fi,
          ci
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: D()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", w, fi, ci]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": D()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: j()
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
        ring: D()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [fe, ta]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": D()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": j()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": D()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", W, fi, ci]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": D()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [fe, K, k]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...H(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": H()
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
        "mask-linear": [fe]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": Q()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": Q()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": D()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": D()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": Q()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": Q()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": D()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": D()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": Q()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": Q()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": D()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": D()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": Q()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": Q()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": D()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": D()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": Q()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": Q()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": D()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": D()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": Q()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": Q()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": D()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": D()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": Q()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": Q()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": D()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": D()
      }],
      "mask-image-radial": [{
        "mask-radial": [K, k]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": Q()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": Q()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": D()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": D()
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
        "mask-conic": [fe]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": Q()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": Q()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": D()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": D()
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
        mask: ee()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ve()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: r()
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
        mask: ["none", K, k]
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
          K,
          k
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: pe()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [fe, K, k]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [fe, K, k]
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
          ne,
          fi,
          ci
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": D()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", fe, K, k]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [fe, K, k]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", fe, K, k]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [fe, K, k]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", fe, K, k]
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
          K,
          k
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": pe()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [fe, K, k]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [fe, K, k]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", fe, K, k]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [fe, K, k]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", fe, K, k]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [fe, K, k]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [fe, K, k]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", fe, K, k]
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
        "border-spacing": Y()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": Y()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": Y()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", K, k]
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
        duration: [fe, "initial", K, k]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", Te, K, k]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [fe, K, k]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", Ee, K, k]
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
        perspective: [ae, K, k]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": $()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: re()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": re()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": re()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": re()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: at()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": at()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": at()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": at()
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
        skew: nt()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": nt()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": nt()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [K, k, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: $()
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
        translate: jt()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": jt()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": jt()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": jt()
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
        accent: D()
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
        caret: D()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", K, k]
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
        "scroll-m": Y()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": Y()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": Y()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": Y()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": Y()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": Y()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": Y()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": Y()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": Y()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": Y()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": Y()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": Y()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": Y()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": Y()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": Y()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": Y()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": Y()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": Y()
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
        "will-change": ["auto", "scroll", "contents", "transform", K, k]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...D()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [fe, Qn, ta, Hf]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...D()]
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
}, ug = /* @__PURE__ */ Yv(ng);
function aa(...f) {
  return ug(rm(f));
}
function lm(f, h) {
  if (typeof f == "function")
    return f(h);
  f != null && (f.current = h);
}
function ig(...f) {
  return (h) => {
    let m = !1;
    const o = f.map((A) => {
      const C = lm(A, h);
      return !m && typeof C == "function" && (m = !0), C;
    });
    if (m)
      return () => {
        for (let A = 0; A < o.length; A++) {
          const C = o[A];
          typeof C == "function" ? C() : lm(f[A], null);
        }
      };
  };
}
var qf = { exports: {} }, Ln = {};
var am;
function cg() {
  if (am) return Ln;
  am = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.fragment");
  function m(o, A, C) {
    var U = null;
    if (C !== void 0 && (U = "" + C), A.key !== void 0 && (U = "" + A.key), "key" in A) {
      C = {};
      for (var q in A)
        q !== "key" && (C[q] = A[q]);
    } else C = A;
    return A = C.ref, {
      $$typeof: f,
      type: o,
      key: U,
      ref: A !== void 0 ? A : null,
      props: C
    };
  }
  return Ln.Fragment = h, Ln.jsx = m, Ln.jsxs = m, Ln;
}
var nm;
function fg() {
  return nm || (nm = 1, qf.exports = cg()), qf.exports;
}
var um = fg();
// @__NO_SIDE_EFFECTS__
function og(f) {
  const h = /* @__PURE__ */ rg(f), m = le.forwardRef((o, A) => {
    const { children: C, ...U } = o, q = le.Children.toArray(C), _ = q.find(mg);
    if (_) {
      const g = _.props.children, X = q.map((w) => w === _ ? le.Children.count(g) > 1 ? le.Children.only(null) : le.isValidElement(g) ? g.props.children : null : w);
      return /* @__PURE__ */ um.jsx(h, { ...U, ref: A, children: le.isValidElement(g) ? le.cloneElement(g, void 0, X) : null });
    }
    return /* @__PURE__ */ um.jsx(h, { ...U, ref: A, children: C });
  });
  return m.displayName = `${f}.Slot`, m;
}
var sg = /* @__PURE__ */ og("Slot");
// @__NO_SIDE_EFFECTS__
function rg(f) {
  const h = le.forwardRef((m, o) => {
    const { children: A, ...C } = m;
    if (le.isValidElement(A)) {
      const U = yg(A), q = hg(C, A.props);
      return A.type !== le.Fragment && (q.ref = o ? ig(o, U) : U), le.cloneElement(A, q);
    }
    return le.Children.count(A) > 1 ? le.Children.only(null) : null;
  });
  return h.displayName = `${f}.SlotClone`, h;
}
var dg = /* @__PURE__ */ Symbol("radix.slottable");
function mg(f) {
  return le.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === dg;
}
function hg(f, h) {
  const m = { ...h };
  for (const o in h) {
    const A = f[o], C = h[o];
    /^on[A-Z]/.test(o) ? A && C ? m[o] = (...q) => {
      const _ = C(...q);
      return A(...q), _;
    } : A && (m[o] = A) : o === "style" ? m[o] = { ...A, ...C } : o === "className" && (m[o] = [A, C].filter(Boolean).join(" "));
  }
  return { ...f, ...m };
}
function yg(f) {
  let h = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, m = h && "isReactWarning" in h && h.isReactWarning;
  return m ? f.ref : (h = Object.getOwnPropertyDescriptor(f, "ref")?.get, m = h && "isReactWarning" in h && h.isReactWarning, m ? f.props.ref : f.props.ref || f.ref);
}
const vg = gv(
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
function je({
  className: f,
  variant: h = "default",
  size: m = "default",
  asChild: o = !1,
  ...A
}) {
  const C = o ? sg : "button";
  return /* @__PURE__ */ le.createElement(
    C,
    {
      "data-slot": "button",
      "data-variant": h,
      "data-size": m,
      className: aa(vg({ variant: h, size: m, className: f })),
      ...A
    }
  );
}
function si({ className: f, type: h, ...m }) {
  return /* @__PURE__ */ le.createElement(
    "input",
    {
      type: h,
      "data-slot": "input",
      className: aa(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        f
      ),
      ...m
    }
  );
}
function gg({ className: f, ...h }) {
  return /* @__PURE__ */ le.createElement(
    "div",
    {
      "data-slot": "card",
      className: aa(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        f
      ),
      ...h
    }
  );
}
function pg({ className: f, ...h }) {
  return /* @__PURE__ */ le.createElement(
    "div",
    {
      "data-slot": "card-header",
      className: aa(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        f
      ),
      ...h
    }
  );
}
function bg({ className: f, ...h }) {
  return /* @__PURE__ */ le.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: aa("leading-none font-semibold", f),
      ...h
    }
  );
}
function Sg({ className: f, ...h }) {
  return /* @__PURE__ */ le.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: aa("text-sm text-muted-foreground", f),
      ...h
    }
  );
}
function Eg({ className: f, ...h }) {
  return /* @__PURE__ */ le.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: aa("px-6", f),
      ...h
    }
  );
}
function zg({ value: f }) {
  const [h, m] = le.useState(""), [o, A] = le.useState(null), [C, U] = le.useState(!1), [q, _] = le.useState(""), [g, X] = le.useState(!1);
  y.useEffect(() => {
    let ae = !0;
    const P = async () => {
      const Ee = await window.__TAURI__.core.invoke("ssh_unlocked").catch(() => !1);
      ae && X(Ee === !0);
    };
    P();
    const Te = window.setInterval(P, 3e3);
    return () => {
      ae = !1, window.clearInterval(Te);
    };
  }, []);
  async function w(ae) {
    U(!0), _(
      ae ? "Enter your fresh PIN in the native YubiKey dialog. Touch the key when it flashes." : "Checking saved certificate…"
    );
    try {
      const P = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: ae }
      );
      A(P), ae && X(!0), _(
        P.enabled ? P.path ? ae ? "Keep the client in the tray to allow new SSH connections." : "Saved certificate verified." : "Ready to enroll" : "SSH issuer not configured for this build."
      );
    } catch (P) {
      A(null), _(String(P));
    } finally {
      U(!1);
    }
  }
  y.useEffect(() => {
    w(!1);
  }, [f]);
  const [W, ne] = le.useState("");
  y.useEffect(() => {
    const ae = Uint8Array.from(
      atob(f.split(" ")[1]),
      (P) => P.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", ae).then((P) => {
      ne(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(P))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => m("Could not verify fingerprint."));
  }, [f]);
  async function ye() {
    try {
      await navigator.clipboard.writeText(f), m("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      m("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ y.createElement("article", null, /* @__PURE__ */ y.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ y.createElement(cm, { size: 18 }), " SSH access · Slot 9a"), /* @__PURE__ */ y.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ y.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ y.createElement("p", { className: "text-sm text-muted-foreground" }, g ? "The tray agent is unlocked. Your card may still require a touch for new connections." : "Enter your PIV PIN in the desktop client to unlock SSH for up to five hours.", " ", "Lock from the tray at any time. The deadline never extends. Active connections remain open."), /* @__PURE__ */ y.createElement("p", { role: "status" }, q), o?.expires && /* @__PURE__ */ y.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ y.createElement("p", null, o.principal, " · Expires", " ", new Date(o.expires * 1e3).toLocaleString()), /* @__PURE__ */ y.createElement("code", { className: "block break-all text-xs select-all" }, o.path)), /* @__PURE__ */ y.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ y.createElement(
    je,
    {
      disabled: g || C || !W || o?.enabled === !1,
      onClick: () => w(!0)
    },
    g ? "SSH unlocked" : "Unlock SSH for 5 hours"
  ), g && /* @__PURE__ */ y.createElement(je, { variant: "outline", onClick: async () => {
    await window.__TAURI__.core.invoke("lock_ssh"), X(!1), _("SSH locked. Open connections remain active.");
  } }, "Lock SSH now"), /* @__PURE__ */ y.createElement(
    je,
    {
      variant: "outline",
      disabled: C,
      onClick: () => w(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ y.createElement("p", { className: "break-all font-mono text-xs" }, W), o?.enabled === !1 && /* @__PURE__ */ y.createElement(y.Fragment, null, /* @__PURE__ */ y.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ y.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ y.createElement(je, { disabled: !W, onClick: ye }, /* @__PURE__ */ y.createElement(cv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ y.createElement("p", { "aria-live": "polite" }, h)), o && (!o.enabled || o.path) && /* @__PURE__ */ y.createElement(
    Tg,
    {
      key: o.path || f,
      publicKey: f,
      principal: o.principal
    }
  ));
}
function Tg({
  publicKey: f,
  principal: h
}) {
  const [m, o] = le.useState(!1), [A, C] = le.useState([]), [U, q] = le.useState(""), [_, g] = le.useState(""), X = A.length === 2 && A.every((ne) => ne.authenticated);
  function w() {
    C([]), g(""), q("");
  }
  async function W(ne) {
    if (ne.preventDefault(), m) return;
    const ye = new FormData(ne.currentTarget), ae = (Ee) => String(ye.get(Ee) || "").trim(), P = [ae("first"), ae("second")], Te = ae("user");
    if (w(), !Te || P.some((Ee) => !Ee) || P[0].toLowerCase() === P[1].toLowerCase()) {
      q("Enter your username and two different hosts.");
      return;
    }
    o(!0), q(
      "Checking both hosts with the tray agent. Touch the key if it flashes. Cancel an unexpected PIN prompt."
    );
    try {
      const Ee = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: Te, hosts: P, key: f, certificate: !!h }
      );
      C(Ee), q(
        Ee.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (Ee) {
      q(String(Ee));
    } finally {
      o(!1);
    }
  }
  return /* @__PURE__ */ y.createElement(
    "form",
    {
      onSubmit: W,
      onChange: w,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ y.createElement("h2", { className: "font-semibold" }, h ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ y.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ y.createElement("fieldset", { className: "grid gap-3", disabled: m }, /* @__PURE__ */ y.createElement("label", null, h ? "Certificate principal" : "SSH username", /* @__PURE__ */ y.createElement(
      si,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: h || "",
        readOnly: !!h,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ y.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ y.createElement("label", null, "First host", /* @__PURE__ */ y.createElement(
      si,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ y.createElement("label", null, "Second host", /* @__PURE__ */ y.createElement(
      si,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ y.createElement(je, { type: "submit", variant: "outline" }, m ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ y.createElement("p", { role: "status" }, U),
    A.map((ne) => /* @__PURE__ */ y.createElement("p", { key: ne.host, className: "break-all" }, /* @__PURE__ */ y.createElement("strong", null, ne.host), " · ", ne.detail)),
    X && /* @__PURE__ */ y.createElement("section", null, /* @__PURE__ */ y.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ y.createElement("p", null, "Compare the PIN prompts across both machines. Count them separately from hardware touches."), /* @__PURE__ */ y.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((ne) => /* @__PURE__ */ y.createElement(
      je,
      {
        type: "button",
        key: ne,
        variant: _ === ne ? "default" : "outline",
        "aria-pressed": _ === ne,
        onClick: () => g(ne)
      },
      ne
    ))), /* @__PURE__ */ y.createElement("p", { "aria-live": "polite" }, _ === "One" ? "One PIN covered both hosts in this test." : _ === "None" ? "Both logins worked without a fresh PIN. The current SSH window is still active." : _ ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function Ag(f, h) {
  function m(G) {
    const L = new Set(G.ekuOids ?? []), $ = [];
    return L.has("1.3.6.1.5.5.7.3.2") && $.push("mTLS / client authentication"), L.has("1.3.6.1.5.5.7.3.4") && $.push("S/MIME email protection"), L.has("1.3.6.1.4.1.311.10.3.12") && $.push("Office document signing"), L.has("1.3.6.1.5.5.7.3.3") && $.push("code signing"), !$.length && L.size && $.push("Other certificate usage"), $.length || $.push("No enhanced key usage listed"), $.join(" / ");
  }
  function o(G) {
    const L = Date.parse(G);
    return Number.isNaN(L) ? G : new Date(L).toLocaleString();
  }
  function A(G) {
    const L = Date.parse(G.notAfter);
    return !Number.isNaN(L) && L <= Date.now();
  }
  function C(G) {
    return G.expected_eku_oids ?? G.expectedEkuOids ?? [];
  }
  function U(G, L) {
    if (!L) return !0;
    const $ = L.toLowerCase();
    return (G.simpleName ?? "").toLowerCase() === $ || (G.subject ?? "").split(",").some((F) => F.trim().toLowerCase() === `cn=${$}`) || (G.dnsNames ?? []).some(
      (F) => F.toLowerCase() === $
    ) || (G.emailNames ?? []).some(
      (F) => F.toLowerCase() === $
    );
  }
  function q(G) {
    const L = f?.profiles ?? [], $ = new Map(
      (f?.profileIdentities ?? []).map((F) => [F.profileId, F])
    );
    return L.filter((F) => {
      const V = C(F), Y = $.get(F.id), Ce = Y ? U(G, Y.identity) || Y.san && U(G, Y.san) : !1, ct = V.length > 0 ? V.every((Qe) => (G.ekuOids ?? []).includes(Qe)) : !0;
      return Ce || !f?.session && ct;
    });
  }
  function _() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((G) => G.pki_mount ?? G.pkiMount).filter(Boolean)
      )
    ];
  }
  function g(G) {
    const $ = q(G).map((V) => V.pki_mount ?? V.pkiMount).find(Boolean);
    if ($) return $;
    const F = _();
    return F.length === 1 ? F[0] : null;
  }
  function X(G) {
    const L = (G.issuer ?? "").toLowerCase();
    return L.includes("northlake pki") || L.includes("northlake identity issuing ca") || L.includes("openbao");
  }
  function w(G) {
    return q(G).length > 0 || X(G);
  }
  function W(G) {
    const L = G.issuer?.trim().toLowerCase();
    return L && L === G.subject?.trim().toLowerCase() ? "Self-issued" : G.thumbprint && [...h.values()].some(
      (F) => F.some((V) => V.thumbprint?.toLowerCase() === G.thumbprint.toLowerCase())
    ) || X(G) || /\bnorthlake\b/i.test(L || "") ? f.deploymentName || "OpenBao" : null;
  }
  function ne(G, L) {
    const $ = C(L);
    if (!$.length) return "";
    const F = $.filter(
      (V) => !(G.ekuOids ?? []).includes(V)
    );
    return F.length ? ` Missing expected EKU ${F.join(", ")}.` : "";
  }
  function ye(G) {
    const L = new Set(G.ekuOids ?? []);
    return L.has("1.3.6.1.5.5.7.3.2") ? { label: "TLS client-auth ready", className: "good", message: "" } : L.size ? {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication."
    } : {
      label: "No client-auth EKU",
      className: "warning",
      message: "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present."
    };
  }
  function ae(G) {
    return [...h.get(G) ?? []].filter(($) => !A($)).sort(($, F) => Date.parse(F.notAfter) - Date.parse($.notAfter))[0] ?? null;
  }
  function P(G) {
    if (A(G))
      return { label: "Expired", className: "expired" };
    const L = q(G);
    return L.length ? L.some((F) => ae(F.id)?.thumbprint?.toLowerCase() === G.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : X(G) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function Te(G, L = 14) {
    const $ = Date.parse(G.notAfter);
    return !Number.isNaN($) && $ > Date.now() && $ <= Date.now() + L * 24 * 60 * 60 * 1e3;
  }
  function Ee(G) {
    const L = q(G);
    if (!L.length)
      return X(G) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const $ = L.map((Y) => Y.label).join(", "), F = L.map((Y) => ne(G, Y)).filter(Boolean).join(" "), V = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${L.length > 1 ? "s" : ""} on ${V}: ${$}.${F}` : `Matches configured OpenBao profile EKU${L.length > 1 ? "s" : ""} on ${V}: ${$}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: m,
    formatCertificateDate: o,
    isExpired: A,
    matchingConfiguredProfiles: q,
    pkiMountForCertificate: g,
    isAppManageableCertificate: w,
    inventoryOrigin: W,
    tlsReadiness: ye,
    certificateLifecycle: P,
    expiringSoon: Te,
    configuredProfileLabel: Ee
  };
}
const { invoke: Fe } = window.__TAURI__.core, _g = [
  ["mTLS", fm],
  ["SSH", cm],
  ["Inventory", om],
  ["Trust", yv],
  ["Settings", mv]
], Og = ["9a", "9c", "9d", "9e"];
function oi({ title: f, value: h, set: m, items: o }) {
  return /* @__PURE__ */ y.createElement("label", null, f, /* @__PURE__ */ y.createElement("select", { value: h, onChange: (A) => m(A.target.value) }, o.map((A) => /* @__PURE__ */ y.createElement("option", { key: A }, A))));
}
function Bl({ title: f, detail: h, children: m }) {
  return /* @__PURE__ */ y.createElement(gg, null, /* @__PURE__ */ y.createElement(pg, null, /* @__PURE__ */ y.createElement(bg, null, f), h && /* @__PURE__ */ y.createElement(Sg, null, h)), /* @__PURE__ */ y.createElement(Eg, { className: "space-y-4" }, m));
}
function xg() {
  const [f, h] = le.useState(null), [m, o] = le.useState("mTLS"), [A, C] = le.useState("Windows"), [U, q] = le.useState(""), [_, g] = le.useState(!1), [X, w] = le.useState(!1), [W, ne] = le.useState("9a"), [ye, ae] = le.useState("eccp256"), [P, Te] = le.useState("once"), [Ee, G] = le.useState("never"), L = le.useRef(0), $ = le.useRef(!1);
  async function F() {
    const S = ++L.current;
    try {
      const H = await Fe("get_app_status"), [Q, pe, re, at] = await Promise.allSettled([
        Fe("list_embedded_roots"),
        Fe("list_all_personal_certificates"),
        Fe("list_yubikey_certificates"),
        H.session ? Fe("list_certificate_status") : Promise.resolve([])
      ]);
      if (S !== L.current) return;
      h({
        status: H,
        roots: Q.value || [],
        personal: pe.value || [],
        card: re.value || [],
        index: new Map(
          (at.value || []).map((nt) => [nt.profileId, nt.certificates])
        ),
        errors: [Q, pe, re, at].map(
          (nt) => nt.status === "rejected" ? String(nt.reason) : ""
        )
      });
    } catch (H) {
      S === L.current && (h(null), q(String(H)));
    }
  }
  le.useEffect(() => {
    let S = !1;
    const H = window.__TAURI__.event.listen("session-changed", () => {
      S || F();
    });
    return F(), () => {
      S = !0, H.then((Q) => Q());
    };
  }, []);
  async function V(S, H = "Working…") {
    if (!$.current) {
      $.current = !0, w(!0), q(H);
      try {
        q(await S() || "Done.");
      } catch (Q) {
        q(String(Q));
      } finally {
        await F(), $.current = !1, w(!1);
      }
    }
  }
  if (!f)
    return /* @__PURE__ */ y.createElement("main", null, /* @__PURE__ */ y.createElement("p", null, U || "Opening certificate stores…"), /* @__PURE__ */ y.createElement(je, { onClick: F }, "Retry"));
  const { status: Y, roots: Ce, personal: ct, card: Qe, index: Be, errors: qe } = f, Re = Y.session, ge = Ag(Y, Be), T = Qe.find((S) => S.slot === "9a"), B = T?.sshPublicKey, D = Y.profiles || [], ee = Qe.find((S) => S.slot === W);
  function ve(S, H = null) {
    const Q = H?.slot || W;
    confirm(
      H ? H.certificate ? "Reuse the key in " + Q + " and replace certificate " + H.certificate.serialNumber + "?" : "Resume with the existing key in " + Q + " for " + S.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + ye + " key in " + Q + "? PIN " + P + ", touch " + Ee + ". Interrupted issuance may leave a key on the card."
    ) && V(async () => {
      let pe;
      try {
        pe = await Fe("issue_yubikey_certificate", {
          request: {
            profileId: S.id,
            slot: Q,
            algorithm: ye,
            pinPolicy: P,
            touchPolicy: Ee,
            replaceExisting: !!H,
            expectedThumbprint: H?.certificate?.thumbprint ?? null
          }
        });
      } catch (re) {
        return String(re) + " · Check slot " + Q + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + pe.thumbprint + " · " + (pe.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  const r = [], x = [];
  for (const S of ct) {
    const H = ge.inventoryOrigin(S);
    H ? r.push({ c: S, origin: H }) : x.push(S);
  }
  function R(S, H = null, Q = null) {
    const pe = ge.pkiMountForCertificate(S), re = ge.isAppManageableCertificate(S) && (H || Q && Q !== "Self-issued"), at = ge.certificateLifecycle(S), nt = !H && (at.className === "neutral" || !re && !ge.isExpired(S)) ? "Valid" : at.label, jt = ge.isExpired(S), na = ge.tlsReadiness(S), Vt = ge.matchingConfiguredProfiles(S), _t = !H && !re && jt;
    function ka() {
      confirm(
        _t ? "Remove this expired local Windows copy only?" : "Revoke " + S.serialNumber + " at " + pe + " and remove the certificate? SSH access remains active. " + (H ? "The key remains in slot " + H.slot + "." : "")
      ) && V(async () => (H ? await Fe("remove_yubikey_certificate", {
        request: {
          slot: H.slot,
          serialNumber: S.serialNumber,
          pkiMount: pe
        }
      }) : await Fe("remove_personal_certificate", {
        request: {
          thumbprint: S.thumbprint,
          serialNumber: _t ? "" : S.serialNumber,
          pkiMount: _t ? null : pe,
          revoke: !_t
        }
      }), _t ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ y.createElement("article", { key: S.thumbprint }, /* @__PURE__ */ y.createElement("div", { className: "cert-heading" }, /* @__PURE__ */ y.createElement("strong", null, S.simpleName || S.subject || S.thumbprint), Q && /* @__PURE__ */ y.createElement("span", null, Q)), /* @__PURE__ */ y.createElement("p", null, nt, " · ", na.label, " ", ge.expiringSoon(S) && "· Expires soon"), /* @__PURE__ */ y.createElement("p", null, ge.certificatePurpose(S), " ·", " ", S.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ y.createElement("p", null, "Expires ", ge.formatCertificateDate(S.notAfter)), (H || Q && Q !== "Self-issued") && /* @__PURE__ */ y.createElement("p", null, ge.configuredProfileLabel(S)), na.message && /* @__PURE__ */ y.createElement("p", { role: "alert" }, na.message), /* @__PURE__ */ y.createElement("details", null, /* @__PURE__ */ y.createElement("summary", null, "Certificate details"), /* @__PURE__ */ y.createElement("p", null, S.subject), /* @__PURE__ */ y.createElement("p", null, "Issuer · ", S.issuer), /* @__PURE__ */ y.createElement("p", null, "Serial · ", S.serialNumber), /* @__PURE__ */ y.createElement("p", null, S.thumbprint), /* @__PURE__ */ y.createElement("p", null, [...S.emailNames || [], ...S.dnsNames || []].join(", "))), /* @__PURE__ */ y.createElement("div", { className: "flex flex-wrap gap-2" }, H && re && H.hasPrivateKey && Vt.map((Ka) => /* @__PURE__ */ y.createElement(
      je,
      {
        key: Ka.id,
        disabled: !Re,
        onClick: () => ve(Ka, H)
      },
      "Renew ",
      Ka.label
    )), (re || _t) && /* @__PURE__ */ y.createElement(
      je,
      {
        variant: "destructive",
        disabled: !_t && (!Re || !pe),
        onClick: ka
      },
      _t ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function j() {
    if (_) {
      try {
        await Fe("cancel_login");
      } catch (S) {
        q(String(S));
      }
      return;
    }
    g(!0), q("Finish sign-in in your browser.");
    try {
      await Fe("login"), q("Signed in.");
    } catch (S) {
      q(String(S));
    } finally {
      g(!1), await F();
    }
  }
  return /* @__PURE__ */ y.createElement("main", null, /* @__PURE__ */ y.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ y.createElement("div", null, /* @__PURE__ */ y.createElement("small", null, Y.deploymentName), /* @__PURE__ */ y.createElement("h1", null, "Certificates")), /* @__PURE__ */ y.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ y.createElement(
    je,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: X || _,
      onClick: F
    },
    /* @__PURE__ */ y.createElement(rv, { size: 16 })
  ), /* @__PURE__ */ y.createElement(
    je,
    {
      disabled: X || !Y.configured,
      onClick: () => Re ? V(async () => (await Fe("logout"), "Signed out.")) : j()
    },
    _ ? "Cancel" : Re ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ y.createElement("p", null, Re ? Re.identity + " · Session expires " + new Date(Re.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke mTLS certificates."), !Y.configured && /* @__PURE__ */ y.createElement("p", { role: "alert" }, Y.configurationMessage), /* @__PURE__ */ y.createElement("nav", { className: "flex flex-wrap gap-1" }, _g.map(([S, H]) => /* @__PURE__ */ y.createElement(
    je,
    {
      key: S,
      variant: m === S ? "default" : "ghost",
      "aria-pressed": m === S,
      onClick: () => o(S)
    },
    /* @__PURE__ */ y.createElement(H, { size: 15 }),
    S
  ))), U && /* @__PURE__ */ y.createElement("p", { role: "status" }, U), /* @__PURE__ */ y.createElement("fieldset", { disabled: X || _ }, m === "mTLS" && /* @__PURE__ */ y.createElement(y.Fragment, null, /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: (Y.deploymentName || "Northlake") + " mTLS",
      detail: "Choose where to create the private key for browser and client authentication."
    },
    /* @__PURE__ */ y.createElement("div", { role: "group", "aria-label": "Private key location", className: "key-location" }, /* @__PURE__ */ y.createElement(
      je,
      {
        "aria-pressed": A === "Windows",
        variant: A === "Windows" ? "default" : "outline",
        onClick: () => C("Windows")
      },
      /* @__PURE__ */ y.createElement(fm, { size: 16 }),
      " Windows"
    ), /* @__PURE__ */ y.createElement(
      je,
      {
        "aria-pressed": A === "YubiKey",
        variant: A === "YubiKey" ? "default" : "outline",
        onClick: () => C("YubiKey")
      },
      /* @__PURE__ */ y.createElement(om, { size: 16 }),
      " YubiKey PIV"
    )),
    /* @__PURE__ */ y.createElement("p", { className: "text-sm text-muted-foreground" }, A === "Windows" ? "This PC only. Windows keeps the key in your user account." : "Portable. The YubiKey must be connected to use the certificate.", " ", "Each request creates a separate certificate. The private key stays where it was created.")
  ), A === "Windows" ? /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: "Windows personal store",
      detail: "Use this Windows account on this PC. The private key stays in the Windows software key store."
    },
    qe[3] && /* @__PURE__ */ y.createElement("p", { role: "alert" }, qe[3]),
    !D.length && /* @__PURE__ */ y.createElement("p", null, "No profiles configured."),
    D.map((S) => {
      const H = Be.get(S.id) || [];
      return /* @__PURE__ */ y.createElement("article", { key: S.id }, /* @__PURE__ */ y.createElement("strong", null, S.label), /* @__PURE__ */ y.createElement("p", null, S.description), /* @__PURE__ */ y.createElement("p", null, H.length, " installed ·", " ", H.filter(ge.isExpired).length, " expired"), /* @__PURE__ */ y.createElement(
        je,
        {
          disabled: !Re || !!qe[3],
          onClick: () => {
            confirm(
              H.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && V(async () => {
              const Q = await Fe("issue_certificate", {
                profileId: S.id,
                replaceExisting: H.length > 0
              });
              return "Installed " + Q.thumbprint + " " + (Q.warnings || []).join(" ");
            });
          }
        },
        H.length ? "Replace in Windows" : "Install in Windows"
      ));
    })
  ) : /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: "YubiKey PIV enrollment",
      detail: "Create a key on the card or reuse an existing key. If the card flashes, touch it. Enrollment can also require the management key."
    },
    qe[2] && /* @__PURE__ */ y.createElement("p", { role: "alert" }, qe[2]),
    /* @__PURE__ */ y.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ y.createElement(
      oi,
      {
        title: "Slot",
        value: W,
        set: ne,
        items: Og
      }
    ), /* @__PURE__ */ y.createElement(
      "fieldset",
      {
        disabled: !ee || ee.hasPrivateKey || !!ee.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ y.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ y.createElement(
        oi,
        {
          title: "Algorithm",
          value: ye,
          set: ae,
          items: [
            "eccp256",
            "eccp384",
            "rsa2048",
            "rsa3072",
            "rsa4096"
          ]
        }
      ),
      /* @__PURE__ */ y.createElement(
        oi,
        {
          title: "PIN policy",
          value: P,
          set: Te,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ y.createElement(
        oi,
        {
          title: "Touch policy",
          value: Ee,
          set: G,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    W === "9a" && ee?.hasPrivateKey && /* @__PURE__ */ y.createElement("p", { className: "text-sm text-muted-foreground" }, "Slot 9a also supplies SSH. Renewing with the same key preserves its fingerprint. For a separate browser identity, choose Windows or an unused compatible slot."),
    W !== "9a" && /* @__PURE__ */ y.createElement("p", { role: "alert" }, "9a is the authentication slot. Other slots may not appear in browser certificate choosers."),
    !ee?.hasPrivateKey && !ee?.certificate && Ee === "never" && /* @__PURE__ */ y.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !ee?.hasPrivateKey && P === "never" && /* @__PURE__ */ y.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    ee && (ee.hasPrivateKey || ee.certificate) && /* @__PURE__ */ y.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    ee?.hasPrivateKey && !ee.certificate && /* @__PURE__ */ y.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    ee?.certificate && /* @__PURE__ */ y.createElement("div", { className: "slot-summary" }, /* @__PURE__ */ y.createElement("strong", null, "Slot ", W, " is occupied"), /* @__PURE__ */ y.createElement("p", null, ee.certificate.simpleName || ee.certificate.subject), /* @__PURE__ */ y.createElement("p", null, "Existing PIN and touch policies stay with this key. Review it in Inventory before replacing a certificate."), /* @__PURE__ */ y.createElement(je, { variant: "outline", onClick: () => o("Inventory") }, "View installed certificates")),
    D.map((S) => /* @__PURE__ */ y.createElement("article", { key: S.id }, /* @__PURE__ */ y.createElement("strong", null, S.label), /* @__PURE__ */ y.createElement("p", null, S.description), /* @__PURE__ */ y.createElement(
      je,
      {
        disabled: !Re || !ee || !!ee.certificate,
        onClick: () => ve(S, ee?.hasPrivateKey ? ee : null)
      },
      ee?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      W
    )))
  )), m === "Inventory" && /* @__PURE__ */ y.createElement(y.Fragment, null, /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: "Installed certificates",
      detail: "Windows · Current user · Personal"
    },
    qe[1] ? /* @__PURE__ */ y.createElement("p", { role: "alert" }, qe[1]) : ct.length ? /* @__PURE__ */ y.createElement(y.Fragment, null, /* @__PURE__ */ y.createElement("div", { className: "cert-list" }, /* @__PURE__ */ y.createElement("h2", { className: "cert-label" }, Y.deploymentName || "OpenBao", " and self-issued", /* @__PURE__ */ y.createElement("span", null, r.length)), r.map(({ c: S, origin: H }) => R(S, null, H)), !r.length && /* @__PURE__ */ y.createElement("p", null, "No matching certificates installed.")), x.length > 0 && /* @__PURE__ */ y.createElement("details", { className: "other-certs" }, /* @__PURE__ */ y.createElement("summary", null, "Not managed by this app ", /* @__PURE__ */ y.createElement("span", null, x.length)), x.map((S) => R(S)))) : /* @__PURE__ */ y.createElement("p", null, "No personal certificates.")
  ), /* @__PURE__ */ y.createElement(Bl, { title: "On the YubiKey", detail: "PIV slots on the connected card" }, qe[2] && /* @__PURE__ */ y.createElement("p", { role: "alert" }, qe[2]), !Qe.length && !qe[2] && /* @__PURE__ */ y.createElement("p", null, "Connect a YubiKey and refresh."), Qe.map((S) => /* @__PURE__ */ y.createElement("div", { key: S.slot }, /* @__PURE__ */ y.createElement("strong", null, S.slot, " · ", S.label), /* @__PURE__ */ y.createElement("p", null, S.hasPrivateKey ? [
    S.keyAlgorithm,
    "PIN " + S.pinPolicy,
    "Touch " + S.touchPolicy
  ].join(" · ") : "No private key detected"), S.certificate ? R(S.certificate, S) : /* @__PURE__ */ y.createElement("p", null, "No certificate"))))), m === "SSH" && /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: "SSH access",
      detail: "YubiKey required · PIV authentication slot 9a. One approval covers both pilot hosts."
    },
    qe[2] || (B ? /* @__PURE__ */ y.createElement(y.Fragment, null, /* @__PURE__ */ y.createElement("p", { className: "text-sm text-muted-foreground" }, "Current key: PIN ", T?.pinPolicy || "unknown", " · Touch ", T?.touchPolicy || "unknown", ".", T?.touchPolicy?.toLowerCase() === "cached" && " Touch is cached for 15 seconds.", " ", "New-key defaults never change existing keys."), /* @__PURE__ */ y.createElement(zg, { key: B, value: B })) : /* @__PURE__ */ y.createElement("p", null, "Insert a YubiKey with a P-256 or RSA-2048 authentication certificate in 9a and refresh. Go to mTLS → YubiKey PIV to enroll slot 9a."))
  ), m === "Trust" && /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    qe[0] || (Ce.length ? Ce.map((S) => /* @__PURE__ */ y.createElement("article", { key: S.id }, /* @__PURE__ */ y.createElement("strong", null, S.subject), /* @__PURE__ */ y.createElement("p", { className: "font-mono break-all" }, S.fingerprint), /* @__PURE__ */ y.createElement("p", null, S.installed ? "Trusted for this user" : S.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", S.notBefore, " – ", S.notAfter), /* @__PURE__ */ y.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ y.createElement(
      je,
      {
        variant: S.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (S.installed ? "Remove trust for " : "Trust ") + S.subject + `?
` + S.fingerprint
          ) && V(
            () => Fe(
              S.installed ? "remove_root" : "install_root",
              { rootId: S.id }
            )
          );
        }
      },
      S.installed ? "Remove" : "Trust"
    ), S.installed && S.refreshable && /* @__PURE__ */ y.createElement(
      je,
      {
        variant: "outline",
        onClick: () => V(async () => {
          const H = await Fe("check_root_update", {
            rootId: S.id
          });
          return H.installed ? "Already current." : confirm(
            `Trust updated root?
` + H.subject + `
SHA256 ` + H.fingerprint
          ) ? (await Fe("approve_root_update", {
            rootId: H.id,
            expectedFingerprint: H.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  ), m === "Settings" && /* @__PURE__ */ y.createElement(
    Bl,
    {
      title: "Server settings",
      detail: Y.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ y.createElement(
      je,
      {
        variant: "outline",
        disabled: !Y.configured,
        onClick: () => V(async () => "Connection trusted. " + ((await Fe("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ y.createElement(
      "form",
      {
        key: JSON.stringify(Y.serverSettings),
        onSubmit: (S) => {
          S.preventDefault();
          const H = Object.fromEntries(
            Array.from(new FormData(S.currentTarget), ([Q, pe]) => [
              Q,
              String(pe).trim() || null
            ])
          );
          V(async () => (await Fe("save_server_settings", {
            settings: { ...H, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ y.createElement("fieldset", { disabled: !!Re || _, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([S, H]) => /* @__PURE__ */ y.createElement("label", { key: S }, H, /* @__PURE__ */ y.createElement(
        si,
        {
          required: S !== "namespace",
          name: S,
          defaultValue: Y.serverSettings[S] || ""
        }
      ))), /* @__PURE__ */ y.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ y.createElement(je, { type: "submit" }, "Save settings"), /* @__PURE__ */ y.createElement(
        je,
        {
          type: "button",
          variant: "outline",
          disabled: !Y.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && V(async () => (await Fe("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
ev.createRoot(document.getElementById("root")).render(/* @__PURE__ */ y.createElement(xg, null));
