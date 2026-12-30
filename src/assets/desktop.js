function Vh(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Mf = { exports: {} }, lt = {};
var Gd;
function Zh() {
  if (Gd) return lt;
  Gd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), _ = /* @__PURE__ */ Symbol.for("react.profiler"), C = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), q = /* @__PURE__ */ Symbol.for("react.forward_ref"), M = /* @__PURE__ */ Symbol.for("react.suspense"), b = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), B = /* @__PURE__ */ Symbol.for("react.activity"), F = Symbol.iterator;
  function et(m) {
    return m === null || typeof m != "object" ? null : (m = F && m[F] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var at = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ft = Object.assign, it = {};
  function zt(m, r, T) {
    this.props = m, this.context = r, this.refs = it, this.updater = T || at;
  }
  zt.prototype.isReactComponent = {}, zt.prototype.setState = function(m, r) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, r, "setState");
  }, zt.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function Tt() {
  }
  Tt.prototype = zt.prototype;
  function Y(m, r, T) {
    this.props = m, this.context = r, this.refs = it, this.updater = T || at;
  }
  var G = Y.prototype = new Tt();
  G.constructor = Y, ft(G, zt.prototype), G.isPureReactComponent = !0;
  var V = Array.isArray;
  function Z() {
  }
  var J = { H: null, A: null, T: null, S: null }, w = Object.prototype.hasOwnProperty;
  function Nt(m, r, T) {
    var U = T.ref;
    return {
      $$typeof: f,
      type: m,
      key: r,
      ref: U !== void 0 ? U : null,
      props: T
    };
  }
  function ie(m, r) {
    return Nt(m.type, r, m.props);
  }
  function Dt(m) {
    return typeof m == "object" && m !== null && m.$$typeof === f;
  }
  function bt(m) {
    var r = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(T) {
      return r[T];
    });
  }
  var Ht = /\/+/g;
  function Ft(m, r) {
    return typeof m == "object" && m !== null && m.key != null ? bt("" + m.key) : r.toString(36);
  }
  function Bt(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(Z, Z) : (m.status = "pending", m.then(
          function(r) {
            m.status === "pending" && (m.status = "fulfilled", m.value = r);
          },
          function(r) {
            m.status === "pending" && (m.status = "rejected", m.reason = r);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function z(m, r, T, U, k) {
    var P = typeof m;
    (P === "undefined" || P === "boolean") && (m = null);
    var W = !1;
    if (m === null) W = !0;
    else
      switch (P) {
        case "bigint":
        case "string":
        case "number":
          W = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case f:
            case h:
              W = !0;
              break;
            case j:
              return W = m._init, z(
                W(m._payload),
                r,
                T,
                U,
                k
              );
          }
      }
    if (W)
      return k = k(m), W = U === "" ? "." + Ft(m, 0) : U, V(k) ? (T = "", W != null && (T = W.replace(Ht, "$&/") + "/"), z(k, r, T, "", function(ce) {
        return ce;
      })) : k != null && (Dt(k) && (k = ie(
        k,
        T + (k.key == null || m && m.key === k.key ? "" : ("" + k.key).replace(
          Ht,
          "$&/"
        ) + "/") + W
      )), r.push(k)), 1;
    W = 0;
    var Ct = U === "" ? "." : U + ":";
    if (V(m))
      for (var At = 0; At < m.length; At++)
        U = m[At], P = Ct + Ft(U, At), W += z(
          U,
          r,
          T,
          P,
          k
        );
    else if (At = et(m), typeof At == "function")
      for (m = At.call(m), At = 0; !(U = m.next()).done; )
        U = U.value, P = Ct + Ft(U, At++), W += z(
          U,
          r,
          T,
          P,
          k
        );
    else if (P === "object") {
      if (typeof m.then == "function")
        return z(
          Bt(m),
          r,
          T,
          U,
          k
        );
      throw r = String(m), Error(
        "Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return W;
  }
  function H(m, r, T) {
    if (m == null) return m;
    var U = [], k = 0;
    return z(m, U, "", "", function(P) {
      return r.call(T, P, k++);
    }), U;
  }
  function D(m) {
    if (m._status === -1) {
      var r = m._result;
      r = r(), r.then(
        function(T) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = T);
        },
        function(T) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = T);
        }
      ), m._status === -1 && (m._status = 0, m._result = r);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var rt = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var r = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(r)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  }, ht = {
    map: H,
    forEach: function(m, r, T) {
      H(
        m,
        function() {
          r.apply(this, arguments);
        },
        T
      );
    },
    count: function(m) {
      var r = 0;
      return H(m, function() {
        r++;
      }), r;
    },
    toArray: function(m) {
      return H(m, function(r) {
        return r;
      }) || [];
    },
    only: function(m) {
      if (!Dt(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return lt.Activity = B, lt.Children = ht, lt.Component = zt, lt.Fragment = y, lt.Profiler = _, lt.PureComponent = Y, lt.StrictMode = s, lt.Suspense = M, lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, lt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return J.H.useMemoCache(m);
    }
  }, lt.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, lt.cacheSignal = function() {
    return null;
  }, lt.cloneElement = function(m, r, T) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var U = ft({}, m.props), k = m.key;
    if (r != null)
      for (P in r.key !== void 0 && (k = "" + r.key), r)
        !w.call(r, P) || P === "key" || P === "__self" || P === "__source" || P === "ref" && r.ref === void 0 || (U[P] = r[P]);
    var P = arguments.length - 2;
    if (P === 1) U.children = T;
    else if (1 < P) {
      for (var W = Array(P), Ct = 0; Ct < P; Ct++)
        W[Ct] = arguments[Ct + 2];
      U.children = W;
    }
    return Nt(m.type, k, U);
  }, lt.createContext = function(m) {
    return m = {
      $$typeof: R,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: C,
      _context: m
    }, m;
  }, lt.createElement = function(m, r, T) {
    var U, k = {}, P = null;
    if (r != null)
      for (U in r.key !== void 0 && (P = "" + r.key), r)
        w.call(r, U) && U !== "key" && U !== "__self" && U !== "__source" && (k[U] = r[U]);
    var W = arguments.length - 2;
    if (W === 1) k.children = T;
    else if (1 < W) {
      for (var Ct = Array(W), At = 0; At < W; At++)
        Ct[At] = arguments[At + 2];
      k.children = Ct;
    }
    if (m && m.defaultProps)
      for (U in W = m.defaultProps, W)
        k[U] === void 0 && (k[U] = W[U]);
    return Nt(m, P, k);
  }, lt.createRef = function() {
    return { current: null };
  }, lt.forwardRef = function(m) {
    return { $$typeof: q, render: m };
  }, lt.isValidElement = Dt, lt.lazy = function(m) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: m },
      _init: D
    };
  }, lt.memo = function(m, r) {
    return {
      $$typeof: b,
      type: m,
      compare: r === void 0 ? null : r
    };
  }, lt.startTransition = function(m) {
    var r = J.T, T = {};
    J.T = T;
    try {
      var U = m(), k = J.S;
      k !== null && k(T, U), typeof U == "object" && U !== null && typeof U.then == "function" && U.then(Z, rt);
    } catch (P) {
      rt(P);
    } finally {
      r !== null && T.types !== null && (r.types = T.types), J.T = r;
    }
  }, lt.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, lt.use = function(m) {
    return J.H.use(m);
  }, lt.useActionState = function(m, r, T) {
    return J.H.useActionState(m, r, T);
  }, lt.useCallback = function(m, r) {
    return J.H.useCallback(m, r);
  }, lt.useContext = function(m) {
    return J.H.useContext(m);
  }, lt.useDebugValue = function() {
  }, lt.useDeferredValue = function(m, r) {
    return J.H.useDeferredValue(m, r);
  }, lt.useEffect = function(m, r) {
    return J.H.useEffect(m, r);
  }, lt.useEffectEvent = function(m) {
    return J.H.useEffectEvent(m);
  }, lt.useId = function() {
    return J.H.useId();
  }, lt.useImperativeHandle = function(m, r, T) {
    return J.H.useImperativeHandle(m, r, T);
  }, lt.useInsertionEffect = function(m, r) {
    return J.H.useInsertionEffect(m, r);
  }, lt.useLayoutEffect = function(m, r) {
    return J.H.useLayoutEffect(m, r);
  }, lt.useMemo = function(m, r) {
    return J.H.useMemo(m, r);
  }, lt.useOptimistic = function(m, r) {
    return J.H.useOptimistic(m, r);
  }, lt.useReducer = function(m, r, T) {
    return J.H.useReducer(m, r, T);
  }, lt.useRef = function(m) {
    return J.H.useRef(m);
  }, lt.useState = function(m) {
    return J.H.useState(m);
  }, lt.useSyncExternalStore = function(m, r, T) {
    return J.H.useSyncExternalStore(
      m,
      r,
      T
    );
  }, lt.useTransition = function() {
    return J.H.useTransition();
  }, lt.version = "19.2.3", lt;
}
var wd;
function Bf() {
  return wd || (wd = 1, Mf.exports = Zh()), Mf.exports;
}
var tt = Bf();
const p = /* @__PURE__ */ Vh(tt);
var xf = { exports: {} }, Yn = {}, Nf = { exports: {} }, Cf = {};
var Xd;
function kh() {
  return Xd || (Xd = 1, (function(f) {
    function h(z, H) {
      var D = z.length;
      z.push(H);
      t: for (; 0 < D; ) {
        var rt = D - 1 >>> 1, ht = z[rt];
        if (0 < _(ht, H))
          z[rt] = H, z[D] = ht, D = rt;
        else break t;
      }
    }
    function y(z) {
      return z.length === 0 ? null : z[0];
    }
    function s(z) {
      if (z.length === 0) return null;
      var H = z[0], D = z.pop();
      if (D !== H) {
        z[0] = D;
        t: for (var rt = 0, ht = z.length, m = ht >>> 1; rt < m; ) {
          var r = 2 * (rt + 1) - 1, T = z[r], U = r + 1, k = z[U];
          if (0 > _(T, D))
            U < ht && 0 > _(k, T) ? (z[rt] = k, z[U] = D, rt = U) : (z[rt] = T, z[r] = D, rt = r);
          else if (U < ht && 0 > _(k, D))
            z[rt] = k, z[U] = D, rt = U;
          else break t;
        }
      }
      return H;
    }
    function _(z, H) {
      var D = z.sortIndex - H.sortIndex;
      return D !== 0 ? D : z.id - H.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var C = performance;
      f.unstable_now = function() {
        return C.now();
      };
    } else {
      var R = Date, q = R.now();
      f.unstable_now = function() {
        return R.now() - q;
      };
    }
    var M = [], b = [], j = 1, B = null, F = 3, et = !1, at = !1, ft = !1, it = !1, zt = typeof setTimeout == "function" ? setTimeout : null, Tt = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function G(z) {
      for (var H = y(b); H !== null; ) {
        if (H.callback === null) s(b);
        else if (H.startTime <= z)
          s(b), H.sortIndex = H.expirationTime, h(M, H);
        else break;
        H = y(b);
      }
    }
    function V(z) {
      if (ft = !1, G(z), !at)
        if (y(M) !== null)
          at = !0, Z || (Z = !0, bt());
        else {
          var H = y(b);
          H !== null && Bt(V, H.startTime - z);
        }
    }
    var Z = !1, J = -1, w = 5, Nt = -1;
    function ie() {
      return it ? !0 : !(f.unstable_now() - Nt < w);
    }
    function Dt() {
      if (it = !1, Z) {
        var z = f.unstable_now();
        Nt = z;
        var H = !0;
        try {
          t: {
            at = !1, ft && (ft = !1, Tt(J), J = -1), et = !0;
            var D = F;
            try {
              e: {
                for (G(z), B = y(M); B !== null && !(B.expirationTime > z && ie()); ) {
                  var rt = B.callback;
                  if (typeof rt == "function") {
                    B.callback = null, F = B.priorityLevel;
                    var ht = rt(
                      B.expirationTime <= z
                    );
                    if (z = f.unstable_now(), typeof ht == "function") {
                      B.callback = ht, G(z), H = !0;
                      break e;
                    }
                    B === y(M) && s(M), G(z);
                  } else s(M);
                  B = y(M);
                }
                if (B !== null) H = !0;
                else {
                  var m = y(b);
                  m !== null && Bt(
                    V,
                    m.startTime - z
                  ), H = !1;
                }
              }
              break t;
            } finally {
              B = null, F = D, et = !1;
            }
            H = void 0;
          }
        } finally {
          H ? bt() : Z = !1;
        }
      }
    }
    var bt;
    if (typeof Y == "function")
      bt = function() {
        Y(Dt);
      };
    else if (typeof MessageChannel < "u") {
      var Ht = new MessageChannel(), Ft = Ht.port2;
      Ht.port1.onmessage = Dt, bt = function() {
        Ft.postMessage(null);
      };
    } else
      bt = function() {
        zt(Dt, 0);
      };
    function Bt(z, H) {
      J = zt(function() {
        z(f.unstable_now());
      }, H);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, f.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : w = 0 < z ? Math.floor(1e3 / z) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return F;
    }, f.unstable_next = function(z) {
      switch (F) {
        case 1:
        case 2:
        case 3:
          var H = 3;
          break;
        default:
          H = F;
      }
      var D = F;
      F = H;
      try {
        return z();
      } finally {
        F = D;
      }
    }, f.unstable_requestPaint = function() {
      it = !0;
    }, f.unstable_runWithPriority = function(z, H) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var D = F;
      F = z;
      try {
        return H();
      } finally {
        F = D;
      }
    }, f.unstable_scheduleCallback = function(z, H, D) {
      var rt = f.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? rt + D : rt) : D = rt, z) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = D + ht, z = {
        id: j++,
        callback: H,
        priorityLevel: z,
        startTime: D,
        expirationTime: ht,
        sortIndex: -1
      }, D > rt ? (z.sortIndex = D, h(b, z), y(M) === null && z === y(b) && (ft ? (Tt(J), J = -1) : ft = !0, Bt(V, D - rt))) : (z.sortIndex = ht, h(M, z), at || et || (at = !0, Z || (Z = !0, bt()))), z;
    }, f.unstable_shouldYield = ie, f.unstable_wrapCallback = function(z) {
      var H = F;
      return function() {
        var D = F;
        F = H;
        try {
          return z.apply(this, arguments);
        } finally {
          F = D;
        }
      };
    };
  })(Cf)), Cf;
}
var Qd;
function Kh() {
  return Qd || (Qd = 1, Nf.exports = kh()), Nf.exports;
}
var Df = { exports: {} }, ne = {};
var Ld;
function Jh() {
  if (Ld) return ne;
  Ld = 1;
  var f = Bf();
  function h(M) {
    var b = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        b += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + M + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var s = {
    d: {
      f: y,
      r: function() {
        throw Error(h(522));
      },
      D: y,
      C: y,
      L: y,
      m: y,
      X: y,
      S: y,
      M: y
    },
    p: 0,
    findDOMNode: null
  }, _ = /* @__PURE__ */ Symbol.for("react.portal");
  function C(M, b, j) {
    var B = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: B == null ? null : "" + B,
      children: M,
      containerInfo: b,
      implementation: j
    };
  }
  var R = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(M, b) {
    if (M === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, ne.createPortal = function(M, b) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(h(299));
    return C(M, b, null, j);
  }, ne.flushSync = function(M) {
    var b = R.T, j = s.p;
    try {
      if (R.T = null, s.p = 2, M) return M();
    } finally {
      R.T = b, s.p = j, s.d.f();
    }
  }, ne.preconnect = function(M, b) {
    typeof M == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, s.d.C(M, b));
  }, ne.prefetchDNS = function(M) {
    typeof M == "string" && s.d.D(M);
  }, ne.preinit = function(M, b) {
    if (typeof M == "string" && b && typeof b.as == "string") {
      var j = b.as, B = q(j, b.crossOrigin), F = typeof b.integrity == "string" ? b.integrity : void 0, et = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      j === "style" ? s.d.S(
        M,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: B,
          integrity: F,
          fetchPriority: et
        }
      ) : j === "script" && s.d.X(M, {
        crossOrigin: B,
        integrity: F,
        fetchPriority: et,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, ne.preinitModule = function(M, b) {
    if (typeof M == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var j = q(
            b.as,
            b.crossOrigin
          );
          s.d.M(M, {
            crossOrigin: j,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0
          });
        }
      } else b == null && s.d.M(M);
  }, ne.preload = function(M, b) {
    if (typeof M == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var j = b.as, B = q(j, b.crossOrigin);
      s.d.L(M, j, {
        crossOrigin: B,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, ne.preloadModule = function(M, b) {
    if (typeof M == "string")
      if (b) {
        var j = q(b.as, b.crossOrigin);
        s.d.m(M, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: j,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0
        });
      } else s.d.m(M);
  }, ne.requestFormReset = function(M) {
    s.d.r(M);
  }, ne.unstable_batchedUpdates = function(M, b) {
    return M(b);
  }, ne.useFormState = function(M, b, j) {
    return R.H.useFormState(M, b, j);
  }, ne.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, ne.version = "19.2.3", ne;
}
var Vd;
function Wh() {
  if (Vd) return Df.exports;
  Vd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (h) {
        console.error(h);
      }
  }
  return f(), Df.exports = Jh(), Df.exports;
}
var Zd;
function $h() {
  if (Zd) return Yn;
  Zd = 1;
  var f = Kh(), h = Bf(), y = Wh();
  function s(t) {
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
  function q(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function M(t) {
    if (C(t) !== t)
      throw Error(s(188));
  }
  function b(t) {
    var e = t.alternate;
    if (!e) {
      if (e = C(t), e === null) throw Error(s(188));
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
        throw Error(s(188));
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
          if (!i) throw Error(s(189));
        }
      }
      if (l.alternate !== a) throw Error(s(190));
    }
    if (l.tag !== 3) throw Error(s(188));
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
  var B = Object.assign, F = /* @__PURE__ */ Symbol.for("react.element"), et = /* @__PURE__ */ Symbol.for("react.transitional.element"), at = /* @__PURE__ */ Symbol.for("react.portal"), ft = /* @__PURE__ */ Symbol.for("react.fragment"), it = /* @__PURE__ */ Symbol.for("react.strict_mode"), zt = /* @__PURE__ */ Symbol.for("react.profiler"), Tt = /* @__PURE__ */ Symbol.for("react.consumer"), Y = /* @__PURE__ */ Symbol.for("react.context"), G = /* @__PURE__ */ Symbol.for("react.forward_ref"), V = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), J = /* @__PURE__ */ Symbol.for("react.memo"), w = /* @__PURE__ */ Symbol.for("react.lazy"), Nt = /* @__PURE__ */ Symbol.for("react.activity"), ie = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Dt = Symbol.iterator;
  function bt(t) {
    return t === null || typeof t != "object" ? null : (t = Dt && t[Dt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Ht = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ft(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Ht ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ft:
        return "Fragment";
      case zt:
        return "Profiler";
      case it:
        return "StrictMode";
      case V:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case Nt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case at:
          return "Portal";
        case Y:
          return t.displayName || "Context";
        case Tt:
          return (t._context.displayName || "Context") + ".Consumer";
        case G:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case J:
          return e = t.displayName || null, e !== null ? e : Ft(t.type) || "Memo";
        case w:
          e = t._payload, t = t._init;
          try {
            return Ft(t(e));
          } catch {
          }
      }
    return null;
  }
  var Bt = Array.isArray, z = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, rt = [], ht = -1;
  function m(t) {
    return { current: t };
  }
  function r(t) {
    0 > ht || (t.current = rt[ht], rt[ht] = null, ht--);
  }
  function T(t, e) {
    ht++, rt[ht] = t.current, t.current = e;
  }
  var U = m(null), k = m(null), P = m(null), W = m(null);
  function Ct(t, e) {
    switch (T(P, e), T(k, t), T(U, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? fd(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = fd(e), t = sd(e, t);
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
    r(U), T(U, t);
  }
  function At() {
    r(U), r(k), r(P);
  }
  function ce(t) {
    t.memoizedState !== null && T(W, t);
    var e = U.current, l = sd(e, t.type);
    e !== l && (T(k, t), T(U, l));
  }
  function Ge(t) {
    k.current === t && (r(U), r(k)), W.current === t && (r(W), Rn._currentValue = D);
  }
  var It, wn;
  function qe(t) {
    if (It === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        It = e && e[1] || "", wn = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + It + t + wn;
  }
  var si = !1;
  function oi(t, e) {
    if (!t || si) return "";
    si = !0;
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
                } catch (A) {
                  var E = A;
                }
                Reflect.construct(t, [], N);
              } else {
                try {
                  N.call();
                } catch (A) {
                  E = A;
                }
                t.call(N.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                E = A;
              }
              (N = t()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (A) {
            if (A && E && typeof A.stack == "string")
              return [A.stack, E.stack];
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
        var o = i.split(`
`), S = c.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < S.length && !S[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === S.length)
          for (a = o.length - 1, n = S.length - 1; 1 <= a && 0 <= n && o[a] !== S[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== S[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== S[n]) {
                  var O = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", t.displayName)), O;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      si = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? qe(l) : "";
  }
  function Em(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return qe(t.type);
      case 16:
        return qe("Lazy");
      case 13:
        return t.child !== e && e !== null ? qe("Suspense Fallback") : qe("Suspense");
      case 19:
        return qe("SuspenseList");
      case 0:
      case 15:
        return oi(t.type, !1);
      case 11:
        return oi(t.type.render, !1);
      case 1:
        return oi(t.type, !0);
      case 31:
        return qe("Activity");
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
  var ri = Object.prototype.hasOwnProperty, di = f.unstable_scheduleCallback, mi = f.unstable_cancelCallback, zm = f.unstable_shouldYield, Tm = f.unstable_requestPaint, he = f.unstable_now, Am = f.unstable_getCurrentPriorityLevel, Gf = f.unstable_ImmediatePriority, wf = f.unstable_UserBlockingPriority, Xn = f.unstable_NormalPriority, _m = f.unstable_LowPriority, Xf = f.unstable_IdlePriority, Om = f.log, Mm = f.unstable_setDisableYieldValue, Va = null, ve = null;
  function sl(t) {
    if (typeof Om == "function" && Mm(t), ve && typeof ve.setStrictMode == "function")
      try {
        ve.setStrictMode(Va, t);
      } catch {
      }
  }
  var ge = Math.clz32 ? Math.clz32 : Cm, xm = Math.log, Nm = Math.LN2;
  function Cm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (xm(t) / Nm | 0) | 0;
  }
  var Qn = 256, Ln = 262144, Vn = 4194304;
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
  function yi(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function ka(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Um(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, o = t.expirationTimes, S = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var O = 31 - ge(l), N = 1 << O;
      c[O] = 0, o[O] = -1;
      var E = S[O];
      if (E !== null)
        for (S[O] = null, O = 0; O < E.length; O++) {
          var A = E[O];
          A !== null && (A.lane &= -536870913);
        }
      l &= ~N;
    }
    a !== 0 && Lf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function Lf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - ge(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Vf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - ge(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Zf(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : hi(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function hi(t) {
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
  function vi(t) {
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
  var ol = Math.random().toString(36).slice(2), Pt = "__reactFiber$" + ol, fe = "__reactProps$" + ol, aa = "__reactContainer$" + ol, gi = "__reactEvents$" + ol, Rm = "__reactListeners$" + ol, Hm = "__reactHandles$" + ol, Jf = "__reactResources$" + ol, Ka = "__reactMarker$" + ol;
  function pi(t) {
    delete t[Pt], delete t[fe], delete t[gi], delete t[Rm], delete t[Hm];
  }
  function na(t) {
    var e = t[Pt];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[aa] || l[Pt]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = vd(t); t !== null; ) {
            if (l = t[Pt]) return l;
            t = vd(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function ua(t) {
    if (t = t[Pt] || t[aa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ja(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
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
    return ri.call(If, t) ? !0 : ri.call(Ff, t) ? !1 : qm.test(t) ? If[t] = !0 : (Ff[t] = !0, !1);
  }
  function kn(t, e, l) {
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
  function Ve(t, e, l, a) {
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
  function _e(t) {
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
  function bi(t) {
    if (!t._valueTracker) {
      var e = Pf(t) ? "checked" : "value";
      t._valueTracker = Ym(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function ts(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Pf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  function Jn(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var jm = /[\n"\\]/g;
  function Oe(t) {
    return t.replace(
      jm,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Si(t, e, l, a, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? Ei(t, i, _e(e)) : l != null ? Ei(t, i, _e(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + _e(c) : t.removeAttribute("name");
  }
  function es(t, e, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        bi(t);
        return;
      }
      l = l != null ? "" + _e(l) : "", e = e != null ? "" + _e(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), bi(t);
  }
  function Ei(t, e, l) {
    e === "number" && Jn(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l);
  }
  function fa(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + _e(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function ls(t, e, l) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + _e(l) : "";
  }
  function as(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(s(92));
        if (Bt(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = _e(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), bi(t);
  }
  function sa(t, e) {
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
  function ns(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Gm.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function us(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(s(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && ns(t, n, a);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && ns(t, u, e[u]);
  }
  function zi(t) {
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
  function Wn(t) {
    return Xm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ze() {
  }
  var Ti = null;
  function Ai(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var oa = null, ra = null;
  function is(t) {
    var e = ua(t);
    if (e && (t = e.stateNode)) {
      var l = t[fe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Si(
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
              'input[name="' + Oe(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[fe] || null;
                if (!n) throw Error(s(90));
                Si(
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
              a = l[e], a.form === t.form && ts(a);
          }
          break t;
        case "textarea":
          ls(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && fa(t, !!l.multiple, e, !1);
      }
    }
  }
  var _i = !1;
  function cs(t, e, l) {
    if (_i) return t(e, l);
    _i = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (_i = !1, (oa !== null || ra !== null) && (Bu(), oa && (e = oa, t = ra, ra = oa = null, is(e), t)))
        for (e = 0; e < t.length; e++) is(t[e]);
    }
  }
  function Wa(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[fe] || null;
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
        s(231, e, typeof l)
      );
    return l;
  }
  var ke = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Oi = !1;
  if (ke)
    try {
      var $a = {};
      Object.defineProperty($a, "passive", {
        get: function() {
          Oi = !0;
        }
      }), window.addEventListener("test", $a, $a), window.removeEventListener("test", $a, $a);
    } catch {
      Oi = !1;
    }
  var rl = null, Mi = null, $n = null;
  function fs() {
    if ($n) return $n;
    var t, e = Mi, l = e.length, a, n = "value" in rl ? rl.value : rl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return $n = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Fn(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function In() {
    return !0;
  }
  function ss() {
    return !1;
  }
  function se(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? In : ss, this.isPropagationStopped = ss, this;
    }
    return B(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = In);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = In);
      },
      persist: function() {
      },
      isPersistent: In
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
  }, Pn = se(Yl), Fa = B({}, Yl, { view: 0, detail: 0 }), Qm = se(Fa), xi, Ni, Ia, tu = B({}, Fa, {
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
    getModifierState: Di,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Ia && (Ia && t.type === "mousemove" ? (xi = t.screenX - Ia.screenX, Ni = t.screenY - Ia.screenY) : Ni = xi = 0, Ia = t), xi);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ni;
    }
  }), os = se(tu), Lm = B({}, tu, { dataTransfer: 0 }), Vm = se(Lm), Zm = B({}, Fa, { relatedTarget: 0 }), Ci = se(Zm), km = B({}, Yl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Km = se(km), Jm = B({}, Yl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Wm = se(Jm), $m = B({}, Yl, { data: 0 }), rs = se($m), Fm = {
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
  function Di() {
    return ty;
  }
  var ey = B({}, Fa, {
    key: function(t) {
      if (t.key) {
        var e = Fm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Fn(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Im[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Di,
    charCode: function(t) {
      return t.type === "keypress" ? Fn(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Fn(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), ly = se(ey), ay = B({}, tu, {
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
  }), ds = se(ay), ny = B({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Di
  }), uy = se(ny), iy = B({}, Yl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), cy = se(iy), fy = B({}, tu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), sy = se(fy), oy = B({}, Yl, {
    newState: 0,
    oldState: 0
  }), ry = se(oy), dy = [9, 13, 27, 32], Ui = ke && "CompositionEvent" in window, Pa = null;
  ke && "documentMode" in document && (Pa = document.documentMode);
  var my = ke && "TextEvent" in window && !Pa, ms = ke && (!Ui || Pa && 8 < Pa && 11 >= Pa), ys = " ", hs = !1;
  function vs(t, e) {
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
  function gs(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var da = !1;
  function yy(t, e) {
    switch (t) {
      case "compositionend":
        return gs(e);
      case "keypress":
        return e.which !== 32 ? null : (hs = !0, ys);
      case "textInput":
        return t = e.data, t === ys && hs ? null : t;
      default:
        return null;
    }
  }
  function hy(t, e) {
    if (da)
      return t === "compositionend" || !Ui && vs(t, e) ? (t = fs(), $n = Mi = rl = null, da = !1, t) : null;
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
        return ms && e.locale !== "ko" ? null : e.data;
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
  function ps(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!vy[t.type] : e === "textarea";
  }
  function bs(t, e, l, a) {
    oa ? ra ? ra.push(a) : ra = [a] : oa = a, e = Lu(e, "onChange"), 0 < e.length && (l = new Pn(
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
  function eu(t) {
    var e = Ja(t);
    if (ts(e)) return t;
  }
  function Ss(t, e) {
    if (t === "change") return e;
  }
  var Es = !1;
  if (ke) {
    var Ri;
    if (ke) {
      var Hi = "oninput" in document;
      if (!Hi) {
        var zs = document.createElement("div");
        zs.setAttribute("oninput", "return;"), Hi = typeof zs.oninput == "function";
      }
      Ri = Hi;
    } else Ri = !1;
    Es = Ri && (!document.documentMode || 9 < document.documentMode);
  }
  function Ts() {
    tn && (tn.detachEvent("onpropertychange", As), en = tn = null);
  }
  function As(t) {
    if (t.propertyName === "value" && eu(en)) {
      var e = [];
      bs(
        e,
        en,
        t,
        Ai(t)
      ), cs(gy, e);
    }
  }
  function py(t, e, l) {
    t === "focusin" ? (Ts(), tn = e, en = l, tn.attachEvent("onpropertychange", As)) : t === "focusout" && Ts();
  }
  function by(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return eu(en);
  }
  function Sy(t, e) {
    if (t === "click") return eu(e);
  }
  function Ey(t, e) {
    if (t === "input" || t === "change")
      return eu(e);
  }
  function zy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var pe = typeof Object.is == "function" ? Object.is : zy;
  function ln(t, e) {
    if (pe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ri.call(e, n) || !pe(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function _s(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Os(t, e) {
    var l = _s(t);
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
      l = _s(l);
    }
  }
  function Ms(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ms(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function xs(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Jn(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Jn(t.document);
    }
    return e;
  }
  function qi(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Ty = ke && "documentMode" in document && 11 >= document.documentMode, ma = null, Bi = null, an = null, Yi = !1;
  function Ns(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Yi || ma == null || ma !== Jn(a) || (a = ma, "selectionStart" in a && qi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), an && ln(an, a) || (an = a, a = Lu(Bi, "onSelect"), 0 < a.length && (e = new Pn(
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
  }, ji = {}, Cs = {};
  ke && (Cs = document.createElement("div").style, "AnimationEvent" in window || (delete ya.animationend.animation, delete ya.animationiteration.animation, delete ya.animationstart.animation), "TransitionEvent" in window || delete ya.transitionend.transition);
  function Gl(t) {
    if (ji[t]) return ji[t];
    if (!ya[t]) return t;
    var e = ya[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Cs)
        return ji[t] = e[l];
    return t;
  }
  var Ds = Gl("animationend"), Us = Gl("animationiteration"), Rs = Gl("animationstart"), Ay = Gl("transitionrun"), _y = Gl("transitionstart"), Oy = Gl("transitioncancel"), Hs = Gl("transitionend"), qs = /* @__PURE__ */ new Map(), Gi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Gi.push("scrollEnd");
  function Be(t, e) {
    qs.set(t, e), Bl(e, [t]);
  }
  var lu = typeof reportError == "function" ? reportError : function(t) {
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
  }, Me = [], ha = 0, wi = 0;
  function au() {
    for (var t = ha, e = wi = ha = 0; e < t; ) {
      var l = Me[e];
      Me[e++] = null;
      var a = Me[e];
      Me[e++] = null;
      var n = Me[e];
      Me[e++] = null;
      var u = Me[e];
      if (Me[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Bs(l, n, u);
    }
  }
  function nu(t, e, l, a) {
    Me[ha++] = t, Me[ha++] = e, Me[ha++] = l, Me[ha++] = a, wi |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Xi(t, e, l, a) {
    return nu(t, e, l, a), uu(t);
  }
  function wl(t, e) {
    return nu(t, null, null, e), uu(t);
  }
  function Bs(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - ge(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function uu(t) {
    if (50 < On)
      throw On = 0, $c = null, Error(s(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var va = {};
  function My(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function be(t, e, l, a) {
    return new My(t, e, l, a);
  }
  function Qi(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ke(t, e) {
    var l = t.alternate;
    return l === null ? (l = be(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 65011712, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Ys(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function iu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof t == "function") Qi(t) && (i = 1);
    else if (typeof t == "string")
      i = Uh(
        t,
        l,
        U.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case Nt:
          return t = be(31, l, e, n), t.elementType = Nt, t.lanes = u, t;
        case ft:
          return Xl(l.children, n, u, e);
        case it:
          i = 8, n |= 24;
          break;
        case zt:
          return t = be(12, l, e, n | 2), t.elementType = zt, t.lanes = u, t;
        case V:
          return t = be(13, l, e, n), t.elementType = V, t.lanes = u, t;
        case Z:
          return t = be(19, l, e, n), t.elementType = Z, t.lanes = u, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case Y:
                i = 10;
                break t;
              case Tt:
                i = 9;
                break t;
              case G:
                i = 11;
                break t;
              case J:
                i = 14;
                break t;
              case w:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = be(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function Xl(t, e, l, a) {
    return t = be(7, t, a, e), t.lanes = l, t;
  }
  function Li(t, e, l) {
    return t = be(6, t, null, e), t.lanes = l, t;
  }
  function js(t) {
    var e = be(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Vi(t, e, l) {
    return e = be(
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
  var Gs = /* @__PURE__ */ new WeakMap();
  function xe(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Gs.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: jf(e)
      }, Gs.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: jf(e)
    };
  }
  var ga = [], pa = 0, cu = null, nn = 0, Ne = [], Ce = 0, dl = null, we = 1, Xe = "";
  function Je(t, e) {
    ga[pa++] = nn, ga[pa++] = cu, cu = t, nn = e;
  }
  function ws(t, e, l) {
    Ne[Ce++] = we, Ne[Ce++] = Xe, Ne[Ce++] = dl, dl = t;
    var a = we;
    t = Xe;
    var n = 32 - ge(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - ge(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, we = 1 << 32 - ge(e) + n | l << n | a, Xe = u + t;
    } else
      we = 1 << u | l << n | a, Xe = t;
  }
  function Zi(t) {
    t.return !== null && (Je(t, 1), ws(t, 1, 0));
  }
  function ki(t) {
    for (; t === cu; )
      cu = ga[--pa], ga[pa] = null, nn = ga[--pa], ga[pa] = null;
    for (; t === dl; )
      dl = Ne[--Ce], Ne[Ce] = null, Xe = Ne[--Ce], Ne[Ce] = null, we = Ne[--Ce], Ne[Ce] = null;
  }
  function Xs(t, e) {
    Ne[Ce++] = we, Ne[Ce++] = Xe, Ne[Ce++] = dl, we = e.id, Xe = e.overflow, dl = t;
  }
  var te = null, Ut = null, yt = !1, ml = null, De = !1, Ki = Error(s(519));
  function yl(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw un(xe(e, t)), Ki;
  }
  function Qs(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Pt] = t, e[fe] = a, l) {
      case "dialog":
        ot("cancel", e), ot("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ot("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < xn.length; l++)
          ot(xn[l], e);
        break;
      case "source":
        ot("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ot("error", e), ot("load", e);
        break;
      case "details":
        ot("toggle", e);
        break;
      case "input":
        ot("invalid", e), es(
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
        ot("invalid", e);
        break;
      case "textarea":
        ot("invalid", e), as(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || id(e.textContent, l) ? (a.popover != null && (ot("beforetoggle", e), ot("toggle", e)), a.onScroll != null && ot("scroll", e), a.onScrollEnd != null && ot("scrollend", e), a.onClick != null && (e.onclick = Ze), e = !0) : e = !1, e || yl(t, !0);
  }
  function Ls(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          De = !1;
          return;
        case 27:
        case 3:
          De = !0;
          return;
        default:
          te = te.return;
      }
  }
  function ba(t) {
    if (t !== te) return !1;
    if (!yt) return Ls(t), yt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || df(t.type, t.memoizedProps)), l = !l), l && Ut && yl(t), Ls(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Ut = hd(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Ut = hd(t);
    } else
      e === 27 ? (e = Ut, xl(t.type) ? (t = gf, gf = null, Ut = t) : Ut = e) : Ut = te ? Re(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ql() {
    Ut = te = null, yt = !1;
  }
  function Ji() {
    var t = ml;
    return t !== null && (me === null ? me = t : me.push.apply(
      me,
      t
    ), ml = null), t;
  }
  function un(t) {
    ml === null ? ml = [t] : ml.push(t);
  }
  var Wi = m(null), Ll = null, We = null;
  function hl(t, e, l) {
    T(Wi, e._currentValue), e._currentValue = l;
  }
  function $e(t) {
    t._currentValue = Wi.current, r(Wi);
  }
  function $i(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Fi(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var o = 0; o < e.length; o++)
            if (c.context === e[o]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), $i(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(s(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), $i(i, l, t), i = null;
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
        if (i === null) throw Error(s(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          pe(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === W.current) {
        if (i = n.alternate, i === null) throw Error(s(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Rn) : t = [Rn]);
      }
      n = n.return;
    }
    t !== null && Fi(
      e,
      t,
      l,
      a
    ), e.flags |= 262144;
  }
  function fu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!pe(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Vl(t) {
    Ll = t, We = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ee(t) {
    return Vs(Ll, t);
  }
  function su(t, e) {
    return Ll === null && Vl(t), Vs(t, e);
  }
  function Vs(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, We === null) {
      if (t === null) throw Error(s(308));
      We = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else We = We.next = e;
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
    $$typeof: Y,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ii() {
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
  var fn = null, Pi = 0, Ea = 0, za = null;
  function Dy(t, e) {
    if (fn === null) {
      var l = fn = [];
      Pi = 0, Ea = lf(), za = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Pi++, e.then(Zs, Zs), e;
  }
  function Zs() {
    if (--Pi === 0 && fn !== null) {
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
  var ks = z.S;
  z.S = function(t, e) {
    Cr = he(), typeof e == "object" && e !== null && typeof e.then == "function" && Dy(t, e), ks !== null && ks(t, e);
  };
  var Zl = m(null);
  function tc() {
    var t = Zl.current;
    return t !== null ? t : xt.pooledCache;
  }
  function ou(t, e) {
    e === null ? T(Zl, Zl.current) : T(Zl, e.pool);
  }
  function Ks() {
    var t = tc();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var Ta = Error(s(460)), ec = Error(s(474)), ru = Error(s(542)), du = { then: function() {
  } };
  function Js(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Ws(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Ze, Ze), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Fs(t), t;
      default:
        if (typeof e.status == "string") e.then(Ze, Ze);
        else {
          if (t = xt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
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
            throw t = e.reason, Fs(t), t;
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
  function $s() {
    if (Kl === null) throw Error(s(459));
    var t = Kl;
    return Kl = null, t;
  }
  function Fs(t) {
    if (t === Ta || t === ru)
      throw Error(s(483));
  }
  var Aa = null, sn = 0;
  function mu(t) {
    var e = sn;
    return sn += 1, Aa === null && (Aa = []), Ws(Aa, t, e);
  }
  function on(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function yu(t, e) {
    throw e.$$typeof === F ? Error(s(525)) : (t = Object.prototype.toString.call(e), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Is(t) {
    function e(v, d) {
      if (t) {
        var g = v.deletions;
        g === null ? (v.deletions = [d], v.flags |= 16) : g.push(d);
      }
    }
    function l(v, d) {
      if (!t) return null;
      for (; d !== null; )
        e(v, d), d = d.sibling;
      return null;
    }
    function a(v) {
      for (var d = /* @__PURE__ */ new Map(); v !== null; )
        v.key !== null ? d.set(v.key, v) : d.set(v.index, v), v = v.sibling;
      return d;
    }
    function n(v, d) {
      return v = Ke(v, d), v.index = 0, v.sibling = null, v;
    }
    function u(v, d, g) {
      return v.index = g, t ? (g = v.alternate, g !== null ? (g = g.index, g < d ? (v.flags |= 67108866, d) : g) : (v.flags |= 67108866, d)) : (v.flags |= 1048576, d);
    }
    function i(v) {
      return t && v.alternate === null && (v.flags |= 67108866), v;
    }
    function c(v, d, g, x) {
      return d === null || d.tag !== 6 ? (d = Li(g, v.mode, x), d.return = v, d) : (d = n(d, g), d.return = v, d);
    }
    function o(v, d, g, x) {
      var $ = g.type;
      return $ === ft ? O(
        v,
        d,
        g.props.children,
        x,
        g.key
      ) : d !== null && (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === w && kl($) === d.type) ? (d = n(d, g.props), on(d, g), d.return = v, d) : (d = iu(
        g.type,
        g.key,
        g.props,
        null,
        v.mode,
        x
      ), on(d, g), d.return = v, d);
    }
    function S(v, d, g, x) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== g.containerInfo || d.stateNode.implementation !== g.implementation ? (d = Vi(g, v.mode, x), d.return = v, d) : (d = n(d, g.children || []), d.return = v, d);
    }
    function O(v, d, g, x, $) {
      return d === null || d.tag !== 7 ? (d = Xl(
        g,
        v.mode,
        x,
        $
      ), d.return = v, d) : (d = n(d, g), d.return = v, d);
    }
    function N(v, d, g) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Li(
          "" + d,
          v.mode,
          g
        ), d.return = v, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case et:
            return g = iu(
              d.type,
              d.key,
              d.props,
              null,
              v.mode,
              g
            ), on(g, d), g.return = v, g;
          case at:
            return d = Vi(
              d,
              v.mode,
              g
            ), d.return = v, d;
          case w:
            return d = kl(d), N(v, d, g);
        }
        if (Bt(d) || bt(d))
          return d = Xl(
            d,
            v.mode,
            g,
            null
          ), d.return = v, d;
        if (typeof d.then == "function")
          return N(v, mu(d), g);
        if (d.$$typeof === Y)
          return N(
            v,
            su(v, d),
            g
          );
        yu(v, d);
      }
      return null;
    }
    function E(v, d, g, x) {
      var $ = d !== null ? d.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return $ !== null ? null : c(v, d, "" + g, x);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case et:
            return g.key === $ ? o(v, d, g, x) : null;
          case at:
            return g.key === $ ? S(v, d, g, x) : null;
          case w:
            return g = kl(g), E(v, d, g, x);
        }
        if (Bt(g) || bt(g))
          return $ !== null ? null : O(v, d, g, x, null);
        if (typeof g.then == "function")
          return E(
            v,
            d,
            mu(g),
            x
          );
        if (g.$$typeof === Y)
          return E(
            v,
            d,
            su(v, g),
            x
          );
        yu(v, g);
      }
      return null;
    }
    function A(v, d, g, x, $) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return v = v.get(g) || null, c(d, v, "" + x, $);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case et:
            return v = v.get(
              x.key === null ? g : x.key
            ) || null, o(d, v, x, $);
          case at:
            return v = v.get(
              x.key === null ? g : x.key
            ) || null, S(d, v, x, $);
          case w:
            return x = kl(x), A(
              v,
              d,
              g,
              x,
              $
            );
        }
        if (Bt(x) || bt(x))
          return v = v.get(g) || null, O(d, v, x, $, null);
        if (typeof x.then == "function")
          return A(
            v,
            d,
            g,
            mu(x),
            $
          );
        if (x.$$typeof === Y)
          return A(
            v,
            d,
            g,
            su(d, x),
            $
          );
        yu(d, x);
      }
      return null;
    }
    function X(v, d, g, x) {
      for (var $ = null, vt = null, K = d, ut = d = 0, mt = null; K !== null && ut < g.length; ut++) {
        K.index > ut ? (mt = K, K = null) : mt = K.sibling;
        var gt = E(
          v,
          K,
          g[ut],
          x
        );
        if (gt === null) {
          K === null && (K = mt);
          break;
        }
        t && K && gt.alternate === null && e(v, K), d = u(gt, d, ut), vt === null ? $ = gt : vt.sibling = gt, vt = gt, K = mt;
      }
      if (ut === g.length)
        return l(v, K), yt && Je(v, ut), $;
      if (K === null) {
        for (; ut < g.length; ut++)
          K = N(v, g[ut], x), K !== null && (d = u(
            K,
            d,
            ut
          ), vt === null ? $ = K : vt.sibling = K, vt = K);
        return yt && Je(v, ut), $;
      }
      for (K = a(K); ut < g.length; ut++)
        mt = A(
          K,
          v,
          ut,
          g[ut],
          x
        ), mt !== null && (t && mt.alternate !== null && K.delete(
          mt.key === null ? ut : mt.key
        ), d = u(
          mt,
          d,
          ut
        ), vt === null ? $ = mt : vt.sibling = mt, vt = mt);
      return t && K.forEach(function(Rl) {
        return e(v, Rl);
      }), yt && Je(v, ut), $;
    }
    function I(v, d, g, x) {
      if (g == null) throw Error(s(151));
      for (var $ = null, vt = null, K = d, ut = d = 0, mt = null, gt = g.next(); K !== null && !gt.done; ut++, gt = g.next()) {
        K.index > ut ? (mt = K, K = null) : mt = K.sibling;
        var Rl = E(v, K, gt.value, x);
        if (Rl === null) {
          K === null && (K = mt);
          break;
        }
        t && K && Rl.alternate === null && e(v, K), d = u(Rl, d, ut), vt === null ? $ = Rl : vt.sibling = Rl, vt = Rl, K = mt;
      }
      if (gt.done)
        return l(v, K), yt && Je(v, ut), $;
      if (K === null) {
        for (; !gt.done; ut++, gt = g.next())
          gt = N(v, gt.value, x), gt !== null && (d = u(gt, d, ut), vt === null ? $ = gt : vt.sibling = gt, vt = gt);
        return yt && Je(v, ut), $;
      }
      for (K = a(K); !gt.done; ut++, gt = g.next())
        gt = A(K, v, ut, gt.value, x), gt !== null && (t && gt.alternate !== null && K.delete(gt.key === null ? ut : gt.key), d = u(gt, d, ut), vt === null ? $ = gt : vt.sibling = gt, vt = gt);
      return t && K.forEach(function(Lh) {
        return e(v, Lh);
      }), yt && Je(v, ut), $;
    }
    function Mt(v, d, g, x) {
      if (typeof g == "object" && g !== null && g.type === ft && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case et:
            t: {
              for (var $ = g.key; d !== null; ) {
                if (d.key === $) {
                  if ($ = g.type, $ === ft) {
                    if (d.tag === 7) {
                      l(
                        v,
                        d.sibling
                      ), x = n(
                        d,
                        g.props.children
                      ), x.return = v, v = x;
                      break t;
                    }
                  } else if (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === w && kl($) === d.type) {
                    l(
                      v,
                      d.sibling
                    ), x = n(d, g.props), on(x, g), x.return = v, v = x;
                    break t;
                  }
                  l(v, d);
                  break;
                } else e(v, d);
                d = d.sibling;
              }
              g.type === ft ? (x = Xl(
                g.props.children,
                v.mode,
                x,
                g.key
              ), x.return = v, v = x) : (x = iu(
                g.type,
                g.key,
                g.props,
                null,
                v.mode,
                x
              ), on(x, g), x.return = v, v = x);
            }
            return i(v);
          case at:
            t: {
              for ($ = g.key; d !== null; ) {
                if (d.key === $)
                  if (d.tag === 4 && d.stateNode.containerInfo === g.containerInfo && d.stateNode.implementation === g.implementation) {
                    l(
                      v,
                      d.sibling
                    ), x = n(d, g.children || []), x.return = v, v = x;
                    break t;
                  } else {
                    l(v, d);
                    break;
                  }
                else e(v, d);
                d = d.sibling;
              }
              x = Vi(g, v.mode, x), x.return = v, v = x;
            }
            return i(v);
          case w:
            return g = kl(g), Mt(
              v,
              d,
              g,
              x
            );
        }
        if (Bt(g))
          return X(
            v,
            d,
            g,
            x
          );
        if (bt(g)) {
          if ($ = bt(g), typeof $ != "function") throw Error(s(150));
          return g = $.call(g), I(
            v,
            d,
            g,
            x
          );
        }
        if (typeof g.then == "function")
          return Mt(
            v,
            d,
            mu(g),
            x
          );
        if (g.$$typeof === Y)
          return Mt(
            v,
            d,
            su(v, g),
            x
          );
        yu(v, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, d !== null && d.tag === 6 ? (l(v, d.sibling), x = n(d, g), x.return = v, v = x) : (l(v, d), x = Li(g, v.mode, x), x.return = v, v = x), i(v)) : l(v, d);
    }
    return function(v, d, g, x) {
      try {
        sn = 0;
        var $ = Mt(
          v,
          d,
          g,
          x
        );
        return Aa = null, $;
      } catch (K) {
        if (K === Ta || K === ru) throw K;
        var vt = be(29, K, null, v.mode);
        return vt.lanes = x, vt.return = v, vt;
      }
    };
  }
  var Jl = Is(!0), Ps = Is(!1), vl = !1;
  function lc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ac(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function gl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function pl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (pt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = uu(t), Bs(t, null, l), e;
    }
    return nu(t, a, e, l), uu(t);
  }
  function rn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Vf(t, l);
    }
  }
  function nc(t, e) {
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
  var uc = !1;
  function dn() {
    if (uc) {
      var t = za;
      if (t !== null) throw t;
    }
  }
  function mn(t, e, l, a) {
    uc = !1;
    var n = t.updateQueue;
    vl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var o = c, S = o.next;
      o.next = null, i === null ? u = S : i.next = S, i = o;
      var O = t.alternate;
      O !== null && (O = O.updateQueue, c = O.lastBaseUpdate, c !== i && (c === null ? O.firstBaseUpdate = S : c.next = S, O.lastBaseUpdate = o));
    }
    if (u !== null) {
      var N = n.baseState;
      i = 0, O = S = o = null, c = u;
      do {
        var E = c.lane & -536870913, A = E !== c.lane;
        if (A ? (dt & E) === E : (a & E) === E) {
          E !== 0 && E === Ea && (uc = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, I = c;
            E = e;
            var Mt = l;
            switch (I.tag) {
              case 1:
                if (X = I.payload, typeof X == "function") {
                  N = X.call(Mt, N, E);
                  break t;
                }
                N = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = I.payload, E = typeof X == "function" ? X.call(Mt, N, E) : X, E == null) break t;
                N = B({}, N, E);
                break t;
              case 2:
                vl = !0;
            }
          }
          E = c.callback, E !== null && (t.flags |= 64, A && (t.flags |= 8192), A = n.callbacks, A === null ? n.callbacks = [E] : A.push(E));
        } else
          A = {
            lane: E,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, O === null ? (S = O = A, o = N) : O = O.next = A, i |= E;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          A = c, c = A.next, A.next = null, n.lastBaseUpdate = A, n.shared.pending = null;
        }
      } while (!0);
      O === null && (o = N), n.baseState = o, n.firstBaseUpdate = S, n.lastBaseUpdate = O, u === null && (n.shared.lanes = 0), Tl |= i, t.lanes = i, t.memoizedState = N;
    }
  }
  function to(t, e) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(e);
  }
  function eo(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        to(l[t], e);
  }
  var _a = m(null), hu = m(0);
  function lo(t, e) {
    t = ul, T(hu, t), T(_a, e), ul = t | e.baseLanes;
  }
  function ic() {
    T(hu, ul), T(_a, _a.current);
  }
  function cc() {
    ul = hu.current, r(_a), r(hu);
  }
  var Se = m(null), Ue = null;
  function bl(t) {
    var e = t.alternate;
    T(Gt, Gt.current & 1), T(Se, t), Ue === null && (e === null || _a.current !== null || e.memoizedState !== null) && (Ue = t);
  }
  function fc(t) {
    T(Gt, Gt.current), T(Se, t), Ue === null && (Ue = t);
  }
  function ao(t) {
    t.tag === 22 ? (T(Gt, Gt.current), T(Se, t), Ue === null && (Ue = t)) : Sl();
  }
  function Sl() {
    T(Gt, Gt.current), T(Se, Se.current);
  }
  function Ee(t) {
    r(Se), Ue === t && (Ue = null), r(Gt);
  }
  var Gt = m(0);
  function vu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || hf(l) || vf(l)))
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
  var Fe = 0, nt = null, _t = null, Qt = null, gu = !1, Oa = !1, Wl = !1, pu = 0, yn = 0, Ma = null, Ry = 0;
  function Yt() {
    throw Error(s(321));
  }
  function sc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!pe(t[l], e[l])) return !1;
    return !0;
  }
  function oc(t, e, l, a, n, u) {
    return Fe = u, nt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, z.H = t === null || t.memoizedState === null ? Xo : _c, Wl = !1, u = l(a, n), Wl = !1, Oa && (u = uo(
      e,
      l,
      a,
      n
    )), no(t), u;
  }
  function no(t) {
    z.H = gn;
    var e = _t !== null && _t.next !== null;
    if (Fe = 0, Qt = _t = nt = null, gu = !1, yn = 0, Ma = null, e) throw Error(s(300));
    t === null || Lt || (t = t.dependencies, t !== null && fu(t) && (Lt = !0));
  }
  function uo(t, e, l, a) {
    nt = t;
    var n = 0;
    do {
      if (Oa && (Ma = null), yn = 0, Oa = !1, 25 <= n) throw Error(s(301));
      if (n += 1, Qt = _t = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      z.H = Qo, u = e(l, a);
    } while (Oa);
    return u;
  }
  function Hy() {
    var t = z.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? hn(e) : e, t = t.useState()[0], (_t !== null ? _t.memoizedState : null) !== t && (nt.flags |= 1024), e;
  }
  function rc() {
    var t = pu !== 0;
    return pu = 0, t;
  }
  function dc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function mc(t) {
    if (gu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      gu = !1;
    }
    Fe = 0, Qt = _t = nt = null, Oa = !1, yn = pu = 0, Ma = null;
  }
  function ue() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qt === null ? nt.memoizedState = Qt = t : Qt = Qt.next = t, Qt;
  }
  function wt() {
    if (_t === null) {
      var t = nt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Qt === null ? nt.memoizedState : Qt.next;
    if (e !== null)
      Qt = e, _t = t;
    else {
      if (t === null)
        throw nt.alternate === null ? Error(s(467)) : Error(s(310));
      _t = t, t = {
        memoizedState: _t.memoizedState,
        baseState: _t.baseState,
        baseQueue: _t.baseQueue,
        queue: _t.queue,
        next: null
      }, Qt === null ? nt.memoizedState = Qt = t : Qt = Qt.next = t;
    }
    return Qt;
  }
  function bu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hn(t) {
    var e = yn;
    return yn += 1, Ma === null && (Ma = []), t = Ws(Ma, t, e), e = nt, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, z.H = e === null || e.memoizedState === null ? Xo : _c), t;
  }
  function Su(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return hn(t);
      if (t.$$typeof === Y) return ee(t);
    }
    throw Error(s(438, String(t)));
  }
  function yc(t) {
    var e = null, l = nt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = nt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bu(), nt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = ie;
    return e.index++, l;
  }
  function Ie(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Eu(t) {
    var e = wt();
    return hc(e, _t, t);
  }
  function hc(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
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
      var c = i = null, o = null, S = e, O = !1;
      do {
        var N = S.lane & -536870913;
        if (N !== S.lane ? (dt & N) === N : (Fe & N) === N) {
          var E = S.revertLane;
          if (E === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), N === Ea && (O = !0);
          else if ((Fe & E) === E) {
            S = S.next, E === Ea && (O = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: S.revertLane,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }, o === null ? (c = o = N, i = u) : o = o.next = N, nt.lanes |= E, Tl |= E;
          N = S.action, Wl && l(u, N), u = S.hasEagerState ? S.eagerState : l(u, N);
        } else
          E = {
            lane: N,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, o === null ? (c = o = E, i = u) : o = o.next = E, nt.lanes |= N, Tl |= N;
        S = S.next;
      } while (S !== null && S !== e);
      if (o === null ? i = u : o.next = c, !pe(u, t.memoizedState) && (Lt = !0, O && (l = za, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function vc(t) {
    var e = wt(), l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      pe(u, e.memoizedState) || (Lt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function io(t, e, l) {
    var a = nt, n = wt(), u = yt;
    if (u) {
      if (l === void 0) throw Error(s(407));
      l = l();
    } else l = e();
    var i = !pe(
      (_t || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Lt = !0), n = n.queue, bc(so.bind(null, a, n, t), [
      t
    ]), n.getSnapshot !== e || i || Qt !== null && Qt.memoizedState.tag & 1) {
      if (a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        fo.bind(
          null,
          a,
          n,
          l,
          e
        ),
        null
      ), xt === null) throw Error(s(349));
      u || (Fe & 127) !== 0 || co(a, e, l);
    }
    return l;
  }
  function co(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = nt.updateQueue, e === null ? (e = bu(), nt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function fo(t, e, l, a) {
    e.value = l, e.getSnapshot = a, oo(e) && ro(t);
  }
  function so(t, e, l) {
    return l(function() {
      oo(e) && ro(t);
    });
  }
  function oo(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !pe(t, l);
    } catch {
      return !0;
    }
  }
  function ro(t) {
    var e = wl(t, 2);
    e !== null && ye(e, t, 2);
  }
  function gc(t) {
    var e = ue();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Wl) {
        sl(!0);
        try {
          l();
        } finally {
          sl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ie,
      lastRenderedState: t
    }, e;
  }
  function mo(t, e, l, a) {
    return t.baseState = l, hc(
      t,
      _t,
      typeof a == "function" ? a : Ie
    );
  }
  function qy(t, e, l, a, n) {
    if (Au(t)) throw Error(s(485));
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
      z.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, yo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function yo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = z.T, i = {};
      z.T = i;
      try {
        var c = l(n, a), o = z.S;
        o !== null && o(i, c), ho(t, e, c);
      } catch (S) {
        pc(t, e, S);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), z.T = u;
      }
    } else
      try {
        u = l(n, a), ho(t, e, u);
      } catch (S) {
        pc(t, e, S);
      }
  }
  function ho(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        vo(t, e, a);
      },
      function(a) {
        return pc(t, e, a);
      }
    ) : vo(t, e, l);
  }
  function vo(t, e, l) {
    e.status = "fulfilled", e.value = l, go(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, yo(t, l)));
  }
  function pc(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, go(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function go(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function po(t, e) {
    return e;
  }
  function bo(t, e) {
    if (yt) {
      var l = xt.formState;
      if (l !== null) {
        t: {
          var a = nt;
          if (yt) {
            if (Ut) {
              e: {
                for (var n = Ut, u = De; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Re(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Ut = Re(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            yl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ue(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: po,
      lastRenderedState: e
    }, l.queue = a, l = jo.bind(
      null,
      nt,
      a
    ), a.dispatch = l, a = gc(!1), u = Ac.bind(
      null,
      nt,
      !1,
      a.queue
    ), a = ue(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = qy.bind(
      null,
      nt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function So(t) {
    var e = wt();
    return Eo(e, _t, t);
  }
  function Eo(t, e, l) {
    if (e = hc(
      t,
      e,
      po
    )[0], t = Eu(Ie)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = hn(e);
      } catch (i) {
        throw i === Ta ? ru : i;
      }
    else a = e;
    e = wt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (nt.flags |= 2048, xa(
      9,
      { destroy: void 0 },
      By.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function By(t, e) {
    t.action = e;
  }
  function zo(t) {
    var e = wt(), l = _t;
    if (l !== null)
      return Eo(e, l, t);
    wt(), e = e.memoizedState, l = wt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function xa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = nt.updateQueue, e === null && (e = bu(), nt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function To() {
    return wt().memoizedState;
  }
  function zu(t, e, l, a) {
    var n = ue();
    nt.flags |= t, n.memoizedState = xa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Tu(t, e, l, a) {
    var n = wt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    _t !== null && a !== null && sc(a, _t.memoizedState.deps) ? n.memoizedState = xa(e, u, l, a) : (nt.flags |= t, n.memoizedState = xa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Ao(t, e) {
    zu(8390656, 8, t, e);
  }
  function bc(t, e) {
    Tu(2048, 8, t, e);
  }
  function Yy(t) {
    nt.flags |= 4;
    var e = nt.updateQueue;
    if (e === null)
      e = bu(), nt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function _o(t) {
    var e = wt().memoizedState;
    return Yy({ ref: e, nextImpl: t }), function() {
      if ((pt & 2) !== 0) throw Error(s(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Oo(t, e) {
    return Tu(4, 2, t, e);
  }
  function Mo(t, e) {
    return Tu(4, 4, t, e);
  }
  function xo(t, e) {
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
  function No(t, e, l) {
    l = l != null ? l.concat([t]) : null, Tu(4, 4, xo.bind(null, e, t), l);
  }
  function Sc() {
  }
  function Co(t, e) {
    var l = wt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && sc(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Do(t, e) {
    var l = wt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && sc(e, a[1]))
      return a[0];
    if (a = t(), Wl) {
      sl(!0);
      try {
        t();
      } finally {
        sl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function Ec(t, e, l) {
    return l === void 0 || (Fe & 1073741824) !== 0 && (dt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Ur(), nt.lanes |= t, Tl |= t, l);
  }
  function Uo(t, e, l, a) {
    return pe(l, e) ? l : _a.current !== null ? (t = Ec(t, l, a), pe(t, e) || (Lt = !0), t) : (Fe & 42) === 0 || (Fe & 1073741824) !== 0 && (dt & 261930) === 0 ? (Lt = !0, t.memoizedState = l) : (t = Ur(), nt.lanes |= t, Tl |= t, e);
  }
  function Ro(t, e, l, a, n) {
    var u = H.p;
    H.p = u !== 0 && 8 > u ? u : 8;
    var i = z.T, c = {};
    z.T = c, Ac(t, !1, e, l);
    try {
      var o = n(), S = z.S;
      if (S !== null && S(c, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var O = Uy(
          o,
          a
        );
        vn(
          t,
          e,
          O,
          Ae(t)
        );
      } else
        vn(
          t,
          e,
          a,
          Ae(t)
        );
    } catch (N) {
      vn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: N },
        Ae()
      );
    } finally {
      H.p = u, i !== null && c.types !== null && (i.types = c.types), z.T = i;
    }
  }
  function jy() {
  }
  function zc(t, e, l, a) {
    if (t.tag !== 5) throw Error(s(476));
    var n = Ho(t).queue;
    Ro(
      t,
      n,
      e,
      D,
      l === null ? jy : function() {
        return qo(t), l(a);
      }
    );
  }
  function Ho(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: D,
      baseState: D,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ie,
        lastRenderedState: D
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
        lastRenderedReducer: Ie,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function qo(t) {
    var e = Ho(t);
    e.next === null && (e = t.alternate.memoizedState), vn(
      t,
      e.next.queue,
      {},
      Ae()
    );
  }
  function Tc() {
    return ee(Rn);
  }
  function Bo() {
    return wt().memoizedState;
  }
  function Yo() {
    return wt().memoizedState;
  }
  function Gy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ae();
          t = gl(l);
          var a = pl(e, t, l);
          a !== null && (ye(a, e, l), rn(a, e, l)), e = { cache: Ii() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function wy(t, e, l) {
    var a = Ae();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Au(t) ? Go(e, l) : (l = Xi(t, e, l, a), l !== null && (ye(l, t, a), wo(l, e, a)));
  }
  function jo(t, e, l) {
    var a = Ae();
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
    if (Au(t)) Go(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, pe(c, i))
            return nu(t, e, n, 0), xt === null && au(), !1;
        } catch {
        }
      if (l = Xi(t, e, n, a), l !== null)
        return ye(l, t, a), wo(l, e, a), !0;
    }
    return !1;
  }
  function Ac(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: lf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Au(t)) {
      if (e) throw Error(s(479));
    } else
      e = Xi(
        t,
        l,
        a,
        2
      ), e !== null && ye(e, t, 2);
  }
  function Au(t) {
    var e = t.alternate;
    return t === nt || e !== null && e === nt;
  }
  function Go(t, e) {
    Oa = gu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function wo(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Vf(t, l);
    }
  }
  var gn = {
    readContext: ee,
    use: Su,
    useCallback: Yt,
    useContext: Yt,
    useEffect: Yt,
    useImperativeHandle: Yt,
    useLayoutEffect: Yt,
    useInsertionEffect: Yt,
    useMemo: Yt,
    useReducer: Yt,
    useRef: Yt,
    useState: Yt,
    useDebugValue: Yt,
    useDeferredValue: Yt,
    useTransition: Yt,
    useSyncExternalStore: Yt,
    useId: Yt,
    useHostTransitionStatus: Yt,
    useFormState: Yt,
    useActionState: Yt,
    useOptimistic: Yt,
    useMemoCache: Yt,
    useCacheRefresh: Yt
  };
  gn.useEffectEvent = Yt;
  var Xo = {
    readContext: ee,
    use: Su,
    useCallback: function(t, e) {
      return ue().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ee,
    useEffect: Ao,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, zu(
        4194308,
        4,
        xo.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return zu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      zu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ue();
      e = e === void 0 ? null : e;
      var a = t();
      if (Wl) {
        sl(!0);
        try {
          t();
        } finally {
          sl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ue();
      if (l !== void 0) {
        var n = l(e);
        if (Wl) {
          sl(!0);
          try {
            l(e);
          } finally {
            sl(!1);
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
        nt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ue();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = gc(t);
      var e = t.queue, l = jo.bind(null, nt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Sc,
    useDeferredValue: function(t, e) {
      var l = ue();
      return Ec(l, t, e);
    },
    useTransition: function() {
      var t = gc(!1);
      return t = Ro.bind(
        null,
        nt,
        t.queue,
        !0,
        !1
      ), ue().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = nt, n = ue();
      if (yt) {
        if (l === void 0)
          throw Error(s(407));
        l = l();
      } else {
        if (l = e(), xt === null)
          throw Error(s(349));
        (dt & 127) !== 0 || co(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Ao(so.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        fo.bind(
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
      var t = ue(), e = xt.identifierPrefix;
      if (yt) {
        var l = Xe, a = we;
        l = (a & ~(1 << 32 - ge(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = pu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Ry++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Tc,
    useFormState: bo,
    useActionState: bo,
    useOptimistic: function(t) {
      var e = ue();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Ac.bind(
        null,
        nt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: yc,
    useCacheRefresh: function() {
      return ue().memoizedState = Gy.bind(
        null,
        nt
      );
    },
    useEffectEvent: function(t) {
      var e = ue(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((pt & 2) !== 0)
          throw Error(s(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, _c = {
    readContext: ee,
    use: Su,
    useCallback: Co,
    useContext: ee,
    useEffect: bc,
    useImperativeHandle: No,
    useInsertionEffect: Oo,
    useLayoutEffect: Mo,
    useMemo: Do,
    useReducer: Eu,
    useRef: To,
    useState: function() {
      return Eu(Ie);
    },
    useDebugValue: Sc,
    useDeferredValue: function(t, e) {
      var l = wt();
      return Uo(
        l,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Eu(Ie)[0], e = wt().memoizedState;
      return [
        typeof t == "boolean" ? t : hn(t),
        e
      ];
    },
    useSyncExternalStore: io,
    useId: Bo,
    useHostTransitionStatus: Tc,
    useFormState: So,
    useActionState: So,
    useOptimistic: function(t, e) {
      var l = wt();
      return mo(l, _t, t, e);
    },
    useMemoCache: yc,
    useCacheRefresh: Yo
  };
  _c.useEffectEvent = _o;
  var Qo = {
    readContext: ee,
    use: Su,
    useCallback: Co,
    useContext: ee,
    useEffect: bc,
    useImperativeHandle: No,
    useInsertionEffect: Oo,
    useLayoutEffect: Mo,
    useMemo: Do,
    useReducer: vc,
    useRef: To,
    useState: function() {
      return vc(Ie);
    },
    useDebugValue: Sc,
    useDeferredValue: function(t, e) {
      var l = wt();
      return _t === null ? Ec(l, t, e) : Uo(
        l,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = vc(Ie)[0], e = wt().memoizedState;
      return [
        typeof t == "boolean" ? t : hn(t),
        e
      ];
    },
    useSyncExternalStore: io,
    useId: Bo,
    useHostTransitionStatus: Tc,
    useFormState: zo,
    useActionState: zo,
    useOptimistic: function(t, e) {
      var l = wt();
      return _t !== null ? mo(l, _t, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: yc,
    useCacheRefresh: Yo
  };
  Qo.useEffectEvent = _o;
  function Oc(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : B({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Mc = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = gl(a);
      n.payload = e, l != null && (n.callback = l), e = pl(t, n, a), e !== null && (ye(e, t, a), rn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = gl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = pl(t, n, a), e !== null && (ye(e, t, a), rn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ae(), a = gl(l);
      a.tag = 2, e != null && (a.callback = e), e = pl(t, a, l), e !== null && (ye(e, t, l), rn(e, t, l));
    }
  };
  function Lo(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !ln(l, a) || !ln(n, u) : !0;
  }
  function Vo(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Mc.enqueueReplaceState(e, e.state, null);
  }
  function $l(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = B({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Zo(t) {
    lu(t);
  }
  function ko(t) {
    console.error(t);
  }
  function Ko(t) {
    lu(t);
  }
  function _u(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Jo(t, e, l) {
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
  function xc(t, e, l) {
    return l = gl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      _u(t, e);
    }, l;
  }
  function Wo(t) {
    return t = gl(t), t.tag = 3, t;
  }
  function $o(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        Jo(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Jo(e, l, a), typeof n != "function" && (Al === null ? Al = /* @__PURE__ */ new Set([this]) : Al.add(this));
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
      ), l = Se.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Ue === null ? Yu() : l.alternate === null && jt === 0 && (jt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === du ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Pc(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === du ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Pc(t, a, n)), !1;
        }
        throw Error(s(435, l.tag));
      }
      return Pc(t, a, n), Yu(), !1;
    }
    if (yt)
      return e = Se.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Ki && (t = Error(s(422), { cause: a }), un(xe(t, l)))) : (a !== Ki && (e = Error(s(423), {
        cause: a
      }), un(
        xe(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = xe(a, l), n = xc(
        t.stateNode,
        a,
        n
      ), nc(t, n), jt !== 4 && (jt = 2)), !1;
    var u = Error(s(520), { cause: a });
    if (u = xe(u, l), _n === null ? _n = [u] : _n.push(u), jt !== 4 && (jt = 2), e === null) return !0;
    a = xe(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = xc(l.stateNode, a, t), nc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Al === null || !Al.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Wo(n), $o(
              n,
              t,
              l,
              a
            ), nc(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Nc = Error(s(461)), Lt = !1;
  function le(t, e, l, a) {
    e.child = t === null ? Ps(e, null, l, a) : Jl(
      e,
      t.child,
      l,
      a
    );
  }
  function Fo(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Vl(e), a = oc(
      t,
      e,
      l,
      i,
      u,
      n
    ), c = rc(), t !== null && !Lt ? (dc(t, e, n), Pe(t, e, n)) : (yt && c && Zi(e), e.flags |= 1, le(t, e, a, n), e.child);
  }
  function Io(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Qi(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Po(
        t,
        e,
        u,
        a,
        n
      )) : (t = iu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Yc(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ln, l(i, a) && t.ref === e.ref)
        return Pe(t, e, n);
    }
    return e.flags |= 1, t = Ke(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Po(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (ln(u, a) && t.ref === e.ref)
        if (Lt = !1, e.pendingProps = a = u, Yc(t, n))
          (t.flags & 131072) !== 0 && (Lt = !0);
        else
          return e.lanes = t.lanes, Pe(t, e, n);
    }
    return Cc(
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
        ), u !== null ? lo(e, u) : ic(), ao(e);
      else
        return a = e.lanes = 536870912, er(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (ou(e, u.cachePool), lo(e, u), Sl(), e.memoizedState = null) : (t !== null && ou(e, null), ic(), Sl());
    return le(t, e, n, l), e.child;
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
    var u = tc();
    return u = u === null ? null : { parent: Xt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && ou(e, null), ic(), ao(e), t !== null && Sa(t, e, a, !0), e.childLanes = n, null;
  }
  function Ou(t, e) {
    return e = xu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function lr(t, e, l) {
    return Jl(e, t.child, null, l), t = Ou(e, e.pendingProps), t.flags |= 2, Ee(e), e.memoizedState = null, t;
  }
  function Qy(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (yt) {
        if (a.mode === "hidden")
          return t = Ou(e, a), e.lanes = 536870912, pn(null, t);
        if (fc(e), (t = Ut) ? (t = yd(
          t,
          De
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: dl !== null ? { id: we, overflow: Xe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = js(t), l.return = e, e.child = l, te = e, Ut = null)) : t = null, t === null) throw yl(e);
        return e.lanes = 536870912, null;
      }
      return Ou(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (fc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = lr(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(s(558));
      else if (Lt || Sa(t, e, l, !1), n = (l & t.childLanes) !== 0, Lt || n) {
        if (a = xt, a !== null && (i = Zf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, wl(t, i), ye(a, t, i), Nc;
        Yu(), e = lr(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Ut = Re(i.nextSibling), te = e, yt = !0, ml = null, De = !1, t !== null && Xs(e, t), e = Ou(e, a), e.flags |= 4096;
      return e;
    }
    return t = Ke(t.child, {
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
        throw Error(s(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Cc(t, e, l, a, n) {
    return Vl(e), l = oc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = rc(), t !== null && !Lt ? (dc(t, e, n), Pe(t, e, n)) : (yt && a && Zi(e), e.flags |= 1, le(t, e, l, n), e.child);
  }
  function ar(t, e, l, a, n, u) {
    return Vl(e), e.updateQueue = null, l = uo(
      e,
      a,
      l,
      n
    ), no(t), a = rc(), t !== null && !Lt ? (dc(t, e, u), Pe(t, e, u)) : (yt && a && Zi(e), e.flags |= 1, le(t, e, l, u), e.child);
  }
  function nr(t, e, l, a, n) {
    if (Vl(e), e.stateNode === null) {
      var u = va, i = l.contextType;
      typeof i == "object" && i !== null && (u = ee(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Mc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, lc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? ee(i) : va, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Oc(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Mc.enqueueReplaceState(u, u.state, null), mn(e, a, u, n), dn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, o = $l(l, c);
      u.props = o;
      var S = u.context, O = l.contextType;
      i = va, typeof O == "object" && O !== null && (i = ee(O));
      var N = l.getDerivedStateFromProps;
      O = typeof N == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || S !== i) && Vo(
        e,
        u,
        a,
        i
      ), vl = !1;
      var E = e.memoizedState;
      u.state = E, mn(e, a, u, n), dn(), S = e.memoizedState, c || E !== S || vl ? (typeof N == "function" && (Oc(
        e,
        l,
        N,
        a
      ), S = e.memoizedState), (o = vl || Lo(
        e,
        l,
        o,
        a,
        E,
        S,
        i
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = S), u.props = a, u.state = S, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, ac(t, e), i = e.memoizedProps, O = $l(l, i), u.props = O, N = e.pendingProps, E = u.context, S = l.contextType, o = va, typeof S == "object" && S !== null && (o = ee(S)), c = l.getDerivedStateFromProps, (S = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== N || E !== o) && Vo(
        e,
        u,
        a,
        o
      ), vl = !1, E = e.memoizedState, u.state = E, mn(e, a, u, n), dn();
      var A = e.memoizedState;
      i !== N || E !== A || vl || t !== null && t.dependencies !== null && fu(t.dependencies) ? (typeof c == "function" && (Oc(
        e,
        l,
        c,
        a
      ), A = e.memoizedState), (O = vl || Lo(
        e,
        l,
        O,
        a,
        E,
        A,
        o
      ) || t !== null && t.dependencies !== null && fu(t.dependencies)) ? (S || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, A, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        A,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = A), u.props = a, u.state = A, u.context = o, a = O) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), a = !1);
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
    )) : le(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = Pe(
      t,
      e,
      n
    ), t;
  }
  function ur(t, e, l, a) {
    return Ql(), e.flags |= 256, le(t, e, l, a), e.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Uc(t) {
    return { baseLanes: t, cachePool: Ks() };
  }
  function Rc(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Te), t;
  }
  function ir(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (Gt.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (yt) {
        if (n ? bl(e) : Sl(), (t = Ut) ? (t = yd(
          t,
          De
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: dl !== null ? { id: we, overflow: Xe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = js(t), l.return = e, e.child = l, te = e, Ut = null)) : t = null, t === null) throw yl(e);
        return vf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (Sl(), n = e.mode, c = xu(
        { mode: "hidden", children: c },
        n
      ), a = Xl(
        a,
        n,
        l,
        null
      ), c.return = e, a.return = e, c.sibling = a, e.child = c, a = e.child, a.memoizedState = Uc(l), a.childLanes = Rc(
        t,
        i,
        l
      ), e.memoizedState = Dc, pn(null, a)) : (bl(e), Hc(e, c));
    }
    var o = t.memoizedState;
    if (o !== null && (c = o.dehydrated, c !== null)) {
      if (u)
        e.flags & 256 ? (bl(e), e.flags &= -257, e = qc(
          t,
          e,
          l
        )) : e.memoizedState !== null ? (Sl(), e.child = t.child, e.flags |= 128, e = null) : (Sl(), c = a.fallback, n = e.mode, a = xu(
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
        ), a = e.child, a.memoizedState = Uc(l), a.childLanes = Rc(
          t,
          i,
          l
        ), e.memoizedState = Dc, e = pn(null, a));
      else if (bl(e), vf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var S = i.dgst;
        i = S, a = Error(s(419)), a.stack = "", a.digest = i, un({ value: a, source: null, stack: null }), e = qc(
          t,
          e,
          l
        );
      } else if (Lt || Sa(t, e, l, !1), i = (l & t.childLanes) !== 0, Lt || i) {
        if (i = xt, i !== null && (a = Zf(i, l), a !== 0 && a !== o.retryLane))
          throw o.retryLane = a, wl(t, a), ye(i, t, a), Nc;
        hf(c) || Yu(), e = qc(
          t,
          e,
          l
        );
      } else
        hf(c) ? (e.flags |= 192, e.child = t.child, e = null) : (t = o.treeContext, Ut = Re(
          c.nextSibling
        ), te = e, yt = !0, ml = null, De = !1, t !== null && Xs(e, t), e = Hc(
          e,
          a.children
        ), e.flags |= 4096);
      return e;
    }
    return n ? (Sl(), c = a.fallback, n = e.mode, o = t.child, S = o.sibling, a = Ke(o, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = o.subtreeFlags & 65011712, S !== null ? c = Ke(
      S,
      c
    ) : (c = Xl(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = e, a.return = e, a.sibling = c, e.child = a, pn(null, a), a = e.child, c = t.child.memoizedState, c === null ? c = Uc(l) : (n = c.cachePool, n !== null ? (o = Xt._currentValue, n = n.parent !== o ? { parent: o, pool: o } : n) : n = Ks(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = Rc(
      t,
      i,
      l
    ), e.memoizedState = Dc, pn(t.child, a)) : (bl(e), l = t.child, t = l.sibling, l = Ke(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Hc(t, e) {
    return e = xu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function xu(t, e) {
    return t = be(22, t, null, e), t.lanes = 0, t;
  }
  function qc(t, e, l) {
    return Jl(e, t.child, null, l), t = Hc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function cr(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), $i(t.return, e, l);
  }
  function Bc(t, e, l, a, n, u) {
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
    var i = Gt.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, T(Gt, i), le(t, e, a, l), a = yt ? nn : 0, !c && t !== null && (t.flags & 128) !== 0)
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
          t = l.alternate, t !== null && vu(t) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Bc(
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
          if (t = n.alternate, t !== null && vu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        Bc(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Bc(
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
  function Pe(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Tl |= e.lanes, (l & e.childLanes) === 0)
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
      throw Error(s(153));
    if (e.child !== null) {
      for (t = e.child, l = Ke(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Ke(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Yc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && fu(t)));
  }
  function Ly(t, e, l) {
    switch (e.tag) {
      case 3:
        Ct(e, e.stateNode.containerInfo), hl(e, Xt, t.memoizedState.cache), Ql();
        break;
      case 27:
      case 5:
        ce(e);
        break;
      case 4:
        Ct(e, e.stateNode.containerInfo);
        break;
      case 10:
        hl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, fc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (bl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? ir(t, e, l) : (bl(e), t = Pe(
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
            return fr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), T(Gt, Gt.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, tr(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        hl(e, Xt, t.memoizedState.cache);
    }
    return Pe(t, e, l);
  }
  function sr(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Lt = !0;
      else {
        if (!Yc(t, l) && (e.flags & 128) === 0)
          return Lt = !1, Ly(
            t,
            e,
            l
          );
        Lt = (t.flags & 131072) !== 0;
      }
    else
      Lt = !1, yt && (e.flags & 1048576) !== 0 && ws(e, nn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = kl(e.elementType), e.type = t, typeof t == "function")
            Qi(t) ? (a = $l(t, a), e.tag = 1, e = nr(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Cc(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === G) {
                e.tag = 11, e = Fo(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === J) {
                e.tag = 14, e = Io(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              }
            }
            throw e = Ft(t) || t, Error(s(306, e, ""));
          }
        }
        return e;
      case 0:
        return Cc(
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
          if (Ct(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, ac(t, e), mn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, hl(e, Xt, a), a !== u.cache && Fi(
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
              n = xe(
                Error(s(424)),
                e
              ), un(n), e = ur(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ut = Re(t.firstChild), te = e, yt = !0, ml = null, De = !0, l = Ps(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Ql(), a === n) {
              e = Pe(
                t,
                e,
                l
              );
              break t;
            }
            le(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Mu(t, e), t === null ? (l = Sd(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : yt || (l = e.type, t = e.pendingProps, a = Vu(
          P.current
        ).createElement(l), a[Pt] = e, a[fe] = t, ae(a, l, t), Kt(a), e.stateNode = a) : e.memoizedState = Sd(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ce(e), t === null && yt && (a = e.stateNode = gd(
          e.type,
          e.pendingProps,
          P.current
        ), te = e, De = !0, n = Ut, xl(e.type) ? (gf = n, Ut = Re(a.firstChild)) : Ut = n), le(
          t,
          e,
          e.pendingProps.children,
          l
        ), Mu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && yt && ((n = a = Ut) && (a = bh(
          a,
          e.type,
          e.pendingProps,
          De
        ), a !== null ? (e.stateNode = a, te = e, Ut = Re(a.firstChild), De = !1, n = !0) : n = !1), n || yl(e)), ce(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, df(n, u) ? a = null : i !== null && df(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = oc(
          t,
          e,
          Hy,
          null,
          null,
          l
        ), Rn._currentValue = n), Mu(t, e), le(t, e, a, l), e.child;
      case 6:
        return t === null && yt && ((t = l = Ut) && (l = Sh(
          l,
          e.pendingProps,
          De
        ), l !== null ? (e.stateNode = l, te = e, Ut = null, t = !0) : t = !1), t || yl(e)), null;
      case 13:
        return ir(t, e, l);
      case 4:
        return Ct(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Jl(
          e,
          null,
          a,
          l
        ) : le(t, e, a, l), e.child;
      case 11:
        return Fo(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return le(
          t,
          e,
          e.pendingProps,
          l
        ), e.child;
      case 8:
        return le(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return le(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return a = e.pendingProps, hl(e, e.type, a.value), le(t, e, a.children, l), e.child;
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Vl(e), n = ee(n), a = a(n), e.flags |= 1, le(t, e, a, l), e.child;
      case 14:
        return Io(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Po(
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
        return Vl(e), a = ee(Xt), t === null ? (n = tc(), n === null && (n = xt, u = Ii(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, lc(e), hl(e, Xt, n)) : ((t.lanes & l) !== 0 && (ac(t, e), mn(e, null, null, l), dn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), hl(e, Xt, a)) : (a = u.cache, hl(e, Xt, a), a !== n.cache && Fi(
          e,
          [Xt],
          l,
          !0
        ))), le(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function tl(t) {
    t.flags |= 4;
  }
  function jc(t, e, l, a, n) {
    if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Br()) t.flags |= 8192;
        else
          throw Kl = du, ec;
    } else t.flags &= -16777217;
  }
  function or(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !_d(e))
      if (Br()) t.flags |= 8192;
      else
        throw Kl = du, ec;
  }
  function Nu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Qf() : 536870912, t.lanes |= e, Ua |= e);
  }
  function bn(t, e) {
    if (!yt)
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
  function Rt(t) {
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
    switch (ki(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Rt(e), null;
      case 1:
        return Rt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), $e(Xt), At(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (ba(e) ? tl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Ji())), Rt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (tl(e), u !== null ? (Rt(e), or(e, u)) : (Rt(e), jc(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (tl(e), Rt(e), or(e, u)) : (Rt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && tl(e), Rt(e), jc(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Ge(e), l = P.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return Rt(e), null;
          }
          t = U.current, ba(e) ? Qs(e) : (t = gd(n, a, l), e.stateNode = t, tl(e));
        }
        return Rt(e), null;
      case 5:
        if (Ge(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return Rt(e), null;
          }
          if (u = U.current, ba(e))
            Qs(e);
          else {
            var i = Vu(
              P.current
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
            u[Pt] = e, u[fe] = a;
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
            t: switch (ae(u, n, a), n) {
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
            a && tl(e);
          }
        }
        return Rt(e), jc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && tl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(s(166));
          if (t = P.current, ba(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = te, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Pt] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || id(t.nodeValue, l)), t || yl(e, !0);
          } else
            t = Vu(t).createTextNode(
              a
            ), t[Pt] = e, e.stateNode = t;
        }
        return Rt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = ba(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[Pt] = e;
            } else
              Ql(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), t = !1;
          } else
            l = Ji(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Rt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = ba(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(s(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(s(317));
              n[Pt] = e;
            } else
              Ql(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), n = !1;
          } else
            n = Ji(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
        }
        return Ee(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Nu(e, e.updateQueue), Rt(e), null);
      case 4:
        return At(), t === null && cf(e.stateNode.containerInfo), Rt(e), null;
      case 10:
        return $e(e.type), Rt(e), null;
      case 19:
        if (r(Gt), a = e.memoizedState, a === null) return Rt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) bn(a, !1);
          else {
            if (jt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = vu(t), u !== null) {
                  for (e.flags |= 128, bn(a, !1), t = u.updateQueue, e.updateQueue = t, Nu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Ys(l, t), l = l.sibling;
                  return T(
                    Gt,
                    Gt.current & 1 | 2
                  ), yt && Je(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && he() > Hu && (e.flags |= 128, n = !0, bn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = vu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, Nu(e, t), bn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !yt)
                return Rt(e), null;
            } else
              2 * he() - a.renderingStartTime > Hu && l !== 536870912 && (e.flags |= 128, n = !0, bn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = he(), t.sibling = null, l = Gt.current, T(
          Gt,
          n ? l & 1 | 2 : l & 1
        ), yt && Je(e, a.treeForkCount), t) : (Rt(e), null);
      case 22:
      case 23:
        return Ee(e), cc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Rt(e), l = e.updateQueue, l !== null && Nu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && r(Zl), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), $e(Xt), Rt(e), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, e.tag));
  }
  function Zy(t, e) {
    switch (ki(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return $e(Xt), At(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Ge(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ee(e), e.alternate === null)
            throw Error(s(340));
          Ql();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ee(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(s(340));
          Ql();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return r(Gt), null;
      case 4:
        return At(), null;
      case 10:
        return $e(e.type), null;
      case 22:
      case 23:
        return Ee(e), cc(), t !== null && r(Zl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return $e(Xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function rr(t, e) {
    switch (ki(e), e.tag) {
      case 3:
        $e(Xt), At();
        break;
      case 26:
      case 27:
      case 5:
        Ge(e);
        break;
      case 4:
        At();
        break;
      case 31:
        e.memoizedState !== null && Ee(e);
        break;
      case 13:
        Ee(e);
        break;
      case 19:
        r(Gt);
        break;
      case 10:
        $e(e.type);
        break;
      case 22:
      case 23:
        Ee(e), cc(), t !== null && r(Zl);
        break;
      case 24:
        $e(Xt);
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
      Et(e, e.return, c);
    }
  }
  function El(t, e, l) {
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
              var o = l, S = c;
              try {
                S();
              } catch (O) {
                Et(
                  n,
                  o,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (O) {
      Et(e, e.return, O);
    }
  }
  function dr(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        eo(e, l);
      } catch (a) {
        Et(t, t.return, a);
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
      Et(t, e, a);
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
      Et(t, e, n);
    }
  }
  function Qe(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Et(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Et(t, e, n);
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
      Et(t, t.return, n);
    }
  }
  function Gc(t, e, l) {
    try {
      var a = t.stateNode;
      mh(a, t.type, l, e), a[fe] = e;
    } catch (n) {
      Et(t, t.return, n);
    }
  }
  function hr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && xl(t.type) || t.tag === 4;
  }
  function wc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || hr(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && xl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Xc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(t), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Ze));
    else if (a !== 4 && (a === 27 && xl(t.type) && (l = t.stateNode, e = null), t = t.child, t !== null))
      for (Xc(t, e, l), t = t.sibling; t !== null; )
        Xc(t, e, l), t = t.sibling;
  }
  function Cu(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? l.insertBefore(t, e) : l.appendChild(t);
    else if (a !== 4 && (a === 27 && xl(t.type) && (l = t.stateNode), t = t.child, t !== null))
      for (Cu(t, e, l), t = t.sibling; t !== null; )
        Cu(t, e, l), t = t.sibling;
  }
  function vr(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ae(e, a, l), e[Pt] = t, e[fe] = l;
    } catch (u) {
      Et(t, t.return, u);
    }
  }
  var el = !1, Vt = !1, Qc = !1, gr = typeof WeakSet == "function" ? WeakSet : Set, Jt = null;
  function ky(t, e) {
    if (t = t.containerInfo, of = Fu, t = xs(t), qi(t)) {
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
            var i = 0, c = -1, o = -1, S = 0, O = 0, N = t, E = null;
            e: for (; ; ) {
              for (var A; N !== l || n !== 0 && N.nodeType !== 3 || (c = i + n), N !== u || a !== 0 && N.nodeType !== 3 || (o = i + a), N.nodeType === 3 && (i += N.nodeValue.length), (A = N.firstChild) !== null; )
                E = N, N = A;
              for (; ; ) {
                if (N === t) break e;
                if (E === l && ++S === n && (c = i), E === u && ++O === a && (o = i), (A = N.nextSibling) !== null) break;
                N = E, E = N.parentNode;
              }
              N = A;
            }
            l = c === -1 || o === -1 ? null : { start: c, end: o };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (rf = { focusedElem: t, selectionRange: l }, Fu = !1, Jt = e; Jt !== null; )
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
                  Et(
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
                  yf(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      yf(t);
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
              if ((t & 1024) !== 0) throw Error(s(163));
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
        al(t, l), a & 4 && Sn(5, l);
        break;
      case 1:
        if (al(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Et(l, l.return, i);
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
              Et(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && dr(l), a & 512 && En(l, l.return);
        break;
      case 3:
        if (al(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            eo(t, e);
          } catch (i) {
            Et(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && vr(l);
      case 26:
      case 5:
        al(t, l), e === null && a & 4 && yr(l), a & 512 && En(l, l.return);
        break;
      case 12:
        al(t, l);
        break;
      case 31:
        al(t, l), a & 4 && Er(t, l);
        break;
      case 13:
        al(t, l), a & 4 && zr(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = eh.bind(
          null,
          l
        ), Eh(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || el, !a) {
          e = e !== null && e.memoizedState !== null || Vt, n = el;
          var u = Vt;
          el = a, (Vt = e) && !u ? nl(
            t,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : al(t, l), el = n, Vt = u;
        }
        break;
      case 30:
        break;
      default:
        al(t, l);
    }
  }
  function br(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, br(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && pi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var qt = null, oe = !1;
  function ll(t, e, l) {
    for (l = l.child; l !== null; )
      Sr(t, e, l), l = l.sibling;
  }
  function Sr(t, e, l) {
    if (ve && typeof ve.onCommitFiberUnmount == "function")
      try {
        ve.onCommitFiberUnmount(Va, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Vt || Qe(l, e), ll(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Vt || Qe(l, e);
        var a = qt, n = oe;
        xl(l.type) && (qt = l.stateNode, oe = !1), ll(
          t,
          e,
          l
        ), Cn(l.stateNode), qt = a, oe = n;
        break;
      case 5:
        Vt || Qe(l, e);
      case 6:
        if (a = qt, n = oe, qt = null, ll(
          t,
          e,
          l
        ), qt = a, oe = n, qt !== null)
          if (oe)
            try {
              (qt.nodeType === 9 ? qt.body : qt.nodeName === "HTML" ? qt.ownerDocument.body : qt).removeChild(l.stateNode);
            } catch (u) {
              Et(
                l,
                e,
                u
              );
            }
          else
            try {
              qt.removeChild(l.stateNode);
            } catch (u) {
              Et(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        qt !== null && (oe ? (t = qt, dd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), wa(t)) : dd(qt, l.stateNode));
        break;
      case 4:
        a = qt, n = oe, qt = l.stateNode.containerInfo, oe = !0, ll(
          t,
          e,
          l
        ), qt = a, oe = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        El(2, l, e), Vt || El(4, l, e), ll(
          t,
          e,
          l
        );
        break;
      case 1:
        Vt || (Qe(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && mr(
          l,
          e,
          a
        )), ll(
          t,
          e,
          l
        );
        break;
      case 21:
        ll(
          t,
          e,
          l
        );
        break;
      case 22:
        Vt = (a = Vt) || l.memoizedState !== null, ll(
          t,
          e,
          l
        ), Vt = a;
        break;
      default:
        ll(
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
        Et(e, e.return, l);
      }
    }
  }
  function zr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        wa(t);
      } catch (l) {
        Et(e, e.return, l);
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
        throw Error(s(435, t.tag));
    }
  }
  function Du(t, e) {
    var l = Ky(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = lh.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function re(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = t, i = e, c = i;
        t: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (xl(c.type)) {
                qt = c.stateNode, oe = !1;
                break t;
              }
              break;
            case 5:
              qt = c.stateNode, oe = !1;
              break t;
            case 3:
            case 4:
              qt = c.stateNode.containerInfo, oe = !0;
              break t;
          }
          c = c.return;
        }
        if (qt === null) throw Error(s(160));
        Sr(u, i, n), qt = null, oe = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Tr(e, t), e = e.sibling;
  }
  var Ye = null;
  function Tr(t, e) {
    var l = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        re(e, t), de(t), a & 4 && (El(3, t, t.return), Sn(3, t), El(5, t, t.return));
        break;
      case 1:
        re(e, t), de(t), a & 512 && (Vt || l === null || Qe(l, l.return)), a & 64 && el && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = Ye;
        if (re(e, t), de(t), a & 512 && (Vt || l === null || Qe(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  a = t.type, l = t.memoizedProps, n = n.ownerDocument || n;
                  e: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[Ka] || u[Pt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), ae(u, a, l), u[Pt] = t, Kt(u), a = u;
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
                      u = n.createElement(a), ae(u, a, l), n.head.appendChild(u);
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
                      u = n.createElement(a), ae(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(s(468, a));
                  }
                  u[Pt] = t, Kt(u), a = u;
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
            )) : a === null && t.stateNode !== null && Gc(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        re(e, t), de(t), a & 512 && (Vt || l === null || Qe(l, l.return)), l !== null && a & 4 && Gc(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (re(e, t), de(t), a & 512 && (Vt || l === null || Qe(l, l.return)), t.flags & 32) {
          n = t.stateNode;
          try {
            sa(n, "");
          } catch (X) {
            Et(t, t.return, X);
          }
        }
        a & 4 && t.stateNode != null && (n = t.memoizedProps, Gc(
          t,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Qc = !0);
        break;
      case 6:
        if (re(e, t), de(t), a & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          a = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = a;
          } catch (X) {
            Et(t, t.return, X);
          }
        }
        break;
      case 3:
        if (Ku = null, n = Ye, Ye = Zu(e.containerInfo), re(e, t), Ye = n, de(t), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            wa(e.containerInfo);
          } catch (X) {
            Et(t, t.return, X);
          }
        Qc && (Qc = !1, Ar(t));
        break;
      case 4:
        a = Ye, Ye = Zu(
          t.stateNode.containerInfo
        ), re(e, t), de(t), Ye = a;
        break;
      case 12:
        re(e, t), de(t);
        break;
      case 31:
        re(e, t), de(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Du(t, a)));
        break;
      case 13:
        re(e, t), de(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Ru = he()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Du(t, a)));
        break;
      case 22:
        n = t.memoizedState !== null;
        var o = l !== null && l.memoizedState !== null, S = el, O = Vt;
        if (el = S || n, Vt = O || o, re(e, t), Vt = O, el = S, de(t), a & 8192)
          t: for (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (l === null || o || el || Vt || Fl(t)), l = null, e = t; ; ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                o = l = e;
                try {
                  if (u = o.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = o.stateNode;
                    var N = o.memoizedProps.style, E = N != null && N.hasOwnProperty("display") ? N.display : null;
                    c.style.display = E == null || typeof E == "boolean" ? "" : ("" + E).trim();
                  }
                } catch (X) {
                  Et(o, o.return, X);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                o = e;
                try {
                  o.stateNode.nodeValue = n ? "" : o.memoizedProps;
                } catch (X) {
                  Et(o, o.return, X);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                o = e;
                try {
                  var A = o.stateNode;
                  n ? md(A, !0) : md(o.stateNode, !1);
                } catch (X) {
                  Et(o, o.return, X);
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
        a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Du(t, l))));
        break;
      case 19:
        re(e, t), de(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Du(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        re(e, t), de(t);
    }
  }
  function de(t) {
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
        if (l == null) throw Error(s(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = wc(t);
            Cu(t, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (sa(i, ""), l.flags &= -33);
            var c = wc(t);
            Cu(t, c, i);
            break;
          case 3:
          case 4:
            var o = l.stateNode.containerInfo, S = wc(t);
            Xc(
              t,
              S,
              o
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (O) {
        Et(t, t.return, O);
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
  function al(t, e) {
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
          El(4, e, e.return), Fl(e);
          break;
        case 1:
          Qe(e, e.return);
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
          Qe(e, e.return), Fl(e);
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
  function nl(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          nl(
            n,
            u,
            l
          ), Sn(4, u);
          break;
        case 1:
          if (nl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (S) {
              Et(a, a.return, S);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var o = n.shared.hiddenCallbacks;
              if (o !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < o.length; n++)
                  to(o[n], c);
            } catch (S) {
              Et(a, a.return, S);
            }
          }
          l && i & 64 && dr(u), En(u, u.return);
          break;
        case 27:
          vr(u);
        case 26:
        case 5:
          nl(
            n,
            u,
            l
          ), l && a === null && i & 4 && yr(u), En(u, u.return);
          break;
        case 12:
          nl(
            n,
            u,
            l
          );
          break;
        case 31:
          nl(
            n,
            u,
            l
          ), l && i & 4 && Er(n, u);
          break;
        case 13:
          nl(
            n,
            u,
            l
          ), l && i & 4 && zr(n, u);
          break;
        case 22:
          u.memoizedState === null && nl(
            n,
            u,
            l
          ), En(u, u.return);
          break;
        case 30:
          break;
        default:
          nl(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Lc(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && cn(l));
  }
  function Vc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && cn(t));
  }
  function je(t, e, l, a) {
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
        je(
          t,
          e,
          l,
          a
        ), n & 2048 && Sn(9, e);
        break;
      case 1:
        je(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        je(
          t,
          e,
          l,
          a
        ), n & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && cn(t)));
        break;
      case 12:
        if (n & 2048) {
          je(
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
          } catch (o) {
            Et(e, e.return, o);
          }
        } else
          je(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        je(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        je(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, i = e.alternate, e.memoizedState !== null ? u._visibility & 2 ? je(
          t,
          e,
          l,
          a
        ) : zn(t, e) : u._visibility & 2 ? je(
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
        )), n & 2048 && Lc(i, e);
        break;
      case 24:
        je(
          t,
          e,
          l,
          a
        ), n & 2048 && Vc(e.alternate, e);
        break;
      default:
        je(
          t,
          e,
          l,
          a
        );
    }
  }
  function Na(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, c = l, o = a, S = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Na(
            u,
            i,
            c,
            o,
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
            o,
            n
          ) : zn(
            u,
            i
          ) : (O._visibility |= 2, Na(
            u,
            i,
            c,
            o,
            n
          )), n && S & 2048 && Lc(
            i.alternate,
            i
          );
          break;
        case 24:
          Na(
            u,
            i,
            c,
            o,
            n
          ), n && S & 2048 && Vc(i.alternate, i);
          break;
        default:
          Na(
            u,
            i,
            c,
            o,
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
            zn(l, a), n & 2048 && Lc(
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
          Ye,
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
        var a = Ye;
        Ye = Zu(t.stateNode.containerInfo), Ca(
          t,
          e,
          l
        ), Ye = a;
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
        An(t), t.flags & 2048 && El(9, t, t.return);
        break;
      case 3:
        An(t);
        break;
      case 12:
        An(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Uu(t)) : An(t);
        break;
      default:
        An(t);
    }
  }
  function Uu(t) {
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
          El(8, e, e.return), Uu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Uu(e));
          break;
        default:
          Uu(e);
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
          El(8, l, e);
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
      var e = ee(Xt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ee(Xt).controller.signal;
    }
  }, Wy = typeof WeakMap == "function" ? WeakMap : Map, pt = 0, xt = null, st = null, dt = 0, St = 0, ze = null, zl = !1, Da = !1, Zc = !1, ul = 0, jt = 0, Tl = 0, Il = 0, kc = 0, Te = 0, Ua = 0, _n = null, me = null, Kc = !1, Ru = 0, Cr = 0, Hu = 1 / 0, qu = null, Al = null, Zt = 0, _l = null, Ra = null, il = 0, Jc = 0, Wc = null, Dr = null, On = 0, $c = null;
  function Ae() {
    return (pt & 2) !== 0 && dt !== 0 ? dt & -dt : z.T !== null ? lf() : kf();
  }
  function Ur() {
    if (Te === 0)
      if ((dt & 536870912) === 0 || yt) {
        var t = Ln;
        Ln <<= 1, (Ln & 3932160) === 0 && (Ln = 262144), Te = t;
      } else Te = 536870912;
    return t = Se.current, t !== null && (t.flags |= 32), Te;
  }
  function ye(t, e, l) {
    (t === xt && (St === 2 || St === 9) || t.cancelPendingCommit !== null) && (Ha(t, 0), Ol(
      t,
      dt,
      Te,
      !1
    )), ka(t, l), ((pt & 2) === 0 || t !== xt) && (t === xt && ((pt & 2) === 0 && (Il |= l), jt === 4 && Ol(
      t,
      dt,
      Te,
      !1
    )), Le(t));
  }
  function Rr(t, e, l) {
    if ((pt & 6) !== 0) throw Error(s(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Za(t, e), n = a ? Iy(t, e) : Ic(t, e, !0), u = a;
    do {
      if (n === 0) {
        Da && !a && Ol(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !$y(l)) {
          n = Ic(t, e, !1), u = !1;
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
              var o = c.current.memoizedState.isDehydrated;
              if (o && (Ha(c, i).flags |= 256), i = Ic(
                c,
                i,
                !1
              ), i !== 2) {
                if (Zc && !o) {
                  c.errorRecoveryDisabledLanes |= u, Il |= u, n = 4;
                  break t;
                }
                u = me, me = n, u !== null && (me === null ? me = u : me.push.apply(
                  me,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ha(t, 0), Ol(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Ol(
                a,
                e,
                Te,
                !zl
              );
              break t;
            case 2:
              me = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && (n = Ru + 300 - he(), 10 < n)) {
            if (Ol(
              a,
              e,
              Te,
              !zl
            ), Zn(a, 0, !0) !== 0) break t;
            il = e, a.timeoutHandle = od(
              Hr.bind(
                null,
                a,
                l,
                me,
                qu,
                Kc,
                e,
                Te,
                Il,
                Ua,
                zl,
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
            me,
            qu,
            Kc,
            e,
            Te,
            Il,
            Ua,
            zl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Le(t);
  }
  function Hr(t, e, l, a, n, u, i, c, o, S, O, N, E, A) {
    if (t.timeoutHandle = -1, N = e.subtreeFlags, N & 8192 || (N & 16785408) === 16785408) {
      N = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ze
      }, Or(
        e,
        u,
        N
      );
      var X = (u & 62914560) === u ? Ru - he() : (u & 4194048) === u ? Cr - he() : 0;
      if (X = Hh(
        N,
        X
      ), X !== null) {
        il = u, t.cancelPendingCommit = X(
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
            o,
            O,
            N,
            null,
            E,
            A
          )
        ), Ol(t, u, i, !S);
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
      o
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
            if (!pe(u(), n)) return !1;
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
  function Ol(t, e, l, a) {
    e &= ~kc, e &= ~Il, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - ge(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Lf(t, l, e);
  }
  function Bu() {
    return (pt & 6) === 0 ? (Mn(0), !1) : !0;
  }
  function Fc() {
    if (st !== null) {
      if (St === 0)
        var t = st.return;
      else
        t = st, We = Ll = null, mc(t), Aa = null, sn = 0, t = st;
      for (; t !== null; )
        rr(t.alternate, t), t = t.return;
      st = null;
    }
  }
  function Ha(t, e) {
    var l = t.timeoutHandle;
    l !== -1 && (t.timeoutHandle = -1, vh(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), il = 0, Fc(), xt = t, st = l = Ke(t.current, null), dt = e, St = 0, ze = null, zl = !1, Da = Za(t, e), Zc = !1, Ua = Te = kc = Il = Tl = jt = 0, me = _n = null, Kc = !1, (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var n = 31 - ge(a), u = 1 << n;
        e |= t[n], a &= ~u;
      }
    return ul = e, au(), l;
  }
  function qr(t, e) {
    nt = null, z.H = gn, e === Ta || e === ru ? (e = $s(), St = 3) : e === ec ? (e = $s(), St = 4) : St = e === Nc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ze = e, st === null && (jt = 1, _u(
      t,
      xe(e, t.current)
    ));
  }
  function Br() {
    var t = Se.current;
    return t === null ? !0 : (dt & 4194048) === dt ? Ue === null : (dt & 62914560) === dt || (dt & 536870912) !== 0 ? t === Ue : !1;
  }
  function Yr() {
    var t = z.H;
    return z.H = gn, t === null ? gn : t;
  }
  function jr() {
    var t = z.A;
    return z.A = Jy, t;
  }
  function Yu() {
    jt = 4, zl || (dt & 4194048) !== dt && Se.current !== null || (Da = !0), (Tl & 134217727) === 0 && (Il & 134217727) === 0 || xt === null || Ol(
      xt,
      dt,
      Te,
      !1
    );
  }
  function Ic(t, e, l) {
    var a = pt;
    pt |= 2;
    var n = Yr(), u = jr();
    (xt !== t || dt !== e) && (qu = null, Ha(t, e)), e = !1;
    var i = jt;
    t: do
      try {
        if (St !== 0 && st !== null) {
          var c = st, o = ze;
          switch (St) {
            case 8:
              Fc(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Se.current === null && (e = !0);
              var S = St;
              if (St = 0, ze = null, qa(t, c, o, S), l && Da) {
                i = 0;
                break t;
              }
              break;
            default:
              S = St, St = 0, ze = null, qa(t, c, o, S);
          }
        }
        Fy(), i = jt;
        break;
      } catch (O) {
        qr(t, O);
      }
    while (!0);
    return e && t.shellSuspendCounter++, We = Ll = null, pt = a, z.H = n, z.A = u, st === null && (xt = null, dt = 0, au()), i;
  }
  function Fy() {
    for (; st !== null; ) Gr(st);
  }
  function Iy(t, e) {
    var l = pt;
    pt |= 2;
    var a = Yr(), n = jr();
    xt !== t || dt !== e ? (qu = null, Hu = he() + 500, Ha(t, e)) : Da = Za(
      t,
      e
    );
    t: do
      try {
        if (St !== 0 && st !== null) {
          e = st;
          var u = ze;
          e: switch (St) {
            case 1:
              St = 0, ze = null, qa(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Js(u)) {
                St = 0, ze = null, wr(e);
                break;
              }
              e = function() {
                St !== 2 && St !== 9 || xt !== t || (St = 7), Le(t);
              }, u.then(e, e);
              break t;
            case 3:
              St = 7;
              break t;
            case 4:
              St = 5;
              break t;
            case 7:
              Js(u) ? (St = 0, ze = null, wr(e)) : (St = 0, ze = null, qa(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (st.tag) {
                case 26:
                  i = st.memoizedState;
                case 5:
                case 27:
                  var c = st;
                  if (i ? _d(i) : c.stateNode.complete) {
                    St = 0, ze = null;
                    var o = c.sibling;
                    if (o !== null) st = o;
                    else {
                      var S = c.return;
                      S !== null ? (st = S, ju(S)) : st = null;
                    }
                    break e;
                  }
              }
              St = 0, ze = null, qa(t, e, u, 5);
              break;
            case 6:
              St = 0, ze = null, qa(t, e, u, 6);
              break;
            case 8:
              Fc(), jt = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        Py();
        break;
      } catch (O) {
        qr(t, O);
      }
    while (!0);
    return We = Ll = null, z.H = a, z.A = n, pt = l, st !== null ? 0 : (xt = null, dt = 0, au(), jt);
  }
  function Py() {
    for (; st !== null && !zm(); )
      Gr(st);
  }
  function Gr(t) {
    var e = sr(t.alternate, t, ul);
    t.memoizedProps = t.pendingProps, e === null ? ju(t) : st = e;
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
          dt
        );
        break;
      case 11:
        e = ar(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          dt
        );
        break;
      case 5:
        mc(e);
      default:
        rr(l, e), e = st = Ys(e, ul), e = sr(l, e, ul);
    }
    t.memoizedProps = t.pendingProps, e === null ? ju(t) : st = e;
  }
  function qa(t, e, l, a) {
    We = Ll = null, mc(e), Aa = null, sn = 0;
    var n = e.return;
    try {
      if (Xy(
        t,
        n,
        e,
        l,
        dt
      )) {
        jt = 1, _u(
          t,
          xe(l, t.current)
        ), st = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw st = n, u;
      jt = 1, _u(
        t,
        xe(l, t.current)
      ), st = null;
      return;
    }
    e.flags & 32768 ? (yt || a === 1 ? t = !0 : Da || (dt & 536870912) !== 0 ? t = !1 : (zl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Se.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Xr(e, t)) : ju(e);
  }
  function ju(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Xr(
          e,
          zl
        );
        return;
      }
      t = e.return;
      var l = Vy(
        e.alternate,
        e,
        ul
      );
      if (l !== null) {
        st = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        st = e;
        return;
      }
      st = e = t;
    } while (e !== null);
    jt === 0 && (jt = 5);
  }
  function Xr(t, e) {
    do {
      var l = Zy(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, st = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        st = t;
        return;
      }
      st = t = l;
    } while (t !== null);
    jt = 6, st = null;
  }
  function Qr(t, e, l, a, n, u, i, c, o) {
    t.cancelPendingCommit = null;
    do
      Gu();
    while (Zt !== 0);
    if ((pt & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      if (u = e.lanes | e.childLanes, u |= wi, Um(
        t,
        l,
        u,
        i,
        c,
        o
      ), t === xt && (st = xt = null, dt = 0), Ra = e, _l = t, il = l, Jc = u, Wc = n, Dr = a, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ah(Xn, function() {
        return Kr(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null, n = H.p, H.p = 2, i = pt, pt |= 4;
        try {
          ky(t, e, l);
        } finally {
          pt = i, H.p = n, z.T = a;
        }
      }
      Zt = 1, Lr(), Vr(), Zr();
    }
  }
  function Lr() {
    if (Zt === 1) {
      Zt = 0;
      var t = _l, e = Ra, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null;
        var a = H.p;
        H.p = 2;
        var n = pt;
        pt |= 4;
        try {
          Tr(e, t);
          var u = rf, i = xs(t.containerInfo), c = u.focusedElem, o = u.selectionRange;
          if (i !== c && c && c.ownerDocument && Ms(
            c.ownerDocument.documentElement,
            c
          )) {
            if (o !== null && qi(c)) {
              var S = o.start, O = o.end;
              if (O === void 0 && (O = S), "selectionStart" in c)
                c.selectionStart = S, c.selectionEnd = Math.min(
                  O,
                  c.value.length
                );
              else {
                var N = c.ownerDocument || document, E = N && N.defaultView || window;
                if (E.getSelection) {
                  var A = E.getSelection(), X = c.textContent.length, I = Math.min(o.start, X), Mt = o.end === void 0 ? I : Math.min(o.end, X);
                  !A.extend && I > Mt && (i = Mt, Mt = I, I = i);
                  var v = Os(
                    c,
                    I
                  ), d = Os(
                    c,
                    Mt
                  );
                  if (v && d && (A.rangeCount !== 1 || A.anchorNode !== v.node || A.anchorOffset !== v.offset || A.focusNode !== d.node || A.focusOffset !== d.offset)) {
                    var g = N.createRange();
                    g.setStart(v.node, v.offset), A.removeAllRanges(), I > Mt ? (A.addRange(g), A.extend(d.node, d.offset)) : (g.setEnd(d.node, d.offset), A.addRange(g));
                  }
                }
              }
            }
            for (N = [], A = c; A = A.parentNode; )
              A.nodeType === 1 && N.push({
                element: A,
                left: A.scrollLeft,
                top: A.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < N.length; c++) {
              var x = N[c];
              x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
            }
          }
          Fu = !!of, rf = of = null;
        } finally {
          pt = n, H.p = a, z.T = l;
        }
      }
      t.current = e, Zt = 2;
    }
  }
  function Vr() {
    if (Zt === 2) {
      Zt = 0;
      var t = _l, e = Ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = z.T, z.T = null;
        var a = H.p;
        H.p = 2;
        var n = pt;
        pt |= 4;
        try {
          pr(t, e.alternate, e);
        } finally {
          pt = n, H.p = a, z.T = l;
        }
      }
      Zt = 3;
    }
  }
  function Zr() {
    if (Zt === 4 || Zt === 3) {
      Zt = 0, Tm();
      var t = _l, e = Ra, l = il, a = Dr;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Zt = 5 : (Zt = 0, Ra = _l = null, kr(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (n === 0 && (Al = null), vi(l), e = e.stateNode, ve && typeof ve.onCommitFiberRoot == "function")
        try {
          ve.onCommitFiberRoot(
            Va,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = z.T, n = H.p, H.p = 2, z.T = null;
        try {
          for (var u = t.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          z.T = e, H.p = n;
        }
      }
      (il & 3) !== 0 && Gu(), Le(t), n = t.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? t === $c ? On++ : (On = 0, $c = t) : On = 0, Mn(0);
    }
  }
  function kr(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, cn(e)));
  }
  function Gu() {
    return Lr(), Vr(), Zr(), Kr();
  }
  function Kr() {
    if (Zt !== 5) return !1;
    var t = _l, e = Jc;
    Jc = 0;
    var l = vi(il), a = z.T, n = H.p;
    try {
      H.p = 32 > l ? 32 : l, z.T = null, l = Wc, Wc = null;
      var u = _l, i = il;
      if (Zt = 0, Ra = _l = null, il = 0, (pt & 6) !== 0) throw Error(s(331));
      var c = pt;
      if (pt |= 4, xr(u.current), _r(
        u,
        u.current,
        i,
        l
      ), pt = c, Mn(0, !1), ve && typeof ve.onPostCommitFiberRoot == "function")
        try {
          ve.onPostCommitFiberRoot(Va, u);
        } catch {
        }
      return !0;
    } finally {
      H.p = n, z.T = a, kr(t, e);
    }
  }
  function Jr(t, e, l) {
    e = xe(l, e), e = xc(t.stateNode, e, 2), t = pl(t, e, 2), t !== null && (ka(t, 2), Le(t));
  }
  function Et(t, e, l) {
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
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Al === null || !Al.has(a))) {
            t = xe(l, t), l = Wo(2), a = pl(e, l, 2), a !== null && ($o(
              l,
              a,
              e,
              t
            ), ka(a, 2), Le(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Pc(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Wy();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Zc = !0, n.add(l), t = th.bind(null, t, e, l), e.then(t, t));
  }
  function th(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, xt === t && (dt & l) === l && (jt === 4 || jt === 3 && (dt & 62914560) === dt && 300 > he() - Ru ? (pt & 2) === 0 && Ha(t, 0) : kc |= l, Ua === dt && (Ua = 0)), Le(t);
  }
  function Wr(t, e) {
    e === 0 && (e = Qf()), t = wl(t, e), t !== null && (ka(t, e), Le(t));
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
        throw Error(s(314));
    }
    a !== null && a.delete(e), Wr(t, l);
  }
  function ah(t, e) {
    return di(t, e);
  }
  var wu = null, Ba = null, tf = !1, Xu = !1, ef = !1, Ml = 0;
  function Le(t) {
    t !== Ba && t.next === null && (Ba === null ? wu = Ba = t : Ba = Ba.next = t), Xu = !0, tf || (tf = !0, uh());
  }
  function Mn(t, e) {
    if (!ef && Xu) {
      ef = !0;
      do
        for (var l = !1, a = wu; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - ge(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Pr(a, u));
          } else
            u = dt, u = Zn(
              a,
              a === xt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Za(a, u) || (l = !0, Pr(a, u));
          a = a.next;
        }
      while (l);
      ef = !1;
    }
  }
  function nh() {
    $r();
  }
  function $r() {
    Xu = tf = !1;
    var t = 0;
    Ml !== 0 && hh() && (t = Ml);
    for (var e = he(), l = null, a = wu; a !== null; ) {
      var n = a.next, u = Fr(a, e);
      u === 0 ? (a.next = null, l === null ? wu = n : l.next = n, n === null && (Ba = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Xu = !0)), a = n;
    }
    Zt !== 0 && Zt !== 5 || Mn(t), Ml !== 0 && (Ml = 0);
  }
  function Fr(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - ge(u), c = 1 << i, o = n[i];
      o === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Dm(c, e)) : o <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = xt, l = dt, l = Zn(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (St === 2 || St === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && mi(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Za(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && mi(a), vi(l)) {
        case 2:
        case 8:
          l = wf;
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
      return a = Ir.bind(null, t), l = di(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && mi(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Ir(t, e) {
    if (Zt !== 0 && Zt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Gu() && t.callbackNode !== l)
      return null;
    var a = dt;
    return a = Zn(
      t,
      t === xt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Rr(t, a, e), Fr(t, he()), t.callbackNode != null && t.callbackNode === l ? Ir.bind(null, t) : null);
  }
  function Pr(t, e) {
    if (Gu()) return null;
    Rr(t, e, !0);
  }
  function uh() {
    gh(function() {
      (pt & 6) !== 0 ? di(
        Gf,
        nh
      ) : $r();
    });
  }
  function lf() {
    if (Ml === 0) {
      var t = Ea;
      t === 0 && (t = Qn, Qn <<= 1, (Qn & 261888) === 0 && (Qn = 256)), Ml = t;
    }
    return Ml;
  }
  function td(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Wn("" + t);
  }
  function ed(t, e) {
    var l = e.ownerDocument.createElement("input");
    return l.name = e.name, l.value = e.value, t.id && l.setAttribute("form", t.id), e.parentNode.insertBefore(l, e), t = new FormData(t), l.parentNode.removeChild(l), t;
  }
  function ih(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = td(
        (n[fe] || null).action
      ), i = a.submitter;
      i && (e = (e = i[fe] || null) ? td(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var c = new Pn(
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
                  var o = i ? ed(n, i) : new FormData(n);
                  zc(
                    l,
                    {
                      pending: !0,
                      data: o,
                      method: n.method,
                      action: u
                    },
                    null,
                    o
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), o = i ? ed(n, i) : new FormData(n), zc(
                  l,
                  {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: u
                  },
                  u,
                  o
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var af = 0; af < Gi.length; af++) {
    var nf = Gi[af], ch = nf.toLowerCase(), fh = nf[0].toUpperCase() + nf.slice(1);
    Be(
      ch,
      "on" + fh
    );
  }
  Be(Ds, "onAnimationEnd"), Be(Us, "onAnimationIteration"), Be(Rs, "onAnimationStart"), Be("dblclick", "onDoubleClick"), Be("focusin", "onFocus"), Be("focusout", "onBlur"), Be(Ay, "onTransitionRun"), Be(_y, "onTransitionStart"), Be(Oy, "onTransitionCancel"), Be(Hs, "onTransitionEnd"), ca("onMouseEnter", ["mouseout", "mouseover"]), ca("onMouseLeave", ["mouseout", "mouseover"]), ca("onPointerEnter", ["pointerout", "pointerover"]), ca("onPointerLeave", ["pointerout", "pointerover"]), Bl(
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
  ), sh = new Set(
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
            var c = a[i], o = c.instance, S = c.currentTarget;
            if (c = c.listener, o !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = S;
            try {
              u(n);
            } catch (O) {
              lu(O);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], o = c.instance, S = c.currentTarget, c = c.listener, o !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = S;
            try {
              u(n);
            } catch (O) {
              lu(O);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function ot(t, e) {
    var l = e[gi];
    l === void 0 && (l = e[gi] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (ad(e, t, 2, !1), l.add(a));
  }
  function uf(t, e, l) {
    var a = 0;
    e && (a |= 4), ad(
      l,
      t,
      a,
      e
    );
  }
  var Qu = "_reactListening" + Math.random().toString(36).slice(2);
  function cf(t) {
    if (!t[Qu]) {
      t[Qu] = !0, Wf.forEach(function(l) {
        l !== "selectionchange" && (sh.has(l) || uf(l, !1, t), uf(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Qu] || (e[Qu] = !0, uf("selectionchange", !1, e));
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
        n = zf;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Oi || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function ff(t, e, l, a, n) {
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
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = na(c), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    cs(function() {
      var S = u, O = Ai(l), N = [];
      t: {
        var E = qs.get(t);
        if (E !== void 0) {
          var A = Pn, X = t;
          switch (t) {
            case "keypress":
              if (Fn(l) === 0) break t;
            case "keydown":
            case "keyup":
              A = ly;
              break;
            case "focusin":
              X = "focus", A = Ci;
              break;
            case "focusout":
              X = "blur", A = Ci;
              break;
            case "beforeblur":
            case "afterblur":
              A = Ci;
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
              A = os;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = Vm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = uy;
              break;
            case Ds:
            case Us:
            case Rs:
              A = Km;
              break;
            case Hs:
              A = cy;
              break;
            case "scroll":
            case "scrollend":
              A = Qm;
              break;
            case "wheel":
              A = sy;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = Wm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = ds;
              break;
            case "toggle":
            case "beforetoggle":
              A = ry;
          }
          var I = (e & 4) !== 0, Mt = !I && (t === "scroll" || t === "scrollend"), v = I ? E !== null ? E + "Capture" : null : E;
          I = [];
          for (var d = S, g; d !== null; ) {
            var x = d;
            if (g = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || g === null || v === null || (x = Wa(d, v), x != null && I.push(
              Nn(d, x, g)
            )), Mt) break;
            d = d.return;
          }
          0 < I.length && (E = new A(
            E,
            X,
            null,
            l,
            O
          ), N.push({ event: E, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", E && l !== Ti && (X = l.relatedTarget || l.fromElement) && (na(X) || X[aa]))
            break t;
          if ((A || E) && (E = O.window === O ? O : (E = O.ownerDocument) ? E.defaultView || E.parentWindow : window, A ? (X = l.relatedTarget || l.toElement, A = S, X = X ? na(X) : null, X !== null && (Mt = C(X), I = X.tag, X !== Mt || I !== 5 && I !== 27 && I !== 6) && (X = null)) : (A = null, X = S), A !== X)) {
            if (I = os, x = "onMouseLeave", v = "onMouseEnter", d = "mouse", (t === "pointerout" || t === "pointerover") && (I = ds, x = "onPointerLeave", v = "onPointerEnter", d = "pointer"), Mt = A == null ? E : Ja(A), g = X == null ? E : Ja(X), E = new I(
              x,
              d + "leave",
              A,
              l,
              O
            ), E.target = Mt, E.relatedTarget = g, x = null, na(O) === S && (I = new I(
              v,
              d + "enter",
              X,
              l,
              O
            ), I.target = g, I.relatedTarget = Mt, x = I), Mt = x, A && X)
              e: {
                for (I = oh, v = A, d = X, g = 0, x = v; x; x = I(x))
                  g++;
                x = 0;
                for (var $ = d; $; $ = I($))
                  x++;
                for (; 0 < g - x; )
                  v = I(v), g--;
                for (; 0 < x - g; )
                  d = I(d), x--;
                for (; g--; ) {
                  if (v === d || d !== null && v === d.alternate) {
                    I = v;
                    break e;
                  }
                  v = I(v), d = I(d);
                }
                I = null;
              }
            else I = null;
            A !== null && nd(
              N,
              E,
              A,
              I,
              !1
            ), X !== null && Mt !== null && nd(
              N,
              Mt,
              X,
              I,
              !0
            );
          }
        }
        t: {
          if (E = S ? Ja(S) : window, A = E.nodeName && E.nodeName.toLowerCase(), A === "select" || A === "input" && E.type === "file")
            var vt = Ss;
          else if (ps(E))
            if (Es)
              vt = Ey;
            else {
              vt = by;
              var K = py;
            }
          else
            A = E.nodeName, !A || A.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? S && zi(S.elementType) && (vt = Ss) : vt = Sy;
          if (vt && (vt = vt(t, S))) {
            bs(
              N,
              vt,
              l,
              O
            );
            break t;
          }
          K && K(t, E, S), t === "focusout" && S && E.type === "number" && S.memoizedProps.value != null && Ei(E, "number", E.value);
        }
        switch (K = S ? Ja(S) : window, t) {
          case "focusin":
            (ps(K) || K.contentEditable === "true") && (ma = K, Bi = S, an = null);
            break;
          case "focusout":
            an = Bi = ma = null;
            break;
          case "mousedown":
            Yi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Yi = !1, Ns(N, l, O);
            break;
          case "selectionchange":
            if (Ty) break;
          case "keydown":
          case "keyup":
            Ns(N, l, O);
        }
        var ut;
        if (Ui)
          t: {
            switch (t) {
              case "compositionstart":
                var mt = "onCompositionStart";
                break t;
              case "compositionend":
                mt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                mt = "onCompositionUpdate";
                break t;
            }
            mt = void 0;
          }
        else
          da ? vs(t, l) && (mt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (mt = "onCompositionStart");
        mt && (ms && l.locale !== "ko" && (da || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && da && (ut = fs()) : (rl = O, Mi = "value" in rl ? rl.value : rl.textContent, da = !0)), K = Lu(S, mt), 0 < K.length && (mt = new rs(
          mt,
          t,
          null,
          l,
          O
        ), N.push({ event: mt, listeners: K }), ut ? mt.data = ut : (ut = gs(l), ut !== null && (mt.data = ut)))), (ut = my ? yy(t, l) : hy(t, l)) && (mt = Lu(S, "onBeforeInput"), 0 < mt.length && (K = new rs(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), N.push({
          event: K,
          listeners: mt
        }), K.data = ut)), ih(
          N,
          t,
          S,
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
  function Lu(t, e) {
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
  function oh(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function nd(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var c = l, o = c.alternate, S = c.stateNode;
      if (c = c.tag, o !== null && o === a) break;
      c !== 5 && c !== 26 && c !== 27 || S === null || (o = S, n ? (S = Wa(l, u), S != null && i.unshift(
        Nn(l, S, o)
      )) : n || (S = Wa(l, u), S != null && i.push(
        Nn(l, S, o)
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
        typeof a == "string" ? e === "body" || e === "textarea" && a === "" || sa(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && sa(t, "" + a);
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
        us(t, a, u);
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
        a = Wn("" + a), t.setAttribute(l, a);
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
        a = Wn("" + a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Ze);
        break;
      case "onScroll":
        a != null && ot("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ot("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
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
        l = Wn("" + a), t.setAttributeNS(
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
        ot("beforetoggle", t), ot("toggle", t), kn(t, "popover", a);
        break;
      case "xlinkActuate":
        Ve(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Ve(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Ve(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Ve(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Ve(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Ve(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Ve(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Ve(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Ve(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        kn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = wm.get(l) || l, kn(t, l, a));
    }
  }
  function sf(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        us(t, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? sa(t, a) : (typeof a == "number" || typeof a == "bigint") && sa(t, "" + a);
        break;
      case "onScroll":
        a != null && ot("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ot("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Ze);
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
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), e = l.slice(2, n ? l.length - 7 : void 0), u = t[fe] || null, u = u != null ? u[l] : null, typeof u == "function" && t.removeEventListener(e, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(e, a, n);
              break t;
            }
            l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : kn(t, l, a);
          }
    }
  }
  function ae(t, e, l) {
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
        ot("error", t), ot("load", t);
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
                  throw Error(s(137, e));
                default:
                  Ot(t, e, u, i, l, null);
              }
          }
        n && Ot(t, e, "srcSet", l.srcSet, l, null), a && Ot(t, e, "src", l.src, l, null);
        return;
      case "input":
        ot("invalid", t);
        var c = u = i = n = null, o = null, S = null;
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
                  o = O;
                  break;
                case "defaultChecked":
                  S = O;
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
                    throw Error(s(137, e));
                  break;
                default:
                  Ot(t, e, a, O, l, null);
              }
          }
        es(
          t,
          u,
          c,
          o,
          S,
          i,
          n,
          !1
        );
        return;
      case "select":
        ot("invalid", t), a = i = u = null;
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
        ot("invalid", t), u = n = a = null;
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
                if (c != null) throw Error(s(91));
                break;
              default:
                Ot(t, e, i, c, l, null);
            }
        as(t, a, n, u);
        return;
      case "option":
        for (o in l)
          l.hasOwnProperty(o) && (a = l[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ot(t, e, o, a, l, null));
        return;
      case "dialog":
        ot("beforetoggle", t), ot("toggle", t), ot("cancel", t), ot("close", t);
        break;
      case "iframe":
      case "object":
        ot("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < xn.length; a++)
          ot(xn[a], t);
        break;
      case "image":
        ot("error", t), ot("load", t);
        break;
      case "details":
        ot("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ot("error", t), ot("load", t);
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
        for (S in l)
          if (l.hasOwnProperty(S) && (a = l[S], a != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, e));
              default:
                Ot(t, e, S, a, l, null);
            }
        return;
      default:
        if (zi(e)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && sf(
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
        var n = null, u = null, i = null, c = null, o = null, S = null, O = null;
        for (A in l) {
          var N = l[A];
          if (l.hasOwnProperty(A) && N != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = N;
              default:
                a.hasOwnProperty(A) || Ot(t, e, A, null, a, N);
            }
        }
        for (var E in a) {
          var A = a[E];
          if (N = l[E], a.hasOwnProperty(E) && (A != null || N != null))
            switch (E) {
              case "type":
                u = A;
                break;
              case "name":
                n = A;
                break;
              case "checked":
                S = A;
                break;
              case "defaultChecked":
                O = A;
                break;
              case "value":
                i = A;
                break;
              case "defaultValue":
                c = A;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(s(137, e));
                break;
              default:
                A !== N && Ot(
                  t,
                  e,
                  E,
                  A,
                  a,
                  N
                );
            }
        }
        Si(
          t,
          i,
          c,
          o,
          S,
          O,
          u,
          n
        );
        return;
      case "select":
        A = i = c = E = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                A = o;
              default:
                a.hasOwnProperty(u) || Ot(
                  t,
                  e,
                  u,
                  null,
                  a,
                  o
                );
            }
        for (n in a)
          if (u = a[n], o = l[n], a.hasOwnProperty(n) && (u != null || o != null))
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
                u !== o && Ot(
                  t,
                  e,
                  n,
                  u,
                  a,
                  o
                );
            }
        e = c, l = i, a = A, E != null ? fa(t, !!l, E, !1) : !!a != !!l && (e != null ? fa(t, !!l, e, !0) : fa(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        A = E = null;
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
                E = n;
                break;
              case "defaultValue":
                A = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(s(91));
                break;
              default:
                n !== u && Ot(t, e, i, n, a, u);
            }
        ls(t, E, A);
        return;
      case "option":
        for (var X in l)
          E = l[X], l.hasOwnProperty(X) && E != null && !a.hasOwnProperty(X) && (X === "selected" ? t.selected = !1 : Ot(
            t,
            e,
            X,
            null,
            a,
            E
          ));
        for (o in a)
          E = a[o], A = l[o], a.hasOwnProperty(o) && E !== A && (E != null || A != null) && (o === "selected" ? t.selected = E && typeof E != "function" && typeof E != "symbol" : Ot(
            t,
            e,
            o,
            E,
            a,
            A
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
          E = l[I], l.hasOwnProperty(I) && E != null && !a.hasOwnProperty(I) && Ot(t, e, I, null, a, E);
        for (S in a)
          if (E = a[S], A = l[S], a.hasOwnProperty(S) && E !== A && (E != null || A != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(s(137, e));
                break;
              default:
                Ot(
                  t,
                  e,
                  S,
                  E,
                  a,
                  A
                );
            }
        return;
      default:
        if (zi(e)) {
          for (var Mt in l)
            E = l[Mt], l.hasOwnProperty(Mt) && E !== void 0 && !a.hasOwnProperty(Mt) && sf(
              t,
              e,
              Mt,
              void 0,
              a,
              E
            );
          for (O in a)
            E = a[O], A = l[O], !a.hasOwnProperty(O) || E === A || E === void 0 && A === void 0 || sf(
              t,
              e,
              O,
              E,
              a,
              A
            );
          return;
        }
    }
    for (var v in l)
      E = l[v], l.hasOwnProperty(v) && E != null && !a.hasOwnProperty(v) && Ot(t, e, v, null, a, E);
    for (N in a)
      E = a[N], A = l[N], !a.hasOwnProperty(N) || E === A || E == null && A == null || Ot(t, e, N, E, a, A);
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
            var o = l[a], S = o.startTime;
            if (S > c) break;
            var O = o.transferSize, N = o.initiatorType;
            O && cd(N) && (o = o.responseEnd, i += O * (o < c ? 1 : (c - S) / (o - S)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var of = null, rf = null;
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
  function sd(t, e) {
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
  function df(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var mf = null;
  function hh() {
    var t = window.event;
    return t && t.type === "popstate" ? t === mf ? !1 : (mf = t, !0) : (mf = null, !1);
  }
  var od = typeof setTimeout == "function" ? setTimeout : void 0, vh = typeof clearTimeout == "function" ? clearTimeout : void 0, rd = typeof Promise == "function" ? Promise : void 0, gh = typeof queueMicrotask == "function" ? queueMicrotask : typeof rd < "u" ? function(t) {
    return rd.resolve(null).then(t).catch(ph);
  } : od;
  function ph(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function xl(t) {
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
  function yf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          yf(l), pi(l);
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
      if (t = Re(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Sh(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Re(t.nextSibling), t === null)) return null;
    return t;
  }
  function yd(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Re(t.nextSibling), t === null)) return null;
    return t;
  }
  function hf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function vf(t) {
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
  function Re(t) {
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
  var gf = null;
  function hd(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Re(t.nextSibling);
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
        if (t = e.documentElement, !t) throw Error(s(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(s(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function Cn(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    pi(t);
  }
  var He = /* @__PURE__ */ new Map(), pd = /* @__PURE__ */ new Set();
  function Zu(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var cl = H.d;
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
    var t = cl.f(), e = Bu();
    return t || e;
  }
  function Th(t) {
    var e = ua(t);
    e !== null && e.tag === 5 && e.type === "form" ? qo(e) : cl.r(t);
  }
  var Ya = typeof document > "u" ? null : document;
  function bd(t, e, l) {
    var a = Ya;
    if (a && typeof e == "string" && e) {
      var n = Oe(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), pd.has(n) || (pd.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ae(e, "link", t), Kt(e), a.head.appendChild(e)));
    }
  }
  function Ah(t) {
    cl.D(t), bd("dns-prefetch", t, null);
  }
  function _h(t, e) {
    cl.C(t, e), bd("preconnect", t, e);
  }
  function Oh(t, e, l) {
    cl.L(t, e, l);
    var a = Ya;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Oe(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Oe(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Oe(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Oe(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = ja(t);
          break;
        case "script":
          u = Ga(t);
      }
      He.has(u) || (t = B(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), He.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Dn(u)) || e === "script" && a.querySelector(Un(u)) || (e = a.createElement("link"), ae(e, "link", t), Kt(e), a.head.appendChild(e)));
    }
  }
  function Mh(t, e) {
    cl.m(t, e);
    var l = Ya;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Oe(a) + '"][href="' + Oe(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ga(t);
      }
      if (!He.has(u) && (t = B({ rel: "modulepreload", href: t }, e), He.set(u, t), l.querySelector(n) === null)) {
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
        a = l.createElement("link"), ae(a, "link", t), Kt(a), l.head.appendChild(a);
      }
    }
  }
  function xh(t, e, l) {
    cl.S(t, e, l);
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
          t = B(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = He.get(u)) && pf(t, l);
          var o = i = a.createElement("link");
          Kt(o), ae(o, "link", t), o._p = new Promise(function(S, O) {
            o.onload = S, o.onerror = O;
          }), o.addEventListener("load", function() {
            c.loading |= 1;
          }), o.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, ku(i, e, a);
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
    cl.X(t, e);
    var l = Ya;
    if (l && t) {
      var a = ia(l).hoistableScripts, n = Ga(t), u = a.get(n);
      u || (u = l.querySelector(Un(n)), u || (t = B({ src: t, async: !0 }, e), (e = He.get(n)) && bf(t, e), u = l.createElement("script"), Kt(u), ae(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ch(t, e) {
    cl.M(t, e);
    var l = Ya;
    if (l && t) {
      var a = ia(l).hoistableScripts, n = Ga(t), u = a.get(n);
      u || (u = l.querySelector(Un(n)), u || (t = B({ src: t, async: !0, type: "module" }, e), (e = He.get(n)) && bf(t, e), u = l.createElement("script"), Kt(u), ae(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Sd(t, e, l, a) {
    var n = (n = P.current) ? Zu(n) : null;
    if (!n) throw Error(s(446));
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
          )) && !u._p && (i.instance = u, i.state.loading = 5), He.has(t) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, He.set(t, l), u || Dh(
            n,
            t,
            l,
            i.state
          ))), e && a === null)
            throw Error(s(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(s(529, ""));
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
        throw Error(s(444, t));
    }
  }
  function ja(t) {
    return 'href="' + Oe(t) + '"';
  }
  function Dn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Ed(t) {
    return B({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Dh(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"), a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    }), ae(e, "link", l), Kt(e), t.head.appendChild(e));
  }
  function Ga(t) {
    return '[src="' + Oe(t) + '"]';
  }
  function Un(t) {
    return "script[async]" + t;
  }
  function zd(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Oe(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Kt(a), a;
          var n = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Kt(a), ae(a, "style", n), ku(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = ja(l.href);
          var u = t.querySelector(
            Dn(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Kt(u), u;
          a = Ed(l), (n = He.get(n)) && pf(a, n), u = (t.ownerDocument || t).createElement("link"), Kt(u);
          var i = u;
          return i._p = new Promise(function(c, o) {
            i.onload = c, i.onerror = o;
          }), ae(u, "link", a), e.state.loading |= 4, ku(u, l.precedence, t), e.instance = u;
        case "script":
          return u = Ga(l.src), (n = t.querySelector(
            Un(u)
          )) ? (e.instance = n, Kt(n), n) : (a = l, (n = He.get(u)) && (a = B({}, l), bf(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Kt(n), ae(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, ku(a, l.precedence, t));
    return e.instance;
  }
  function ku(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function pf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function bf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Ku = null;
  function Td(t, e, l) {
    if (Ku === null) {
      var a = /* @__PURE__ */ new Map(), n = Ku = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ku, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Ka] || u[Pt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Ju.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Kt(u);
          return;
        }
        u = e.ownerDocument || e, a = Ed(a), (n = He.get(n)) && pf(a, n), u = u.createElement("link"), Kt(u);
        var i = u;
        i._p = new Promise(function(c, o) {
          i.onload = c, i.onerror = o;
        }), ae(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Ju.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Sf = 0;
  function Hh(t, e) {
    return t.stylesheets && t.count === 0 && $u(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && $u(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Sf === 0 && (Sf = 62500 * yh());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && $u(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Sf ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Ju() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) $u(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var Wu = null;
  function $u(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Wu = /* @__PURE__ */ new Map(), e.forEach(qh, t), Wu = null, Ju.call(t));
  }
  function qh(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Wu.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Wu.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = Ju.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Rn = {
    $$typeof: Y,
    Provider: null,
    Consumer: null,
    _currentValue: D,
    _currentValue2: D,
    _threadCount: 0
  };
  function Bh(t, e, l, a, n, u, i, c, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = yi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = yi(0), this.hiddenUpdates = yi(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Od(t, e, l, a, n, u, i, c, o, S, O, N) {
    return t = new Bh(
      t,
      e,
      l,
      i,
      o,
      S,
      O,
      N,
      c
    ), e = 1, u === !0 && (e |= 24), u = be(3, null, null, e), t.current = u, u.stateNode = t, e = Ii(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, lc(u), t;
  }
  function Md(t) {
    return t ? (t = va, t) : va;
  }
  function xd(t, e, l, a, n, u) {
    n = Md(n), a.context === null ? a.context = n : a.pendingContext = n, a = gl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = pl(t, a, e), l !== null && (ye(l, t, e), rn(l, t, e));
  }
  function Nd(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ef(t, e) {
    Nd(t, e), (t = t.alternate) && Nd(t, e);
  }
  function Cd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = wl(t, 67108864);
      e !== null && ye(e, t, 67108864), Ef(t, 67108864);
    }
  }
  function Dd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = hi(e);
      var l = wl(t, e);
      l !== null && ye(l, t, e), Ef(t, e);
    }
  }
  var Fu = !0;
  function Yh(t, e, l, a) {
    var n = z.T;
    z.T = null;
    var u = H.p;
    try {
      H.p = 2, zf(t, e, l, a);
    } finally {
      H.p = u, z.T = n;
    }
  }
  function jh(t, e, l, a) {
    var n = z.T;
    z.T = null;
    var u = H.p;
    try {
      H.p = 8, zf(t, e, l, a);
    } finally {
      H.p = u, z.T = n;
    }
  }
  function zf(t, e, l, a) {
    if (Fu) {
      var n = Tf(a);
      if (n === null)
        ff(
          t,
          e,
          a,
          Iu,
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
                      var o = 1 << 31 - ge(i);
                      c.entanglements[1] |= o, i &= ~o;
                    }
                    Le(u), (pt & 6) === 0 && (Hu = he() + 500, Mn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = wl(u, 2), c !== null && ye(c, u, 2), Bu(), Ef(u, 2);
            }
          if (u = Tf(a), u === null && ff(
            t,
            e,
            a,
            Iu,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        ff(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Tf(t) {
    return t = Ai(t), Af(t);
  }
  var Iu = null;
  function Af(t) {
    if (Iu = null, t = na(t), t !== null) {
      var e = C(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = R(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = q(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Iu = t, null;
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
          case Xn:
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
  var _f = !1, Nl = null, Cl = null, Dl = null, Hn = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), Ul = [], Gh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Rd(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Nl = null;
        break;
      case "dragenter":
      case "dragleave":
        Cl = null;
        break;
      case "mouseover":
      case "mouseout":
        Dl = null;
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
        return Nl = Bn(
          Nl,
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
        return Dl = Bn(
          Dl,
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
          if (e = q(l), e !== null) {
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
  function Pu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Tf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ti = a, l.target.dispatchEvent(a), Ti = null;
      } else
        return e = ua(l), e !== null && Cd(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function qd(t, e, l) {
    Pu(t) && l.delete(e);
  }
  function Xh() {
    _f = !1, Nl !== null && Pu(Nl) && (Nl = null), Cl !== null && Pu(Cl) && (Cl = null), Dl !== null && Pu(Dl) && (Dl = null), Hn.forEach(qd), qn.forEach(qd);
  }
  function ti(t, e) {
    t.blockedOn === e && (t.blockedOn = null, _f || (_f = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Xh
    )));
  }
  var ei = null;
  function Bd(t) {
    ei !== t && (ei = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        ei === t && (ei = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Af(a || l) === null)
              continue;
            break;
          }
          var u = ua(l);
          u !== null && (t.splice(e, 3), e -= 3, zc(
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
    function e(o) {
      return ti(o, t);
    }
    Nl !== null && ti(Nl, t), Cl !== null && ti(Cl, t), Dl !== null && ti(Dl, t), Hn.forEach(e), qn.forEach(e);
    for (var l = 0; l < Ul.length; l++) {
      var a = Ul[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Ul.length && (l = Ul[0], l.blockedOn === null); )
      Hd(l), l.blockedOn === null && Ul.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[fe] || null;
        if (typeof u == "function")
          i || Bd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[fe] || null)
              c = i.formAction;
            else if (Af(n) !== null) continue;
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
  function Of(t) {
    this._internalRoot = t;
  }
  li.prototype.render = Of.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(s(409));
    var l = e.current, a = Ae();
    xd(l, a, t, e, null, null);
  }, li.prototype.unmount = Of.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      xd(t.current, 2, null, t, null, null), Bu(), e[aa] = null;
    }
  };
  function li(t) {
    this._internalRoot = t;
  }
  li.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = kf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Ul.length && e !== 0 && e < Ul[l].priority; l++) ;
      Ul.splice(l, 0, t), l === 0 && Hd(t);
    }
  };
  var jd = h.version;
  if (jd !== "19.2.3")
    throw Error(
      s(
        527,
        jd,
        "19.2.3"
      )
    );
  H.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = b(e), t = t !== null ? j(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Qh = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ai = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ai.isDisabled && ai.supportsFiber)
      try {
        Va = ai.inject(
          Qh
        ), ve = ai;
      } catch {
      }
  }
  return Yn.createRoot = function(t, e) {
    if (!_(t)) throw Error(s(299));
    var l = !1, a = "", n = Zo, u = ko, i = Ko;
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
    ), t[aa] = e.current, cf(t), new Of(e);
  }, Yn.hydrateRoot = function(t, e, l) {
    if (!_(t)) throw Error(s(299));
    var a = !1, n = "", u = Zo, i = ko, c = Ko, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = Od(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      o,
      u,
      i,
      c,
      Yd
    ), e.context = Md(null), l = e.current, a = Ae(), a = hi(a), n = gl(a), n.callback = null, pl(l, n, a), l = a, e.current.lanes = l, ka(e, l), Le(e), t[aa] = e.current, cf(t), new li(e);
  }, Yn.version = "19.2.3", Yn;
}
var kd;
function Fh() {
  if (kd) return xf.exports;
  kd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (h) {
        console.error(h);
      }
  }
  return f(), xf.exports = $h(), xf.exports;
}
var Ih = Fh();
const um = (...f) => f.filter((h, y, s) => !!h && h.trim() !== "" && s.indexOf(h) === y).join(" ").trim();
const Ph = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const tv = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (h, y, s) => s ? s.toUpperCase() : y.toLowerCase()
);
const Kd = (f) => {
  const h = tv(f);
  return h.charAt(0).toUpperCase() + h.slice(1);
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
  for (const h in f)
    if (h.startsWith("aria-") || h === "role" || h === "title")
      return !0;
  return !1;
};
const av = tt.forwardRef(
  ({
    color: f = "currentColor",
    size: h = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: s,
    className: _ = "",
    children: C,
    iconNode: R,
    ...q
  }, M) => tt.createElement(
    "svg",
    {
      ref: M,
      ...ev,
      width: h,
      height: h,
      stroke: f,
      strokeWidth: s ? Number(y) * 24 / Number(h) : y,
      className: um("lucide", _),
      ...!C && !lv(q) && { "aria-hidden": "true" },
      ...q
    },
    [
      ...R.map(([b, j]) => tt.createElement(b, j)),
      ...Array.isArray(C) ? C : [C]
    ]
  )
);
const ea = (f, h) => {
  const y = tt.forwardRef(
    ({ className: s, ..._ }, C) => tt.createElement(av, {
      ref: C,
      iconNode: h,
      className: um(
        `lucide-${Ph(Kd(f))}`,
        `lucide-${f}`,
        s
      ),
      ..._
    })
  );
  return y.displayName = Kd(f), y;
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
const sv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ov = ea("refresh-cw", sv);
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
  var h, y, s = "";
  if (typeof f == "string" || typeof f == "number") s += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var _ = f.length;
    for (h = 0; h < _; h++) f[h] && (y = cm(f[h])) && (s && (s += " "), s += y);
  } else for (y in f) f[y] && (s && (s += " "), s += y);
  return s;
}
function fm() {
  for (var f, h, y = 0, s = "", _ = arguments.length; y < _; y++) (f = arguments[y]) && (h = cm(f)) && (s && (s += " "), s += h);
  return s;
}
const Jd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, Wd = fm, gv = (f, h) => (y) => {
  var s;
  if (h?.variants == null) return Wd(f, y?.class, y?.className);
  const { variants: _, defaultVariants: C } = h, R = Object.keys(_).map((b) => {
    const j = y?.[b], B = C?.[b];
    if (j === null) return null;
    const F = Jd(j) || Jd(B);
    return _[b][F];
  }), q = y && Object.entries(y).reduce((b, j) => {
    let [B, F] = j;
    return F === void 0 || (b[B] = F), b;
  }, {}), M = h == null || (s = h.compoundVariants) === null || s === void 0 ? void 0 : s.reduce((b, j) => {
    let { class: B, className: F, ...et } = j;
    return Object.entries(et).every((at) => {
      let [ft, it] = at;
      return Array.isArray(it) ? it.includes({
        ...C,
        ...q
      }[ft]) : {
        ...C,
        ...q
      }[ft] === it;
    }) ? [
      ...b,
      B,
      F
    ] : b;
  }, []);
  return Wd(f, R, M, y?.class, y?.className);
}, pv = (f, h) => {
  const y = new Array(f.length + h.length);
  for (let s = 0; s < f.length; s++)
    y[s] = f[s];
  for (let s = 0; s < h.length; s++)
    y[f.length + s] = h[s];
  return y;
}, bv = (f, h) => ({
  classGroupId: f,
  validator: h
}), sm = (f = /* @__PURE__ */ new Map(), h = null, y) => ({
  nextPart: f,
  validators: h,
  classGroupId: y
}), fi = "-", $d = [], Sv = "arbitrary..", Ev = (f) => {
  const h = Tv(f), {
    conflictingClassGroups: y,
    conflictingClassGroupModifiers: s
  } = f;
  return {
    getClassGroupId: (R) => {
      if (R.startsWith("[") && R.endsWith("]"))
        return zv(R);
      const q = R.split(fi), M = q[0] === "" && q.length > 1 ? 1 : 0;
      return om(q, M, h);
    },
    getConflictingClassGroupIds: (R, q) => {
      if (q) {
        const M = s[R], b = y[R];
        return M ? b ? pv(b, M) : M : b || $d;
      }
      return y[R] || $d;
    }
  };
}, om = (f, h, y) => {
  if (f.length - h === 0)
    return y.classGroupId;
  const _ = f[h], C = y.nextPart.get(_);
  if (C) {
    const b = om(f, h + 1, C);
    if (b) return b;
  }
  const R = y.validators;
  if (R === null)
    return;
  const q = h === 0 ? f.join(fi) : f.slice(h).join(fi), M = R.length;
  for (let b = 0; b < M; b++) {
    const j = R[b];
    if (j.validator(q))
      return j.classGroupId;
  }
}, zv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const h = f.slice(1, -1), y = h.indexOf(":"), s = h.slice(0, y);
  return s ? Sv + s : void 0;
})(), Tv = (f) => {
  const {
    theme: h,
    classGroups: y
  } = f;
  return Av(y, h);
}, Av = (f, h) => {
  const y = sm();
  for (const s in f) {
    const _ = f[s];
    Yf(_, y, s, h);
  }
  return y;
}, Yf = (f, h, y, s) => {
  const _ = f.length;
  for (let C = 0; C < _; C++) {
    const R = f[C];
    _v(R, h, y, s);
  }
}, _v = (f, h, y, s) => {
  if (typeof f == "string") {
    Ov(f, h, y);
    return;
  }
  if (typeof f == "function") {
    Mv(f, h, y, s);
    return;
  }
  xv(f, h, y, s);
}, Ov = (f, h, y) => {
  const s = f === "" ? h : rm(h, f);
  s.classGroupId = y;
}, Mv = (f, h, y, s) => {
  if (Nv(f)) {
    Yf(f(s), h, y, s);
    return;
  }
  h.validators === null && (h.validators = []), h.validators.push(bv(y, f));
}, xv = (f, h, y, s) => {
  const _ = Object.entries(f), C = _.length;
  for (let R = 0; R < C; R++) {
    const [q, M] = _[R];
    Yf(M, rm(h, q), y, s);
  }
}, rm = (f, h) => {
  let y = f;
  const s = h.split(fi), _ = s.length;
  for (let C = 0; C < _; C++) {
    const R = s[C];
    let q = y.nextPart.get(R);
    q || (q = sm(), y.nextPart.set(R, q)), y = q;
  }
  return y;
}, Nv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, Cv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let h = 0, y = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  const _ = (C, R) => {
    y[C] = R, h++, h > f && (h = 0, s = y, y = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(C) {
      let R = y[C];
      if (R !== void 0)
        return R;
      if ((R = s[C]) !== void 0)
        return _(C, R), R;
    },
    set(C, R) {
      C in y ? y[C] = R : _(C, R);
    }
  };
}, qf = "!", Fd = ":", Dv = [], Id = (f, h, y, s, _) => ({
  modifiers: f,
  hasImportantModifier: h,
  baseClassName: y,
  maybePostfixModifierPosition: s,
  isExternal: _
}), Uv = (f) => {
  const {
    prefix: h,
    experimentalParseClassName: y
  } = f;
  let s = (_) => {
    const C = [];
    let R = 0, q = 0, M = 0, b;
    const j = _.length;
    for (let ft = 0; ft < j; ft++) {
      const it = _[ft];
      if (R === 0 && q === 0) {
        if (it === Fd) {
          C.push(_.slice(M, ft)), M = ft + 1;
          continue;
        }
        if (it === "/") {
          b = ft;
          continue;
        }
      }
      it === "[" ? R++ : it === "]" ? R-- : it === "(" ? q++ : it === ")" && q--;
    }
    const B = C.length === 0 ? _ : _.slice(M);
    let F = B, et = !1;
    B.endsWith(qf) ? (F = B.slice(0, -1), et = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      B.startsWith(qf) && (F = B.slice(1), et = !0)
    );
    const at = b && b > M ? b - M : void 0;
    return Id(C, et, F, at);
  };
  if (h) {
    const _ = h + Fd, C = s;
    s = (R) => R.startsWith(_) ? C(R.slice(_.length)) : Id(Dv, !1, R, void 0, !0);
  }
  if (y) {
    const _ = s;
    s = (C) => y({
      className: C,
      parseClassName: _
    });
  }
  return s;
}, Rv = (f) => {
  const h = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((y, s) => {
    h.set(y, 1e6 + s);
  }), (y) => {
    const s = [];
    let _ = [];
    for (let C = 0; C < y.length; C++) {
      const R = y[C], q = R[0] === "[", M = h.has(R);
      q || M ? (_.length > 0 && (_.sort(), s.push(..._), _ = []), s.push(R)) : _.push(R);
    }
    return _.length > 0 && (_.sort(), s.push(..._)), s;
  };
}, Hv = (f) => ({
  cache: Cv(f.cacheSize),
  parseClassName: Uv(f),
  sortModifiers: Rv(f),
  ...Ev(f)
}), qv = /\s+/, Bv = (f, h) => {
  const {
    parseClassName: y,
    getClassGroupId: s,
    getConflictingClassGroupIds: _,
    sortModifiers: C
  } = h, R = [], q = f.trim().split(qv);
  let M = "";
  for (let b = q.length - 1; b >= 0; b -= 1) {
    const j = q[b], {
      isExternal: B,
      modifiers: F,
      hasImportantModifier: et,
      baseClassName: at,
      maybePostfixModifierPosition: ft
    } = y(j);
    if (B) {
      M = j + (M.length > 0 ? " " + M : M);
      continue;
    }
    let it = !!ft, zt = s(it ? at.substring(0, ft) : at);
    if (!zt) {
      if (!it) {
        M = j + (M.length > 0 ? " " + M : M);
        continue;
      }
      if (zt = s(at), !zt) {
        M = j + (M.length > 0 ? " " + M : M);
        continue;
      }
      it = !1;
    }
    const Tt = F.length === 0 ? "" : F.length === 1 ? F[0] : C(F).join(":"), Y = et ? Tt + qf : Tt, G = Y + zt;
    if (R.indexOf(G) > -1)
      continue;
    R.push(G);
    const V = _(zt, it);
    for (let Z = 0; Z < V.length; ++Z) {
      const J = V[Z];
      R.push(Y + J);
    }
    M = j + (M.length > 0 ? " " + M : M);
  }
  return M;
}, Yv = (...f) => {
  let h = 0, y, s, _ = "";
  for (; h < f.length; )
    (y = f[h++]) && (s = dm(y)) && (_ && (_ += " "), _ += s);
  return _;
}, dm = (f) => {
  if (typeof f == "string")
    return f;
  let h, y = "";
  for (let s = 0; s < f.length; s++)
    f[s] && (h = dm(f[s])) && (y && (y += " "), y += h);
  return y;
}, jv = (f, ...h) => {
  let y, s, _, C;
  const R = (M) => {
    const b = h.reduce((j, B) => B(j), f());
    return y = Hv(b), s = y.cache.get, _ = y.cache.set, C = q, q(M);
  }, q = (M) => {
    const b = s(M);
    if (b)
      return b;
    const j = Bv(M, y);
    return _(M, j), j;
  };
  return C = R, (...M) => C(Yv(...M));
}, Gv = [], kt = (f) => {
  const h = (y) => y[f] || Gv;
  return h.isThemeGetter = !0, h;
}, mm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ym = /^\((?:(\w[\w-]*):)?(.+)\)$/i, wv = /^\d+\/\d+$/, Xv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Lv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Vv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Zv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Xa = (f) => wv.test(f), ct = (f) => !!f && !Number.isNaN(Number(f)), Hl = (f) => !!f && Number.isInteger(Number(f)), Uf = (f) => f.endsWith("%") && ct(f.slice(0, -1)), fl = (f) => Xv.test(f), kv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Qv.test(f) && !Lv.test(f)
), hm = () => !1, Jv = (f) => Vv.test(f), Wv = (f) => Zv.test(f), $v = (f) => !Q(f) && !L(f), Fv = (f) => Qa(f, pm, hm), Q = (f) => mm.test(f), Pl = (f) => Qa(f, bm, Kv), Rf = (f) => Qa(f, lg, ct), Pd = (f) => Qa(f, vm, hm), Iv = (f) => Qa(f, gm, Wv), ni = (f) => Qa(f, Sm, Jv), L = (f) => ym.test(f), jn = (f) => La(f, bm), Pv = (f) => La(f, ag), tm = (f) => La(f, vm), tg = (f) => La(f, pm), eg = (f) => La(f, gm), ui = (f) => La(f, Sm, !0), Qa = (f, h, y) => {
  const s = mm.exec(f);
  return s ? s[1] ? h(s[1]) : y(s[2]) : !1;
}, La = (f, h, y = !1) => {
  const s = ym.exec(f);
  return s ? s[1] ? h(s[1]) : y : !1;
}, vm = (f) => f === "position" || f === "percentage", gm = (f) => f === "image" || f === "url", pm = (f) => f === "length" || f === "size" || f === "bg-size", bm = (f) => f === "length", lg = (f) => f === "number", ag = (f) => f === "family-name", Sm = (f) => f === "shadow", ng = () => {
  const f = kt("color"), h = kt("font"), y = kt("text"), s = kt("font-weight"), _ = kt("tracking"), C = kt("leading"), R = kt("breakpoint"), q = kt("container"), M = kt("spacing"), b = kt("radius"), j = kt("shadow"), B = kt("inset-shadow"), F = kt("text-shadow"), et = kt("drop-shadow"), at = kt("blur"), ft = kt("perspective"), it = kt("aspect"), zt = kt("ease"), Tt = kt("animate"), Y = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], G = () => [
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
  ], V = () => [...G(), L, Q], Z = () => ["auto", "hidden", "clip", "visible", "scroll"], J = () => ["auto", "contain", "none"], w = () => [L, Q, M], Nt = () => [Xa, "full", "auto", ...w()], ie = () => [Hl, "none", "subgrid", L, Q], Dt = () => ["auto", {
    span: ["full", Hl, L, Q]
  }, Hl, L, Q], bt = () => [Hl, "auto", L, Q], Ht = () => ["auto", "min", "max", "fr", L, Q], Ft = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Bt = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], z = () => ["auto", ...w()], H = () => [Xa, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...w()], D = () => [f, L, Q], rt = () => [...G(), tm, Pd, {
    position: [L, Q]
  }], ht = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], m = () => ["auto", "cover", "contain", tg, Fv, {
    size: [L, Q]
  }], r = () => [Uf, jn, Pl], T = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    b,
    L,
    Q
  ], U = () => ["", ct, jn, Pl], k = () => ["solid", "dashed", "dotted", "double"], P = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], W = () => [ct, Uf, tm, Pd], Ct = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    at,
    L,
    Q
  ], At = () => ["none", ct, L, Q], ce = () => ["none", ct, L, Q], Ge = () => [ct, L, Q], It = () => [Xa, "full", ...w()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [fl],
      breakpoint: [fl],
      color: [kv],
      container: [fl],
      "drop-shadow": [fl],
      ease: ["in", "out", "in-out"],
      font: [$v],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [fl],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [fl],
      shadow: [fl],
      spacing: ["px", ct],
      text: [fl],
      "text-shadow": [fl],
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
        aspect: ["auto", "square", Xa, Q, L, it]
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
        columns: [ct, Q, L, q]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Y()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Y()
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
        object: V()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: Z()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": Z()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": Z()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: J()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": J()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": J()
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
        z: [Hl, "auto", L, Q]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Xa, "full", "auto", q, ...w()]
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
        flex: [ct, Xa, "auto", "initial", "none", Q]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", ct, L, Q]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", ct, L, Q]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Hl, "first", "last", "none", L, Q]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ie()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: Dt()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": bt()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": bt()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ie()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: Dt()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": bt()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": bt()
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
        gap: w()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": w()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": w()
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
        "justify-items": [...Bt(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...Bt()]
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
        items: [...Bt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...Bt(), {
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
        "place-items": [...Bt(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...Bt()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: w()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: w()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: w()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: w()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: w()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: w()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: w()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: w()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: w()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: z()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: z()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: z()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: z()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: z()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: z()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: z()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: z()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: z()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": w()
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
        "space-y": w()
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
        w: [q, "screen", ...H()]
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
          ...H()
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
        text: ["base", y, jn, Pl]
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
        font: [s, L, Rf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Uf, Q]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Pv, Q, h]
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
        tracking: [_, L, Q]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [ct, "none", L, Rf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          C,
          ...w()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", L, Q]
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
        list: ["disc", "decimal", "none", L, Q]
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
        decoration: [...k(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [ct, "from-font", "auto", L, Pl]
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
        "underline-offset": [ct, "auto", L, Q]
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
        indent: w()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", L, Q]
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
        content: ["none", L, Q]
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
        bg: rt()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ht()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: m()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Hl, L, Q],
          radial: ["", L, Q],
          conic: [Hl, L, Q]
        }, eg, Iv]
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
        from: r()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: r()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: r()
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
        rounded: T()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": T()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": T()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": T()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": T()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": T()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": T()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": T()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": T()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": T()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": T()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": T()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": T()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": T()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": T()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: U()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": U()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": U()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": U()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": U()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": U()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": U()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": U()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": U()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": U()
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
        "divide-y": U()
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
        border: [...k(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...k(), "hidden", "none"]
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
        outline: [...k(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [ct, L, Q]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", ct, jn, Pl]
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
          j,
          ui,
          ni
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
        "inset-shadow": ["none", B, ui, ni]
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
        ring: U()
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
        "ring-offset": [ct, Pl]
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
        "inset-ring": U()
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
        "text-shadow": ["none", F, ui, ni]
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
        opacity: [ct, L, Q]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...P(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": P()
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
        "mask-linear": [ct]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": W()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": W()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": D()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": D()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": W()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": W()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": D()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": D()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": W()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": W()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": D()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": D()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": W()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": W()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": D()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": D()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": W()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": W()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": D()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": D()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": W()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": W()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": D()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": D()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": W()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": W()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": D()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": D()
      }],
      "mask-image-radial": [{
        "mask-radial": [L, Q]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": W()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": W()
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
        "mask-radial-at": G()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [ct]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": W()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": W()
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
        mask: rt()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ht()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: m()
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
        mask: ["none", L, Q]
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
          L,
          Q
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Ct()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [ct, L, Q]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [ct, L, Q]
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
          et,
          ui,
          ni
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
        grayscale: ["", ct, L, Q]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [ct, L, Q]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", ct, L, Q]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [ct, L, Q]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", ct, L, Q]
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
          L,
          Q
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Ct()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [ct, L, Q]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [ct, L, Q]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", ct, L, Q]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [ct, L, Q]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", ct, L, Q]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [ct, L, Q]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [ct, L, Q]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", ct, L, Q]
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
        "border-spacing": w()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": w()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": w()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", L, Q]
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
        duration: [ct, "initial", L, Q]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", zt, L, Q]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [ct, L, Q]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", Tt, L, Q]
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
        perspective: [ft, L, Q]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": V()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: At()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": At()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": At()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": At()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ce()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ce()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ce()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ce()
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
        skew: Ge()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Ge()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Ge()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [L, Q, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: V()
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
        translate: It()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": It()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": It()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": It()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", L, Q]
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
        "scroll-m": w()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": w()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": w()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": w()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": w()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": w()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": w()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": w()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": w()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": w()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": w()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": w()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": w()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": w()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": w()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": w()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": w()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": w()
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
        "will-change": ["auto", "scroll", "contents", "transform", L, Q]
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
        stroke: [ct, jn, Pl, Rf]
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
}, ug = /* @__PURE__ */ jv(ng);
function la(...f) {
  return ug(fm(f));
}
function em(f, h) {
  if (typeof f == "function")
    return f(h);
  f != null && (f.current = h);
}
function ig(...f) {
  return (h) => {
    let y = !1;
    const s = f.map((_) => {
      const C = em(_, h);
      return !y && typeof C == "function" && (y = !0), C;
    });
    if (y)
      return () => {
        for (let _ = 0; _ < s.length; _++) {
          const C = s[_];
          typeof C == "function" ? C() : em(f[_], null);
        }
      };
  };
}
var Hf = { exports: {} }, Gn = {};
var lm;
function cg() {
  if (lm) return Gn;
  lm = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.fragment");
  function y(s, _, C) {
    var R = null;
    if (C !== void 0 && (R = "" + C), _.key !== void 0 && (R = "" + _.key), "key" in _) {
      C = {};
      for (var q in _)
        q !== "key" && (C[q] = _[q]);
    } else C = _;
    return _ = C.ref, {
      $$typeof: f,
      type: s,
      key: R,
      ref: _ !== void 0 ? _ : null,
      props: C
    };
  }
  return Gn.Fragment = h, Gn.jsx = y, Gn.jsxs = y, Gn;
}
var am;
function fg() {
  return am || (am = 1, Hf.exports = cg()), Hf.exports;
}
var nm = fg();
// @__NO_SIDE_EFFECTS__
function sg(f) {
  const h = /* @__PURE__ */ rg(f), y = tt.forwardRef((s, _) => {
    const { children: C, ...R } = s, q = tt.Children.toArray(C), M = q.find(mg);
    if (M) {
      const b = M.props.children, j = q.map((B) => B === M ? tt.Children.count(b) > 1 ? tt.Children.only(null) : tt.isValidElement(b) ? b.props.children : null : B);
      return /* @__PURE__ */ nm.jsx(h, { ...R, ref: _, children: tt.isValidElement(b) ? tt.cloneElement(b, void 0, j) : null });
    }
    return /* @__PURE__ */ nm.jsx(h, { ...R, ref: _, children: C });
  });
  return y.displayName = `${f}.Slot`, y;
}
var og = /* @__PURE__ */ sg("Slot");
// @__NO_SIDE_EFFECTS__
function rg(f) {
  const h = tt.forwardRef((y, s) => {
    const { children: _, ...C } = y;
    if (tt.isValidElement(_)) {
      const R = hg(_), q = yg(C, _.props);
      return _.type !== tt.Fragment && (q.ref = s ? ig(s, R) : R), tt.cloneElement(_, q);
    }
    return tt.Children.count(_) > 1 ? tt.Children.only(null) : null;
  });
  return h.displayName = `${f}.SlotClone`, h;
}
var dg = /* @__PURE__ */ Symbol("radix.slottable");
function mg(f) {
  return tt.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === dg;
}
function yg(f, h) {
  const y = { ...h };
  for (const s in h) {
    const _ = f[s], C = h[s];
    /^on[A-Z]/.test(s) ? _ && C ? y[s] = (...q) => {
      const M = C(...q);
      return _(...q), M;
    } : _ && (y[s] = _) : s === "style" ? y[s] = { ..._, ...C } : s === "className" && (y[s] = [_, C].filter(Boolean).join(" "));
  }
  return { ...f, ...y };
}
function hg(f) {
  let h = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, y = h && "isReactWarning" in h && h.isReactWarning;
  return y ? f.ref : (h = Object.getOwnPropertyDescriptor(f, "ref")?.get, y = h && "isReactWarning" in h && h.isReactWarning, y ? f.props.ref : f.props.ref || f.ref);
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
function $t({
  className: f,
  variant: h = "default",
  size: y = "default",
  asChild: s = !1,
  ..._
}) {
  const C = s ? og : "button";
  return /* @__PURE__ */ tt.createElement(
    C,
    {
      "data-slot": "button",
      "data-variant": h,
      "data-size": y,
      className: la(vg({ variant: h, size: y, className: f })),
      ..._
    }
  );
}
function ci({ className: f, type: h, ...y }) {
  return /* @__PURE__ */ tt.createElement(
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
      ...y
    }
  );
}
function gg({ className: f, ...h }) {
  return /* @__PURE__ */ tt.createElement(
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
function pg({ className: f, ...h }) {
  return /* @__PURE__ */ tt.createElement(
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
function bg({ className: f, ...h }) {
  return /* @__PURE__ */ tt.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: la("leading-none font-semibold", f),
      ...h
    }
  );
}
function Sg({ className: f, ...h }) {
  return /* @__PURE__ */ tt.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: la("text-sm text-muted-foreground", f),
      ...h
    }
  );
}
function Eg({ className: f, ...h }) {
  return /* @__PURE__ */ tt.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: la("px-6", f),
      ...h
    }
  );
}
function zg({ value: f }) {
  const [h, y] = tt.useState(""), [s, _] = tt.useState(null), [C, R] = tt.useState(!1), [q, M] = tt.useState("");
  async function b(et) {
    R(!0), M(
      et ? "Checking card proof and mTLS identity. Approve the Windows prompt if requested." : "Checking saved certificate…"
    );
    try {
      const at = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: et }
      );
      _(at), M(
        at.enabled ? at.path ? "Verified SSH certificate" : "Ready to enroll" : "SSH issuer not configured for this build."
      );
    } catch (at) {
      _(null), M(String(at));
    } finally {
      R(!1);
    }
  }
  p.useEffect(() => {
    b(!1);
  }, [f]);
  const [j, B] = tt.useState("");
  p.useEffect(() => {
    const et = Uint8Array.from(
      atob(f.split(" ")[1]),
      (at) => at.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", et).then((at) => {
      B(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(at))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => y("Could not verify fingerprint."));
  }, [f]);
  async function F() {
    try {
      await navigator.clipboard.writeText(f), y("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      y("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ p.createElement("article", null, /* @__PURE__ */ p.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ p.createElement(im, { size: 18 }), " SSH access · Slot 9a"), /* @__PURE__ */ p.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ p.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ p.createElement("p", { className: "text-sm text-muted-foreground" }, "Your mTLS certificate stays on the card. The issuer checks the origin and PIN policy of its key before signing a temporary SSH certificate."), /* @__PURE__ */ p.createElement("p", { role: "status" }, q), s?.expires && /* @__PURE__ */ p.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ p.createElement("p", null, s.principal, " · Expires", " ", new Date(s.expires * 1e3).toLocaleString()), /* @__PURE__ */ p.createElement("code", { className: "block break-all text-xs select-all" }, s.path)), /* @__PURE__ */ p.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ p.createElement(
    $t,
    {
      disabled: C || !j || s?.enabled === !1,
      onClick: () => b(!0)
    },
    s?.path ? "Renew SSH certificate" : "Request SSH certificate"
  ), /* @__PURE__ */ p.createElement(
    $t,
    {
      variant: "outline",
      disabled: C,
      onClick: () => b(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ p.createElement("p", { className: "break-all font-mono text-xs" }, j), s?.enabled === !1 && /* @__PURE__ */ p.createElement(p.Fragment, null, /* @__PURE__ */ p.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ p.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ p.createElement($t, { disabled: !j, onClick: F }, /* @__PURE__ */ p.createElement(uv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ p.createElement("p", { "aria-live": "polite" }, h)), s && (!s.enabled || s.path) && /* @__PURE__ */ p.createElement(
    Tg,
    {
      key: s.path || f,
      publicKey: f,
      principal: s.principal
    }
  ));
}
function Tg({
  publicKey: f,
  principal: h
}) {
  const [y, s] = tt.useState(!1), [_, C] = tt.useState([]), [R, q] = tt.useState(""), [M, b] = tt.useState(""), j = _.length === 2 && _.every((et) => et.authenticated);
  function B() {
    C([]), b(""), q("");
  }
  async function F(et) {
    if (et.preventDefault(), y) return;
    const at = new FormData(et.currentTarget), ft = (Tt) => String(at.get(Tt) || "").trim(), it = [ft("first"), ft("second")], zt = ft("user");
    if (B(), !zt || it.some((Tt) => !Tt) || it[0].toLowerCase() === it[1].toLowerCase()) {
      q("Enter your username and two different hosts.");
      return;
    }
    s(!0), q(
      "Checking the Windows agent, then each host. Count PIN prompts and approve only requests you expect. Touch the card if it flashes."
    );
    try {
      const Tt = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: zt, hosts: it, key: f, certificate: !!h }
      );
      C(Tt), q(
        Tt.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (Tt) {
      q(String(Tt));
    } finally {
      s(!1);
    }
  }
  return /* @__PURE__ */ p.createElement(
    "form",
    {
      onSubmit: F,
      onChange: B,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ p.createElement("h2", { className: "font-semibold" }, h ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ p.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ p.createElement("fieldset", { className: "grid gap-3", disabled: y }, /* @__PURE__ */ p.createElement("label", null, h ? "Certificate principal" : "SSH username", /* @__PURE__ */ p.createElement(
      ci,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: h || "",
        readOnly: !!h,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ p.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ p.createElement("label", null, "First host", /* @__PURE__ */ p.createElement(
      ci,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ p.createElement("label", null, "Second host", /* @__PURE__ */ p.createElement(
      ci,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ p.createElement($t, { type: "submit", variant: "outline" }, y ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ p.createElement("p", { role: "status" }, R),
    _.map((et) => /* @__PURE__ */ p.createElement("p", { key: et.host, className: "break-all" }, /* @__PURE__ */ p.createElement("strong", null, et.host), " · ", et.detail)),
    j && /* @__PURE__ */ p.createElement("section", null, /* @__PURE__ */ p.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ p.createElement("p", null, "Only you can see agent prompts. Count PIN requests separately from hardware touches."), /* @__PURE__ */ p.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((et) => /* @__PURE__ */ p.createElement(
      $t,
      {
        type: "button",
        key: et,
        variant: M === et ? "default" : "outline",
        "aria-pressed": M === et,
        onClick: () => b(et)
      },
      et
    ))), /* @__PURE__ */ p.createElement("p", { "aria-live": "polite" }, M === "One" ? "One PIN covered both hosts in this test." : M === "None" ? "Both logins worked without a fresh PIN. The agent may already be unlocked." : M ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function Ag(f, h) {
  function y(Y) {
    const G = new Set(Y.ekuOids ?? []), V = [];
    return G.has("1.3.6.1.5.5.7.3.2") && V.push("mTLS / client authentication"), G.has("1.3.6.1.5.5.7.3.4") && V.push("S/MIME email protection"), G.has("1.3.6.1.4.1.311.10.3.12") && V.push("Office document signing"), G.has("1.3.6.1.5.5.7.3.3") && V.push("code signing"), !V.length && G.size && V.push("Other certificate usage"), V.length || V.push("No enhanced key usage listed"), V.join(" / ");
  }
  function s(Y) {
    const G = Date.parse(Y);
    return Number.isNaN(G) ? Y : new Date(G).toLocaleString();
  }
  function _(Y) {
    const G = Date.parse(Y.notAfter);
    return !Number.isNaN(G) && G <= Date.now();
  }
  function C(Y) {
    return Y.expected_eku_oids ?? Y.expectedEkuOids ?? [];
  }
  function R(Y, G) {
    if (!G) return !0;
    const V = G.toLowerCase();
    return (Y.simpleName ?? "").toLowerCase() === V || (Y.subject ?? "").split(",").some((Z) => Z.trim().toLowerCase() === `cn=${V}`) || (Y.dnsNames ?? []).some(
      (Z) => Z.toLowerCase() === V
    ) || (Y.emailNames ?? []).some(
      (Z) => Z.toLowerCase() === V
    );
  }
  function q(Y) {
    const G = f?.profiles ?? [], V = new Map(
      (f?.profileIdentities ?? []).map((Z) => [Z.profileId, Z])
    );
    return G.filter((Z) => {
      const J = C(Z), w = V.get(Z.id), Nt = w ? R(Y, w.identity) || w.san && R(Y, w.san) : !1, ie = J.length > 0 ? J.every((Dt) => (Y.ekuOids ?? []).includes(Dt)) : !0;
      return Nt || !f?.session && ie;
    });
  }
  function M() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((Y) => Y.pki_mount ?? Y.pkiMount).filter(Boolean)
      )
    ];
  }
  function b(Y) {
    const V = q(Y).map((J) => J.pki_mount ?? J.pkiMount).find(Boolean);
    if (V) return V;
    const Z = M();
    return Z.length === 1 ? Z[0] : null;
  }
  function j(Y) {
    const G = (Y.issuer ?? "").toLowerCase();
    return G.includes("northlake pki") || G.includes("northlake identity issuing ca") || G.includes("openbao");
  }
  function B(Y) {
    return q(Y).length > 0 || j(Y);
  }
  function F(Y) {
    const G = Y.issuer?.trim().toLowerCase();
    return G && G === Y.subject?.trim().toLowerCase() ? "Self-issued" : Y.thumbprint && [...h.values()].some(
      (Z) => Z.some((J) => J.thumbprint?.toLowerCase() === Y.thumbprint.toLowerCase())
    ) || j(Y) || /\bnorthlake\b/i.test(G || "") ? f.deploymentName || "OpenBao" : null;
  }
  function et(Y, G) {
    const V = C(G);
    if (!V.length) return "";
    const Z = V.filter(
      (J) => !(Y.ekuOids ?? []).includes(J)
    );
    return Z.length ? ` Missing expected EKU ${Z.join(", ")}.` : "";
  }
  function at(Y) {
    const G = new Set(Y.ekuOids ?? []);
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
  function ft(Y) {
    return [...h.get(Y) ?? []].filter((V) => !_(V)).sort((V, Z) => Date.parse(Z.notAfter) - Date.parse(V.notAfter))[0] ?? null;
  }
  function it(Y) {
    if (_(Y))
      return { label: "Expired", className: "expired" };
    const G = q(Y);
    return G.length ? G.some((Z) => ft(Z.id)?.thumbprint?.toLowerCase() === Y.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : j(Y) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function zt(Y, G = 14) {
    const V = Date.parse(Y.notAfter);
    return !Number.isNaN(V) && V > Date.now() && V <= Date.now() + G * 24 * 60 * 60 * 1e3;
  }
  function Tt(Y) {
    const G = q(Y);
    if (!G.length)
      return j(Y) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const V = G.map((w) => w.label).join(", "), Z = G.map((w) => et(Y, w)).filter(Boolean).join(" "), J = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${G.length > 1 ? "s" : ""} on ${J}: ${V}.${Z}` : `Matches configured OpenBao profile EKU${G.length > 1 ? "s" : ""} on ${J}: ${V}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: y,
    formatCertificateDate: s,
    isExpired: _,
    matchingConfiguredProfiles: q,
    pkiMountForCertificate: b,
    isAppManageableCertificate: B,
    inventoryOrigin: F,
    tlsReadiness: at,
    certificateLifecycle: it,
    expiringSoon: zt,
    configuredProfileLabel: Tt
  };
}
const { invoke: Wt } = window.__TAURI__.core, _g = [
  ["Windows", fv],
  ["YubiKey", vv],
  ["SSH keys", im],
  ["Trust", yv],
  ["Settings", dv]
], Og = ["9a", "9c", "9d", "9e"];
function ii({ title: f, value: h, set: y, items: s }) {
  return /* @__PURE__ */ p.createElement("label", null, f, /* @__PURE__ */ p.createElement("select", { value: h, onChange: (_) => y(_.target.value) }, s.map((_) => /* @__PURE__ */ p.createElement("option", { key: _ }, _))));
}
function ta({ title: f, detail: h, children: y }) {
  return /* @__PURE__ */ p.createElement(gg, null, /* @__PURE__ */ p.createElement(pg, null, /* @__PURE__ */ p.createElement(bg, null, f), h && /* @__PURE__ */ p.createElement(Sg, null, h)), /* @__PURE__ */ p.createElement(Eg, { className: "space-y-4" }, y));
}
function Mg() {
  const [f, h] = tt.useState(null), [y, s] = tt.useState("Windows"), [_, C] = tt.useState(""), [R, q] = tt.useState(!1), [M, b] = tt.useState(!1), [j, B] = tt.useState("9a"), [F, et] = tt.useState("eccp256"), [at, ft] = tt.useState("once"), [it, zt] = tt.useState("never"), Tt = tt.useRef(0), Y = tt.useRef(!1);
  async function G() {
    const r = ++Tt.current;
    try {
      const T = await Wt("get_app_status"), [U, k, P, W] = await Promise.allSettled([
        Wt("list_embedded_roots"),
        Wt("list_all_personal_certificates"),
        Wt("list_yubikey_certificates"),
        T.session ? Wt("list_certificate_status") : Promise.resolve([])
      ]);
      if (r !== Tt.current) return;
      h({
        status: T,
        roots: U.value || [],
        personal: k.value || [],
        card: P.value || [],
        index: new Map(
          (W.value || []).map((Ct) => [Ct.profileId, Ct.certificates])
        ),
        errors: [U, k, P, W].map(
          (Ct) => Ct.status === "rejected" ? String(Ct.reason) : ""
        )
      });
    } catch (T) {
      r === Tt.current && (h(null), C(String(T)));
    }
  }
  tt.useEffect(() => {
    let r = !1;
    const T = window.__TAURI__.event.listen("session-changed", () => {
      r || G();
    });
    return G(), () => {
      r = !0, T.then((U) => U());
    };
  }, []);
  async function V(r, T = "Working…") {
    if (!Y.current) {
      Y.current = !0, b(!0), C(T);
      try {
        C(await r() || "Done.");
      } catch (U) {
        C(String(U));
      } finally {
        await G(), Y.current = !1, b(!1);
      }
    }
  }
  if (!f)
    return /* @__PURE__ */ p.createElement("main", null, /* @__PURE__ */ p.createElement("p", null, _ || "Opening certificate stores…"), /* @__PURE__ */ p.createElement($t, { onClick: G }, "Retry"));
  const { status: Z, roots: J, personal: w, card: Nt, index: ie, errors: Dt } = f, bt = Z.session, Ht = Ag(Z, ie), Ft = Nt.find((r) => r.slot === "9a")?.sshPublicKey, Bt = Z.profiles || [], z = Nt.find((r) => r.slot === j);
  function H(r, T = null) {
    const U = T?.slot || j;
    confirm(
      T ? T.certificate ? "Reuse the key in " + U + " and replace certificate " + T.certificate.serialNumber + "?" : "Resume with the existing key in " + U + " for " + r.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + F + " key in " + U + "? PIN " + at + ", touch " + it + ". Interrupted issuance may leave a key on the card."
    ) && V(async () => {
      let k;
      try {
        k = await Wt("issue_yubikey_certificate", {
          request: {
            profileId: r.id,
            slot: U,
            algorithm: F,
            pinPolicy: at,
            touchPolicy: it,
            replaceExisting: !!T,
            expectedThumbprint: T?.certificate?.thumbprint ?? null
          }
        });
      } catch (P) {
        return String(P) + " · Check slot " + U + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + k.thumbprint + " · " + (k.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  const D = [], rt = [];
  for (const r of w) {
    const T = Ht.inventoryOrigin(r);
    T ? D.push({ c: r, origin: T }) : rt.push(r);
  }
  function ht(r, T = null, U = null) {
    const k = Ht.pkiMountForCertificate(r), P = Ht.isAppManageableCertificate(r) && (T || U && U !== "Self-issued"), W = Ht.certificateLifecycle(r), Ct = !T && (W.className === "neutral" || !P && !Ht.isExpired(r)) ? "Valid" : W.label, At = Ht.isExpired(r), ce = Ht.tlsReadiness(r), Ge = Ht.matchingConfiguredProfiles(r), It = !T && !P && At;
    function wn() {
      confirm(
        It ? "Remove this expired local Windows copy only?" : "Revoke " + r.serialNumber + " at " + k + " and remove the certificate? SSH access remains active. " + (T ? "The key remains in slot " + T.slot + "." : "")
      ) && V(async () => (T ? await Wt("remove_yubikey_certificate", {
        request: {
          slot: T.slot,
          serialNumber: r.serialNumber,
          pkiMount: k
        }
      }) : await Wt("remove_personal_certificate", {
        request: {
          thumbprint: r.thumbprint,
          serialNumber: It ? "" : r.serialNumber,
          pkiMount: It ? null : k,
          revoke: !It
        }
      }), It ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ p.createElement("article", { key: r.thumbprint }, /* @__PURE__ */ p.createElement("div", { className: "cert-heading" }, /* @__PURE__ */ p.createElement("strong", null, r.simpleName || r.subject || r.thumbprint), U && /* @__PURE__ */ p.createElement("span", null, U)), /* @__PURE__ */ p.createElement("p", null, Ct, " · ", ce.label, " ", Ht.expiringSoon(r) && "· Expires soon"), /* @__PURE__ */ p.createElement("p", null, Ht.certificatePurpose(r), " ·", " ", r.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ p.createElement("p", null, "Expires ", Ht.formatCertificateDate(r.notAfter)), (T || U && U !== "Self-issued") && /* @__PURE__ */ p.createElement("p", null, Ht.configuredProfileLabel(r)), ce.message && /* @__PURE__ */ p.createElement("p", { role: "alert" }, ce.message), /* @__PURE__ */ p.createElement("details", null, /* @__PURE__ */ p.createElement("summary", null, "Certificate details"), /* @__PURE__ */ p.createElement("p", null, r.subject), /* @__PURE__ */ p.createElement("p", null, "Issuer · ", r.issuer), /* @__PURE__ */ p.createElement("p", null, "Serial · ", r.serialNumber), /* @__PURE__ */ p.createElement("p", null, r.thumbprint), /* @__PURE__ */ p.createElement("p", null, [...r.emailNames || [], ...r.dnsNames || []].join(", "))), /* @__PURE__ */ p.createElement("div", { className: "flex flex-wrap gap-2" }, T && P && T.hasPrivateKey && Ge.map((qe) => /* @__PURE__ */ p.createElement(
      $t,
      {
        key: qe.id,
        disabled: !bt,
        onClick: () => H(qe, T)
      },
      "Renew ",
      qe.label
    )), (P || It) && /* @__PURE__ */ p.createElement(
      $t,
      {
        variant: "destructive",
        disabled: !It && (!bt || !k),
        onClick: wn
      },
      It ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function m() {
    if (R) {
      try {
        await Wt("cancel_login");
      } catch (r) {
        C(String(r));
      }
      return;
    }
    q(!0), C("Finish sign-in in your browser.");
    try {
      await Wt("login"), C("Signed in.");
    } catch (r) {
      C(String(r));
    } finally {
      q(!1), await G();
    }
  }
  return /* @__PURE__ */ p.createElement("main", null, /* @__PURE__ */ p.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ p.createElement("div", null, /* @__PURE__ */ p.createElement("small", null, Z.deploymentName), /* @__PURE__ */ p.createElement("h1", null, "Certificates")), /* @__PURE__ */ p.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ p.createElement(
    $t,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: M || R,
      onClick: G
    },
    /* @__PURE__ */ p.createElement(ov, { size: 16 })
  ), /* @__PURE__ */ p.createElement(
    $t,
    {
      disabled: M || !Z.configured,
      onClick: () => bt ? V(async () => (await Wt("logout"), "Signed out.")) : m()
    },
    R ? "Cancel" : bt ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ p.createElement("p", null, bt ? bt.identity + " · Session expires " + new Date(bt.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke certificates."), !Z.configured && /* @__PURE__ */ p.createElement("p", { role: "alert" }, Z.configurationMessage), /* @__PURE__ */ p.createElement("nav", { className: "flex flex-wrap gap-1" }, _g.map(([r, T]) => /* @__PURE__ */ p.createElement(
    $t,
    {
      key: r,
      variant: y === r ? "default" : "ghost",
      "aria-pressed": y === r,
      onClick: () => s(r)
    },
    /* @__PURE__ */ p.createElement(T, { size: 15 }),
    r
  ))), _ && /* @__PURE__ */ p.createElement("p", { role: "status" }, _), /* @__PURE__ */ p.createElement("fieldset", { disabled: M || R }, y === "Windows" && /* @__PURE__ */ p.createElement(p.Fragment, null, /* @__PURE__ */ p.createElement(
    ta,
    {
      title: "Windows certificates",
      detail: "New private keys stay in the Windows software key store."
    },
    Dt[3] && /* @__PURE__ */ p.createElement("p", { role: "alert" }, Dt[3]),
    !Bt.length && /* @__PURE__ */ p.createElement("p", null, "No profiles configured."),
    Bt.map((r) => {
      const T = ie.get(r.id) || [];
      return /* @__PURE__ */ p.createElement("article", { key: r.id }, /* @__PURE__ */ p.createElement("strong", null, r.label), /* @__PURE__ */ p.createElement("p", null, r.description), /* @__PURE__ */ p.createElement("p", null, T.length, " installed ·", " ", T.filter(Ht.isExpired).length, " expired"), /* @__PURE__ */ p.createElement(
        $t,
        {
          disabled: !bt || !!Dt[3],
          onClick: () => {
            confirm(
              T.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && V(async () => {
              const U = await Wt("issue_certificate", {
                profileId: r.id,
                replaceExisting: T.length > 0
              });
              return "Installed " + U.thumbprint + " " + (U.warnings || []).join(" ");
            });
          }
        },
        T.length ? "Replace" : "Request"
      ));
    })
  ), /* @__PURE__ */ p.createElement(
    ta,
    {
      title: "Installed certificates",
      detail: "Windows · Current user · Personal"
    },
    Dt[1] ? /* @__PURE__ */ p.createElement("p", { role: "alert" }, Dt[1]) : w.length ? /* @__PURE__ */ p.createElement(p.Fragment, null, /* @__PURE__ */ p.createElement("div", { className: "cert-list" }, /* @__PURE__ */ p.createElement("h2", { className: "cert-label" }, Z.deploymentName || "OpenBao", " and self-issued", /* @__PURE__ */ p.createElement("span", null, D.length)), D.map(({ c: r, origin: T }) => ht(r, null, T)), !D.length && /* @__PURE__ */ p.createElement("p", null, "No matching certificates installed.")), rt.length > 0 && /* @__PURE__ */ p.createElement("details", { className: "other-certs" }, /* @__PURE__ */ p.createElement("summary", null, "Not managed by this app ", /* @__PURE__ */ p.createElement("span", null, rt.length)), rt.map((r) => ht(r)))) : /* @__PURE__ */ p.createElement("p", null, "No personal certificates.")
  )), y === "YubiKey" && /* @__PURE__ */ p.createElement(p.Fragment, null, /* @__PURE__ */ p.createElement(
    ta,
    {
      title: "PIV enrollment",
      detail: "Connect one YubiKey. Enter your PIN only in the Windows PIV dialog. Touch the card if it flashes."
    },
    Dt[2] && /* @__PURE__ */ p.createElement("p", { role: "alert" }, Dt[2]),
    /* @__PURE__ */ p.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ p.createElement(
      ii,
      {
        title: "Slot",
        value: j,
        set: B,
        items: Og
      }
    ), /* @__PURE__ */ p.createElement(
      "fieldset",
      {
        disabled: !z || z.hasPrivateKey || !!z.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ p.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ p.createElement(
        ii,
        {
          title: "Algorithm",
          value: F,
          set: et,
          items: [
            "eccp256",
            "eccp384",
            "rsa2048",
            "rsa3072",
            "rsa4096"
          ]
        }
      ),
      /* @__PURE__ */ p.createElement(
        ii,
        {
          title: "PIN policy",
          value: at,
          set: ft,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ p.createElement(
        ii,
        {
          title: "Touch policy",
          value: it,
          set: zt,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    j !== "9a" && /* @__PURE__ */ p.createElement("p", { role: "alert" }, "Use 9a for browser authentication and SSH export."),
    !z?.hasPrivateKey && !z?.certificate && it === "never" && /* @__PURE__ */ p.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !z?.hasPrivateKey && at === "never" && /* @__PURE__ */ p.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    z && (z.hasPrivateKey || z.certificate) && /* @__PURE__ */ p.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    z?.hasPrivateKey && !z.certificate && /* @__PURE__ */ p.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    Bt.map((r) => /* @__PURE__ */ p.createElement("article", { key: r.id }, /* @__PURE__ */ p.createElement("strong", null, r.label), /* @__PURE__ */ p.createElement("p", null, r.description), /* @__PURE__ */ p.createElement(
      $t,
      {
        disabled: !bt || !z || !!z.certificate,
        onClick: () => H(r, z?.hasPrivateKey ? z : null)
      },
      z?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      j
    )))
  ), /* @__PURE__ */ p.createElement(ta, { title: "PIV slots" }, Nt.map((r) => /* @__PURE__ */ p.createElement("div", { key: r.slot }, /* @__PURE__ */ p.createElement("strong", null, r.slot, " · ", r.label), /* @__PURE__ */ p.createElement("p", null, r.hasPrivateKey ? [
    r.keyAlgorithm,
    "PIN " + r.pinPolicy,
    "Touch " + r.touchPolicy
  ].join(" · ") : "No private key detected"), r.certificate ? ht(r.certificate, r) : /* @__PURE__ */ p.createElement("p", null, "No certificate"))))), y === "SSH keys" && /* @__PURE__ */ p.createElement(
    ta,
    {
      title: "Kanidm SSH keys",
      detail: "Only the public key is copied. Refresh after changing cards."
    },
    Dt[2] || (Ft ? /* @__PURE__ */ p.createElement(zg, { key: Ft, value: Ft }) : /* @__PURE__ */ p.createElement("p", null, "Insert a YubiKey with a P-256 or RSA-2048 authentication certificate in 9a and refresh. Use YubiKey to enroll a new card."))
  ), y === "Trust" && /* @__PURE__ */ p.createElement(
    ta,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    Dt[0] || (J.length ? J.map((r) => /* @__PURE__ */ p.createElement("article", { key: r.id }, /* @__PURE__ */ p.createElement("strong", null, r.subject), /* @__PURE__ */ p.createElement("p", { className: "font-mono break-all" }, r.fingerprint), /* @__PURE__ */ p.createElement("p", null, r.installed ? "Trusted for this user" : r.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", r.notBefore, " – ", r.notAfter), /* @__PURE__ */ p.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ p.createElement(
      $t,
      {
        variant: r.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (r.installed ? "Remove trust for " : "Trust ") + r.subject + `?
` + r.fingerprint
          ) && V(
            () => Wt(
              r.installed ? "remove_root" : "install_root",
              { rootId: r.id }
            )
          );
        }
      },
      r.installed ? "Remove" : "Trust"
    ), r.installed && r.refreshable && /* @__PURE__ */ p.createElement(
      $t,
      {
        variant: "outline",
        onClick: () => V(async () => {
          const T = await Wt("check_root_update", {
            rootId: r.id
          });
          return T.installed ? "Already current." : confirm(
            `Trust updated root?
` + T.subject + `
SHA256 ` + T.fingerprint
          ) ? (await Wt("approve_root_update", {
            rootId: T.id,
            expectedFingerprint: T.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  ), y === "Settings" && /* @__PURE__ */ p.createElement(
    ta,
    {
      title: "Server settings",
      detail: Z.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ p.createElement(
      $t,
      {
        variant: "outline",
        disabled: !Z.configured,
        onClick: () => V(async () => "Connection trusted. " + ((await Wt("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ p.createElement(
      "form",
      {
        key: JSON.stringify(Z.serverSettings),
        onSubmit: (r) => {
          r.preventDefault();
          const T = Object.fromEntries(
            Array.from(new FormData(r.currentTarget), ([U, k]) => [
              U,
              String(k).trim() || null
            ])
          );
          V(async () => (await Wt("save_server_settings", {
            settings: { ...T, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ p.createElement("fieldset", { disabled: !!bt || R, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([r, T]) => /* @__PURE__ */ p.createElement("label", { key: r }, T, /* @__PURE__ */ p.createElement(
        ci,
        {
          required: r !== "namespace",
          name: r,
          defaultValue: Z.serverSettings[r] || ""
        }
      ))), /* @__PURE__ */ p.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ p.createElement($t, { type: "submit" }, "Save settings"), /* @__PURE__ */ p.createElement(
        $t,
        {
          type: "button",
          variant: "outline",
          disabled: !Z.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && V(async () => (await Wt("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
Ih.createRoot(document.getElementById("root")).render(/* @__PURE__ */ p.createElement(Mg, null));
