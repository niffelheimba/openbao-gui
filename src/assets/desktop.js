function Zy(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Nf = { exports: {} }, ne = {};
var Gd;
function Ky() {
  if (Gd) return ne;
  Gd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), A = /* @__PURE__ */ Symbol.for("react.profiler"), C = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), q = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), B = /* @__PURE__ */ Symbol.for("react.activity"), J = Symbol.iterator;
  function ae(r) {
    return r === null || typeof r != "object" ? null : (r = J && r[J] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var ge = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, oe = Object.assign, le = {};
  function ce(r, M, H) {
    this.props = r, this.context = M, this.refs = le, this.updater = H || ge;
  }
  ce.prototype.isReactComponent = {}, ce.prototype.setState = function(r, M) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, M, "setState");
  }, ce.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function ze() {
  }
  ze.prototype = ce.prototype;
  function Y(r, M, H) {
    this.props = r, this.context = M, this.refs = le, this.updater = H || ge;
  }
  var X = Y.prototype = new ze();
  X.constructor = Y, oe(X, ce.prototype), X.isPureReactComponent = !0;
  var W = Array.isArray;
  function F() {
  }
  var K = { H: null, A: null, T: null, S: null }, G = Object.prototype.hasOwnProperty;
  function be(r, M, H) {
    var w = H.ref;
    return {
      $$typeof: f,
      type: r,
      key: M,
      ref: w !== void 0 ? w : null,
      props: H
    };
  }
  function De(r, M) {
    return be(r.type, M, r.props);
  }
  function Je(r) {
    return typeof r == "object" && r !== null && r.$$typeof === f;
  }
  function we(r) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(H) {
      return M[H];
    });
  }
  var it = /\/+/g;
  function nt(r, M) {
    return typeof r == "object" && r !== null && r.key != null ? we("" + r.key) : M.toString(36);
  }
  function Te(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(F, F) : (r.status = "pending", r.then(
          function(M) {
            r.status === "pending" && (r.status = "fulfilled", r.value = M);
          },
          function(M) {
            r.status === "pending" && (r.status = "rejected", r.reason = M);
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
  function z(r, M, H, w, I) {
    var ue = typeof r;
    (ue === "undefined" || ue === "boolean") && (r = null);
    var g = !1;
    if (r === null) g = !0;
    else
      switch (ue) {
        case "bigint":
        case "string":
        case "number":
          g = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case f:
            case y:
              g = !0;
              break;
            case j:
              return g = r._init, z(
                g(r._payload),
                M,
                H,
                w,
                I
              );
          }
      }
    if (g)
      return I = I(r), g = w === "" ? "." + nt(r, 0) : w, W(I) ? (H = "", g != null && (H = g.replace(it, "$&/") + "/"), z(I, M, H, "", function(He) {
        return He;
      })) : I != null && (Je(I) && (I = De(
        I,
        H + (I.key == null || r && r.key === I.key ? "" : ("" + I.key).replace(
          it,
          "$&/"
        ) + "/") + g
      )), M.push(I)), 1;
    g = 0;
    var Q = w === "" ? "." : w + ":";
    if (W(r))
      for (var P = 0; P < r.length; P++)
        w = r[P], ue = Q + nt(w, P), g += z(
          w,
          M,
          H,
          ue,
          I
        );
    else if (P = ae(r), typeof P == "function")
      for (r = P.call(r), P = 0; !(w = r.next()).done; )
        w = w.value, ue = Q + nt(w, P++), g += z(
          w,
          M,
          H,
          ue,
          I
        );
    else if (ue === "object") {
      if (typeof r.then == "function")
        return z(
          Te(r),
          M,
          H,
          w,
          I
        );
      throw M = String(r), Error(
        "Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return g;
  }
  function U(r, M, H) {
    if (r == null) return r;
    var w = [], I = 0;
    return z(r, w, "", "", function(ue) {
      return M.call(H, ue, I++);
    }), w;
  }
  function D(r) {
    if (r._status === -1) {
      var M = r._result;
      M = M(), M.then(
        function(H) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = H);
        },
        function(H) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = H);
        }
      ), r._status === -1 && (r._status = 0, r._result = M);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var ye = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var M = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(M)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  }, pe = {
    map: U,
    forEach: function(r, M, H) {
      U(
        r,
        function() {
          M.apply(this, arguments);
        },
        H
      );
    },
    count: function(r) {
      var M = 0;
      return U(r, function() {
        M++;
      }), M;
    },
    toArray: function(r) {
      return U(r, function(M) {
        return M;
      }) || [];
    },
    only: function(r) {
      if (!Je(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return ne.Activity = B, ne.Children = pe, ne.Component = ce, ne.Fragment = m, ne.Profiler = A, ne.PureComponent = Y, ne.StrictMode = o, ne.Suspense = O, ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = K, ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return K.H.useMemoCache(r);
    }
  }, ne.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, ne.cacheSignal = function() {
    return null;
  }, ne.cloneElement = function(r, M, H) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var w = oe({}, r.props), I = r.key;
    if (M != null)
      for (ue in M.key !== void 0 && (I = "" + M.key), M)
        !G.call(M, ue) || ue === "key" || ue === "__self" || ue === "__source" || ue === "ref" && M.ref === void 0 || (w[ue] = M[ue]);
    var ue = arguments.length - 2;
    if (ue === 1) w.children = H;
    else if (1 < ue) {
      for (var g = Array(ue), Q = 0; Q < ue; Q++)
        g[Q] = arguments[Q + 2];
      w.children = g;
    }
    return be(r.type, I, w);
  }, ne.createContext = function(r) {
    return r = {
      $$typeof: R,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: C,
      _context: r
    }, r;
  }, ne.createElement = function(r, M, H) {
    var w, I = {}, ue = null;
    if (M != null)
      for (w in M.key !== void 0 && (ue = "" + M.key), M)
        G.call(M, w) && w !== "key" && w !== "__self" && w !== "__source" && (I[w] = M[w]);
    var g = arguments.length - 2;
    if (g === 1) I.children = H;
    else if (1 < g) {
      for (var Q = Array(g), P = 0; P < g; P++)
        Q[P] = arguments[P + 2];
      I.children = Q;
    }
    if (r && r.defaultProps)
      for (w in g = r.defaultProps, g)
        I[w] === void 0 && (I[w] = g[w]);
    return be(r, ue, I);
  }, ne.createRef = function() {
    return { current: null };
  }, ne.forwardRef = function(r) {
    return { $$typeof: q, render: r };
  }, ne.isValidElement = Je, ne.lazy = function(r) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: r },
      _init: D
    };
  }, ne.memo = function(r, M) {
    return {
      $$typeof: p,
      type: r,
      compare: M === void 0 ? null : M
    };
  }, ne.startTransition = function(r) {
    var M = K.T, H = {};
    K.T = H;
    try {
      var w = r(), I = K.S;
      I !== null && I(H, w), typeof w == "object" && w !== null && typeof w.then == "function" && w.then(F, ye);
    } catch (ue) {
      ye(ue);
    } finally {
      M !== null && H.types !== null && (M.types = H.types), K.T = M;
    }
  }, ne.unstable_useCacheRefresh = function() {
    return K.H.useCacheRefresh();
  }, ne.use = function(r) {
    return K.H.use(r);
  }, ne.useActionState = function(r, M, H) {
    return K.H.useActionState(r, M, H);
  }, ne.useCallback = function(r, M) {
    return K.H.useCallback(r, M);
  }, ne.useContext = function(r) {
    return K.H.useContext(r);
  }, ne.useDebugValue = function() {
  }, ne.useDeferredValue = function(r, M) {
    return K.H.useDeferredValue(r, M);
  }, ne.useEffect = function(r, M) {
    return K.H.useEffect(r, M);
  }, ne.useEffectEvent = function(r) {
    return K.H.useEffectEvent(r);
  }, ne.useId = function() {
    return K.H.useId();
  }, ne.useImperativeHandle = function(r, M, H) {
    return K.H.useImperativeHandle(r, M, H);
  }, ne.useInsertionEffect = function(r, M) {
    return K.H.useInsertionEffect(r, M);
  }, ne.useLayoutEffect = function(r, M) {
    return K.H.useLayoutEffect(r, M);
  }, ne.useMemo = function(r, M) {
    return K.H.useMemo(r, M);
  }, ne.useOptimistic = function(r, M) {
    return K.H.useOptimistic(r, M);
  }, ne.useReducer = function(r, M, H) {
    return K.H.useReducer(r, M, H);
  }, ne.useRef = function(r) {
    return K.H.useRef(r);
  }, ne.useState = function(r) {
    return K.H.useState(r);
  }, ne.useSyncExternalStore = function(r, M, H) {
    return K.H.useSyncExternalStore(
      r,
      M,
      H
    );
  }, ne.useTransition = function() {
    return K.H.useTransition();
  }, ne.version = "19.2.3", ne;
}
var Xd;
function Yf() {
  return Xd || (Xd = 1, Nf.exports = Ky()), Nf.exports;
}
var te = Yf();
const h = /* @__PURE__ */ Zy(te);
var Cf = { exports: {} }, Qn = {}, Df = { exports: {} }, Uf = {};
var Qd;
function Jy() {
  return Qd || (Qd = 1, (function(f) {
    function y(z, U) {
      var D = z.length;
      z.push(U);
      e: for (; 0 < D; ) {
        var ye = D - 1 >>> 1, pe = z[ye];
        if (0 < A(pe, U))
          z[ye] = U, z[D] = pe, D = ye;
        else break e;
      }
    }
    function m(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var U = z[0], D = z.pop();
      if (D !== U) {
        z[0] = D;
        e: for (var ye = 0, pe = z.length, r = pe >>> 1; ye < r; ) {
          var M = 2 * (ye + 1) - 1, H = z[M], w = M + 1, I = z[w];
          if (0 > A(H, D))
            w < pe && 0 > A(I, H) ? (z[ye] = I, z[w] = D, ye = w) : (z[ye] = H, z[M] = D, ye = M);
          else if (w < pe && 0 > A(I, D))
            z[ye] = I, z[w] = D, ye = w;
          else break e;
        }
      }
      return U;
    }
    function A(z, U) {
      var D = z.sortIndex - U.sortIndex;
      return D !== 0 ? D : z.id - U.id;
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
    var O = [], p = [], j = 1, B = null, J = 3, ae = !1, ge = !1, oe = !1, le = !1, ce = typeof setTimeout == "function" ? setTimeout : null, ze = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function X(z) {
      for (var U = m(p); U !== null; ) {
        if (U.callback === null) o(p);
        else if (U.startTime <= z)
          o(p), U.sortIndex = U.expirationTime, y(O, U);
        else break;
        U = m(p);
      }
    }
    function W(z) {
      if (oe = !1, X(z), !ge)
        if (m(O) !== null)
          ge = !0, F || (F = !0, we());
        else {
          var U = m(p);
          U !== null && Te(W, U.startTime - z);
        }
    }
    var F = !1, K = -1, G = 5, be = -1;
    function De() {
      return le ? !0 : !(f.unstable_now() - be < G);
    }
    function Je() {
      if (le = !1, F) {
        var z = f.unstable_now();
        be = z;
        var U = !0;
        try {
          e: {
            ge = !1, oe && (oe = !1, ze(K), K = -1), ae = !0;
            var D = J;
            try {
              t: {
                for (X(z), B = m(O); B !== null && !(B.expirationTime > z && De()); ) {
                  var ye = B.callback;
                  if (typeof ye == "function") {
                    B.callback = null, J = B.priorityLevel;
                    var pe = ye(
                      B.expirationTime <= z
                    );
                    if (z = f.unstable_now(), typeof pe == "function") {
                      B.callback = pe, X(z), U = !0;
                      break t;
                    }
                    B === m(O) && o(O), X(z);
                  } else o(O);
                  B = m(O);
                }
                if (B !== null) U = !0;
                else {
                  var r = m(p);
                  r !== null && Te(
                    W,
                    r.startTime - z
                  ), U = !1;
                }
              }
              break e;
            } finally {
              B = null, J = D, ae = !1;
            }
            U = void 0;
          }
        } finally {
          U ? we() : F = !1;
        }
      }
    }
    var we;
    if (typeof Y == "function")
      we = function() {
        Y(Je);
      };
    else if (typeof MessageChannel < "u") {
      var it = new MessageChannel(), nt = it.port2;
      it.port1.onmessage = Je, we = function() {
        nt.postMessage(null);
      };
    } else
      we = function() {
        ce(Je, 0);
      };
    function Te(z, U) {
      K = ce(function() {
        z(f.unstable_now());
      }, U);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, f.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < z ? Math.floor(1e3 / z) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return J;
    }, f.unstable_next = function(z) {
      switch (J) {
        case 1:
        case 2:
        case 3:
          var U = 3;
          break;
        default:
          U = J;
      }
      var D = J;
      J = U;
      try {
        return z();
      } finally {
        J = D;
      }
    }, f.unstable_requestPaint = function() {
      le = !0;
    }, f.unstable_runWithPriority = function(z, U) {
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
      var D = J;
      J = z;
      try {
        return U();
      } finally {
        J = D;
      }
    }, f.unstable_scheduleCallback = function(z, U, D) {
      var ye = f.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? ye + D : ye) : D = ye, z) {
        case 1:
          var pe = -1;
          break;
        case 2:
          pe = 250;
          break;
        case 5:
          pe = 1073741823;
          break;
        case 4:
          pe = 1e4;
          break;
        default:
          pe = 5e3;
      }
      return pe = D + pe, z = {
        id: j++,
        callback: U,
        priorityLevel: z,
        startTime: D,
        expirationTime: pe,
        sortIndex: -1
      }, D > ye ? (z.sortIndex = D, y(p, z), m(O) === null && z === m(p) && (oe ? (ze(K), K = -1) : oe = !0, Te(W, D - ye))) : (z.sortIndex = pe, y(O, z), ge || ae || (ge = !0, F || (F = !0, we()))), z;
    }, f.unstable_shouldYield = De, f.unstable_wrapCallback = function(z) {
      var U = J;
      return function() {
        var D = J;
        J = U;
        try {
          return z.apply(this, arguments);
        } finally {
          J = D;
        }
      };
    };
  })(Uf)), Uf;
}
var Ld;
function Wy() {
  return Ld || (Ld = 1, Df.exports = Jy()), Df.exports;
}
var Rf = { exports: {} }, ut = {};
var Vd;
function $y() {
  if (Vd) return ut;
  Vd = 1;
  var f = Yf();
  function y(O) {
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
  }, A = /* @__PURE__ */ Symbol.for("react.portal");
  function C(O, p, j) {
    var B = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: A,
      key: B == null ? null : "" + B,
      children: O,
      containerInfo: p,
      implementation: j
    };
  }
  var R = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(O, p) {
    if (O === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ut.createPortal = function(O, p) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(y(299));
    return C(O, p, null, j);
  }, ut.flushSync = function(O) {
    var p = R.T, j = o.p;
    try {
      if (R.T = null, o.p = 2, O) return O();
    } finally {
      R.T = p, o.p = j, o.d.f();
    }
  }, ut.preconnect = function(O, p) {
    typeof O == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(O, p));
  }, ut.prefetchDNS = function(O) {
    typeof O == "string" && o.d.D(O);
  }, ut.preinit = function(O, p) {
    if (typeof O == "string" && p && typeof p.as == "string") {
      var j = p.as, B = q(j, p.crossOrigin), J = typeof p.integrity == "string" ? p.integrity : void 0, ae = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      j === "style" ? o.d.S(
        O,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: B,
          integrity: J,
          fetchPriority: ae
        }
      ) : j === "script" && o.d.X(O, {
        crossOrigin: B,
        integrity: J,
        fetchPriority: ae,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, ut.preinitModule = function(O, p) {
    if (typeof O == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var j = q(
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
  }, ut.preload = function(O, p) {
    if (typeof O == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var j = p.as, B = q(j, p.crossOrigin);
      o.d.L(O, j, {
        crossOrigin: B,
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
  }, ut.preloadModule = function(O, p) {
    if (typeof O == "string")
      if (p) {
        var j = q(p.as, p.crossOrigin);
        o.d.m(O, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: j,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0
        });
      } else o.d.m(O);
  }, ut.requestFormReset = function(O) {
    o.d.r(O);
  }, ut.unstable_batchedUpdates = function(O, p) {
    return O(p);
  }, ut.useFormState = function(O, p, j) {
    return R.H.useFormState(O, p, j);
  }, ut.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, ut.version = "19.2.3", ut;
}
var kd;
function Fy() {
  if (kd) return Rf.exports;
  kd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), Rf.exports = $y(), Rf.exports;
}
var Zd;
function Iy() {
  if (Zd) return Qn;
  Zd = 1;
  var f = Wy(), y = Yf(), m = Fy();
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
  function R(e) {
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
  function O(e) {
    if (C(e) !== e)
      throw Error(o(188));
  }
  function p(e) {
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
          if (u === l) return O(n), e;
          if (u === a) return O(n), t;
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
  function j(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = j(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var B = Object.assign, J = /* @__PURE__ */ Symbol.for("react.element"), ae = /* @__PURE__ */ Symbol.for("react.transitional.element"), ge = /* @__PURE__ */ Symbol.for("react.portal"), oe = /* @__PURE__ */ Symbol.for("react.fragment"), le = /* @__PURE__ */ Symbol.for("react.strict_mode"), ce = /* @__PURE__ */ Symbol.for("react.profiler"), ze = /* @__PURE__ */ Symbol.for("react.consumer"), Y = /* @__PURE__ */ Symbol.for("react.context"), X = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), K = /* @__PURE__ */ Symbol.for("react.memo"), G = /* @__PURE__ */ Symbol.for("react.lazy"), be = /* @__PURE__ */ Symbol.for("react.activity"), De = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Je = Symbol.iterator;
  function we(e) {
    return e === null || typeof e != "object" ? null : (e = Je && e[Je] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var it = /* @__PURE__ */ Symbol.for("react.client.reference");
  function nt(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === it ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case ce:
        return "Profiler";
      case le:
        return "StrictMode";
      case W:
        return "Suspense";
      case F:
        return "SuspenseList";
      case be:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ge:
          return "Portal";
        case Y:
          return e.displayName || "Context";
        case ze:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case K:
          return t = e.displayName || null, t !== null ? t : nt(e.type) || "Memo";
        case G:
          t = e._payload, e = e._init;
          try {
            return nt(e(t));
          } catch {
          }
      }
    return null;
  }
  var Te = Array.isArray, z = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ye = [], pe = -1;
  function r(e) {
    return { current: e };
  }
  function M(e) {
    0 > pe || (e.current = ye[pe], ye[pe] = null, pe--);
  }
  function H(e, t) {
    pe++, ye[pe] = e.current, e.current = t;
  }
  var w = r(null), I = r(null), ue = r(null), g = r(null);
  function Q(e, t) {
    switch (H(ue, t), H(I, e), H(w, null), t.nodeType) {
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
    M(w), H(w, e);
  }
  function P() {
    M(w), M(I), M(ue);
  }
  function He(e) {
    e.memoizedState !== null && H(g, e);
    var t = w.current, l = sd(t, e.type);
    t !== l && (H(I, e), H(w, l));
  }
  function We(e) {
    I.current === e && (M(w), M(I)), g.current === e && (M(g), Yn._currentValue = D);
  }
  var ft, jt;
  function kt(e) {
    if (ft === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ft = t && t[1] || "", jt = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ft + e + jt;
  }
  var Yl = !1;
  function Ja(e, t) {
    if (!e || Yl) return "";
    Yl = !0;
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
                } catch (T) {
                  var E = T;
                }
                Reflect.construct(e, [], N);
              } else {
                try {
                  N.call();
                } catch (T) {
                  E = T;
                }
                e.call(N.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (T) {
                E = T;
              }
              (N = e()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (T) {
            if (T && E && typeof T.stack == "string")
              return [T.stack, E.stack];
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
`), S = c.split(`
`);
        for (n = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < S.length && !S[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === s.length || n === S.length)
          for (a = s.length - 1, n = S.length - 1; 1 <= a && 0 <= n && s[a] !== S[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (s[a] !== S[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || s[a] !== S[n]) {
                  var _ = `
` + s[a].replace(" at new ", " at ");
                  return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), _;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Yl = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? kt(l) : "";
  }
  function Gt(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return kt(e.type);
      case 16:
        return kt("Lazy");
      case 13:
        return e.child !== t && t !== null ? kt("Suspense Fallback") : kt("Suspense");
      case 19:
        return kt("SuspenseList");
      case 0:
      case 15:
        return Ja(e.type, !1);
      case 11:
        return Ja(e.type.render, !1);
      case 1:
        return Ja(e.type, !0);
      case 31:
        return kt("Activity");
      default:
        return "";
    }
  }
  function kn(e) {
    try {
      var t = "", l = null;
      do
        t += Gt(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var jl = Object.prototype.hasOwnProperty, hi = f.unstable_scheduleCallback, yi = f.unstable_cancelCallback, Am = f.unstable_shouldYield, _m = f.unstable_requestPaint, vt = f.unstable_now, Om = f.unstable_getCurrentPriorityLevel, Gf = f.unstable_ImmediatePriority, Xf = f.unstable_UserBlockingPriority, Zn = f.unstable_NormalPriority, xm = f.unstable_LowPriority, Qf = f.unstable_IdlePriority, Mm = f.log, Nm = f.unstable_setDisableYieldValue, Wa = null, gt = null;
  function rl(e) {
    if (typeof Mm == "function" && Nm(e), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(Wa, e);
      } catch {
      }
  }
  var pt = Math.clz32 ? Math.clz32 : Um, Cm = Math.log, Dm = Math.LN2;
  function Um(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Cm(e) / Dm | 0) | 0;
  }
  var Kn = 256, Jn = 262144, Wn = 4194304;
  function Gl(e) {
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
  function $n(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = e.suspendedLanes, i = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = Gl(a) : (i &= c, i !== 0 ? n = Gl(i) : l || (l = c & ~e, l !== 0 && (n = Gl(l))))) : (c = a & ~u, c !== 0 ? n = Gl(c) : i !== 0 ? n = Gl(i) : l || (l = a & ~e, l !== 0 && (n = Gl(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function $a(e, t) {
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
    var e = Wn;
    return Wn <<= 1, (Wn & 62914560) === 0 && (Wn = 4194304), e;
  }
  function vi(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Fa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Hm(e, t, l, a, n, u) {
    var i = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, s = e.expirationTimes, S = e.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var _ = 31 - pt(l), N = 1 << _;
      c[_] = 0, s[_] = -1;
      var E = S[_];
      if (E !== null)
        for (S[_] = null, _ = 0; _ < E.length; _++) {
          var T = E[_];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~N;
    }
    a !== 0 && Vf(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t));
  }
  function Vf(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - pt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function kf(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - pt(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function Zf(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : gi(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function gi(e) {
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
  function pi(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Kf() {
    var e = U.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Rd(e.type));
  }
  function Jf(e, t) {
    var l = U.p;
    try {
      return U.p = e, t();
    } finally {
      U.p = l;
    }
  }
  var dl = Math.random().toString(36).slice(2), Pe = "__reactFiber$" + dl, ot = "__reactProps$" + dl, ca = "__reactContainer$" + dl, bi = "__reactEvents$" + dl, qm = "__reactListeners$" + dl, Bm = "__reactHandles$" + dl, Wf = "__reactResources$" + dl, Ia = "__reactMarker$" + dl;
  function Si(e) {
    delete e[Pe], delete e[ot], delete e[bi], delete e[qm], delete e[Bm];
  }
  function fa(e) {
    var t = e[Pe];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[ca] || l[Pe]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = gd(e); e !== null; ) {
            if (l = e[Pe]) return l;
            e = gd(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function oa(e) {
    if (e = e[Pe] || e[ca]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Pa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function sa(e) {
    var t = e[Wf];
    return t || (t = e[Wf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function $e(e) {
    e[Ia] = !0;
  }
  var $f = /* @__PURE__ */ new Set(), Ff = {};
  function Xl(e, t) {
    ra(e, t), ra(e + "Capture", t);
  }
  function ra(e, t) {
    for (Ff[e] = t, e = 0; e < t.length; e++)
      $f.add(t[e]);
  }
  var wm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), If = {}, Pf = {};
  function Ym(e) {
    return jl.call(Pf, e) ? !0 : jl.call(If, e) ? !1 : wm.test(e) ? Pf[e] = !0 : (If[e] = !0, !1);
  }
  function Fn(e, t, l) {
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
  function In(e, t, l) {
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
  function Ei(e) {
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
  function Pn(e) {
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
  function zi(e, t, l, a, n, u, i, c) {
    e.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? e.type = i : e.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)) : i !== "submit" && i !== "reset" || e.removeAttribute("value"), t != null ? Ti(e, i, Ot(t)) : l != null ? Ti(e, i, Ot(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Ot(c) : e.removeAttribute("name");
  }
  function lo(e, t, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Ei(e);
        return;
      }
      l = l != null ? "" + Ot(l) : "", t = t != null ? "" + Ot(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.name = i), Ei(e);
  }
  function Ti(e, t, l) {
    t === "number" && Pn(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function da(e, t, l, a) {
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
        if (Te(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Ot(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Ei(e);
  }
  function ma(e, t) {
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
  function Ai(e) {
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
  function eu(e) {
    return Lm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Kt() {
  }
  var _i = null;
  function Oi(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ha = null, ya = null;
  function co(e) {
    var t = oa(e);
    if (t && (e = t.stateNode)) {
      var l = e[ot] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (zi(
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
                var n = a[ot] || null;
                if (!n) throw Error(o(90));
                zi(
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
          t = l.value, t != null && da(e, !!l.multiple, t, !1);
      }
    }
  }
  var xi = !1;
  function fo(e, t, l) {
    if (xi) return e(t, l);
    xi = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (xi = !1, (ha !== null || ya !== null) && (Xu(), ha && (t = ha, e = ya, ya = ha = null, co(t), e)))
        for (t = 0; t < e.length; t++) co(e[t]);
    }
  }
  function en(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[ot] || null;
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
  var Jt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Mi = !1;
  if (Jt)
    try {
      var tn = {};
      Object.defineProperty(tn, "passive", {
        get: function() {
          Mi = !0;
        }
      }), window.addEventListener("test", tn, tn), window.removeEventListener("test", tn, tn);
    } catch {
      Mi = !1;
    }
  var ml = null, Ni = null, tu = null;
  function oo() {
    if (tu) return tu;
    var e, t = Ni, l = t.length, a, n = "value" in ml ? ml.value : ml.textContent, u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var i = l - e;
    for (a = 1; a <= i && t[l - a] === n[u - a]; a++) ;
    return tu = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function lu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function au() {
    return !0;
  }
  function so() {
    return !1;
  }
  function st(e) {
    function t(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? au : so, this.isPropagationStopped = so, this;
    }
    return B(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = au);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = au);
      },
      persist: function() {
      },
      isPersistent: au
    }), t;
  }
  var Ql = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, nu = st(Ql), ln = B({}, Ql, { view: 0, detail: 0 }), Vm = st(ln), Ci, Di, an, uu = B({}, ln, {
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
    getModifierState: Ri,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== an && (an && e.type === "mousemove" ? (Ci = e.screenX - an.screenX, Di = e.screenY - an.screenY) : Di = Ci = 0, an = e), Ci);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Di;
    }
  }), ro = st(uu), km = B({}, uu, { dataTransfer: 0 }), Zm = st(km), Km = B({}, ln, { relatedTarget: 0 }), Ui = st(Km), Jm = B({}, Ql, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wm = st(Jm), $m = B({}, Ql, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Fm = st($m), Im = B({}, Ql, { data: 0 }), mo = st(Im), Pm = {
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
  function Ri() {
    return lh;
  }
  var ah = B({}, ln, {
    key: function(e) {
      if (e.key) {
        var t = Pm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = lu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? eh[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ri,
    charCode: function(e) {
      return e.type === "keypress" ? lu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? lu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), nh = st(ah), uh = B({}, uu, {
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
  }), ho = st(uh), ih = B({}, ln, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ri
  }), ch = st(ih), fh = B({}, Ql, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), oh = st(fh), sh = B({}, uu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rh = st(sh), dh = B({}, Ql, {
    newState: 0,
    oldState: 0
  }), mh = st(dh), hh = [9, 13, 27, 32], Hi = Jt && "CompositionEvent" in window, nn = null;
  Jt && "documentMode" in document && (nn = document.documentMode);
  var yh = Jt && "TextEvent" in window && !nn, yo = Jt && (!Hi || nn && 8 < nn && 11 >= nn), vo = " ", go = !1;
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
  var va = !1;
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
    if (va)
      return e === "compositionend" || !Hi && po(e, t) ? (e = oo(), tu = Ni = ml = null, va = !1, e) : null;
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
    ha ? ya ? ya.push(a) : ya = [a] : ha = a, t = Ju(t, "onChange"), 0 < t.length && (l = new nu(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var un = null, cn = null;
  function bh(e) {
    ad(e, 0);
  }
  function iu(e) {
    var t = Pa(e);
    if (to(t)) return e;
  }
  function zo(e, t) {
    if (e === "change") return t;
  }
  var To = !1;
  if (Jt) {
    var qi;
    if (Jt) {
      var Bi = "oninput" in document;
      if (!Bi) {
        var Ao = document.createElement("div");
        Ao.setAttribute("oninput", "return;"), Bi = typeof Ao.oninput == "function";
      }
      qi = Bi;
    } else qi = !1;
    To = qi && (!document.documentMode || 9 < document.documentMode);
  }
  function _o() {
    un && (un.detachEvent("onpropertychange", Oo), cn = un = null);
  }
  function Oo(e) {
    if (e.propertyName === "value" && iu(cn)) {
      var t = [];
      Eo(
        t,
        cn,
        e,
        Oi(e)
      ), fo(bh, t);
    }
  }
  function Sh(e, t, l) {
    e === "focusin" ? (_o(), un = t, cn = l, un.attachEvent("onpropertychange", Oo)) : e === "focusout" && _o();
  }
  function Eh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return iu(cn);
  }
  function zh(e, t) {
    if (e === "click") return iu(t);
  }
  function Th(e, t) {
    if (e === "input" || e === "change")
      return iu(t);
  }
  function Ah(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : Ah;
  function fn(e, t) {
    if (bt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!jl.call(t, n) || !bt(e[n], t[n]))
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
    for (var t = Pn(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Pn(e.document);
    }
    return t;
  }
  function wi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _h = Jt && "documentMode" in document && 11 >= document.documentMode, ga = null, Yi = null, on = null, ji = !1;
  function Do(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ji || ga == null || ga !== Pn(a) || (a = ga, "selectionStart" in a && wi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), on && fn(on, a) || (on = a, a = Ju(Yi, "onSelect"), 0 < a.length && (t = new nu(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = ga)));
  }
  function Ll(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var pa = {
    animationend: Ll("Animation", "AnimationEnd"),
    animationiteration: Ll("Animation", "AnimationIteration"),
    animationstart: Ll("Animation", "AnimationStart"),
    transitionrun: Ll("Transition", "TransitionRun"),
    transitionstart: Ll("Transition", "TransitionStart"),
    transitioncancel: Ll("Transition", "TransitionCancel"),
    transitionend: Ll("Transition", "TransitionEnd")
  }, Gi = {}, Uo = {};
  Jt && (Uo = document.createElement("div").style, "AnimationEvent" in window || (delete pa.animationend.animation, delete pa.animationiteration.animation, delete pa.animationstart.animation), "TransitionEvent" in window || delete pa.transitionend.transition);
  function Vl(e) {
    if (Gi[e]) return Gi[e];
    if (!pa[e]) return e;
    var t = pa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Uo)
        return Gi[e] = t[l];
    return e;
  }
  var Ro = Vl("animationend"), Ho = Vl("animationiteration"), qo = Vl("animationstart"), Oh = Vl("transitionrun"), xh = Vl("transitionstart"), Mh = Vl("transitioncancel"), Bo = Vl("transitionend"), wo = /* @__PURE__ */ new Map(), Xi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xi.push("scrollEnd");
  function Bt(e, t) {
    wo.set(e, t), Xl(t, [e]);
  }
  var cu = typeof reportError == "function" ? reportError : function(e) {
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
  }, Mt = [], ba = 0, Qi = 0;
  function fu() {
    for (var e = ba, t = Qi = ba = 0; t < e; ) {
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
  function ou(e, t, l, a) {
    Mt[ba++] = e, Mt[ba++] = t, Mt[ba++] = l, Mt[ba++] = a, Qi |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Li(e, t, l, a) {
    return ou(e, t, l, a), su(e);
  }
  function kl(e, t) {
    return ou(e, null, null, t), su(e);
  }
  function Yo(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - pt(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function su(e) {
    if (50 < Dn)
      throw Dn = 0, Ic = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Sa = {};
  function Nh(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function St(e, t, l, a) {
    return new Nh(e, t, l, a);
  }
  function Vi(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Wt(e, t) {
    var l = e.alternate;
    return l === null ? (l = St(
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
  function ru(e, t, l, a, n, u) {
    var i = 0;
    if (a = e, typeof e == "function") Vi(e) && (i = 1);
    else if (typeof e == "string")
      i = Hy(
        e,
        l,
        w.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case be:
          return e = St(31, l, t, n), e.elementType = be, e.lanes = u, e;
        case oe:
          return Zl(l.children, n, u, t);
        case le:
          i = 8, n |= 24;
          break;
        case ce:
          return e = St(12, l, t, n | 2), e.elementType = ce, e.lanes = u, e;
        case W:
          return e = St(13, l, t, n), e.elementType = W, e.lanes = u, e;
        case F:
          return e = St(19, l, t, n), e.elementType = F, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Y:
                i = 10;
                break e;
              case ze:
                i = 9;
                break e;
              case X:
                i = 11;
                break e;
              case K:
                i = 14;
                break e;
              case G:
                i = 16, a = null;
                break e;
            }
          i = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = St(i, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Zl(e, t, l, a) {
    return e = St(7, e, a, t), e.lanes = l, e;
  }
  function ki(e, t, l) {
    return e = St(6, e, null, t), e.lanes = l, e;
  }
  function Go(e) {
    var t = St(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Zi(e, t, l) {
    return t = St(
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
        stack: kn(t)
      }, Xo.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: kn(t)
    };
  }
  var Ea = [], za = 0, du = null, sn = 0, Ct = [], Dt = 0, hl = null, Xt = 1, Qt = "";
  function $t(e, t) {
    Ea[za++] = sn, Ea[za++] = du, du = e, sn = t;
  }
  function Qo(e, t, l) {
    Ct[Dt++] = Xt, Ct[Dt++] = Qt, Ct[Dt++] = hl, hl = e;
    var a = Xt;
    e = Qt;
    var n = 32 - pt(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - pt(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Xt = 1 << 32 - pt(t) + n | l << n | a, Qt = u + e;
    } else
      Xt = 1 << u | l << n | a, Qt = e;
  }
  function Ki(e) {
    e.return !== null && ($t(e, 1), Qo(e, 1, 0));
  }
  function Ji(e) {
    for (; e === du; )
      du = Ea[--za], Ea[za] = null, sn = Ea[--za], Ea[za] = null;
    for (; e === hl; )
      hl = Ct[--Dt], Ct[Dt] = null, Qt = Ct[--Dt], Ct[Dt] = null, Xt = Ct[--Dt], Ct[Dt] = null;
  }
  function Lo(e, t) {
    Ct[Dt++] = Xt, Ct[Dt++] = Qt, Ct[Dt++] = hl, Xt = t.id, Qt = t.overflow, hl = e;
  }
  var et = null, Ue = null, ve = !1, yl = null, Ut = !1, Wi = Error(o(519));
  function vl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw rn(Nt(t, e)), Wi;
  }
  function Vo(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[Pe] = e, t[ot] = a, l) {
      case "dialog":
        de("cancel", t), de("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        de("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Rn.length; l++)
          de(Rn[l], t);
        break;
      case "source":
        de("error", t);
        break;
      case "img":
      case "image":
      case "link":
        de("error", t), de("load", t);
        break;
      case "details":
        de("toggle", t);
        break;
      case "input":
        de("invalid", t), lo(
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
        de("invalid", t);
        break;
      case "textarea":
        de("invalid", t), no(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || cd(t.textContent, l) ? (a.popover != null && (de("beforetoggle", t), de("toggle", t)), a.onScroll != null && de("scroll", t), a.onScrollEnd != null && de("scrollend", t), a.onClick != null && (t.onclick = Kt), t = !0) : t = !1, t || vl(e, !0);
  }
  function ko(e) {
    for (et = e.return; et; )
      switch (et.tag) {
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
          et = et.return;
      }
  }
  function Ta(e) {
    if (e !== et) return !1;
    if (!ve) return ko(e), ve = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || hf(e.type, e.memoizedProps)), l = !l), l && Ue && vl(e), ko(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ue = vd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ue = vd(e);
    } else
      t === 27 ? (t = Ue, Cl(e.type) ? (e = bf, bf = null, Ue = e) : Ue = t) : Ue = et ? Ht(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Kl() {
    Ue = et = null, ve = !1;
  }
  function $i() {
    var e = yl;
    return e !== null && (ht === null ? ht = e : ht.push.apply(
      ht,
      e
    ), yl = null), e;
  }
  function rn(e) {
    yl === null ? yl = [e] : yl.push(e);
  }
  var Fi = r(null), Jl = null, Ft = null;
  function gl(e, t, l) {
    H(Fi, t._currentValue), t._currentValue = l;
  }
  function It(e) {
    e._currentValue = Fi.current, M(Fi);
  }
  function Ii(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Pi(e, t, l, a) {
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
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Ii(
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
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Ii(i, l, e), i = null;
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
  function Aa(e, t, l, a) {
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
          bt(n.pendingProps.value, i.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === g.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Yn) : e = [Yn]);
      }
      n = n.return;
    }
    e !== null && Pi(
      t,
      e,
      l,
      a
    ), t.flags |= 262144;
  }
  function mu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!bt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Wl(e) {
    Jl = e, Ft = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function tt(e) {
    return Zo(Jl, e);
  }
  function hu(e, t) {
    return Jl === null && Wl(e), Zo(e, t);
  }
  function Zo(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Ft === null) {
      if (e === null) throw Error(o(308));
      Ft = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Ft = Ft.next = t;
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
  }, Dh = f.unstable_scheduleCallback, Uh = f.unstable_NormalPriority, Qe = {
    $$typeof: Y,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ec() {
    return {
      controller: new Ch(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function dn(e) {
    e.refCount--, e.refCount === 0 && Dh(Uh, function() {
      e.controller.abort();
    });
  }
  var mn = null, tc = 0, _a = 0, Oa = null;
  function Rh(e, t) {
    if (mn === null) {
      var l = mn = [];
      tc = 0, _a = nf(), Oa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return tc++, t.then(Ko, Ko), t;
  }
  function Ko() {
    if (--tc === 0 && mn !== null) {
      Oa !== null && (Oa.status = "fulfilled");
      var e = mn;
      mn = null, _a = 0, Oa = null;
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
  var Jo = z.S;
  z.S = function(e, t) {
    Dr = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && Rh(e, t), Jo !== null && Jo(e, t);
  };
  var $l = r(null);
  function lc() {
    var e = $l.current;
    return e !== null ? e : Ce.pooledCache;
  }
  function yu(e, t) {
    t === null ? H($l, $l.current) : H($l, t.pool);
  }
  function Wo() {
    var e = lc();
    return e === null ? null : { parent: Qe._currentValue, pool: e };
  }
  var xa = Error(o(460)), ac = Error(o(474)), vu = Error(o(542)), gu = { then: function() {
  } };
  function $o(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Fo(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Kt, Kt), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Po(e), e;
      default:
        if (typeof t.status == "string") t.then(Kt, Kt);
        else {
          if (e = Ce, e !== null && 100 < e.shellSuspendCounter)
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
        throw Il = t, xa;
    }
  }
  function Fl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Il = l, xa) : l;
    }
  }
  var Il = null;
  function Io() {
    if (Il === null) throw Error(o(459));
    var e = Il;
    return Il = null, e;
  }
  function Po(e) {
    if (e === xa || e === vu)
      throw Error(o(483));
  }
  var Ma = null, hn = 0;
  function pu(e) {
    var t = hn;
    return hn += 1, Ma === null && (Ma = []), Fo(Ma, e, t);
  }
  function yn(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function bu(e, t) {
    throw t.$$typeof === J ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function es(e) {
    function t(v, d) {
      if (e) {
        var b = v.deletions;
        b === null ? (v.deletions = [d], v.flags |= 16) : b.push(d);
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
      return v = Wt(v, d), v.index = 0, v.sibling = null, v;
    }
    function u(v, d, b) {
      return v.index = b, e ? (b = v.alternate, b !== null ? (b = b.index, b < d ? (v.flags |= 67108866, d) : b) : (v.flags |= 67108866, d)) : (v.flags |= 1048576, d);
    }
    function i(v) {
      return e && v.alternate === null && (v.flags |= 67108866), v;
    }
    function c(v, d, b, x) {
      return d === null || d.tag !== 6 ? (d = ki(b, v.mode, x), d.return = v, d) : (d = n(d, b), d.return = v, d);
    }
    function s(v, d, b, x) {
      var $ = b.type;
      return $ === oe ? _(
        v,
        d,
        b.props.children,
        x,
        b.key
      ) : d !== null && (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === G && Fl($) === d.type) ? (d = n(d, b.props), yn(d, b), d.return = v, d) : (d = ru(
        b.type,
        b.key,
        b.props,
        null,
        v.mode,
        x
      ), yn(d, b), d.return = v, d);
    }
    function S(v, d, b, x) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== b.containerInfo || d.stateNode.implementation !== b.implementation ? (d = Zi(b, v.mode, x), d.return = v, d) : (d = n(d, b.children || []), d.return = v, d);
    }
    function _(v, d, b, x, $) {
      return d === null || d.tag !== 7 ? (d = Zl(
        b,
        v.mode,
        x,
        $
      ), d.return = v, d) : (d = n(d, b), d.return = v, d);
    }
    function N(v, d, b) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = ki(
          "" + d,
          v.mode,
          b
        ), d.return = v, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case ae:
            return b = ru(
              d.type,
              d.key,
              d.props,
              null,
              v.mode,
              b
            ), yn(b, d), b.return = v, b;
          case ge:
            return d = Zi(
              d,
              v.mode,
              b
            ), d.return = v, d;
          case G:
            return d = Fl(d), N(v, d, b);
        }
        if (Te(d) || we(d))
          return d = Zl(
            d,
            v.mode,
            b,
            null
          ), d.return = v, d;
        if (typeof d.then == "function")
          return N(v, pu(d), b);
        if (d.$$typeof === Y)
          return N(
            v,
            hu(v, d),
            b
          );
        bu(v, d);
      }
      return null;
    }
    function E(v, d, b, x) {
      var $ = d !== null ? d.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return $ !== null ? null : c(v, d, "" + b, x);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case ae:
            return b.key === $ ? s(v, d, b, x) : null;
          case ge:
            return b.key === $ ? S(v, d, b, x) : null;
          case G:
            return b = Fl(b), E(v, d, b, x);
        }
        if (Te(b) || we(b))
          return $ !== null ? null : _(v, d, b, x, null);
        if (typeof b.then == "function")
          return E(
            v,
            d,
            pu(b),
            x
          );
        if (b.$$typeof === Y)
          return E(
            v,
            d,
            hu(v, b),
            x
          );
        bu(v, b);
      }
      return null;
    }
    function T(v, d, b, x, $) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return v = v.get(b) || null, c(d, v, "" + x, $);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case ae:
            return v = v.get(
              x.key === null ? b : x.key
            ) || null, s(d, v, x, $);
          case ge:
            return v = v.get(
              x.key === null ? b : x.key
            ) || null, S(d, v, x, $);
          case G:
            return x = Fl(x), T(
              v,
              d,
              b,
              x,
              $
            );
        }
        if (Te(x) || we(x))
          return v = v.get(b) || null, _(d, v, x, $, null);
        if (typeof x.then == "function")
          return T(
            v,
            d,
            b,
            pu(x),
            $
          );
        if (x.$$typeof === Y)
          return T(
            v,
            d,
            b,
            hu(d, x),
            $
          );
        bu(d, x);
      }
      return null;
    }
    function L(v, d, b, x) {
      for (var $ = null, Se = null, Z = d, fe = d = 0, he = null; Z !== null && fe < b.length; fe++) {
        Z.index > fe ? (he = Z, Z = null) : he = Z.sibling;
        var Ee = E(
          v,
          Z,
          b[fe],
          x
        );
        if (Ee === null) {
          Z === null && (Z = he);
          break;
        }
        e && Z && Ee.alternate === null && t(v, Z), d = u(Ee, d, fe), Se === null ? $ = Ee : Se.sibling = Ee, Se = Ee, Z = he;
      }
      if (fe === b.length)
        return l(v, Z), ve && $t(v, fe), $;
      if (Z === null) {
        for (; fe < b.length; fe++)
          Z = N(v, b[fe], x), Z !== null && (d = u(
            Z,
            d,
            fe
          ), Se === null ? $ = Z : Se.sibling = Z, Se = Z);
        return ve && $t(v, fe), $;
      }
      for (Z = a(Z); fe < b.length; fe++)
        he = T(
          Z,
          v,
          fe,
          b[fe],
          x
        ), he !== null && (e && he.alternate !== null && Z.delete(
          he.key === null ? fe : he.key
        ), d = u(
          he,
          d,
          fe
        ), Se === null ? $ = he : Se.sibling = he, Se = he);
      return e && Z.forEach(function(ql) {
        return t(v, ql);
      }), ve && $t(v, fe), $;
    }
    function ee(v, d, b, x) {
      if (b == null) throw Error(o(151));
      for (var $ = null, Se = null, Z = d, fe = d = 0, he = null, Ee = b.next(); Z !== null && !Ee.done; fe++, Ee = b.next()) {
        Z.index > fe ? (he = Z, Z = null) : he = Z.sibling;
        var ql = E(v, Z, Ee.value, x);
        if (ql === null) {
          Z === null && (Z = he);
          break;
        }
        e && Z && ql.alternate === null && t(v, Z), d = u(ql, d, fe), Se === null ? $ = ql : Se.sibling = ql, Se = ql, Z = he;
      }
      if (Ee.done)
        return l(v, Z), ve && $t(v, fe), $;
      if (Z === null) {
        for (; !Ee.done; fe++, Ee = b.next())
          Ee = N(v, Ee.value, x), Ee !== null && (d = u(Ee, d, fe), Se === null ? $ = Ee : Se.sibling = Ee, Se = Ee);
        return ve && $t(v, fe), $;
      }
      for (Z = a(Z); !Ee.done; fe++, Ee = b.next())
        Ee = T(Z, v, fe, Ee.value, x), Ee !== null && (e && Ee.alternate !== null && Z.delete(Ee.key === null ? fe : Ee.key), d = u(Ee, d, fe), Se === null ? $ = Ee : Se.sibling = Ee, Se = Ee);
      return e && Z.forEach(function(ky) {
        return t(v, ky);
      }), ve && $t(v, fe), $;
    }
    function Ne(v, d, b, x) {
      if (typeof b == "object" && b !== null && b.type === oe && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case ae:
            e: {
              for (var $ = b.key; d !== null; ) {
                if (d.key === $) {
                  if ($ = b.type, $ === oe) {
                    if (d.tag === 7) {
                      l(
                        v,
                        d.sibling
                      ), x = n(
                        d,
                        b.props.children
                      ), x.return = v, v = x;
                      break e;
                    }
                  } else if (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === G && Fl($) === d.type) {
                    l(
                      v,
                      d.sibling
                    ), x = n(d, b.props), yn(x, b), x.return = v, v = x;
                    break e;
                  }
                  l(v, d);
                  break;
                } else t(v, d);
                d = d.sibling;
              }
              b.type === oe ? (x = Zl(
                b.props.children,
                v.mode,
                x,
                b.key
              ), x.return = v, v = x) : (x = ru(
                b.type,
                b.key,
                b.props,
                null,
                v.mode,
                x
              ), yn(x, b), x.return = v, v = x);
            }
            return i(v);
          case ge:
            e: {
              for ($ = b.key; d !== null; ) {
                if (d.key === $)
                  if (d.tag === 4 && d.stateNode.containerInfo === b.containerInfo && d.stateNode.implementation === b.implementation) {
                    l(
                      v,
                      d.sibling
                    ), x = n(d, b.children || []), x.return = v, v = x;
                    break e;
                  } else {
                    l(v, d);
                    break;
                  }
                else t(v, d);
                d = d.sibling;
              }
              x = Zi(b, v.mode, x), x.return = v, v = x;
            }
            return i(v);
          case G:
            return b = Fl(b), Ne(
              v,
              d,
              b,
              x
            );
        }
        if (Te(b))
          return L(
            v,
            d,
            b,
            x
          );
        if (we(b)) {
          if ($ = we(b), typeof $ != "function") throw Error(o(150));
          return b = $.call(b), ee(
            v,
            d,
            b,
            x
          );
        }
        if (typeof b.then == "function")
          return Ne(
            v,
            d,
            pu(b),
            x
          );
        if (b.$$typeof === Y)
          return Ne(
            v,
            d,
            hu(v, b),
            x
          );
        bu(v, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint" ? (b = "" + b, d !== null && d.tag === 6 ? (l(v, d.sibling), x = n(d, b), x.return = v, v = x) : (l(v, d), x = ki(b, v.mode, x), x.return = v, v = x), i(v)) : l(v, d);
    }
    return function(v, d, b, x) {
      try {
        hn = 0;
        var $ = Ne(
          v,
          d,
          b,
          x
        );
        return Ma = null, $;
      } catch (Z) {
        if (Z === xa || Z === vu) throw Z;
        var Se = St(29, Z, null, v.mode);
        return Se.lanes = x, Se.return = v, Se;
      }
    };
  }
  var Pl = es(!0), ts = es(!1), pl = !1;
  function nc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function uc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function bl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Sl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ae & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = su(e), Yo(e, null, l), t;
    }
    return ou(e, a, t, l), su(e);
  }
  function vn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, kf(e, l);
    }
  }
  function ic(e, t) {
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
  var cc = !1;
  function gn() {
    if (cc) {
      var e = Oa;
      if (e !== null) throw e;
    }
  }
  function pn(e, t, l, a) {
    cc = !1;
    var n = e.updateQueue;
    pl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var s = c, S = s.next;
      s.next = null, i === null ? u = S : i.next = S, i = s;
      var _ = e.alternate;
      _ !== null && (_ = _.updateQueue, c = _.lastBaseUpdate, c !== i && (c === null ? _.firstBaseUpdate = S : c.next = S, _.lastBaseUpdate = s));
    }
    if (u !== null) {
      var N = n.baseState;
      i = 0, _ = S = s = null, c = u;
      do {
        var E = c.lane & -536870913, T = E !== c.lane;
        if (T ? (me & E) === E : (a & E) === E) {
          E !== 0 && E === _a && (cc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var L = e, ee = c;
            E = t;
            var Ne = l;
            switch (ee.tag) {
              case 1:
                if (L = ee.payload, typeof L == "function") {
                  N = L.call(Ne, N, E);
                  break e;
                }
                N = L;
                break e;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = ee.payload, E = typeof L == "function" ? L.call(Ne, N, E) : L, E == null) break e;
                N = B({}, N, E);
                break e;
              case 2:
                pl = !0;
            }
          }
          E = c.callback, E !== null && (e.flags |= 64, T && (e.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [E] : T.push(E));
        } else
          T = {
            lane: E,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, _ === null ? (S = _ = T, s = N) : _ = _.next = T, i |= E;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          T = c, c = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      _ === null && (s = N), n.baseState = s, n.firstBaseUpdate = S, n.lastBaseUpdate = _, u === null && (n.shared.lanes = 0), _l |= i, e.lanes = i, e.memoizedState = N;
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
  var Na = r(null), Su = r(0);
  function ns(e, t) {
    e = cl, H(Su, e), H(Na, t), cl = e | t.baseLanes;
  }
  function fc() {
    H(Su, cl), H(Na, Na.current);
  }
  function oc() {
    cl = Su.current, M(Na), M(Su);
  }
  var Et = r(null), Rt = null;
  function El(e) {
    var t = e.alternate;
    H(Ge, Ge.current & 1), H(Et, e), Rt === null && (t === null || Na.current !== null || t.memoizedState !== null) && (Rt = e);
  }
  function sc(e) {
    H(Ge, Ge.current), H(Et, e), Rt === null && (Rt = e);
  }
  function us(e) {
    e.tag === 22 ? (H(Ge, Ge.current), H(Et, e), Rt === null && (Rt = e)) : zl();
  }
  function zl() {
    H(Ge, Ge.current), H(Et, Et.current);
  }
  function zt(e) {
    M(Et), Rt === e && (Rt = null), M(Ge);
  }
  var Ge = r(0);
  function Eu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || gf(l) || pf(l)))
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
  var Pt = 0, ie = null, xe = null, Le = null, zu = !1, Ca = !1, ea = !1, Tu = 0, bn = 0, Da = null, qh = 0;
  function Ye() {
    throw Error(o(321));
  }
  function rc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!bt(e[l], t[l])) return !1;
    return !0;
  }
  function dc(e, t, l, a, n, u) {
    return Pt = u, ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? Qs : xc, ea = !1, u = l(a, n), ea = !1, Ca && (u = cs(
      t,
      l,
      a,
      n
    )), is(e), u;
  }
  function is(e) {
    z.H = zn;
    var t = xe !== null && xe.next !== null;
    if (Pt = 0, Le = xe = ie = null, zu = !1, bn = 0, Da = null, t) throw Error(o(300));
    e === null || Ve || (e = e.dependencies, e !== null && mu(e) && (Ve = !0));
  }
  function cs(e, t, l, a) {
    ie = e;
    var n = 0;
    do {
      if (Ca && (Da = null), bn = 0, Ca = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Le = xe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      z.H = Ls, u = t(l, a);
    } while (Ca);
    return u;
  }
  function Bh() {
    var e = z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Sn(t) : t, e = e.useState()[0], (xe !== null ? xe.memoizedState : null) !== e && (ie.flags |= 1024), t;
  }
  function mc() {
    var e = Tu !== 0;
    return Tu = 0, e;
  }
  function hc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function yc(e) {
    if (zu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      zu = !1;
    }
    Pt = 0, Le = xe = ie = null, Ca = !1, bn = Tu = 0, Da = null;
  }
  function ct() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Le === null ? ie.memoizedState = Le = e : Le = Le.next = e, Le;
  }
  function Xe() {
    if (xe === null) {
      var e = ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = xe.next;
    var t = Le === null ? ie.memoizedState : Le.next;
    if (t !== null)
      Le = t, xe = e;
    else {
      if (e === null)
        throw ie.alternate === null ? Error(o(467)) : Error(o(310));
      xe = e, e = {
        memoizedState: xe.memoizedState,
        baseState: xe.baseState,
        baseQueue: xe.baseQueue,
        queue: xe.queue,
        next: null
      }, Le === null ? ie.memoizedState = Le = e : Le = Le.next = e;
    }
    return Le;
  }
  function Au() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Sn(e) {
    var t = bn;
    return bn += 1, Da === null && (Da = []), e = Fo(Da, e, t), t = ie, (Le === null ? t.memoizedState : Le.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? Qs : xc), e;
  }
  function _u(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Sn(e);
      if (e.$$typeof === Y) return tt(e);
    }
    throw Error(o(438, String(e)));
  }
  function vc(e) {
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
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Au(), ie.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = De;
    return t.index++, l;
  }
  function el(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ou(e) {
    var t = Xe();
    return gc(t, xe, e);
  }
  function gc(e, t, l) {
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
      var c = i = null, s = null, S = t, _ = !1;
      do {
        var N = S.lane & -536870913;
        if (N !== S.lane ? (me & N) === N : (Pt & N) === N) {
          var E = S.revertLane;
          if (E === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), N === _a && (_ = !0);
          else if ((Pt & E) === E) {
            S = S.next, E === _a && (_ = !0);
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
            }, s === null ? (c = s = N, i = u) : s = s.next = N, ie.lanes |= E, _l |= E;
          N = S.action, ea && l(u, N), u = S.hasEagerState ? S.eagerState : l(u, N);
        } else
          E = {
            lane: N,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, s === null ? (c = s = E, i = u) : s = s.next = E, ie.lanes |= N, _l |= N;
        S = S.next;
      } while (S !== null && S !== t);
      if (s === null ? i = u : s.next = c, !bt(u, e.memoizedState) && (Ve = !0, _ && (l = Oa, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = i, e.baseQueue = s, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function pc(e) {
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
      bt(u, t.memoizedState) || (Ve = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function fs(e, t, l) {
    var a = ie, n = Xe(), u = ve;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var i = !bt(
      (xe || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Ve = !0), n = n.queue, Ec(rs.bind(null, a, n, e), [
      e
    ]), n.getSnapshot !== t || i || Le !== null && Le.memoizedState.tag & 1) {
      if (a.flags |= 2048, Ua(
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
      ), Ce === null) throw Error(o(349));
      u || (Pt & 127) !== 0 || os(a, t, l);
    }
    return l;
  }
  function os(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = ie.updateQueue, t === null ? (t = Au(), ie.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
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
      return !bt(e, l);
    } catch {
      return !0;
    }
  }
  function ms(e) {
    var t = kl(e, 2);
    t !== null && yt(t, e, 2);
  }
  function bc(e) {
    var t = ct();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), ea) {
        rl(!0);
        try {
          l();
        } finally {
          rl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: el,
      lastRenderedState: e
    }, t;
  }
  function hs(e, t, l, a) {
    return e.baseState = l, gc(
      e,
      xe,
      typeof a == "function" ? a : el
    );
  }
  function wh(e, t, l, a, n) {
    if (Nu(e)) throw Error(o(485));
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
      z.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, ys(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function ys(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = z.T, i = {};
      z.T = i;
      try {
        var c = l(n, a), s = z.S;
        s !== null && s(i, c), vs(e, t, c);
      } catch (S) {
        Sc(e, t, S);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), z.T = u;
      }
    } else
      try {
        u = l(n, a), vs(e, t, u);
      } catch (S) {
        Sc(e, t, S);
      }
  }
  function vs(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        gs(e, t, a);
      },
      function(a) {
        return Sc(e, t, a);
      }
    ) : gs(e, t, l);
  }
  function gs(e, t, l) {
    t.status = "fulfilled", t.value = l, ps(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, ys(e, l)));
  }
  function Sc(e, t, l) {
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
    if (ve) {
      var l = Ce.formState;
      if (l !== null) {
        e: {
          var a = ie;
          if (ve) {
            if (Ue) {
              t: {
                for (var n = Ue, u = Ut; n.nodeType !== 8; ) {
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
                Ue = Ht(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            vl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = ct(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: bs,
      lastRenderedState: t
    }, l.queue = a, l = js.bind(
      null,
      ie,
      a
    ), a.dispatch = l, a = bc(!1), u = Oc.bind(
      null,
      ie,
      !1,
      a.queue
    ), a = ct(), n = {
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
    return zs(t, xe, e);
  }
  function zs(e, t, l) {
    if (t = gc(
      e,
      t,
      bs
    )[0], e = Ou(el)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Sn(t);
      } catch (i) {
        throw i === xa ? vu : i;
      }
    else a = t;
    t = Xe();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (ie.flags |= 2048, Ua(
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
    var t = Xe(), l = xe;
    if (l !== null)
      return zs(t, l, e);
    Xe(), t = t.memoizedState, l = Xe();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Ua(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = ie.updateQueue, t === null && (t = Au(), ie.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function As() {
    return Xe().memoizedState;
  }
  function xu(e, t, l, a) {
    var n = ct();
    ie.flags |= e, n.memoizedState = Ua(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Mu(e, t, l, a) {
    var n = Xe();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    xe !== null && a !== null && rc(a, xe.memoizedState.deps) ? n.memoizedState = Ua(t, u, l, a) : (ie.flags |= e, n.memoizedState = Ua(
      1 | t,
      u,
      l,
      a
    ));
  }
  function _s(e, t) {
    xu(8390656, 8, e, t);
  }
  function Ec(e, t) {
    Mu(2048, 8, e, t);
  }
  function jh(e) {
    ie.flags |= 4;
    var t = ie.updateQueue;
    if (t === null)
      t = Au(), ie.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Os(e) {
    var t = Xe().memoizedState;
    return jh({ ref: t, nextImpl: e }), function() {
      if ((Ae & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function xs(e, t) {
    return Mu(4, 2, e, t);
  }
  function Ms(e, t) {
    return Mu(4, 4, e, t);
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
    l = l != null ? l.concat([e]) : null, Mu(4, 4, Ns.bind(null, t, e), l);
  }
  function zc() {
  }
  function Ds(e, t) {
    var l = Xe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && rc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Us(e, t) {
    var l = Xe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && rc(t, a[1]))
      return a[0];
    if (a = e(), ea) {
      rl(!0);
      try {
        e();
      } finally {
        rl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Tc(e, t, l) {
    return l === void 0 || (Pt & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Rr(), ie.lanes |= e, _l |= e, l);
  }
  function Rs(e, t, l, a) {
    return bt(l, t) ? l : Na.current !== null ? (e = Tc(e, l, a), bt(e, t) || (Ve = !0), e) : (Pt & 42) === 0 || (Pt & 1073741824) !== 0 && (me & 261930) === 0 ? (Ve = !0, e.memoizedState = l) : (e = Rr(), ie.lanes |= e, _l |= e, t);
  }
  function Hs(e, t, l, a, n) {
    var u = U.p;
    U.p = u !== 0 && 8 > u ? u : 8;
    var i = z.T, c = {};
    z.T = c, Oc(e, !1, t, l);
    try {
      var s = n(), S = z.S;
      if (S !== null && S(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var _ = Hh(
          s,
          a
        );
        En(
          e,
          t,
          _,
          _t(e)
        );
      } else
        En(
          e,
          t,
          a,
          _t(e)
        );
    } catch (N) {
      En(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        _t()
      );
    } finally {
      U.p = u, i !== null && c.types !== null && (i.types = c.types), z.T = i;
    }
  }
  function Gh() {
  }
  function Ac(e, t, l, a) {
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
        lastRenderedReducer: el,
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
        lastRenderedReducer: el,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Bs(e) {
    var t = qs(e);
    t.next === null && (t = e.alternate.memoizedState), En(
      e,
      t.next.queue,
      {},
      _t()
    );
  }
  function _c() {
    return tt(Yn);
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
          var l = _t();
          e = bl(l);
          var a = Sl(t, e, l);
          a !== null && (yt(a, t, l), vn(a, t, l)), t = { cache: ec() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Qh(e, t, l) {
    var a = _t();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Nu(e) ? Gs(t, l) : (l = Li(e, t, l, a), l !== null && (yt(l, e, a), Xs(l, t, a)));
  }
  function js(e, t, l) {
    var a = _t();
    En(e, t, l, a);
  }
  function En(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Nu(e)) Gs(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var i = t.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, bt(c, i))
            return ou(e, t, n, 0), Ce === null && fu(), !1;
        } catch {
        }
      if (l = Li(e, t, n, a), l !== null)
        return yt(l, e, a), Xs(l, t, a), !0;
    }
    return !1;
  }
  function Oc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: nf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Nu(e)) {
      if (t) throw Error(o(479));
    } else
      t = Li(
        e,
        l,
        a,
        2
      ), t !== null && yt(t, e, 2);
  }
  function Nu(e) {
    var t = e.alternate;
    return e === ie || t !== null && t === ie;
  }
  function Gs(e, t) {
    Ca = zu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Xs(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, kf(e, l);
    }
  }
  var zn = {
    readContext: tt,
    use: _u,
    useCallback: Ye,
    useContext: Ye,
    useEffect: Ye,
    useImperativeHandle: Ye,
    useLayoutEffect: Ye,
    useInsertionEffect: Ye,
    useMemo: Ye,
    useReducer: Ye,
    useRef: Ye,
    useState: Ye,
    useDebugValue: Ye,
    useDeferredValue: Ye,
    useTransition: Ye,
    useSyncExternalStore: Ye,
    useId: Ye,
    useHostTransitionStatus: Ye,
    useFormState: Ye,
    useActionState: Ye,
    useOptimistic: Ye,
    useMemoCache: Ye,
    useCacheRefresh: Ye
  };
  zn.useEffectEvent = Ye;
  var Qs = {
    readContext: tt,
    use: _u,
    useCallback: function(e, t) {
      return ct().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: tt,
    useEffect: _s,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, xu(
        4194308,
        4,
        Ns.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return xu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      xu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = ct();
      t = t === void 0 ? null : t;
      var a = e();
      if (ea) {
        rl(!0);
        try {
          e();
        } finally {
          rl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ct();
      if (l !== void 0) {
        var n = l(t);
        if (ea) {
          rl(!0);
          try {
            l(t);
          } finally {
            rl(!1);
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
      var t = ct();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bc(e);
      var t = e.queue, l = js.bind(null, ie, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = ct();
      return Tc(l, e, t);
    },
    useTransition: function() {
      var e = bc(!1);
      return e = Hs.bind(
        null,
        ie,
        e.queue,
        !0,
        !1
      ), ct().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = ie, n = ct();
      if (ve) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), Ce === null)
          throw Error(o(349));
        (me & 127) !== 0 || os(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, _s(rs.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ua(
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
      var e = ct(), t = Ce.identifierPrefix;
      if (ve) {
        var l = Qt, a = Xt;
        l = (a & ~(1 << 32 - pt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Tu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = qh++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: _c,
    useFormState: Ss,
    useActionState: Ss,
    useOptimistic: function(e) {
      var t = ct();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Oc.bind(
        null,
        ie,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: vc,
    useCacheRefresh: function() {
      return ct().memoizedState = Xh.bind(
        null,
        ie
      );
    },
    useEffectEvent: function(e) {
      var t = ct(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ae & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, xc = {
    readContext: tt,
    use: _u,
    useCallback: Ds,
    useContext: tt,
    useEffect: Ec,
    useImperativeHandle: Cs,
    useInsertionEffect: xs,
    useLayoutEffect: Ms,
    useMemo: Us,
    useReducer: Ou,
    useRef: As,
    useState: function() {
      return Ou(el);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = Xe();
      return Rs(
        l,
        xe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ou(el)[0], t = Xe().memoizedState;
      return [
        typeof e == "boolean" ? e : Sn(e),
        t
      ];
    },
    useSyncExternalStore: fs,
    useId: ws,
    useHostTransitionStatus: _c,
    useFormState: Es,
    useActionState: Es,
    useOptimistic: function(e, t) {
      var l = Xe();
      return hs(l, xe, e, t);
    },
    useMemoCache: vc,
    useCacheRefresh: Ys
  };
  xc.useEffectEvent = Os;
  var Ls = {
    readContext: tt,
    use: _u,
    useCallback: Ds,
    useContext: tt,
    useEffect: Ec,
    useImperativeHandle: Cs,
    useInsertionEffect: xs,
    useLayoutEffect: Ms,
    useMemo: Us,
    useReducer: pc,
    useRef: As,
    useState: function() {
      return pc(el);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = Xe();
      return xe === null ? Tc(l, e, t) : Rs(
        l,
        xe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = pc(el)[0], t = Xe().memoizedState;
      return [
        typeof e == "boolean" ? e : Sn(e),
        t
      ];
    },
    useSyncExternalStore: fs,
    useId: ws,
    useHostTransitionStatus: _c,
    useFormState: Ts,
    useActionState: Ts,
    useOptimistic: function(e, t) {
      var l = Xe();
      return xe !== null ? hs(l, xe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: vc,
    useCacheRefresh: Ys
  };
  Ls.useEffectEvent = Os;
  function Mc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : B({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Nc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = _t(), n = bl(a);
      n.payload = t, l != null && (n.callback = l), t = Sl(e, n, a), t !== null && (yt(t, e, a), vn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = _t(), n = bl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Sl(e, n, a), t !== null && (yt(t, e, a), vn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = _t(), a = bl(l);
      a.tag = 2, t != null && (a.callback = t), t = Sl(e, a, l), t !== null && (yt(t, e, l), vn(t, e, l));
    }
  };
  function Vs(e, t, l, a, n, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, i) : t.prototype && t.prototype.isPureReactComponent ? !fn(l, a) || !fn(n, u) : !0;
  }
  function ks(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Nc.enqueueReplaceState(t, t.state, null);
  }
  function ta(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = B({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Zs(e) {
    cu(e);
  }
  function Ks(e) {
    console.error(e);
  }
  function Js(e) {
    cu(e);
  }
  function Cu(e, t) {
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
  function Cc(e, t, l) {
    return l = bl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Cu(e, t);
    }, l;
  }
  function $s(e) {
    return e = bl(e), e.tag = 3, e;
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
      Ws(t, l, a), typeof n != "function" && (Ol === null ? Ol = /* @__PURE__ */ new Set([this]) : Ol.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Lh(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && Aa(
        t,
        l,
        n,
        !0
      ), l = Et.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Rt === null ? Qu() : l.alternate === null && je === 0 && (je = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === gu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), tf(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === gu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), tf(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return tf(e, a, n), Qu(), !1;
    }
    if (ve)
      return t = Et.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Wi && (e = Error(o(422), { cause: a }), rn(Nt(e, l)))) : (a !== Wi && (t = Error(o(423), {
        cause: a
      }), rn(
        Nt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Nt(a, l), n = Cc(
        e.stateNode,
        a,
        n
      ), ic(e, n), je !== 4 && (je = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Nt(u, l), Cn === null ? Cn = [u] : Cn.push(u), je !== 4 && (je = 2), t === null) return !0;
    a = Nt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Cc(l.stateNode, a, e), ic(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ol === null || !Ol.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = $s(n), Fs(
              n,
              e,
              l,
              a
            ), ic(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Dc = Error(o(461)), Ve = !1;
  function lt(e, t, l, a) {
    t.child = e === null ? ts(t, null, l, a) : Pl(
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
    return Wl(t), a = dc(
      e,
      t,
      l,
      i,
      u,
      n
    ), c = mc(), e !== null && !Ve ? (hc(e, t, n), tl(e, t, n)) : (ve && c && Ki(t), t.flags |= 1, lt(e, t, a, n), t.child);
  }
  function Ps(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !Vi(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, er(
        e,
        t,
        u,
        a,
        n
      )) : (e = ru(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !jc(e, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : fn, l(i, a) && e.ref === t.ref)
        return tl(e, t, n);
    }
    return t.flags |= 1, e = Wt(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function er(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (fn(u, a) && e.ref === t.ref)
        if (Ve = !1, t.pendingProps = a = u, jc(e, n))
          (e.flags & 131072) !== 0 && (Ve = !0);
        else
          return t.lanes = e.lanes, tl(e, t, n);
    }
    return Uc(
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
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && yu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? ns(t, u) : fc(), us(t);
      else
        return a = t.lanes = 536870912, lr(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (yu(t, u.cachePool), ns(t, u), zl(), t.memoizedState = null) : (e !== null && yu(t, null), fc(), zl());
    return lt(e, t, n, l), t.child;
  }
  function Tn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function lr(e, t, l, a, n) {
    var u = lc();
    return u = u === null ? null : { parent: Qe._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && yu(t, null), fc(), us(t), e !== null && Aa(e, t, a, !0), t.childLanes = n, null;
  }
  function Du(e, t) {
    return t = Ru(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ar(e, t, l) {
    return Pl(t, e.child, null, l), e = Du(t, t.pendingProps), e.flags |= 2, zt(t), t.memoizedState = null, e;
  }
  function Vh(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ve) {
        if (a.mode === "hidden")
          return e = Du(t, a), t.lanes = 536870912, Tn(null, e);
        if (sc(t), (e = Ue) ? (e = yd(
          e,
          Ut
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: hl !== null ? { id: Xt, overflow: Qt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(e), l.return = t, t.child = l, et = t, Ue = null)) : e = null, e === null) throw vl(t);
        return t.lanes = 536870912, null;
      }
      return Du(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (sc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = ar(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Ve || Aa(e, t, l, !1), n = (l & e.childLanes) !== 0, Ve || n) {
        if (a = Ce, a !== null && (i = Zf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, kl(e, i), yt(a, e, i), Dc;
        Qu(), t = ar(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, Ue = Ht(i.nextSibling), et = t, ve = !0, yl = null, Ut = !1, e !== null && Lo(t, e), t = Du(t, a), t.flags |= 4096;
      return t;
    }
    return e = Wt(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Uu(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Uc(e, t, l, a, n) {
    return Wl(t), l = dc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = mc(), e !== null && !Ve ? (hc(e, t, n), tl(e, t, n)) : (ve && a && Ki(t), t.flags |= 1, lt(e, t, l, n), t.child);
  }
  function nr(e, t, l, a, n, u) {
    return Wl(t), t.updateQueue = null, l = cs(
      t,
      a,
      l,
      n
    ), is(e), a = mc(), e !== null && !Ve ? (hc(e, t, u), tl(e, t, u)) : (ve && a && Ki(t), t.flags |= 1, lt(e, t, l, u), t.child);
  }
  function ur(e, t, l, a, n) {
    if (Wl(t), t.stateNode === null) {
      var u = Sa, i = l.contextType;
      typeof i == "object" && i !== null && (u = tt(i)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Nc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, nc(t), i = l.contextType, u.context = typeof i == "object" && i !== null ? tt(i) : Sa, u.state = t.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Mc(
        t,
        l,
        i,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Nc.enqueueReplaceState(u, u.state, null), pn(t, a, u, n), gn(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, s = ta(l, c);
      u.props = s;
      var S = u.context, _ = l.contextType;
      i = Sa, typeof _ == "object" && _ !== null && (i = tt(_));
      var N = l.getDerivedStateFromProps;
      _ = typeof N == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, _ || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || S !== i) && ks(
        t,
        u,
        a,
        i
      ), pl = !1;
      var E = t.memoizedState;
      u.state = E, pn(t, a, u, n), gn(), S = t.memoizedState, c || E !== S || pl ? (typeof N == "function" && (Mc(
        t,
        l,
        N,
        a
      ), S = t.memoizedState), (s = pl || Vs(
        t,
        l,
        s,
        a,
        E,
        S,
        i
      )) ? (_ || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = S), u.props = a, u.state = S, u.context = i, a = s) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, uc(e, t), i = t.memoizedProps, _ = ta(l, i), u.props = _, N = t.pendingProps, E = u.context, S = l.contextType, s = Sa, typeof S == "object" && S !== null && (s = tt(S)), c = l.getDerivedStateFromProps, (S = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== N || E !== s) && ks(
        t,
        u,
        a,
        s
      ), pl = !1, E = t.memoizedState, u.state = E, pn(t, a, u, n), gn();
      var T = t.memoizedState;
      i !== N || E !== T || pl || e !== null && e.dependencies !== null && mu(e.dependencies) ? (typeof c == "function" && (Mc(
        t,
        l,
        c,
        a
      ), T = t.memoizedState), (_ = pl || Vs(
        t,
        l,
        _,
        a,
        E,
        T,
        s
      ) || e !== null && e.dependencies !== null && mu(e.dependencies)) ? (S || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        s
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = T), u.props = a, u.state = T, u.context = s, a = _) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && E === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Uu(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Pl(
      t,
      e.child,
      null,
      n
    ), t.child = Pl(
      t,
      null,
      l,
      n
    )) : lt(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = tl(
      e,
      t,
      n
    ), e;
  }
  function ir(e, t, l, a) {
    return Kl(), t.flags |= 256, lt(e, t, l, a), t.child;
  }
  var Rc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Hc(e) {
    return { baseLanes: e, cachePool: Wo() };
  }
  function qc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= At), e;
  }
  function cr(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? !1 : (Ge.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ve) {
        if (n ? El(t) : zl(), (e = Ue) ? (e = yd(
          e,
          Ut
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: hl !== null ? { id: Xt, overflow: Qt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(e), l.return = t, t.child = l, et = t, Ue = null)) : e = null, e === null) throw vl(t);
        return pf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (zl(), n = t.mode, c = Ru(
        { mode: "hidden", children: c },
        n
      ), a = Zl(
        a,
        n,
        l,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Hc(l), a.childLanes = qc(
        e,
        i,
        l
      ), t.memoizedState = Rc, Tn(null, a)) : (El(t), Bc(t, c));
    }
    var s = e.memoizedState;
    if (s !== null && (c = s.dehydrated, c !== null)) {
      if (u)
        t.flags & 256 ? (El(t), t.flags &= -257, t = wc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (zl(), t.child = e.child, t.flags |= 128, t = null) : (zl(), c = a.fallback, n = t.mode, a = Ru(
          { mode: "visible", children: a.children },
          n
        ), c = Zl(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = t, c.return = t, a.sibling = c, t.child = a, Pl(
          t,
          e.child,
          null,
          l
        ), a = t.child, a.memoizedState = Hc(l), a.childLanes = qc(
          e,
          i,
          l
        ), t.memoizedState = Rc, t = Tn(null, a));
      else if (El(t), pf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var S = i.dgst;
        i = S, a = Error(o(419)), a.stack = "", a.digest = i, rn({ value: a, source: null, stack: null }), t = wc(
          e,
          t,
          l
        );
      } else if (Ve || Aa(e, t, l, !1), i = (l & e.childLanes) !== 0, Ve || i) {
        if (i = Ce, i !== null && (a = Zf(i, l), a !== 0 && a !== s.retryLane))
          throw s.retryLane = a, kl(e, a), yt(i, e, a), Dc;
        gf(c) || Qu(), t = wc(
          e,
          t,
          l
        );
      } else
        gf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = s.treeContext, Ue = Ht(
          c.nextSibling
        ), et = t, ve = !0, yl = null, Ut = !1, e !== null && Lo(t, e), t = Bc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (zl(), c = a.fallback, n = t.mode, s = e.child, S = s.sibling, a = Wt(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 65011712, S !== null ? c = Wt(
      S,
      c
    ) : (c = Zl(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = t, a.return = t, a.sibling = c, t.child = a, Tn(null, a), a = t.child, c = e.child.memoizedState, c === null ? c = Hc(l) : (n = c.cachePool, n !== null ? (s = Qe._currentValue, n = n.parent !== s ? { parent: s, pool: s } : n) : n = Wo(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = qc(
      e,
      i,
      l
    ), t.memoizedState = Rc, Tn(e.child, a)) : (El(t), l = e.child, e = l.sibling, l = Wt(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Bc(e, t) {
    return t = Ru(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ru(e, t) {
    return e = St(22, e, null, t), e.lanes = 0, e;
  }
  function wc(e, t, l) {
    return Pl(t, e.child, null, l), e = Bc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function fr(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ii(e.return, t, l);
  }
  function Yc(e, t, l, a, n, u) {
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
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, H(Ge, i), lt(e, t, a, l), a = ve ? sn : 0, !c && e !== null && (e.flags & 128) !== 0)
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
          e = l.alternate, e !== null && Eu(e) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Yc(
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
          if (e = n.alternate, e !== null && Eu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Yc(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Yc(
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
  function tl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), _l |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Aa(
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
      for (e = t.child, l = Wt(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Wt(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && mu(e)));
  }
  function kh(e, t, l) {
    switch (t.tag) {
      case 3:
        Q(t, t.stateNode.containerInfo), gl(t, Qe, e.memoizedState.cache), Kl();
        break;
      case 27:
      case 5:
        He(t);
        break;
      case 4:
        Q(t, t.stateNode.containerInfo);
        break;
      case 10:
        gl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, sc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (El(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? cr(e, t, l) : (El(t), e = tl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        El(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (a = (l & t.childLanes) !== 0, a || (Aa(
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
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), H(Ge, Ge.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, tr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        gl(t, Qe, e.memoizedState.cache);
    }
    return tl(e, t, l);
  }
  function sr(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ve = !0;
      else {
        if (!jc(e, l) && (t.flags & 128) === 0)
          return Ve = !1, kh(
            e,
            t,
            l
          );
        Ve = (e.flags & 131072) !== 0;
      }
    else
      Ve = !1, ve && (t.flags & 1048576) !== 0 && Qo(t, sn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Fl(t.elementType), t.type = e, typeof e == "function")
            Vi(e) ? (a = ta(e, a), t.tag = 1, t = ur(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Uc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === X) {
                t.tag = 11, t = Is(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === K) {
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
            throw t = nt(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Uc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = ta(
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
          if (Q(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, uc(e, t), pn(t, a, null, l);
          var i = t.memoizedState;
          if (a = i.cache, gl(t, Qe, a), a !== u.cache && Pi(
            t,
            [Qe],
            l,
            !0
          ), gn(), a = i.element, u.isDehydrated)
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
              ), rn(n), t = ir(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ue = Ht(e.firstChild), et = t, ve = !0, yl = null, Ut = !0, l = ts(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Kl(), a === n) {
              t = tl(
                e,
                t,
                l
              );
              break e;
            }
            lt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Uu(e, t), e === null ? (l = Ed(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ve || (l = t.type, e = t.pendingProps, a = Wu(
          ue.current
        ).createElement(l), a[Pe] = t, a[ot] = e, at(a, l, e), $e(a), t.stateNode = a) : t.memoizedState = Ed(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return He(t), e === null && ve && (a = t.stateNode = pd(
          t.type,
          t.pendingProps,
          ue.current
        ), et = t, Ut = !0, n = Ue, Cl(t.type) ? (bf = n, Ue = Ht(a.firstChild)) : Ue = n), lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), Uu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ve && ((n = a = Ue) && (a = Ey(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, et = t, Ue = Ht(a.firstChild), Ut = !1, n = !0) : n = !1), n || vl(t)), He(t), n = t.type, u = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = u.children, hf(n, u) ? a = null : i !== null && hf(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = dc(
          e,
          t,
          Bh,
          null,
          null,
          l
        ), Yn._currentValue = n), Uu(e, t), lt(e, t, a, l), t.child;
      case 6:
        return e === null && ve && ((e = l = Ue) && (l = zy(
          l,
          t.pendingProps,
          Ut
        ), l !== null ? (t.stateNode = l, et = t, Ue = null, e = !0) : e = !1), e || vl(t)), null;
      case 13:
        return cr(e, t, l);
      case 4:
        return Q(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Pl(
          t,
          null,
          a,
          l
        ) : lt(e, t, a, l), t.child;
      case 11:
        return Is(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return lt(
          e,
          t,
          t.pendingProps,
          l
        ), t.child;
      case 8:
        return lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return lt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return a = t.pendingProps, gl(t, t.type, a.value), lt(e, t, a.children, l), t.child;
      case 9:
        return n = t.type._context, a = t.pendingProps.children, Wl(t), n = tt(n), a = a(n), t.flags |= 1, lt(e, t, a, l), t.child;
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
        return Wl(t), a = tt(Qe), e === null ? (n = lc(), n === null && (n = Ce, u = ec(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, nc(t), gl(t, Qe, n)) : ((e.lanes & l) !== 0 && (uc(e, t), pn(t, null, null, l), gn()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), gl(t, Qe, a)) : (a = u.cache, gl(t, Qe, a), a !== n.cache && Pi(
          t,
          [Qe],
          l,
          !0
        ))), lt(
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
  function ll(e) {
    e.flags |= 4;
  }
  function Gc(e, t, l, a, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (wr()) e.flags |= 8192;
        else
          throw Il = gu, ac;
    } else e.flags &= -16777217;
  }
  function rr(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Od(t))
      if (wr()) e.flags |= 8192;
      else
        throw Il = gu, ac;
  }
  function Hu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Lf() : 536870912, e.lanes |= t, Ba |= t);
  }
  function An(e, t) {
    if (!ve)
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
  function Re(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Zh(e, t, l) {
    var a = t.pendingProps;
    switch (Ji(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Re(t), null;
      case 1:
        return Re(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), It(Qe), P(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Ta(t) ? ll(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, $i())), Re(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (ll(t), u !== null ? (Re(t), rr(t, u)) : (Re(t), Gc(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (ll(t), Re(t), rr(t, u)) : (Re(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && ll(t), Re(t), Gc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (We(t), l = ue.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ll(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Re(t), null;
          }
          e = w.current, Ta(t) ? Vo(t) : (e = pd(n, a, l), t.stateNode = e, ll(t));
        }
        return Re(t), null;
      case 5:
        if (We(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ll(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Re(t), null;
          }
          if (u = w.current, Ta(t))
            Vo(t);
          else {
            var i = Wu(
              ue.current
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
            u[Pe] = t, u[ot] = a;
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
            e: switch (at(u, n, a), n) {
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
            a && ll(t);
          }
        }
        return Re(t), Gc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && ll(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ue.current, Ta(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = et, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[Pe] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || cd(e.nodeValue, l)), e || vl(t, !0);
          } else
            e = Wu(e).createTextNode(
              a
            ), e[Pe] = t, t.stateNode = e;
        }
        return Re(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ta(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[Pe] = t;
            } else
              Kl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Re(t), e = !1;
          } else
            l = $i(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Re(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Ta(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[Pe] = t;
            } else
              Kl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Re(t), n = !1;
          } else
            n = $i(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
        }
        return zt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Hu(t, t.updateQueue), Re(t), null);
      case 4:
        return P(), e === null && of(t.stateNode.containerInfo), Re(t), null;
      case 10:
        return It(t.type), Re(t), null;
      case 19:
        if (M(Ge), a = t.memoizedState, a === null) return Re(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) An(a, !1);
          else {
            if (je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Eu(e), u !== null) {
                  for (t.flags |= 128, An(a, !1), e = u.updateQueue, t.updateQueue = e, Hu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    jo(l, e), l = l.sibling;
                  return H(
                    Ge,
                    Ge.current & 1 | 2
                  ), ve && $t(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && vt() > ju && (t.flags |= 128, n = !0, An(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Eu(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Hu(t, e), An(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !ve)
                return Re(t), null;
            } else
              2 * vt() - a.renderingStartTime > ju && l !== 536870912 && (t.flags |= 128, n = !0, An(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = vt(), e.sibling = null, l = Ge.current, H(
          Ge,
          n ? l & 1 | 2 : l & 1
        ), ve && $t(t, a.treeForkCount), e) : (Re(t), null);
      case 22:
      case 23:
        return zt(t), oc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Re(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Re(t), l = t.updateQueue, l !== null && Hu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && M($l), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), It(Qe), Re(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Kh(e, t) {
    switch (Ji(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return It(Qe), P(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return We(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (zt(t), t.alternate === null)
            throw Error(o(340));
          Kl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (zt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Kl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return M(Ge), null;
      case 4:
        return P(), null;
      case 10:
        return It(t.type), null;
      case 22:
      case 23:
        return zt(t), oc(), e !== null && M($l), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return It(Qe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dr(e, t) {
    switch (Ji(t), t.tag) {
      case 3:
        It(Qe), P();
        break;
      case 26:
      case 27:
      case 5:
        We(t);
        break;
      case 4:
        P();
        break;
      case 31:
        t.memoizedState !== null && zt(t);
        break;
      case 13:
        zt(t);
        break;
      case 19:
        M(Ge);
        break;
      case 10:
        It(t.type);
        break;
      case 22:
      case 23:
        zt(t), oc(), e !== null && M($l);
        break;
      case 24:
        It(Qe);
    }
  }
  function _n(e, t) {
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
      Oe(t, t.return, c);
    }
  }
  function Tl(e, t, l) {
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
              var s = l, S = c;
              try {
                S();
              } catch (_) {
                Oe(
                  n,
                  s,
                  _
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      Oe(t, t.return, _);
    }
  }
  function mr(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        as(t, l);
      } catch (a) {
        Oe(e, e.return, a);
      }
    }
  }
  function hr(e, t, l) {
    l.props = ta(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  function On(e, t) {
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
      Oe(e, t, n);
    }
  }
  function Lt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Oe(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Oe(e, t, n);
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
      Oe(e, e.return, n);
    }
  }
  function Xc(e, t, l) {
    try {
      var a = e.stateNode;
      yy(a, e.type, l, t), a[ot] = t;
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function vr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Cl(e.type) || e.tag === 4;
  }
  function Qc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || vr(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Cl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Lc(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Kt));
    else if (a !== 4 && (a === 27 && Cl(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (Lc(e, t, l), e = e.sibling; e !== null; )
        Lc(e, t, l), e = e.sibling;
  }
  function qu(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (a !== 4 && (a === 27 && Cl(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (qu(e, t, l), e = e.sibling; e !== null; )
        qu(e, t, l), e = e.sibling;
  }
  function gr(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      at(t, a, l), t[Pe] = e, t[ot] = l;
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  var al = !1, ke = !1, Vc = !1, pr = typeof WeakSet == "function" ? WeakSet : Set, Fe = null;
  function Jh(e, t) {
    if (e = e.containerInfo, df = li, e = Co(e), wi(e)) {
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
            var i = 0, c = -1, s = -1, S = 0, _ = 0, N = e, E = null;
            t: for (; ; ) {
              for (var T; N !== l || n !== 0 && N.nodeType !== 3 || (c = i + n), N !== u || a !== 0 && N.nodeType !== 3 || (s = i + a), N.nodeType === 3 && (i += N.nodeValue.length), (T = N.firstChild) !== null; )
                E = N, N = T;
              for (; ; ) {
                if (N === e) break t;
                if (E === l && ++S === n && (c = i), E === u && ++_ === a && (s = i), (T = N.nextSibling) !== null) break;
                N = E, E = N.parentNode;
              }
              N = T;
            }
            l = c === -1 || s === -1 ? null : { start: c, end: s };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (mf = { focusedElem: e, selectionRange: l }, li = !1, Fe = t; Fe !== null; )
      if (t = Fe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, Fe = e;
      else
        for (; Fe !== null; ) {
          switch (t = Fe, u = t.alternate, e = t.flags, t.tag) {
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
                  var L = ta(
                    l.type,
                    n
                  );
                  e = a.getSnapshotBeforeUpdate(
                    L,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ee) {
                  Oe(
                    l,
                    l.return,
                    ee
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9)
                  vf(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      vf(e);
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
            e.return = t.return, Fe = e;
            break;
          }
          Fe = t.return;
        }
  }
  function br(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ul(e, l), a & 4 && _n(5, l);
        break;
      case 1:
        if (ul(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (i) {
              Oe(l, l.return, i);
            }
          else {
            var n = ta(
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
              Oe(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && mr(l), a & 512 && On(l, l.return);
        break;
      case 3:
        if (ul(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            Oe(l, l.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && gr(l);
      case 26:
      case 5:
        ul(e, l), t === null && a & 4 && yr(l), a & 512 && On(l, l.return);
        break;
      case 12:
        ul(e, l);
        break;
      case 31:
        ul(e, l), a & 4 && zr(e, l);
        break;
      case 13:
        ul(e, l), a & 4 && Tr(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = ay.bind(
          null,
          l
        ), Ty(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || al, !a) {
          t = t !== null && t.memoizedState !== null || ke, n = al;
          var u = ke;
          al = a, (ke = t) && !u ? il(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : ul(e, l), al = n, ke = u;
        }
        break;
      case 30:
        break;
      default:
        ul(e, l);
    }
  }
  function Sr(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Sr(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Si(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var qe = null, rt = !1;
  function nl(e, t, l) {
    for (l = l.child; l !== null; )
      Er(e, t, l), l = l.sibling;
  }
  function Er(e, t, l) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(Wa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        ke || Lt(l, t), nl(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        ke || Lt(l, t);
        var a = qe, n = rt;
        Cl(l.type) && (qe = l.stateNode, rt = !1), nl(
          e,
          t,
          l
        ), qn(l.stateNode), qe = a, rt = n;
        break;
      case 5:
        ke || Lt(l, t);
      case 6:
        if (a = qe, n = rt, qe = null, nl(
          e,
          t,
          l
        ), qe = a, rt = n, qe !== null)
          if (rt)
            try {
              (qe.nodeType === 9 ? qe.body : qe.nodeName === "HTML" ? qe.ownerDocument.body : qe).removeChild(l.stateNode);
            } catch (u) {
              Oe(
                l,
                t,
                u
              );
            }
          else
            try {
              qe.removeChild(l.stateNode);
            } catch (u) {
              Oe(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        qe !== null && (rt ? (e = qe, md(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Va(e)) : md(qe, l.stateNode));
        break;
      case 4:
        a = qe, n = rt, qe = l.stateNode.containerInfo, rt = !0, nl(
          e,
          t,
          l
        ), qe = a, rt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Tl(2, l, t), ke || Tl(4, l, t), nl(
          e,
          t,
          l
        );
        break;
      case 1:
        ke || (Lt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && hr(
          l,
          t,
          a
        )), nl(
          e,
          t,
          l
        );
        break;
      case 21:
        nl(
          e,
          t,
          l
        );
        break;
      case 22:
        ke = (a = ke) || l.memoizedState !== null, nl(
          e,
          t,
          l
        ), ke = a;
        break;
      default:
        nl(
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
        Va(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
    }
  }
  function Tr(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Va(e);
      } catch (l) {
        Oe(t, t.return, l);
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
  function Bu(e, t) {
    var l = Wh(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = ny.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function dt(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = e, i = t, c = i;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Cl(c.type)) {
                qe = c.stateNode, rt = !1;
                break e;
              }
              break;
            case 5:
              qe = c.stateNode, rt = !1;
              break e;
            case 3:
            case 4:
              qe = c.stateNode.containerInfo, rt = !0;
              break e;
          }
          c = c.return;
        }
        if (qe === null) throw Error(o(160));
        Er(u, i, n), qe = null, rt = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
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
        dt(t, e), mt(e), a & 4 && (Tl(3, e, e.return), _n(3, e), Tl(5, e, e.return));
        break;
      case 1:
        dt(t, e), mt(e), a & 512 && (ke || l === null || Lt(l, l.return)), a & 64 && al && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = wt;
        if (dt(t, e), mt(e), a & 512 && (ke || l === null || Lt(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, l = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[Ia] || u[Pe] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), at(u, a, l), u[Pe] = e, $e(u), a = u;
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
                      u = n.createElement(a), at(u, a, l), n.head.appendChild(u);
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
                      u = n.createElement(a), at(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[Pe] = e, $e(u), a = u;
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
            )) : a === null && e.stateNode !== null && Xc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        dt(t, e), mt(e), a & 512 && (ke || l === null || Lt(l, l.return)), l !== null && a & 4 && Xc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (dt(t, e), mt(e), a & 512 && (ke || l === null || Lt(l, l.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            ma(n, "");
          } catch (L) {
            Oe(e, e.return, L);
          }
        }
        a & 4 && e.stateNode != null && (n = e.memoizedProps, Xc(
          e,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Vc = !0);
        break;
      case 6:
        if (dt(t, e), mt(e), a & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          a = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = a;
          } catch (L) {
            Oe(e, e.return, L);
          }
        }
        break;
      case 3:
        if (Iu = null, n = wt, wt = $u(t.containerInfo), dt(t, e), wt = n, mt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Va(t.containerInfo);
          } catch (L) {
            Oe(e, e.return, L);
          }
        Vc && (Vc = !1, _r(e));
        break;
      case 4:
        a = wt, wt = $u(
          e.stateNode.containerInfo
        ), dt(t, e), mt(e), wt = a;
        break;
      case 12:
        dt(t, e), mt(e);
        break;
      case 31:
        dt(t, e), mt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Bu(e, a)));
        break;
      case 13:
        dt(t, e), mt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Yu = vt()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Bu(e, a)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var s = l !== null && l.memoizedState !== null, S = al, _ = ke;
        if (al = S || n, ke = _ || s, dt(t, e), ke = _, al = S, mt(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (l === null || s || al || ke || la(e)), l = null, t = e; ; ) {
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
                } catch (L) {
                  Oe(s, s.return, L);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                s = t;
                try {
                  s.stateNode.nodeValue = n ? "" : s.memoizedProps;
                } catch (L) {
                  Oe(s, s.return, L);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                s = t;
                try {
                  var T = s.stateNode;
                  n ? hd(T, !0) : hd(s.stateNode, !1);
                } catch (L) {
                  Oe(s, s.return, L);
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
        a & 4 && (a = e.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Bu(e, l))));
        break;
      case 19:
        dt(t, e), mt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Bu(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        dt(t, e), mt(e);
    }
  }
  function mt(e) {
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
            var n = l.stateNode, u = Qc(e);
            qu(e, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (ma(i, ""), l.flags &= -33);
            var c = Qc(e);
            qu(e, c, i);
            break;
          case 3:
          case 4:
            var s = l.stateNode.containerInfo, S = Qc(e);
            Lc(
              e,
              S,
              s
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (_) {
        Oe(e, e.return, _);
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
  function ul(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        br(e, t.alternate, t), t = t.sibling;
  }
  function la(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Tl(4, t, t.return), la(t);
          break;
        case 1:
          Lt(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && hr(
            t,
            t.return,
            l
          ), la(t);
          break;
        case 27:
          qn(t.stateNode);
        case 26:
        case 5:
          Lt(t, t.return), la(t);
          break;
        case 22:
          t.memoizedState === null && la(t);
          break;
        case 30:
          la(t);
          break;
        default:
          la(t);
      }
      e = e.sibling;
    }
  }
  function il(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          il(
            n,
            u,
            l
          ), _n(4, u);
          break;
        case 1:
          if (il(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (S) {
              Oe(a, a.return, S);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var s = n.shared.hiddenCallbacks;
              if (s !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < s.length; n++)
                  ls(s[n], c);
            } catch (S) {
              Oe(a, a.return, S);
            }
          }
          l && i & 64 && mr(u), On(u, u.return);
          break;
        case 27:
          gr(u);
        case 26:
        case 5:
          il(
            n,
            u,
            l
          ), l && a === null && i & 4 && yr(u), On(u, u.return);
          break;
        case 12:
          il(
            n,
            u,
            l
          );
          break;
        case 31:
          il(
            n,
            u,
            l
          ), l && i & 4 && zr(n, u);
          break;
        case 13:
          il(
            n,
            u,
            l
          ), l && i & 4 && Tr(n, u);
          break;
        case 22:
          u.memoizedState === null && il(
            n,
            u,
            l
          ), On(u, u.return);
          break;
        case 30:
          break;
        default:
          il(
            n,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function kc(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && dn(l));
  }
  function Zc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && dn(e));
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
        ), n & 2048 && _n(9, t);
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
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && dn(e)));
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
            Oe(t, t.return, s);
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
        ) : xn(e, t) : u._visibility & 2 ? Yt(
          e,
          t,
          l,
          a
        ) : (u._visibility |= 2, Ra(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && kc(i, t);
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
  function Ra(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, i = t, c = l, s = a, S = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ra(
            u,
            i,
            c,
            s,
            n
          ), _n(8, i);
          break;
        case 23:
          break;
        case 22:
          var _ = i.stateNode;
          i.memoizedState !== null ? _._visibility & 2 ? Ra(
            u,
            i,
            c,
            s,
            n
          ) : xn(
            u,
            i
          ) : (_._visibility |= 2, Ra(
            u,
            i,
            c,
            s,
            n
          )), n && S & 2048 && kc(
            i.alternate,
            i
          );
          break;
        case 24:
          Ra(
            u,
            i,
            c,
            s,
            n
          ), n && S & 2048 && Zc(i.alternate, i);
          break;
        default:
          Ra(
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
  function xn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            xn(l, a), n & 2048 && kc(
              a.alternate,
              a
            );
            break;
          case 24:
            xn(l, a), n & 2048 && Zc(a.alternate, a);
            break;
          default:
            xn(l, a);
        }
        t = t.sibling;
      }
  }
  var Mn = 8192;
  function Ha(e, t, l) {
    if (e.subtreeFlags & Mn)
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
        Ha(
          e,
          t,
          l
        ), e.flags & Mn && e.memoizedState !== null && qy(
          l,
          wt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Ha(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var a = wt;
        wt = $u(e.stateNode.containerInfo), Ha(
          e,
          t,
          l
        ), wt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Mn, Mn = 16777216, Ha(
          e,
          t,
          l
        ), Mn = a) : Ha(
          e,
          t,
          l
        ));
        break;
      default:
        Ha(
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
  function Nn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Fe = a, Cr(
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
        Nn(e), e.flags & 2048 && Tl(9, e, e.return);
        break;
      case 3:
        Nn(e);
        break;
      case 12:
        Nn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, wu(e)) : Nn(e);
        break;
      default:
        Nn(e);
    }
  }
  function wu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Fe = a, Cr(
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
          Tl(8, t, t.return), wu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, wu(t));
          break;
        default:
          wu(t);
      }
      e = e.sibling;
    }
  }
  function Cr(e, t) {
    for (; Fe !== null; ) {
      var l = Fe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Tl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          dn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Fe = a;
      else
        e: for (l = e; Fe !== null; ) {
          a = Fe;
          var n = a.sibling, u = a.return;
          if (Sr(a), a === l) {
            Fe = null;
            break e;
          }
          if (n !== null) {
            n.return = u, Fe = n;
            break e;
          }
          Fe = u;
        }
    }
  }
  var $h = {
    getCacheForType: function(e) {
      var t = tt(Qe), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return tt(Qe).controller.signal;
    }
  }, Fh = typeof WeakMap == "function" ? WeakMap : Map, Ae = 0, Ce = null, re = null, me = 0, _e = 0, Tt = null, Al = !1, qa = !1, Kc = !1, cl = 0, je = 0, _l = 0, aa = 0, Jc = 0, At = 0, Ba = 0, Cn = null, ht = null, Wc = !1, Yu = 0, Dr = 0, ju = 1 / 0, Gu = null, Ol = null, Ze = 0, xl = null, wa = null, fl = 0, $c = 0, Fc = null, Ur = null, Dn = 0, Ic = null;
  function _t() {
    return (Ae & 2) !== 0 && me !== 0 ? me & -me : z.T !== null ? nf() : Kf();
  }
  function Rr() {
    if (At === 0)
      if ((me & 536870912) === 0 || ve) {
        var e = Jn;
        Jn <<= 1, (Jn & 3932160) === 0 && (Jn = 262144), At = e;
      } else At = 536870912;
    return e = Et.current, e !== null && (e.flags |= 32), At;
  }
  function yt(e, t, l) {
    (e === Ce && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null) && (Ya(e, 0), Ml(
      e,
      me,
      At,
      !1
    )), Fa(e, l), ((Ae & 2) === 0 || e !== Ce) && (e === Ce && ((Ae & 2) === 0 && (aa |= l), je === 4 && Ml(
      e,
      me,
      At,
      !1
    )), Vt(e));
  }
  function Hr(e, t, l) {
    if ((Ae & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || $a(e, t), n = a ? ey(e, t) : ef(e, t, !0), u = a;
    do {
      if (n === 0) {
        qa && !a && Ml(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !Ih(l)) {
          n = ef(e, t, !1), u = !1;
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
              n = Cn;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ya(c, i).flags |= 256), i = ef(
                c,
                i,
                !1
              ), i !== 2) {
                if (Kc && !s) {
                  c.errorRecoveryDisabledLanes |= u, aa |= u, n = 4;
                  break e;
                }
                u = ht, ht = n, u !== null && (ht === null ? ht = u : ht.push.apply(
                  ht,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ya(e, 0), Ml(e, t, 0, !0);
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
              Ml(
                a,
                t,
                At,
                !Al
              );
              break e;
            case 2:
              ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Yu + 300 - vt(), 10 < n)) {
            if (Ml(
              a,
              t,
              At,
              !Al
            ), $n(a, 0, !0) !== 0) break e;
            fl = t, a.timeoutHandle = rd(
              qr.bind(
                null,
                a,
                l,
                ht,
                Gu,
                Wc,
                t,
                At,
                aa,
                Ba,
                Al,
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
            ht,
            Gu,
            Wc,
            t,
            At,
            aa,
            Ba,
            Al,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Vt(e);
  }
  function qr(e, t, l, a, n, u, i, c, s, S, _, N, E, T) {
    if (e.timeoutHandle = -1, N = t.subtreeFlags, N & 8192 || (N & 16785408) === 16785408) {
      N = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Kt
      }, xr(
        t,
        u,
        N
      );
      var L = (u & 62914560) === u ? Yu - vt() : (u & 4194048) === u ? Dr - vt() : 0;
      if (L = By(
        N,
        L
      ), L !== null) {
        fl = u, e.cancelPendingCommit = L(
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
            _,
            N,
            null,
            E,
            T
          )
        ), Ml(e, u, i, !S);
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
            if (!bt(u(), n)) return !1;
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
  function Ml(e, t, l, a) {
    t &= ~Jc, t &= ~aa, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - pt(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Vf(e, l, t);
  }
  function Xu() {
    return (Ae & 6) === 0 ? (Un(0), !1) : !0;
  }
  function Pc() {
    if (re !== null) {
      if (_e === 0)
        var e = re.return;
      else
        e = re, Ft = Jl = null, yc(e), Ma = null, hn = 0, e = re;
      for (; e !== null; )
        dr(e.alternate, e), e = e.return;
      re = null;
    }
  }
  function Ya(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, py(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), fl = 0, Pc(), Ce = e, re = l = Wt(e.current, null), me = t, _e = 0, Tt = null, Al = !1, qa = $a(e, t), Kc = !1, Ba = At = Jc = aa = _l = je = 0, ht = Cn = null, Wc = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - pt(a), u = 1 << n;
        t |= e[n], a &= ~u;
      }
    return cl = t, fu(), l;
  }
  function Br(e, t) {
    ie = null, z.H = zn, t === xa || t === vu ? (t = Io(), _e = 3) : t === ac ? (t = Io(), _e = 4) : _e = t === Dc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Tt = t, re === null && (je = 1, Cu(
      e,
      Nt(t, e.current)
    ));
  }
  function wr() {
    var e = Et.current;
    return e === null ? !0 : (me & 4194048) === me ? Rt === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === Rt : !1;
  }
  function Yr() {
    var e = z.H;
    return z.H = zn, e === null ? zn : e;
  }
  function jr() {
    var e = z.A;
    return z.A = $h, e;
  }
  function Qu() {
    je = 4, Al || (me & 4194048) !== me && Et.current !== null || (qa = !0), (_l & 134217727) === 0 && (aa & 134217727) === 0 || Ce === null || Ml(
      Ce,
      me,
      At,
      !1
    );
  }
  function ef(e, t, l) {
    var a = Ae;
    Ae |= 2;
    var n = Yr(), u = jr();
    (Ce !== e || me !== t) && (Gu = null, Ya(e, t)), t = !1;
    var i = je;
    e: do
      try {
        if (_e !== 0 && re !== null) {
          var c = re, s = Tt;
          switch (_e) {
            case 8:
              Pc(), i = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Et.current === null && (t = !0);
              var S = _e;
              if (_e = 0, Tt = null, ja(e, c, s, S), l && qa) {
                i = 0;
                break e;
              }
              break;
            default:
              S = _e, _e = 0, Tt = null, ja(e, c, s, S);
          }
        }
        Ph(), i = je;
        break;
      } catch (_) {
        Br(e, _);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Ft = Jl = null, Ae = a, z.H = n, z.A = u, re === null && (Ce = null, me = 0, fu()), i;
  }
  function Ph() {
    for (; re !== null; ) Gr(re);
  }
  function ey(e, t) {
    var l = Ae;
    Ae |= 2;
    var a = Yr(), n = jr();
    Ce !== e || me !== t ? (Gu = null, ju = vt() + 500, Ya(e, t)) : qa = $a(
      e,
      t
    );
    e: do
      try {
        if (_e !== 0 && re !== null) {
          t = re;
          var u = Tt;
          t: switch (_e) {
            case 1:
              _e = 0, Tt = null, ja(e, t, u, 1);
              break;
            case 2:
            case 9:
              if ($o(u)) {
                _e = 0, Tt = null, Xr(t);
                break;
              }
              t = function() {
                _e !== 2 && _e !== 9 || Ce !== e || (_e = 7), Vt(e);
              }, u.then(t, t);
              break e;
            case 3:
              _e = 7;
              break e;
            case 4:
              _e = 5;
              break e;
            case 7:
              $o(u) ? (_e = 0, Tt = null, Xr(t)) : (_e = 0, Tt = null, ja(e, t, u, 7));
              break;
            case 5:
              var i = null;
              switch (re.tag) {
                case 26:
                  i = re.memoizedState;
                case 5:
                case 27:
                  var c = re;
                  if (i ? Od(i) : c.stateNode.complete) {
                    _e = 0, Tt = null;
                    var s = c.sibling;
                    if (s !== null) re = s;
                    else {
                      var S = c.return;
                      S !== null ? (re = S, Lu(S)) : re = null;
                    }
                    break t;
                  }
              }
              _e = 0, Tt = null, ja(e, t, u, 5);
              break;
            case 6:
              _e = 0, Tt = null, ja(e, t, u, 6);
              break;
            case 8:
              Pc(), je = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        ty();
        break;
      } catch (_) {
        Br(e, _);
      }
    while (!0);
    return Ft = Jl = null, z.H = a, z.A = n, Ae = l, re !== null ? 0 : (Ce = null, me = 0, fu(), je);
  }
  function ty() {
    for (; re !== null && !Am(); )
      Gr(re);
  }
  function Gr(e) {
    var t = sr(e.alternate, e, cl);
    e.memoizedProps = e.pendingProps, t === null ? Lu(e) : re = t;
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
          me
        );
        break;
      case 11:
        t = nr(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          me
        );
        break;
      case 5:
        yc(t);
      default:
        dr(l, t), t = re = jo(t, cl), t = sr(l, t, cl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Lu(e) : re = t;
  }
  function ja(e, t, l, a) {
    Ft = Jl = null, yc(t), Ma = null, hn = 0;
    var n = t.return;
    try {
      if (Lh(
        e,
        n,
        t,
        l,
        me
      )) {
        je = 1, Cu(
          e,
          Nt(l, e.current)
        ), re = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw re = n, u;
      je = 1, Cu(
        e,
        Nt(l, e.current)
      ), re = null;
      return;
    }
    t.flags & 32768 ? (ve || a === 1 ? e = !0 : qa || (me & 536870912) !== 0 ? e = !1 : (Al = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Et.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Qr(t, e)) : Lu(t);
  }
  function Lu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Qr(
          t,
          Al
        );
        return;
      }
      e = t.return;
      var l = Zh(
        t.alternate,
        t,
        cl
      );
      if (l !== null) {
        re = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        re = t;
        return;
      }
      re = t = e;
    } while (t !== null);
    je === 0 && (je = 5);
  }
  function Qr(e, t) {
    do {
      var l = Kh(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, re = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        re = e;
        return;
      }
      re = e = l;
    } while (e !== null);
    je = 6, re = null;
  }
  function Lr(e, t, l, a, n, u, i, c, s) {
    e.cancelPendingCommit = null;
    do
      Vu();
    while (Ze !== 0);
    if ((Ae & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= Qi, Hm(
        e,
        l,
        u,
        i,
        c,
        s
      ), e === Ce && (re = Ce = null, me = 0), wa = t, xl = e, fl = l, $c = u, Fc = n, Ur = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, uy(Zn, function() {
        return Jr(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null, n = U.p, U.p = 2, i = Ae, Ae |= 4;
        try {
          Jh(e, t, l);
        } finally {
          Ae = i, U.p = n, z.T = a;
        }
      }
      Ze = 1, Vr(), kr(), Zr();
    }
  }
  function Vr() {
    if (Ze === 1) {
      Ze = 0;
      var e = xl, t = wa, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null;
        var a = U.p;
        U.p = 2;
        var n = Ae;
        Ae |= 4;
        try {
          Ar(t, e);
          var u = mf, i = Co(e.containerInfo), c = u.focusedElem, s = u.selectionRange;
          if (i !== c && c && c.ownerDocument && No(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && wi(c)) {
              var S = s.start, _ = s.end;
              if (_ === void 0 && (_ = S), "selectionStart" in c)
                c.selectionStart = S, c.selectionEnd = Math.min(
                  _,
                  c.value.length
                );
              else {
                var N = c.ownerDocument || document, E = N && N.defaultView || window;
                if (E.getSelection) {
                  var T = E.getSelection(), L = c.textContent.length, ee = Math.min(s.start, L), Ne = s.end === void 0 ? ee : Math.min(s.end, L);
                  !T.extend && ee > Ne && (i = Ne, Ne = ee, ee = i);
                  var v = Mo(
                    c,
                    ee
                  ), d = Mo(
                    c,
                    Ne
                  );
                  if (v && d && (T.rangeCount !== 1 || T.anchorNode !== v.node || T.anchorOffset !== v.offset || T.focusNode !== d.node || T.focusOffset !== d.offset)) {
                    var b = N.createRange();
                    b.setStart(v.node, v.offset), T.removeAllRanges(), ee > Ne ? (T.addRange(b), T.extend(d.node, d.offset)) : (b.setEnd(d.node, d.offset), T.addRange(b));
                  }
                }
              }
            }
            for (N = [], T = c; T = T.parentNode; )
              T.nodeType === 1 && N.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < N.length; c++) {
              var x = N[c];
              x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
            }
          }
          li = !!df, mf = df = null;
        } finally {
          Ae = n, U.p = a, z.T = l;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function kr() {
    if (Ze === 2) {
      Ze = 0;
      var e = xl, t = wa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = z.T, z.T = null;
        var a = U.p;
        U.p = 2;
        var n = Ae;
        Ae |= 4;
        try {
          br(e, t.alternate, t);
        } finally {
          Ae = n, U.p = a, z.T = l;
        }
      }
      Ze = 3;
    }
  }
  function Zr() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0, _m();
      var e = xl, t = wa, l = fl, a = Ur;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ze = 5 : (Ze = 0, wa = xl = null, Kr(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (Ol = null), pi(l), t = t.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
        try {
          gt.onCommitFiberRoot(
            Wa,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = z.T, n = U.p, U.p = 2, z.T = null;
        try {
          for (var u = e.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          z.T = t, U.p = n;
        }
      }
      (fl & 3) !== 0 && Vu(), Vt(e), n = e.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? e === Ic ? Dn++ : (Dn = 0, Ic = e) : Dn = 0, Un(0);
    }
  }
  function Kr(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, dn(t)));
  }
  function Vu() {
    return Vr(), kr(), Zr(), Jr();
  }
  function Jr() {
    if (Ze !== 5) return !1;
    var e = xl, t = $c;
    $c = 0;
    var l = pi(fl), a = z.T, n = U.p;
    try {
      U.p = 32 > l ? 32 : l, z.T = null, l = Fc, Fc = null;
      var u = xl, i = fl;
      if (Ze = 0, wa = xl = null, fl = 0, (Ae & 6) !== 0) throw Error(o(331));
      var c = Ae;
      if (Ae |= 4, Nr(u.current), Or(
        u,
        u.current,
        i,
        l
      ), Ae = c, Un(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(Wa, u);
        } catch {
        }
      return !0;
    } finally {
      U.p = n, z.T = a, Kr(e, t);
    }
  }
  function Wr(e, t, l) {
    t = Nt(l, t), t = Cc(e.stateNode, t, 2), e = Sl(e, t, 2), e !== null && (Fa(e, 2), Vt(e));
  }
  function Oe(e, t, l) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ol === null || !Ol.has(a))) {
            e = Nt(l, e), l = $s(2), a = Sl(t, l, 2), a !== null && (Fs(
              l,
              a,
              t,
              e
            ), Fa(a, 2), Vt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function tf(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Fh();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (Kc = !0, n.add(l), e = ly.bind(null, e, t, l), t.then(e, e));
  }
  function ly(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ce === e && (me & l) === l && (je === 4 || je === 3 && (me & 62914560) === me && 300 > vt() - Yu ? (Ae & 2) === 0 && Ya(e, 0) : Jc |= l, Ba === me && (Ba = 0)), Vt(e);
  }
  function $r(e, t) {
    t === 0 && (t = Lf()), e = kl(e, t), e !== null && (Fa(e, t), Vt(e));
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
    return hi(e, t);
  }
  var ku = null, Ga = null, lf = !1, Zu = !1, af = !1, Nl = 0;
  function Vt(e) {
    e !== Ga && e.next === null && (Ga === null ? ku = Ga = e : Ga = Ga.next = e), Zu = !0, lf || (lf = !0, cy());
  }
  function Un(e, t) {
    if (!af && Zu) {
      af = !0;
      do
        for (var l = !1, a = ku; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - pt(42 | e) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, ed(a, u));
          } else
            u = me, u = $n(
              a,
              a === Ce ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || $a(a, u) || (l = !0, ed(a, u));
          a = a.next;
        }
      while (l);
      af = !1;
    }
  }
  function iy() {
    Fr();
  }
  function Fr() {
    Zu = lf = !1;
    var e = 0;
    Nl !== 0 && gy() && (e = Nl);
    for (var t = vt(), l = null, a = ku; a !== null; ) {
      var n = a.next, u = Ir(a, t);
      u === 0 ? (a.next = null, l === null ? ku = n : l.next = n, n === null && (Ga = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (Zu = !0)), a = n;
    }
    Ze !== 0 && Ze !== 5 || Un(e), Nl !== 0 && (Nl = 0);
  }
  function Ir(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - pt(u), c = 1 << i, s = n[i];
      s === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Rm(c, t)) : s <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = Ce, l = me, l = $n(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && yi(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || $a(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && yi(a), pi(l)) {
        case 2:
        case 8:
          l = Xf;
          break;
        case 32:
          l = Zn;
          break;
        case 268435456:
          l = Qf;
          break;
        default:
          l = Zn;
      }
      return a = Pr.bind(null, e), l = hi(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && yi(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Pr(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Vu() && e.callbackNode !== l)
      return null;
    var a = me;
    return a = $n(
      e,
      e === Ce ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Hr(e, a, t), Ir(e, vt()), e.callbackNode != null && e.callbackNode === l ? Pr.bind(null, e) : null);
  }
  function ed(e, t) {
    if (Vu()) return null;
    Hr(e, t, !0);
  }
  function cy() {
    by(function() {
      (Ae & 6) !== 0 ? hi(
        Gf,
        iy
      ) : Fr();
    });
  }
  function nf() {
    if (Nl === 0) {
      var e = _a;
      e === 0 && (e = Kn, Kn <<= 1, (Kn & 261888) === 0 && (Kn = 256)), Nl = e;
    }
    return Nl;
  }
  function td(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : eu("" + e);
  }
  function ld(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function fy(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = td(
        (n[ot] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ot] || null) ? td(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
      var c = new nu(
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
                if (Nl !== 0) {
                  var s = i ? ld(n, i) : new FormData(n);
                  Ac(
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
                typeof u == "function" && (c.preventDefault(), s = i ? ld(n, i) : new FormData(n), Ac(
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
  for (var uf = 0; uf < Xi.length; uf++) {
    var cf = Xi[uf], oy = cf.toLowerCase(), sy = cf[0].toUpperCase() + cf.slice(1);
    Bt(
      oy,
      "on" + sy
    );
  }
  Bt(Ro, "onAnimationEnd"), Bt(Ho, "onAnimationIteration"), Bt(qo, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(Oh, "onTransitionRun"), Bt(xh, "onTransitionStart"), Bt(Mh, "onTransitionCancel"), Bt(Bo, "onTransitionEnd"), ra("onMouseEnter", ["mouseout", "mouseover"]), ra("onMouseLeave", ["mouseout", "mouseover"]), ra("onPointerEnter", ["pointerout", "pointerover"]), ra("onPointerLeave", ["pointerout", "pointerover"]), Xl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Xl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Xl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Xl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Xl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Xl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Rn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ry = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rn)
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
            var c = a[i], s = c.instance, S = c.currentTarget;
            if (c = c.listener, s !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = S;
            try {
              u(n);
            } catch (_) {
              cu(_);
            }
            n.currentTarget = null, u = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, S = c.currentTarget, c = c.listener, s !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = S;
            try {
              u(n);
            } catch (_) {
              cu(_);
            }
            n.currentTarget = null, u = s;
          }
      }
    }
  }
  function de(e, t) {
    var l = t[bi];
    l === void 0 && (l = t[bi] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (nd(t, e, 2, !1), l.add(a));
  }
  function ff(e, t, l) {
    var a = 0;
    t && (a |= 4), nd(
      l,
      e,
      a,
      t
    );
  }
  var Ku = "_reactListening" + Math.random().toString(36).slice(2);
  function of(e) {
    if (!e[Ku]) {
      e[Ku] = !0, $f.forEach(function(l) {
        l !== "selectionchange" && (ry.has(l) || ff(l, !1, e), ff(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ku] || (t[Ku] = !0, ff("selectionchange", !1, t));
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
        n = Af;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Mi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function sf(e, t, l, a, n) {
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
            if (i = fa(c), i === null) return;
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
      var S = u, _ = Oi(l), N = [];
      e: {
        var E = wo.get(e);
        if (E !== void 0) {
          var T = nu, L = e;
          switch (e) {
            case "keypress":
              if (lu(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = nh;
              break;
            case "focusin":
              L = "focus", T = Ui;
              break;
            case "focusout":
              L = "blur", T = Ui;
              break;
            case "beforeblur":
            case "afterblur":
              T = Ui;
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
              T = ro;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = Zm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = ch;
              break;
            case Ro:
            case Ho:
            case qo:
              T = Wm;
              break;
            case Bo:
              T = oh;
              break;
            case "scroll":
            case "scrollend":
              T = Vm;
              break;
            case "wheel":
              T = rh;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = Fm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = ho;
              break;
            case "toggle":
            case "beforetoggle":
              T = mh;
          }
          var ee = (t & 4) !== 0, Ne = !ee && (e === "scroll" || e === "scrollend"), v = ee ? E !== null ? E + "Capture" : null : E;
          ee = [];
          for (var d = S, b; d !== null; ) {
            var x = d;
            if (b = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || b === null || v === null || (x = en(d, v), x != null && ee.push(
              Hn(d, x, b)
            )), Ne) break;
            d = d.return;
          }
          0 < ee.length && (E = new T(
            E,
            L,
            null,
            l,
            _
          ), N.push({ event: E, listeners: ee }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (E = e === "mouseover" || e === "pointerover", T = e === "mouseout" || e === "pointerout", E && l !== _i && (L = l.relatedTarget || l.fromElement) && (fa(L) || L[ca]))
            break e;
          if ((T || E) && (E = _.window === _ ? _ : (E = _.ownerDocument) ? E.defaultView || E.parentWindow : window, T ? (L = l.relatedTarget || l.toElement, T = S, L = L ? fa(L) : null, L !== null && (Ne = C(L), ee = L.tag, L !== Ne || ee !== 5 && ee !== 27 && ee !== 6) && (L = null)) : (T = null, L = S), T !== L)) {
            if (ee = ro, x = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (ee = ho, x = "onPointerLeave", v = "onPointerEnter", d = "pointer"), Ne = T == null ? E : Pa(T), b = L == null ? E : Pa(L), E = new ee(
              x,
              d + "leave",
              T,
              l,
              _
            ), E.target = Ne, E.relatedTarget = b, x = null, fa(_) === S && (ee = new ee(
              v,
              d + "enter",
              L,
              l,
              _
            ), ee.target = b, ee.relatedTarget = Ne, x = ee), Ne = x, T && L)
              t: {
                for (ee = dy, v = T, d = L, b = 0, x = v; x; x = ee(x))
                  b++;
                x = 0;
                for (var $ = d; $; $ = ee($))
                  x++;
                for (; 0 < b - x; )
                  v = ee(v), b--;
                for (; 0 < x - b; )
                  d = ee(d), x--;
                for (; b--; ) {
                  if (v === d || d !== null && v === d.alternate) {
                    ee = v;
                    break t;
                  }
                  v = ee(v), d = ee(d);
                }
                ee = null;
              }
            else ee = null;
            T !== null && ud(
              N,
              E,
              T,
              ee,
              !1
            ), L !== null && Ne !== null && ud(
              N,
              Ne,
              L,
              ee,
              !0
            );
          }
        }
        e: {
          if (E = S ? Pa(S) : window, T = E.nodeName && E.nodeName.toLowerCase(), T === "select" || T === "input" && E.type === "file")
            var Se = zo;
          else if (So(E))
            if (To)
              Se = Th;
            else {
              Se = Eh;
              var Z = Sh;
            }
          else
            T = E.nodeName, !T || T.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? S && Ai(S.elementType) && (Se = zo) : Se = zh;
          if (Se && (Se = Se(e, S))) {
            Eo(
              N,
              Se,
              l,
              _
            );
            break e;
          }
          Z && Z(e, E, S), e === "focusout" && S && E.type === "number" && S.memoizedProps.value != null && Ti(E, "number", E.value);
        }
        switch (Z = S ? Pa(S) : window, e) {
          case "focusin":
            (So(Z) || Z.contentEditable === "true") && (ga = Z, Yi = S, on = null);
            break;
          case "focusout":
            on = Yi = ga = null;
            break;
          case "mousedown":
            ji = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ji = !1, Do(N, l, _);
            break;
          case "selectionchange":
            if (_h) break;
          case "keydown":
          case "keyup":
            Do(N, l, _);
        }
        var fe;
        if (Hi)
          e: {
            switch (e) {
              case "compositionstart":
                var he = "onCompositionStart";
                break e;
              case "compositionend":
                he = "onCompositionEnd";
                break e;
              case "compositionupdate":
                he = "onCompositionUpdate";
                break e;
            }
            he = void 0;
          }
        else
          va ? po(e, l) && (he = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (he = "onCompositionStart");
        he && (yo && l.locale !== "ko" && (va || he !== "onCompositionStart" ? he === "onCompositionEnd" && va && (fe = oo()) : (ml = _, Ni = "value" in ml ? ml.value : ml.textContent, va = !0)), Z = Ju(S, he), 0 < Z.length && (he = new mo(
          he,
          e,
          null,
          l,
          _
        ), N.push({ event: he, listeners: Z }), fe ? he.data = fe : (fe = bo(l), fe !== null && (he.data = fe)))), (fe = yh ? vh(e, l) : gh(e, l)) && (he = Ju(S, "onBeforeInput"), 0 < he.length && (Z = new mo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          _
        ), N.push({
          event: Z,
          listeners: he
        }), Z.data = fe)), fy(
          N,
          e,
          S,
          l,
          _
        );
      }
      ad(N, t);
    });
  }
  function Hn(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Ju(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = en(e, l), n != null && a.unshift(
        Hn(e, n, u)
      ), n = en(e, t), n != null && a.push(
        Hn(e, n, u)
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
      var c = l, s = c.alternate, S = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || S === null || (s = S, n ? (S = en(l, u), S != null && i.unshift(
        Hn(l, S, s)
      )) : n || (S = en(l, u), S != null && i.push(
        Hn(l, S, s)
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
  function Me(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || ma(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && ma(e, "" + a);
        break;
      case "className":
        In(e, "class", a);
        break;
      case "tabIndex":
        In(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        In(e, l, a);
        break;
      case "style":
        io(e, a, u);
        break;
      case "data":
        if (t !== "object") {
          In(e, "data", a);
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
        a = eu("" + a), e.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (t !== "input" && Me(e, t, "name", n.name, n, null), Me(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Me(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Me(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Me(e, t, "encType", n.encType, n, null), Me(e, t, "method", n.method, n, null), Me(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = eu("" + a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = Kt);
        break;
      case "onScroll":
        a != null && de("scroll", e);
        break;
      case "onScrollEnd":
        a != null && de("scrollend", e);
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
        l = eu("" + a), e.setAttributeNS(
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
        de("beforetoggle", e), de("toggle", e), Fn(e, "popover", a);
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
        Fn(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Qm.get(l) || l, Fn(e, l, a));
    }
  }
  function rf(e, t, l, a, n, u) {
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
        typeof a == "string" ? ma(e, a) : (typeof a == "number" || typeof a == "bigint") && ma(e, "" + a);
        break;
      case "onScroll":
        a != null && de("scroll", e);
        break;
      case "onScrollEnd":
        a != null && de("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = Kt);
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
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), t = l.slice(2, n ? l.length - 7 : void 0), u = e[ot] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, n);
              break e;
            }
            l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Fn(e, l, a);
          }
    }
  }
  function at(e, t, l) {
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
        de("error", e), de("load", e);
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
                  Me(e, t, u, i, l, null);
              }
          }
        n && Me(e, t, "srcSet", l.srcSet, l, null), a && Me(e, t, "src", l.src, l, null);
        return;
      case "input":
        de("invalid", e);
        var c = u = i = n = null, s = null, S = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  i = _;
                  break;
                case "checked":
                  s = _;
                  break;
                case "defaultChecked":
                  S = _;
                  break;
                case "value":
                  u = _;
                  break;
                case "defaultValue":
                  c = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Me(e, t, a, _, l, null);
              }
          }
        lo(
          e,
          u,
          c,
          s,
          S,
          i,
          n,
          !1
        );
        return;
      case "select":
        de("invalid", e), a = i = u = null;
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
                Me(e, t, n, c, l, null);
            }
        t = u, l = i, e.multiple = !!a, t != null ? da(e, !!a, t, !1) : l != null && da(e, !!a, l, !0);
        return;
      case "textarea":
        de("invalid", e), u = n = a = null;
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
                Me(e, t, i, c, l, null);
            }
        no(e, a, n, u);
        return;
      case "option":
        for (s in l)
          l.hasOwnProperty(s) && (a = l[s], a != null) && (s === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Me(e, t, s, a, l, null));
        return;
      case "dialog":
        de("beforetoggle", e), de("toggle", e), de("cancel", e), de("close", e);
        break;
      case "iframe":
      case "object":
        de("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Rn.length; a++)
          de(Rn[a], e);
        break;
      case "image":
        de("error", e), de("load", e);
        break;
      case "details":
        de("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        de("error", e), de("load", e);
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
                throw Error(o(137, t));
              default:
                Me(e, t, S, a, l, null);
            }
        return;
      default:
        if (Ai(t)) {
          for (_ in l)
            l.hasOwnProperty(_) && (a = l[_], a !== void 0 && rf(
              e,
              t,
              _,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Me(e, t, c, a, l, null));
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
        var n = null, u = null, i = null, c = null, s = null, S = null, _ = null;
        for (T in l) {
          var N = l[T];
          if (l.hasOwnProperty(T) && N != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = N;
              default:
                a.hasOwnProperty(T) || Me(e, t, T, null, a, N);
            }
        }
        for (var E in a) {
          var T = a[E];
          if (N = l[E], a.hasOwnProperty(E) && (T != null || N != null))
            switch (E) {
              case "type":
                u = T;
                break;
              case "name":
                n = T;
                break;
              case "checked":
                S = T;
                break;
              case "defaultChecked":
                _ = T;
                break;
              case "value":
                i = T;
                break;
              case "defaultValue":
                c = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(o(137, t));
                break;
              default:
                T !== N && Me(
                  e,
                  t,
                  E,
                  T,
                  a,
                  N
                );
            }
        }
        zi(
          e,
          i,
          c,
          s,
          S,
          _,
          u,
          n
        );
        return;
      case "select":
        T = i = c = E = null;
        for (u in l)
          if (s = l[u], l.hasOwnProperty(u) && s != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = s;
              default:
                a.hasOwnProperty(u) || Me(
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
                u !== s && Me(
                  e,
                  t,
                  n,
                  u,
                  a,
                  s
                );
            }
        t = c, l = i, a = T, E != null ? da(e, !!l, E, !1) : !!a != !!l && (t != null ? da(e, !!l, t, !0) : da(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = E = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Me(e, t, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                E = n;
                break;
              case "defaultValue":
                T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Me(e, t, i, n, a, u);
            }
        ao(e, E, T);
        return;
      case "option":
        for (var L in l)
          E = l[L], l.hasOwnProperty(L) && E != null && !a.hasOwnProperty(L) && (L === "selected" ? e.selected = !1 : Me(
            e,
            t,
            L,
            null,
            a,
            E
          ));
        for (s in a)
          E = a[s], T = l[s], a.hasOwnProperty(s) && E !== T && (E != null || T != null) && (s === "selected" ? e.selected = E && typeof E != "function" && typeof E != "symbol" : Me(
            e,
            t,
            s,
            E,
            a,
            T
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
        for (var ee in l)
          E = l[ee], l.hasOwnProperty(ee) && E != null && !a.hasOwnProperty(ee) && Me(e, t, ee, null, a, E);
        for (S in a)
          if (E = a[S], T = l[S], a.hasOwnProperty(S) && E !== T && (E != null || T != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, t));
                break;
              default:
                Me(
                  e,
                  t,
                  S,
                  E,
                  a,
                  T
                );
            }
        return;
      default:
        if (Ai(t)) {
          for (var Ne in l)
            E = l[Ne], l.hasOwnProperty(Ne) && E !== void 0 && !a.hasOwnProperty(Ne) && rf(
              e,
              t,
              Ne,
              void 0,
              a,
              E
            );
          for (_ in a)
            E = a[_], T = l[_], !a.hasOwnProperty(_) || E === T || E === void 0 && T === void 0 || rf(
              e,
              t,
              _,
              E,
              a,
              T
            );
          return;
        }
    }
    for (var v in l)
      E = l[v], l.hasOwnProperty(v) && E != null && !a.hasOwnProperty(v) && Me(e, t, v, null, a, E);
    for (N in a)
      E = a[N], T = l[N], !a.hasOwnProperty(N) || E === T || E == null && T == null || Me(e, t, N, E, a, T);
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
            var s = l[a], S = s.startTime;
            if (S > c) break;
            var _ = s.transferSize, N = s.initiatorType;
            _ && fd(N) && (s = s.responseEnd, i += _ * (s < c ? 1 : (c - S) / (s - S)));
          }
          if (--a, t += 8 * (u + i) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var df = null, mf = null;
  function Wu(e) {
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
  function hf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var yf = null;
  function gy() {
    var e = window.event;
    return e && e.type === "popstate" ? e === yf ? !1 : (yf = e, !0) : (yf = null, !1);
  }
  var rd = typeof setTimeout == "function" ? setTimeout : void 0, py = typeof clearTimeout == "function" ? clearTimeout : void 0, dd = typeof Promise == "function" ? Promise : void 0, by = typeof queueMicrotask == "function" ? queueMicrotask : typeof dd < "u" ? function(e) {
    return dd.resolve(null).then(e).catch(Sy);
  } : rd;
  function Sy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Cl(e) {
    return e === "head";
  }
  function md(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Va(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          qn(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, qn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[Ia] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && qn(e.ownerDocument.body);
      l = n;
    } while (l);
    Va(t);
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
  function vf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vf(l), Si(l);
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
        if (!e[Ia])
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
  function gf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pf(e) {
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
  var bf = null;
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
    switch (t = Wu(l), e) {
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
  function qn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Si(e);
  }
  var qt = /* @__PURE__ */ new Map(), bd = /* @__PURE__ */ new Set();
  function $u(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ol = U.d;
  U.d = {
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
    var e = ol.f(), t = Xu();
    return e || t;
  }
  function _y(e) {
    var t = oa(e);
    t !== null && t.tag === 5 && t.type === "form" ? Bs(t) : ol.r(e);
  }
  var Xa = typeof document > "u" ? null : document;
  function Sd(e, t, l) {
    var a = Xa;
    if (a && typeof t == "string" && t) {
      var n = xt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), bd.has(n) || (bd.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), at(t, "link", e), $e(t), a.head.appendChild(t)));
    }
  }
  function Oy(e) {
    ol.D(e), Sd("dns-prefetch", e, null);
  }
  function xy(e, t) {
    ol.C(e, t), Sd("preconnect", e, t);
  }
  function My(e, t, l) {
    ol.L(e, t, l);
    var a = Xa;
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
          u = Qa(e);
          break;
        case "script":
          u = La(e);
      }
      qt.has(u) || (e = B(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), qt.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(Bn(u)) || t === "script" && a.querySelector(wn(u)) || (t = a.createElement("link"), at(t, "link", e), $e(t), a.head.appendChild(t)));
    }
  }
  function Ny(e, t) {
    ol.m(e, t);
    var l = Xa;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + xt(a) + '"][href="' + xt(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = La(e);
      }
      if (!qt.has(u) && (e = B({ rel: "modulepreload", href: e }, t), qt.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(wn(u)))
              return;
        }
        a = l.createElement("link"), at(a, "link", e), $e(a), l.head.appendChild(a);
      }
    }
  }
  function Cy(e, t, l) {
    ol.S(e, t, l);
    var a = Xa;
    if (a && e) {
      var n = sa(a).hoistableStyles, u = Qa(e);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Bn(u)
        ))
          c.loading = 5;
        else {
          e = B(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = qt.get(u)) && Sf(e, l);
          var s = i = a.createElement("link");
          $e(s), at(s, "link", e), s._p = new Promise(function(S, _) {
            s.onload = S, s.onerror = _;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Fu(i, t, a);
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
    ol.X(e, t);
    var l = Xa;
    if (l && e) {
      var a = sa(l).hoistableScripts, n = La(e), u = a.get(n);
      u || (u = l.querySelector(wn(n)), u || (e = B({ src: e, async: !0 }, t), (t = qt.get(n)) && Ef(e, t), u = l.createElement("script"), $e(u), at(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Uy(e, t) {
    ol.M(e, t);
    var l = Xa;
    if (l && e) {
      var a = sa(l).hoistableScripts, n = La(e), u = a.get(n);
      u || (u = l.querySelector(wn(n)), u || (e = B({ src: e, async: !0, type: "module" }, t), (t = qt.get(n)) && Ef(e, t), u = l.createElement("script"), $e(u), at(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ed(e, t, l, a) {
    var n = (n = ue.current) ? $u(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = Qa(l.href), l = sa(
          n
        ).hoistableStyles, a = l.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Qa(l.href);
          var u = sa(
            n
          ).hoistableStyles, i = u.get(e);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, i), (u = n.querySelector(
            Bn(e)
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = La(l), l = sa(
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
  function Qa(e) {
    return 'href="' + xt(e) + '"';
  }
  function Bn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function zd(e) {
    return B({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ry(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), at(t, "link", l), $e(t), e.head.appendChild(t));
  }
  function La(e) {
    return '[src="' + xt(e) + '"]';
  }
  function wn(e) {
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
            return t.instance = a, $e(a), a;
          var n = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), $e(a), at(a, "style", n), Fu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = Qa(l.href);
          var u = e.querySelector(
            Bn(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, $e(u), u;
          a = zd(l), (n = qt.get(n)) && Sf(a, n), u = (e.ownerDocument || e).createElement("link"), $e(u);
          var i = u;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), at(u, "link", a), t.state.loading |= 4, Fu(u, l.precedence, e), t.instance = u;
        case "script":
          return u = La(l.src), (n = e.querySelector(
            wn(u)
          )) ? (t.instance = n, $e(n), n) : (a = l, (n = qt.get(u)) && (a = B({}, l), Ef(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), $e(n), at(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Fu(a, l.precedence, e));
    return t.instance;
  }
  function Fu(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Sf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Ef(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Iu = null;
  function Ad(e, t, l) {
    if (Iu === null) {
      var a = /* @__PURE__ */ new Map(), n = Iu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Iu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Ia] || u[Pe] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
        var n = Qa(a.href), u = t.querySelector(
          Bn(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Pu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, $e(u);
          return;
        }
        u = t.ownerDocument || t, a = zd(a), (n = qt.get(n)) && Sf(a, n), u = u.createElement("link"), $e(u);
        var i = u;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), at(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Pu.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var zf = 0;
  function By(e, t) {
    return e.stylesheets && e.count === 0 && ti(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ti(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && zf === 0 && (zf = 62500 * vy());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ti(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > zf ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Pu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) ti(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var ei = null;
  function ti(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ei = /* @__PURE__ */ new Map(), t.forEach(wy, e), ei = null, Pu.call(e));
  }
  function wy(e, t) {
    if (!(t.state.loading & 4)) {
      var l = ei.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), ei.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = t.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = Pu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Yn = {
    $$typeof: Y,
    Provider: null,
    Consumer: null,
    _currentValue: D,
    _currentValue2: D,
    _threadCount: 0
  };
  function Yy(e, t, l, a, n, u, i, c, s) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vi(0), this.hiddenUpdates = vi(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function xd(e, t, l, a, n, u, i, c, s, S, _, N) {
    return e = new Yy(
      e,
      t,
      l,
      i,
      s,
      S,
      _,
      N,
      c
    ), t = 1, u === !0 && (t |= 24), u = St(3, null, null, t), e.current = u, u.stateNode = e, t = ec(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, nc(u), e;
  }
  function Md(e) {
    return e ? (e = Sa, e) : Sa;
  }
  function Nd(e, t, l, a, n, u) {
    n = Md(n), a.context === null ? a.context = n : a.pendingContext = n, a = bl(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Sl(e, a, t), l !== null && (yt(l, e, t), vn(l, e, t));
  }
  function Cd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Tf(e, t) {
    Cd(e, t), (e = e.alternate) && Cd(e, t);
  }
  function Dd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = kl(e, 67108864);
      t !== null && yt(t, e, 67108864), Tf(e, 67108864);
    }
  }
  function Ud(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = _t();
      t = gi(t);
      var l = kl(e, t);
      l !== null && yt(l, e, t), Tf(e, t);
    }
  }
  var li = !0;
  function jy(e, t, l, a) {
    var n = z.T;
    z.T = null;
    var u = U.p;
    try {
      U.p = 2, Af(e, t, l, a);
    } finally {
      U.p = u, z.T = n;
    }
  }
  function Gy(e, t, l, a) {
    var n = z.T;
    z.T = null;
    var u = U.p;
    try {
      U.p = 8, Af(e, t, l, a);
    } finally {
      U.p = u, z.T = n;
    }
  }
  function Af(e, t, l, a) {
    if (li) {
      var n = _f(a);
      if (n === null)
        sf(
          e,
          t,
          a,
          ai,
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
          var u = oa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Gl(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - pt(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Vt(u), (Ae & 6) === 0 && (ju = vt() + 500, Un(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = kl(u, 2), c !== null && yt(c, u, 2), Xu(), Tf(u, 2);
            }
          if (u = _f(a), u === null && sf(
            e,
            t,
            a,
            ai,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        sf(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function _f(e) {
    return e = Oi(e), Of(e);
  }
  var ai = null;
  function Of(e) {
    if (ai = null, e = fa(e), e !== null) {
      var t = C(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = R(t), e !== null) return e;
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
    return ai = e, null;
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
          case Zn:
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
  var xf = !1, Dl = null, Ul = null, Rl = null, jn = /* @__PURE__ */ new Map(), Gn = /* @__PURE__ */ new Map(), Hl = [], Xy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Hd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Dl = null;
        break;
      case "dragenter":
      case "dragleave":
        Ul = null;
        break;
      case "mouseover":
      case "mouseout":
        Rl = null;
        break;
      case "pointerover":
      case "pointerout":
        jn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Gn.delete(t.pointerId);
    }
  }
  function Xn(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = oa(t), t !== null && Dd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Qy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Dl = Xn(
          Dl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Ul = Xn(
          Ul,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Rl = Xn(
          Rl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return jn.set(
          u,
          Xn(
            jn.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, Gn.set(
          u,
          Xn(
            Gn.get(u) || null,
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
    var t = fa(e.target);
    if (t !== null) {
      var l = C(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = R(l), t !== null) {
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
  function ni(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = _f(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        _i = a, l.target.dispatchEvent(a), _i = null;
      } else
        return t = oa(l), t !== null && Dd(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Bd(e, t, l) {
    ni(e) && l.delete(t);
  }
  function Ly() {
    xf = !1, Dl !== null && ni(Dl) && (Dl = null), Ul !== null && ni(Ul) && (Ul = null), Rl !== null && ni(Rl) && (Rl = null), jn.forEach(Bd), Gn.forEach(Bd);
  }
  function ui(e, t) {
    e.blockedOn === t && (e.blockedOn = null, xf || (xf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Ly
    )));
  }
  var ii = null;
  function wd(e) {
    ii !== e && (ii = e, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        ii === e && (ii = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Of(a || l) === null)
              continue;
            break;
          }
          var u = oa(l);
          u !== null && (e.splice(t, 3), t -= 3, Ac(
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
  function Va(e) {
    function t(s) {
      return ui(s, e);
    }
    Dl !== null && ui(Dl, e), Ul !== null && ui(Ul, e), Rl !== null && ui(Rl, e), jn.forEach(t), Gn.forEach(t);
    for (var l = 0; l < Hl.length; l++) {
      var a = Hl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Hl.length && (l = Hl[0], l.blockedOn === null); )
      qd(l), l.blockedOn === null && Hl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[ot] || null;
        if (typeof u == "function")
          i || wd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ot] || null)
              c = i.formAction;
            else if (Of(n) !== null) continue;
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
  function Mf(e) {
    this._internalRoot = e;
  }
  ci.prototype.render = Mf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = _t();
    Nd(l, a, e, t, null, null);
  }, ci.prototype.unmount = Mf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nd(e.current, 2, null, e, null, null), Xu(), t[ca] = null;
    }
  };
  function ci(e) {
    this._internalRoot = e;
  }
  ci.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Kf();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Hl.length && t !== 0 && t < Hl[l].priority; l++) ;
      Hl.splice(l, 0, e), l === 0 && qd(e);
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
  U.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = p(t), e = e !== null ? j(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vy = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fi.isDisabled && fi.supportsFiber)
      try {
        Wa = fi.inject(
          Vy
        ), gt = fi;
      } catch {
      }
  }
  return Qn.createRoot = function(e, t) {
    if (!A(e)) throw Error(o(299));
    var l = !1, a = "", n = Zs, u = Ks, i = Js;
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
    ), e[ca] = t.current, of(e), new Mf(t);
  }, Qn.hydrateRoot = function(e, t, l) {
    if (!A(e)) throw Error(o(299));
    var a = !1, n = "", u = Zs, i = Ks, c = Js, s = null;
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
    ), t.context = Md(null), l = t.current, a = _t(), a = gi(a), n = bl(a), n.callback = null, Sl(l, n, a), l = a, t.current.lanes = l, Fa(t, l), Vt(t), e[ca] = t.current, of(e), new ci(t);
  }, Qn.version = "19.2.3", Qn;
}
var Kd;
function Py() {
  if (Kd) return Cf.exports;
  Kd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), Cf.exports = Iy(), Cf.exports;
}
var ev = Py();
const im = (...f) => f.filter((y, m, o) => !!y && y.trim() !== "" && o.indexOf(y) === m).join(" ").trim();
const tv = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const lv = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (y, m, o) => o ? o.toUpperCase() : m.toLowerCase()
);
const Jd = (f) => {
  const y = lv(f);
  return y.charAt(0).toUpperCase() + y.slice(1);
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
  for (const y in f)
    if (y.startsWith("aria-") || y === "role" || y === "title")
      return !0;
  return !1;
};
const uv = te.forwardRef(
  ({
    color: f = "currentColor",
    size: y = 24,
    strokeWidth: m = 2,
    absoluteStrokeWidth: o,
    className: A = "",
    children: C,
    iconNode: R,
    ...q
  }, O) => te.createElement(
    "svg",
    {
      ref: O,
      ...av,
      width: y,
      height: y,
      stroke: f,
      strokeWidth: o ? Number(m) * 24 / Number(y) : m,
      className: im("lucide", A),
      ...!C && !nv(q) && { "aria-hidden": "true" },
      ...q
    },
    [
      ...R.map(([p, j]) => te.createElement(p, j)),
      ...Array.isArray(C) ? C : [C]
    ]
  )
);
const ua = (f, y) => {
  const m = te.forwardRef(
    ({ className: o, ...A }, C) => te.createElement(uv, {
      ref: C,
      iconNode: y,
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
], cv = ua("copy", iv);
const fv = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], cm = ua("key-round", fv);
const ov = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], fm = ua("monitor", ov);
const sv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], rv = ua("refresh-cw", sv);
const dv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], mv = ua("settings", dv);
const hv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], yv = ua("shield-check", hv);
const vv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], om = ua("usb", vv);
function sm(f) {
  var y, m, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var A = f.length;
    for (y = 0; y < A; y++) f[y] && (m = sm(f[y])) && (o && (o += " "), o += m);
  } else for (m in f) f[m] && (o && (o += " "), o += m);
  return o;
}
function rm() {
  for (var f, y, m = 0, o = "", A = arguments.length; m < A; m++) (f = arguments[m]) && (y = sm(f)) && (o && (o += " "), o += y);
  return o;
}
const Wd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, $d = rm, gv = (f, y) => (m) => {
  var o;
  if (y?.variants == null) return $d(f, m?.class, m?.className);
  const { variants: A, defaultVariants: C } = y, R = Object.keys(A).map((p) => {
    const j = m?.[p], B = C?.[p];
    if (j === null) return null;
    const J = Wd(j) || Wd(B);
    return A[p][J];
  }), q = m && Object.entries(m).reduce((p, j) => {
    let [B, J] = j;
    return J === void 0 || (p[B] = J), p;
  }, {}), O = y == null || (o = y.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((p, j) => {
    let { class: B, className: J, ...ae } = j;
    return Object.entries(ae).every((ge) => {
      let [oe, le] = ge;
      return Array.isArray(le) ? le.includes({
        ...C,
        ...q
      }[oe]) : {
        ...C,
        ...q
      }[oe] === le;
    }) ? [
      ...p,
      B,
      J
    ] : p;
  }, []);
  return $d(f, R, O, m?.class, m?.className);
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
}), dm = (f = /* @__PURE__ */ new Map(), y = null, m) => ({
  nextPart: f,
  validators: y,
  classGroupId: m
}), mi = "-", Fd = [], Sv = "arbitrary..", Ev = (f) => {
  const y = Tv(f), {
    conflictingClassGroups: m,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (R) => {
      if (R.startsWith("[") && R.endsWith("]"))
        return zv(R);
      const q = R.split(mi), O = q[0] === "" && q.length > 1 ? 1 : 0;
      return mm(q, O, y);
    },
    getConflictingClassGroupIds: (R, q) => {
      if (q) {
        const O = o[R], p = m[R];
        return O ? p ? pv(p, O) : O : p || Fd;
      }
      return m[R] || Fd;
    }
  };
}, mm = (f, y, m) => {
  if (f.length - y === 0)
    return m.classGroupId;
  const A = f[y], C = m.nextPart.get(A);
  if (C) {
    const p = mm(f, y + 1, C);
    if (p) return p;
  }
  const R = m.validators;
  if (R === null)
    return;
  const q = y === 0 ? f.join(mi) : f.slice(y).join(mi), O = R.length;
  for (let p = 0; p < O; p++) {
    const j = R[p];
    if (j.validator(q))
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
  const m = dm();
  for (const o in f) {
    const A = f[o];
    jf(A, m, o, y);
  }
  return m;
}, jf = (f, y, m, o) => {
  const A = f.length;
  for (let C = 0; C < A; C++) {
    const R = f[C];
    _v(R, y, m, o);
  }
}, _v = (f, y, m, o) => {
  if (typeof f == "string") {
    Ov(f, y, m);
    return;
  }
  if (typeof f == "function") {
    xv(f, y, m, o);
    return;
  }
  Mv(f, y, m, o);
}, Ov = (f, y, m) => {
  const o = f === "" ? y : hm(y, f);
  o.classGroupId = m;
}, xv = (f, y, m, o) => {
  if (Nv(f)) {
    jf(f(o), y, m, o);
    return;
  }
  y.validators === null && (y.validators = []), y.validators.push(bv(m, f));
}, Mv = (f, y, m, o) => {
  const A = Object.entries(f), C = A.length;
  for (let R = 0; R < C; R++) {
    const [q, O] = A[R];
    jf(O, hm(y, q), m, o);
  }
}, hm = (f, y) => {
  let m = f;
  const o = y.split(mi), A = o.length;
  for (let C = 0; C < A; C++) {
    const R = o[C];
    let q = m.nextPart.get(R);
    q || (q = dm(), m.nextPart.set(R, q)), m = q;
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
  const A = (C, R) => {
    m[C] = R, y++, y > f && (y = 0, o = m, m = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(C) {
      let R = m[C];
      if (R !== void 0)
        return R;
      if ((R = o[C]) !== void 0)
        return A(C, R), R;
    },
    set(C, R) {
      C in m ? m[C] = R : A(C, R);
    }
  };
}, wf = "!", Id = ":", Dv = [], Pd = (f, y, m, o, A) => ({
  modifiers: f,
  hasImportantModifier: y,
  baseClassName: m,
  maybePostfixModifierPosition: o,
  isExternal: A
}), Uv = (f) => {
  const {
    prefix: y,
    experimentalParseClassName: m
  } = f;
  let o = (A) => {
    const C = [];
    let R = 0, q = 0, O = 0, p;
    const j = A.length;
    for (let oe = 0; oe < j; oe++) {
      const le = A[oe];
      if (R === 0 && q === 0) {
        if (le === Id) {
          C.push(A.slice(O, oe)), O = oe + 1;
          continue;
        }
        if (le === "/") {
          p = oe;
          continue;
        }
      }
      le === "[" ? R++ : le === "]" ? R-- : le === "(" ? q++ : le === ")" && q--;
    }
    const B = C.length === 0 ? A : A.slice(O);
    let J = B, ae = !1;
    B.endsWith(wf) ? (J = B.slice(0, -1), ae = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      B.startsWith(wf) && (J = B.slice(1), ae = !0)
    );
    const ge = p && p > O ? p - O : void 0;
    return Pd(C, ae, J, ge);
  };
  if (y) {
    const A = y + Id, C = o;
    o = (R) => R.startsWith(A) ? C(R.slice(A.length)) : Pd(Dv, !1, R, void 0, !0);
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
  const y = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((m, o) => {
    y.set(m, 1e6 + o);
  }), (m) => {
    const o = [];
    let A = [];
    for (let C = 0; C < m.length; C++) {
      const R = m[C], q = R[0] === "[", O = y.has(R);
      q || O ? (A.length > 0 && (A.sort(), o.push(...A), A = []), o.push(R)) : A.push(R);
    }
    return A.length > 0 && (A.sort(), o.push(...A)), o;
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
    getConflictingClassGroupIds: A,
    sortModifiers: C
  } = y, R = [], q = f.trim().split(qv);
  let O = "";
  for (let p = q.length - 1; p >= 0; p -= 1) {
    const j = q[p], {
      isExternal: B,
      modifiers: J,
      hasImportantModifier: ae,
      baseClassName: ge,
      maybePostfixModifierPosition: oe
    } = m(j);
    if (B) {
      O = j + (O.length > 0 ? " " + O : O);
      continue;
    }
    let le = !!oe, ce = o(le ? ge.substring(0, oe) : ge);
    if (!ce) {
      if (!le) {
        O = j + (O.length > 0 ? " " + O : O);
        continue;
      }
      if (ce = o(ge), !ce) {
        O = j + (O.length > 0 ? " " + O : O);
        continue;
      }
      le = !1;
    }
    const ze = J.length === 0 ? "" : J.length === 1 ? J[0] : C(J).join(":"), Y = ae ? ze + wf : ze, X = Y + ce;
    if (R.indexOf(X) > -1)
      continue;
    R.push(X);
    const W = A(ce, le);
    for (let F = 0; F < W.length; ++F) {
      const K = W[F];
      R.push(Y + K);
    }
    O = j + (O.length > 0 ? " " + O : O);
  }
  return O;
}, wv = (...f) => {
  let y = 0, m, o, A = "";
  for (; y < f.length; )
    (m = f[y++]) && (o = ym(m)) && (A && (A += " "), A += o);
  return A;
}, ym = (f) => {
  if (typeof f == "string")
    return f;
  let y, m = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (y = ym(f[o])) && (m && (m += " "), m += y);
  return m;
}, Yv = (f, ...y) => {
  let m, o, A, C;
  const R = (O) => {
    const p = y.reduce((j, B) => B(j), f());
    return m = Hv(p), o = m.cache.get, A = m.cache.set, C = q, q(O);
  }, q = (O) => {
    const p = o(O);
    if (p)
      return p;
    const j = Bv(O, m);
    return A(O, j), j;
  };
  return C = R, (...O) => C(wv(...O));
}, jv = [], Ke = (f) => {
  const y = (m) => m[f] || jv;
  return y.isThemeGetter = !0, y;
}, vm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, gm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gv = /^\d+\/\d+$/, Xv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Lv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Vv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, kv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ka = (f) => Gv.test(f), se = (f) => !!f && !Number.isNaN(Number(f)), Bl = (f) => !!f && Number.isInteger(Number(f)), Hf = (f) => f.endsWith("%") && se(f.slice(0, -1)), sl = (f) => Xv.test(f), Zv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Qv.test(f) && !Lv.test(f)
), pm = () => !1, Jv = (f) => Vv.test(f), Wv = (f) => kv.test(f), $v = (f) => !V(f) && !k(f), Fv = (f) => Za(f, Em, pm), V = (f) => vm.test(f), na = (f) => Za(f, zm, Kv), qf = (f) => Za(f, lg, se), em = (f) => Za(f, bm, pm), Iv = (f) => Za(f, Sm, Wv), oi = (f) => Za(f, Tm, Jv), k = (f) => gm.test(f), Ln = (f) => Ka(f, zm), Pv = (f) => Ka(f, ag), tm = (f) => Ka(f, bm), eg = (f) => Ka(f, Em), tg = (f) => Ka(f, Sm), si = (f) => Ka(f, Tm, !0), Za = (f, y, m) => {
  const o = vm.exec(f);
  return o ? o[1] ? y(o[1]) : m(o[2]) : !1;
}, Ka = (f, y, m = !1) => {
  const o = gm.exec(f);
  return o ? o[1] ? y(o[1]) : m : !1;
}, bm = (f) => f === "position" || f === "percentage", Sm = (f) => f === "image" || f === "url", Em = (f) => f === "length" || f === "size" || f === "bg-size", zm = (f) => f === "length", lg = (f) => f === "number", ag = (f) => f === "family-name", Tm = (f) => f === "shadow", ng = () => {
  const f = Ke("color"), y = Ke("font"), m = Ke("text"), o = Ke("font-weight"), A = Ke("tracking"), C = Ke("leading"), R = Ke("breakpoint"), q = Ke("container"), O = Ke("spacing"), p = Ke("radius"), j = Ke("shadow"), B = Ke("inset-shadow"), J = Ke("text-shadow"), ae = Ke("drop-shadow"), ge = Ke("blur"), oe = Ke("perspective"), le = Ke("aspect"), ce = Ke("ease"), ze = Ke("animate"), Y = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], X = () => [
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
  ], W = () => [...X(), k, V], F = () => ["auto", "hidden", "clip", "visible", "scroll"], K = () => ["auto", "contain", "none"], G = () => [k, V, O], be = () => [ka, "full", "auto", ...G()], De = () => [Bl, "none", "subgrid", k, V], Je = () => ["auto", {
    span: ["full", Bl, k, V]
  }, Bl, k, V], we = () => [Bl, "auto", k, V], it = () => ["auto", "min", "max", "fr", k, V], nt = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Te = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], z = () => ["auto", ...G()], U = () => [ka, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...G()], D = () => [f, k, V], ye = () => [...X(), tm, em, {
    position: [k, V]
  }], pe = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], r = () => ["auto", "cover", "contain", eg, Fv, {
    size: [k, V]
  }], M = () => [Hf, Ln, na], H = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    k,
    V
  ], w = () => ["", se, Ln, na], I = () => ["solid", "dashed", "dotted", "double"], ue = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], g = () => [se, Hf, tm, em], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    ge,
    k,
    V
  ], P = () => ["none", se, k, V], He = () => ["none", se, k, V], We = () => [se, k, V], ft = () => [ka, "full", ...G()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [sl],
      breakpoint: [sl],
      color: [Zv],
      container: [sl],
      "drop-shadow": [sl],
      ease: ["in", "out", "in-out"],
      font: [$v],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [sl],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [sl],
      shadow: [sl],
      spacing: ["px", se],
      text: [sl],
      "text-shadow": [sl],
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
        aspect: ["auto", "square", ka, V, k, le]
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
        columns: [se, V, k, q]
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
        object: W()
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
        overscroll: K()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": K()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": K()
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
        inset: be()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": be()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": be()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: be()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: be()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: be()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: be()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: be()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: be()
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
        z: [Bl, "auto", k, V]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [ka, "full", "auto", q, ...G()]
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
        flex: [se, ka, "auto", "initial", "none", V]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", se, k, V]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", se, k, V]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Bl, "first", "last", "none", k, V]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": De()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: Je()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": we()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": we()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": De()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: Je()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": we()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": we()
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
        "auto-cols": it()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": it()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: G()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": G()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": G()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...nt(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...Te(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...Te()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...nt()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...Te(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...Te(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": nt()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...Te(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...Te()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: G()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: G()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: G()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: G()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: G()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: G()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: G()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: G()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: G()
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
        "space-x": G()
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
        "space-y": G()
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
        size: U()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [q, "screen", ...U()]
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
          ...U()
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
          ...U()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...U()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...U()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...U()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", m, Ln, na]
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
        font: [o, k, qf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Hf, V]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Pv, V, y]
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
        tracking: [A, k, V]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [se, "none", k, qf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          C,
          ...G()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", k, V]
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
        list: ["disc", "decimal", "none", k, V]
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
        decoration: [...I(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [se, "from-font", "auto", k, na]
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
        "underline-offset": [se, "auto", k, V]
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
        indent: G()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", k, V]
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
        content: ["none", k, V]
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
        bg: ye()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: pe()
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
          }, Bl, k, V],
          radial: ["", k, V],
          conic: [Bl, k, V]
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
        from: M()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: M()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: M()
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
        rounded: H()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": H()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": H()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": H()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": H()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": H()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": H()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": H()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": H()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": H()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": H()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": H()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": H()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": H()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": H()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: w()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": w()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": w()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": w()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": w()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": w()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": w()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": w()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": w()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": w()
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
        "divide-y": w()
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
        border: [...I(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...I(), "hidden", "none"]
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
        outline: [...I(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [se, k, V]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", se, Ln, na]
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
          si,
          oi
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
        "inset-shadow": ["none", B, si, oi]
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
        ring: w()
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
        "ring-offset": [se, na]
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
        "inset-ring": w()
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
        "text-shadow": ["none", J, si, oi]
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
        opacity: [se, k, V]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ue(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ue()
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
        "mask-linear": [se]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": g()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": g()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": D()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": D()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": g()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": g()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": D()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": D()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": g()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": g()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": D()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": D()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": g()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": g()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": D()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": D()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": g()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": g()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": D()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": D()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": g()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": g()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": D()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": D()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": g()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": g()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": D()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": D()
      }],
      "mask-image-radial": [{
        "mask-radial": [k, V]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": g()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": g()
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
        "mask-radial-at": X()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [se]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": g()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": g()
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
        mask: ye()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: pe()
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
        mask: ["none", k, V]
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
          k,
          V
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Q()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [se, k, V]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [se, k, V]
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
          ae,
          si,
          oi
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
        grayscale: ["", se, k, V]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [se, k, V]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", se, k, V]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [se, k, V]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", se, k, V]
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
          k,
          V
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Q()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [se, k, V]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [se, k, V]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", se, k, V]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [se, k, V]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", se, k, V]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [se, k, V]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [se, k, V]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", se, k, V]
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
        "border-spacing": G()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": G()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": G()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", k, V]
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
        duration: [se, "initial", k, V]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", ce, k, V]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [se, k, V]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", ze, k, V]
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
        perspective: [oe, k, V]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": W()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: P()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": P()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": P()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": P()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: He()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": He()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": He()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": He()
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
        skew: We()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": We()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": We()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [k, V, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: W()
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
        translate: ft()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": ft()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": ft()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": ft()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", k, V]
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
        "scroll-m": G()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": G()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": G()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": G()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": G()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": G()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": G()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": G()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": G()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": G()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": G()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": G()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": G()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": G()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": G()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": G()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": G()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": G()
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
        "will-change": ["auto", "scroll", "contents", "transform", k, V]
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
        stroke: [se, Ln, na, qf]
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
function ia(...f) {
  return ug(rm(f));
}
function lm(f, y) {
  if (typeof f == "function")
    return f(y);
  f != null && (f.current = y);
}
function ig(...f) {
  return (y) => {
    let m = !1;
    const o = f.map((A) => {
      const C = lm(A, y);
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
var Bf = { exports: {} }, Vn = {};
var am;
function cg() {
  if (am) return Vn;
  am = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function m(o, A, C) {
    var R = null;
    if (C !== void 0 && (R = "" + C), A.key !== void 0 && (R = "" + A.key), "key" in A) {
      C = {};
      for (var q in A)
        q !== "key" && (C[q] = A[q]);
    } else C = A;
    return A = C.ref, {
      $$typeof: f,
      type: o,
      key: R,
      ref: A !== void 0 ? A : null,
      props: C
    };
  }
  return Vn.Fragment = y, Vn.jsx = m, Vn.jsxs = m, Vn;
}
var nm;
function fg() {
  return nm || (nm = 1, Bf.exports = cg()), Bf.exports;
}
var um = fg();
// @__NO_SIDE_EFFECTS__
function og(f) {
  const y = /* @__PURE__ */ rg(f), m = te.forwardRef((o, A) => {
    const { children: C, ...R } = o, q = te.Children.toArray(C), O = q.find(mg);
    if (O) {
      const p = O.props.children, j = q.map((B) => B === O ? te.Children.count(p) > 1 ? te.Children.only(null) : te.isValidElement(p) ? p.props.children : null : B);
      return /* @__PURE__ */ um.jsx(y, { ...R, ref: A, children: te.isValidElement(p) ? te.cloneElement(p, void 0, j) : null });
    }
    return /* @__PURE__ */ um.jsx(y, { ...R, ref: A, children: C });
  });
  return m.displayName = `${f}.Slot`, m;
}
var sg = /* @__PURE__ */ og("Slot");
// @__NO_SIDE_EFFECTS__
function rg(f) {
  const y = te.forwardRef((m, o) => {
    const { children: A, ...C } = m;
    if (te.isValidElement(A)) {
      const R = yg(A), q = hg(C, A.props);
      return A.type !== te.Fragment && (q.ref = o ? ig(o, R) : R), te.cloneElement(A, q);
    }
    return te.Children.count(A) > 1 ? te.Children.only(null) : null;
  });
  return y.displayName = `${f}.SlotClone`, y;
}
var dg = /* @__PURE__ */ Symbol("radix.slottable");
function mg(f) {
  return te.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === dg;
}
function hg(f, y) {
  const m = { ...y };
  for (const o in y) {
    const A = f[o], C = y[o];
    /^on[A-Z]/.test(o) ? A && C ? m[o] = (...q) => {
      const O = C(...q);
      return A(...q), O;
    } : A && (m[o] = A) : o === "style" ? m[o] = { ...A, ...C } : o === "className" && (m[o] = [A, C].filter(Boolean).join(" "));
  }
  return { ...f, ...m };
}
function yg(f) {
  let y = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, m = y && "isReactWarning" in y && y.isReactWarning;
  return m ? f.ref : (y = Object.getOwnPropertyDescriptor(f, "ref")?.get, m = y && "isReactWarning" in y && y.isReactWarning, m ? f.props.ref : f.props.ref || f.ref);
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
function Be({
  className: f,
  variant: y = "default",
  size: m = "default",
  asChild: o = !1,
  ...A
}) {
  const C = o ? sg : "button";
  return /* @__PURE__ */ te.createElement(
    C,
    {
      "data-slot": "button",
      "data-variant": y,
      "data-size": m,
      className: ia(vg({ variant: y, size: m, className: f })),
      ...A
    }
  );
}
function di({ className: f, type: y, ...m }) {
  return /* @__PURE__ */ te.createElement(
    "input",
    {
      type: y,
      "data-slot": "input",
      className: ia(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        f
      ),
      ...m
    }
  );
}
function gg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card",
      className: ia(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        f
      ),
      ...y
    }
  );
}
function pg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card-header",
      className: ia(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        f
      ),
      ...y
    }
  );
}
function bg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: ia("leading-none font-semibold", f),
      ...y
    }
  );
}
function Sg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: ia("text-sm text-muted-foreground", f),
      ...y
    }
  );
}
function Eg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: ia("px-6", f),
      ...y
    }
  );
}
function zg({ value: f, slot: y }) {
  const [m, o] = te.useState(""), [A, C] = te.useState(null), [R, q] = te.useState(!1), [O, p] = te.useState(""), [j, B] = te.useState(!1);
  h.useEffect(() => {
    let le = !0;
    const ce = async () => {
      const Y = await window.__TAURI__.core.invoke("ssh_unlocked").catch(() => !1);
      le && B(Y === !0);
    };
    ce();
    const ze = window.setInterval(ce, 3e3);
    return () => {
      le = !1, window.clearInterval(ze);
    };
  }, []);
  async function J(le) {
    q(!0), p(
      le ? "Enter your fresh PIN in the native YubiKey dialog." : "Checking saved certificate…"
    );
    try {
      const ce = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: le, slot: y }
      );
      C(ce), le && B(!0), p(
        ce.enabled ? ce.path ? le ? "Keep the client in the tray to allow new SSH connections." : "Saved certificate verified." : "Ready to enroll" : "SSH issuer not configured for this build."
      );
    } catch (ce) {
      C(null), p(String(ce));
    } finally {
      q(!1);
    }
  }
  h.useEffect(() => {
    J(!1);
  }, [f]);
  const [ae, ge] = te.useState("");
  h.useEffect(() => {
    const le = Uint8Array.from(
      atob(f.split(" ")[1]),
      (ce) => ce.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", le).then((ce) => {
      ge(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(ce))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => o("Could not verify fingerprint."));
  }, [f]);
  async function oe() {
    try {
      await navigator.clipboard.writeText(f), o("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      o("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ h.createElement("article", null, /* @__PURE__ */ h.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ h.createElement(cm, { size: 18 }), " SSH access · Slot ", y), /* @__PURE__ */ h.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ h.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, j ? "The tray agent is unlocked." : "Enter your PIV PIN in the desktop client to unlock SSH for up to five hours.", " ", "Lock from the tray at any time. The deadline never extends. Active connections remain open."), /* @__PURE__ */ h.createElement("p", { role: "status" }, O), A?.expires && /* @__PURE__ */ h.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ h.createElement("p", null, A.principal, " · Expires", " ", new Date(A.expires * 1e3).toLocaleString()), /* @__PURE__ */ h.createElement("code", { className: "block break-all text-xs select-all" }, A.path)), /* @__PURE__ */ h.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ h.createElement(
    Be,
    {
      disabled: j || R || !ae || A?.enabled === !1,
      onClick: () => J(!0)
    },
    j ? "SSH unlocked" : "Unlock SSH for 5 hours"
  ), j && /* @__PURE__ */ h.createElement(Be, { variant: "outline", onClick: async () => {
    await window.__TAURI__.core.invoke("lock_ssh"), B(!1), p("SSH locked. Open connections remain active.");
  } }, "Lock SSH now"), /* @__PURE__ */ h.createElement(
    Be,
    {
      variant: "outline",
      disabled: R,
      onClick: () => J(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ h.createElement("p", { className: "break-all font-mono text-xs" }, ae), A?.enabled === !1 && /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ h.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ h.createElement(Be, { disabled: !ae, onClick: oe }, /* @__PURE__ */ h.createElement(cv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ h.createElement("p", { "aria-live": "polite" }, m)), A && (!A.enabled || A.path) && /* @__PURE__ */ h.createElement(
    Tg,
    {
      key: A.path || f,
      publicKey: f,
      principal: A.principal
    }
  ));
}
function Tg({
  publicKey: f,
  principal: y
}) {
  const [m, o] = te.useState(!1), [A, C] = te.useState([]), [R, q] = te.useState(""), [O, p] = te.useState(""), j = A.length === 2 && A.every((ae) => ae.authenticated);
  function B() {
    C([]), p(""), q("");
  }
  async function J(ae) {
    if (ae.preventDefault(), m) return;
    const ge = new FormData(ae.currentTarget), oe = (ze) => String(ge.get(ze) || "").trim(), le = [oe("first"), oe("second")], ce = oe("user");
    if (B(), !ce || le.some((ze) => !ze) || le[0].toLowerCase() === le[1].toLowerCase()) {
      q("Enter your username and two different hosts.");
      return;
    }
    o(!0), q(
      "Checking both hosts with the tray agent. Cancel an unexpected PIN prompt."
    );
    try {
      const ze = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: ce, hosts: le, key: f, certificate: !!y }
      );
      C(ze), q(
        ze.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (ze) {
      q(String(ze));
    } finally {
      o(!1);
    }
  }
  return /* @__PURE__ */ h.createElement(
    "form",
    {
      onSubmit: J,
      onChange: B,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ h.createElement("h2", { className: "font-semibold" }, y ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ h.createElement("fieldset", { className: "grid gap-3", disabled: m }, /* @__PURE__ */ h.createElement("label", null, y ? "Certificate principal" : "SSH username", /* @__PURE__ */ h.createElement(
      di,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: y || "",
        readOnly: !!y,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ h.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ h.createElement("label", null, "First host", /* @__PURE__ */ h.createElement(
      di,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ h.createElement("label", null, "Second host", /* @__PURE__ */ h.createElement(
      di,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ h.createElement(Be, { type: "submit", variant: "outline" }, m ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ h.createElement("p", { role: "status" }, R),
    A.map((ae) => /* @__PURE__ */ h.createElement("p", { key: ae.host, className: "break-all" }, /* @__PURE__ */ h.createElement("strong", null, ae.host), " · ", ae.detail)),
    j && /* @__PURE__ */ h.createElement("section", null, /* @__PURE__ */ h.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ h.createElement("p", null, "Count PIN entries across both machines."), /* @__PURE__ */ h.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((ae) => /* @__PURE__ */ h.createElement(
      Be,
      {
        type: "button",
        key: ae,
        variant: O === ae ? "default" : "outline",
        "aria-pressed": O === ae,
        onClick: () => p(ae)
      },
      ae
    ))), /* @__PURE__ */ h.createElement("p", { "aria-live": "polite" }, O === "One" ? "One PIN covered both hosts in this test." : O === "None" ? "Both logins worked without a fresh PIN. The current SSH window is still active." : O ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function Ag(f, y) {
  function m(Y) {
    const X = new Set(Y.ekuOids ?? []), W = [];
    return X.has("1.3.6.1.5.5.7.3.2") && W.push("mTLS / client authentication"), X.has("1.3.6.1.5.5.7.3.4") && W.push("S/MIME email protection"), X.has("1.3.6.1.4.1.311.10.3.12") && W.push("Office document signing"), X.has("1.3.6.1.5.5.7.3.3") && W.push("code signing"), !W.length && X.size && W.push("Other certificate usage"), W.length || W.push("No enhanced key usage listed"), W.join(" / ");
  }
  function o(Y) {
    const X = Date.parse(Y);
    return Number.isNaN(X) ? Y : new Date(X).toLocaleString();
  }
  function A(Y) {
    const X = Date.parse(Y.notAfter);
    return !Number.isNaN(X) && X <= Date.now();
  }
  function C(Y) {
    return Y.expected_eku_oids ?? Y.expectedEkuOids ?? [];
  }
  function R(Y, X) {
    if (!X) return !0;
    const W = X.toLowerCase();
    return (Y.simpleName ?? "").toLowerCase() === W || (Y.subject ?? "").split(",").some((F) => F.trim().toLowerCase() === `cn=${W}`) || (Y.dnsNames ?? []).some(
      (F) => F.toLowerCase() === W
    ) || (Y.emailNames ?? []).some(
      (F) => F.toLowerCase() === W
    );
  }
  function q(Y) {
    const X = f?.profiles ?? [], W = new Map(
      (f?.profileIdentities ?? []).map((F) => [F.profileId, F])
    );
    return X.filter((F) => {
      const K = C(F), G = W.get(F.id), be = G ? R(Y, G.identity) || G.san && R(Y, G.san) : !1, De = K.length > 0 ? K.every((Je) => (Y.ekuOids ?? []).includes(Je)) : !0;
      return be || !f?.session && De;
    });
  }
  function O() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((Y) => Y.pki_mount ?? Y.pkiMount).filter(Boolean)
      )
    ];
  }
  function p(Y) {
    const W = q(Y).map((K) => K.pki_mount ?? K.pkiMount).find(Boolean);
    if (W) return W;
    const F = O();
    return F.length === 1 ? F[0] : null;
  }
  function j(Y) {
    const X = (Y.issuer ?? "").toLowerCase();
    return X.includes("northlake pki") || X.includes("northlake identity issuing ca") || X.includes("openbao");
  }
  function B(Y) {
    return q(Y).length > 0 || j(Y);
  }
  function J(Y) {
    const X = Y.issuer?.trim().toLowerCase();
    return X && X === Y.subject?.trim().toLowerCase() ? "Self-issued" : Y.thumbprint && [...y.values()].some(
      (F) => F.some((K) => K.thumbprint?.toLowerCase() === Y.thumbprint.toLowerCase())
    ) || j(Y) || /\bnorthlake\b/i.test(X || "") ? f.deploymentName || "OpenBao" : null;
  }
  function ae(Y, X) {
    const W = C(X);
    if (!W.length) return "";
    const F = W.filter(
      (K) => !(Y.ekuOids ?? []).includes(K)
    );
    return F.length ? ` Missing expected EKU ${F.join(", ")}.` : "";
  }
  function ge(Y) {
    const X = new Set(Y.ekuOids ?? []);
    return X.has("1.3.6.1.5.5.7.3.2") ? { label: "TLS client-auth ready", className: "good", message: "" } : X.size ? {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication."
    } : {
      label: "No client-auth EKU",
      className: "warning",
      message: "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present."
    };
  }
  function oe(Y) {
    return [...y.get(Y) ?? []].filter((W) => !A(W)).sort((W, F) => Date.parse(F.notAfter) - Date.parse(W.notAfter))[0] ?? null;
  }
  function le(Y) {
    if (A(Y))
      return { label: "Expired", className: "expired" };
    const X = q(Y);
    return X.length ? X.some((F) => oe(F.id)?.thumbprint?.toLowerCase() === Y.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : j(Y) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function ce(Y, X = 14) {
    const W = Date.parse(Y.notAfter);
    return !Number.isNaN(W) && W > Date.now() && W <= Date.now() + X * 24 * 60 * 60 * 1e3;
  }
  function ze(Y) {
    const X = q(Y);
    if (!X.length)
      return j(Y) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const W = X.map((G) => G.label).join(", "), F = X.map((G) => ae(Y, G)).filter(Boolean).join(" "), K = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${X.length > 1 ? "s" : ""} on ${K}: ${W}.${F}` : `Matches configured OpenBao profile EKU${X.length > 1 ? "s" : ""} on ${K}: ${W}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: m,
    formatCertificateDate: o,
    isExpired: A,
    matchingConfiguredProfiles: q,
    pkiMountForCertificate: p,
    isAppManageableCertificate: B,
    inventoryOrigin: J,
    tlsReadiness: ge,
    certificateLifecycle: le,
    expiringSoon: ce,
    configuredProfileLabel: ze
  };
}
const { invoke: Ie } = window.__TAURI__.core, _g = [
  ["mTLS", fm],
  ["SSH", cm],
  ["Inventory", om],
  ["Trust", yv],
  ["Settings", mv]
], Og = ["9a", "9c", "9d", "9e"];
function ri({ title: f, value: y, set: m, items: o }) {
  return /* @__PURE__ */ h.createElement("label", null, f, /* @__PURE__ */ h.createElement("select", { value: y, onChange: (A) => m(A.target.value) }, o.map((A) => /* @__PURE__ */ h.createElement("option", { key: A }, A))));
}
function wl({ title: f, detail: y, children: m }) {
  return /* @__PURE__ */ h.createElement(gg, null, /* @__PURE__ */ h.createElement(pg, null, /* @__PURE__ */ h.createElement(bg, null, f), y && /* @__PURE__ */ h.createElement(Sg, null, y)), /* @__PURE__ */ h.createElement(Eg, { className: "space-y-4" }, m));
}
function xg() {
  const [f, y] = te.useState(null), [m, o] = te.useState("mTLS"), [A, C] = te.useState("Windows"), [R, q] = te.useState(""), [O, p] = te.useState(!1), [j, B] = te.useState(!1), [J, ae] = te.useState("9a"), [ge, oe] = te.useState("eccp256"), [le, ce] = te.useState("once"), [ze, Y] = te.useState("never"), [X, W] = te.useState("9a"), F = te.useRef(0), K = te.useRef(!1);
  async function G() {
    const g = ++F.current;
    try {
      const Q = await Ie("get_app_status"), [P, He, We, ft] = await Promise.allSettled([
        Ie("list_embedded_roots"),
        Ie("list_all_personal_certificates"),
        Ie("list_yubikey_certificates"),
        Q.session ? Ie("list_certificate_status") : Promise.resolve([])
      ]);
      if (g !== F.current) return;
      y({
        status: Q,
        roots: P.value || [],
        personal: He.value || [],
        card: We.value || [],
        index: new Map(
          (ft.value || []).map((jt) => [jt.profileId, jt.certificates])
        ),
        errors: [P, He, We, ft].map(
          (jt) => jt.status === "rejected" ? String(jt.reason) : ""
        )
      });
    } catch (Q) {
      g === F.current && (y(null), q(String(Q)));
    }
  }
  te.useEffect(() => {
    let g = !1;
    const Q = window.__TAURI__.event.listen("session-changed", () => {
      g || G();
    });
    return G(), () => {
      g = !0, Q.then((P) => P());
    };
  }, []);
  async function be(g, Q = "Working…") {
    if (!K.current) {
      K.current = !0, B(!0), q(Q);
      try {
        q(await g() || "Done.");
      } catch (P) {
        q(String(P));
      } finally {
        await G(), K.current = !1, B(!1);
      }
    }
  }
  if (!f)
    return /* @__PURE__ */ h.createElement("main", null, /* @__PURE__ */ h.createElement("p", null, R || "Opening certificate stores…"), /* @__PURE__ */ h.createElement(Be, { onClick: G }, "Retry"));
  const { status: De, roots: Je, personal: we, card: it, index: nt, errors: Te } = f, z = De.session, U = Ag(De, nt), D = it.find((g) => g.slot === X), ye = D?.sshPublicKey, pe = De.profiles || [], r = it.find((g) => g.slot === J);
  function M(g, Q = null) {
    const P = Q?.slot || J;
    confirm(
      Q ? Q.certificate ? "Reuse the key in " + P + " and replace certificate " + Q.certificate.serialNumber + "?" : "Resume with the existing key in " + P + " for " + g.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + ge + " key in " + P + "? PIN " + le + ", touch " + ze + ". Interrupted issuance may leave a key on the card."
    ) && be(async () => {
      let He;
      try {
        He = await Ie("issue_yubikey_certificate", {
          request: {
            profileId: g.id,
            slot: P,
            algorithm: ge,
            pinPolicy: le,
            touchPolicy: ze,
            replaceExisting: !!Q,
            expectedThumbprint: Q?.certificate?.thumbprint ?? null
          }
        });
      } catch (We) {
        return String(We) + " · Check slot " + P + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + He.thumbprint + " · " + (He.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  const H = [], w = [];
  for (const g of we) {
    const Q = U.inventoryOrigin(g);
    Q ? H.push({ c: g, origin: Q }) : w.push(g);
  }
  function I(g, Q = null, P = null) {
    const He = U.pkiMountForCertificate(g), We = U.isAppManageableCertificate(g) && (Q || P && P !== "Self-issued"), ft = U.certificateLifecycle(g), jt = !Q && (ft.className === "neutral" || !We && !U.isExpired(g)) ? "Valid" : ft.label, kt = U.isExpired(g), Yl = U.tlsReadiness(g), Ja = U.matchingConfiguredProfiles(g), Gt = !Q && !We && kt;
    function kn() {
      confirm(
        Gt ? "Remove this expired local Windows copy only?" : "Revoke " + g.serialNumber + " at " + He + " and remove the certificate? SSH access remains active. " + (Q ? "The key remains in slot " + Q.slot + "." : "")
      ) && be(async () => (Q ? await Ie("remove_yubikey_certificate", {
        request: {
          slot: Q.slot,
          serialNumber: g.serialNumber,
          pkiMount: He
        }
      }) : await Ie("remove_personal_certificate", {
        request: {
          thumbprint: g.thumbprint,
          serialNumber: Gt ? "" : g.serialNumber,
          pkiMount: Gt ? null : He,
          revoke: !Gt
        }
      }), Gt ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ h.createElement("article", { key: g.thumbprint }, /* @__PURE__ */ h.createElement("div", { className: "cert-heading" }, /* @__PURE__ */ h.createElement("strong", null, g.simpleName || g.subject || g.thumbprint), P && /* @__PURE__ */ h.createElement("span", null, P)), /* @__PURE__ */ h.createElement("p", null, jt, " · ", Yl.label, " ", U.expiringSoon(g) && "· Expires soon"), /* @__PURE__ */ h.createElement("p", null, U.certificatePurpose(g), " ·", " ", g.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ h.createElement("p", null, "Expires ", U.formatCertificateDate(g.notAfter)), (Q || P && P !== "Self-issued") && /* @__PURE__ */ h.createElement("p", null, U.configuredProfileLabel(g)), Yl.message && /* @__PURE__ */ h.createElement("p", { role: "alert" }, Yl.message), /* @__PURE__ */ h.createElement("details", null, /* @__PURE__ */ h.createElement("summary", null, "Certificate details"), /* @__PURE__ */ h.createElement("p", null, g.subject), /* @__PURE__ */ h.createElement("p", null, "Issuer · ", g.issuer), /* @__PURE__ */ h.createElement("p", null, "Serial · ", g.serialNumber), /* @__PURE__ */ h.createElement("p", null, g.thumbprint), /* @__PURE__ */ h.createElement("p", null, [...g.emailNames || [], ...g.dnsNames || []].join(", "))), /* @__PURE__ */ h.createElement("div", { className: "flex flex-wrap gap-2" }, Q && We && Q.hasPrivateKey && Ja.map((jl) => /* @__PURE__ */ h.createElement(
      Be,
      {
        key: jl.id,
        disabled: !z,
        onClick: () => M(jl, Q)
      },
      "Renew ",
      jl.label
    )), (We || Gt) && /* @__PURE__ */ h.createElement(
      Be,
      {
        variant: "destructive",
        disabled: !Gt && (!z || !He),
        onClick: kn
      },
      Gt ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function ue() {
    if (O) {
      try {
        await Ie("cancel_login");
      } catch (g) {
        q(String(g));
      }
      return;
    }
    p(!0), q("Finish sign-in in your browser.");
    try {
      await Ie("login"), q("Signed in.");
    } catch (g) {
      q(String(g));
    } finally {
      p(!1), await G();
    }
  }
  return /* @__PURE__ */ h.createElement("main", null, /* @__PURE__ */ h.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("small", null, De.deploymentName), /* @__PURE__ */ h.createElement("h1", null, "Certificates")), /* @__PURE__ */ h.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ h.createElement(
    Be,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: j || O,
      onClick: G
    },
    /* @__PURE__ */ h.createElement(rv, { size: 16 })
  ), /* @__PURE__ */ h.createElement(
    Be,
    {
      disabled: j || !De.configured,
      onClick: () => z ? be(async () => (await Ie("logout"), "Signed out.")) : ue()
    },
    O ? "Cancel" : z ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ h.createElement("p", null, z ? z.identity + " · Session expires " + new Date(z.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke mTLS certificates."), !De.configured && /* @__PURE__ */ h.createElement("p", { role: "alert" }, De.configurationMessage), /* @__PURE__ */ h.createElement("nav", { className: "flex flex-wrap gap-1" }, _g.map(([g, Q]) => /* @__PURE__ */ h.createElement(
    Be,
    {
      key: g,
      variant: m === g ? "default" : "ghost",
      "aria-pressed": m === g,
      onClick: () => o(g)
    },
    /* @__PURE__ */ h.createElement(Q, { size: 15 }),
    g
  ))), R && /* @__PURE__ */ h.createElement("p", { role: "status" }, R), /* @__PURE__ */ h.createElement("fieldset", { disabled: j || O }, m === "mTLS" && /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(
    wl,
    {
      title: (De.deploymentName || "Northlake") + " mTLS",
      detail: "Choose where to create the private key for browser and client authentication."
    },
    /* @__PURE__ */ h.createElement("div", { role: "group", "aria-label": "Private key location", className: "key-location" }, /* @__PURE__ */ h.createElement(
      Be,
      {
        "aria-pressed": A === "Windows",
        variant: A === "Windows" ? "default" : "outline",
        onClick: () => C("Windows")
      },
      /* @__PURE__ */ h.createElement(fm, { size: 16 }),
      " Windows"
    ), /* @__PURE__ */ h.createElement(
      Be,
      {
        "aria-pressed": A === "YubiKey",
        variant: A === "YubiKey" ? "default" : "outline",
        onClick: () => C("YubiKey")
      },
      /* @__PURE__ */ h.createElement(om, { size: 16 }),
      " YubiKey PIV"
    )),
    /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, A === "Windows" ? "This PC only. Windows keeps the key in your user account." : "Portable. The YubiKey must be connected to use the certificate.", " ", "Each request creates a separate certificate. The private key stays where it was created.")
  ), A === "Windows" ? /* @__PURE__ */ h.createElement(
    wl,
    {
      title: "Windows personal store",
      detail: "Use this Windows account on this PC. The private key stays in the Windows software key store."
    },
    Te[3] && /* @__PURE__ */ h.createElement("p", { role: "alert" }, Te[3]),
    !pe.length && /* @__PURE__ */ h.createElement("p", null, "No profiles configured."),
    pe.map((g) => {
      const Q = nt.get(g.id) || [];
      return /* @__PURE__ */ h.createElement("article", { key: g.id }, /* @__PURE__ */ h.createElement("strong", null, g.label), /* @__PURE__ */ h.createElement("p", null, g.description), /* @__PURE__ */ h.createElement("p", null, Q.length, " installed ·", " ", Q.filter(U.isExpired).length, " expired"), /* @__PURE__ */ h.createElement(
        Be,
        {
          disabled: !z || !!Te[3],
          onClick: () => {
            confirm(
              Q.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && be(async () => {
              const P = await Ie("issue_certificate", {
                profileId: g.id,
                replaceExisting: Q.length > 0
              });
              return "Installed " + P.thumbprint + " " + (P.warnings || []).join(" ");
            });
          }
        },
        Q.length ? "Replace in Windows" : "Install in Windows"
      ));
    })
  ) : /* @__PURE__ */ h.createElement(
    wl,
    {
      title: "YubiKey PIV enrollment",
      detail: "Create a key on the card or reuse an existing key. If the card flashes, touch it. Slot writes use the card management key: factory-default and PIN-protected cards need no extra entry; only a custom key asks for hex in the native dialog."
    },
    Te[2] && /* @__PURE__ */ h.createElement("p", { role: "alert" }, Te[2]),
    /* @__PURE__ */ h.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ h.createElement(
      ri,
      {
        title: "Slot",
        value: J,
        set: ae,
        items: Og
      }
    ), /* @__PURE__ */ h.createElement(
      "fieldset",
      {
        disabled: !r || r.hasPrivateKey || !!r.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ h.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ h.createElement(
        ri,
        {
          title: "Algorithm",
          value: ge,
          set: oe,
          items: [
            "eccp256",
            "eccp384",
            "rsa2048",
            "rsa3072",
            "rsa4096"
          ]
        }
      ),
      /* @__PURE__ */ h.createElement(
        ri,
        {
          title: "PIN policy",
          value: le,
          set: ce,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ h.createElement(
        ri,
        {
          title: "Touch policy",
          value: ze,
          set: Y,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    J === "9a" && r?.hasPrivateKey && /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, "SSH can also use slot 9a. Renewing with the same key preserves its fingerprint. For a separate browser identity, choose Windows or an unused compatible slot."),
    J !== "9a" && /* @__PURE__ */ h.createElement("p", { role: "alert" }, "9a is the authentication slot. Other slots may not appear in browser certificate choosers."),
    !r?.hasPrivateKey && !r?.certificate && ze === "never" && /* @__PURE__ */ h.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !r?.hasPrivateKey && le === "never" && /* @__PURE__ */ h.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    r && (r.hasPrivateKey || r.certificate) && /* @__PURE__ */ h.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    r?.hasPrivateKey && !r.certificate && /* @__PURE__ */ h.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    r?.certificate && /* @__PURE__ */ h.createElement("div", { className: "slot-summary" }, /* @__PURE__ */ h.createElement("strong", null, "Slot ", J, " is occupied"), /* @__PURE__ */ h.createElement("p", null, r.certificate.simpleName || r.certificate.subject), /* @__PURE__ */ h.createElement("p", null, "Existing PIN and touch policies stay with this key. Review it in Inventory before replacing a certificate."), /* @__PURE__ */ h.createElement(Be, { variant: "outline", onClick: () => o("Inventory") }, "View installed certificates")),
    pe.map((g) => /* @__PURE__ */ h.createElement("article", { key: g.id }, /* @__PURE__ */ h.createElement("strong", null, g.label), /* @__PURE__ */ h.createElement("p", null, g.description), /* @__PURE__ */ h.createElement(
      Be,
      {
        disabled: !z || !r || !!r.certificate,
        onClick: () => M(g, r?.hasPrivateKey ? r : null)
      },
      r?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      J
    )))
  )), m === "Inventory" && /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement(
    wl,
    {
      title: "Installed certificates",
      detail: "Windows · Current user · Personal"
    },
    Te[1] ? /* @__PURE__ */ h.createElement("p", { role: "alert" }, Te[1]) : we.length ? /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement("div", { className: "cert-list" }, /* @__PURE__ */ h.createElement("h2", { className: "cert-label" }, De.deploymentName || "OpenBao", " and self-issued", /* @__PURE__ */ h.createElement("span", null, H.length)), H.map(({ c: g, origin: Q }) => I(g, null, Q)), !H.length && /* @__PURE__ */ h.createElement("p", null, "No matching certificates installed.")), w.length > 0 && /* @__PURE__ */ h.createElement("details", { className: "other-certs" }, /* @__PURE__ */ h.createElement("summary", null, "Not managed by this app ", /* @__PURE__ */ h.createElement("span", null, w.length)), w.map((g) => I(g)))) : /* @__PURE__ */ h.createElement("p", null, "No personal certificates.")
  ), /* @__PURE__ */ h.createElement(wl, { title: "On the YubiKey", detail: "PIV slots on the connected card" }, Te[2] && /* @__PURE__ */ h.createElement("p", { role: "alert" }, Te[2]), !it.length && !Te[2] && /* @__PURE__ */ h.createElement("p", null, "Connect a YubiKey and refresh."), it.map((g) => /* @__PURE__ */ h.createElement("div", { key: g.slot }, /* @__PURE__ */ h.createElement("strong", null, g.slot, " · ", g.label), /* @__PURE__ */ h.createElement("p", null, g.hasPrivateKey ? [
    g.keyAlgorithm,
    "PIN " + g.pinPolicy,
    "Touch " + g.touchPolicy
  ].join(" · ") : "No private key detected"), g.certificate ? I(g.certificate, g) : /* @__PURE__ */ h.createElement("p", null, "No certificate"))))), m === "SSH" && /* @__PURE__ */ h.createElement(
    wl,
    {
      title: "SSH access",
      detail: "Choose the slot configured for your SSH hosts. One approval covers both pilot hosts."
    },
    /* @__PURE__ */ h.createElement("div", { className: "flex gap-2" }, ["9a", "9d"].map((g) => /* @__PURE__ */ h.createElement(
      Be,
      {
        key: g,
        variant: X === g ? "default" : "outline",
        "aria-pressed": X === g,
        onClick: () => W(g)
      },
      g === "9a" ? "9a · Authentication" : "9d · Separate SSH key"
    ))),
    X === "9d" && /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, "Use a dedicated issuer client certificate in 9d. Check that the slot is empty before creating a key. Leave 9a in place for web sign-in."),
    Te[2] || (ye ? /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement("p", { className: "text-sm text-muted-foreground" }, "Current key: PIN ", D?.pinPolicy || "unknown", " · Touch ", D?.touchPolicy || "unknown", ".", D?.touchPolicy?.toLowerCase() === "cached" && " Touch is cached for 15 seconds.", " ", "New-key defaults never change existing keys."), /* @__PURE__ */ h.createElement(zg, { key: ye, value: ye, slot: X })) : /* @__PURE__ */ h.createElement("p", null, D && !D.hasPrivateKey && !D.certificate ? /* @__PURE__ */ h.createElement(h.Fragment, null, "Slot ", X, " is empty. Go to mTLS → YubiKey PIV and select ", X, " to create a key and client certificate.") : /* @__PURE__ */ h.createElement(h.Fragment, null, "Check slot ", X, " in Inventory and refresh. SSH requires a P-256 or RSA-2048 key and its client certificate.")))
  ), m === "Trust" && /* @__PURE__ */ h.createElement(
    wl,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    Te[0] || (Je.length ? Je.map((g) => /* @__PURE__ */ h.createElement("article", { key: g.id }, /* @__PURE__ */ h.createElement("strong", null, g.subject), /* @__PURE__ */ h.createElement("p", { className: "font-mono break-all" }, g.fingerprint), /* @__PURE__ */ h.createElement("p", null, g.installed ? "Trusted for this user" : g.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", g.notBefore, " – ", g.notAfter), /* @__PURE__ */ h.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ h.createElement(
      Be,
      {
        variant: g.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (g.installed ? "Remove trust for " : "Trust ") + g.subject + `?
` + g.fingerprint
          ) && be(
            () => Ie(
              g.installed ? "remove_root" : "install_root",
              { rootId: g.id }
            )
          );
        }
      },
      g.installed ? "Remove" : "Trust"
    ), g.installed && g.refreshable && /* @__PURE__ */ h.createElement(
      Be,
      {
        variant: "outline",
        onClick: () => be(async () => {
          const Q = await Ie("check_root_update", {
            rootId: g.id
          });
          return Q.installed ? "Already current." : confirm(
            `Trust updated root?
` + Q.subject + `
SHA256 ` + Q.fingerprint
          ) ? (await Ie("approve_root_update", {
            rootId: Q.id,
            expectedFingerprint: Q.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  ), m === "Settings" && /* @__PURE__ */ h.createElement(
    wl,
    {
      title: "Server settings",
      detail: De.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ h.createElement(
      Be,
      {
        variant: "outline",
        disabled: !De.configured,
        onClick: () => be(async () => "Connection trusted. " + ((await Ie("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ h.createElement(
      "form",
      {
        key: JSON.stringify(De.serverSettings),
        onSubmit: (g) => {
          g.preventDefault();
          const Q = Object.fromEntries(
            Array.from(new FormData(g.currentTarget), ([P, He]) => [
              P,
              String(He).trim() || null
            ])
          );
          be(async () => (await Ie("save_server_settings", {
            settings: { ...Q, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ h.createElement("fieldset", { disabled: !!z || O, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([g, Q]) => /* @__PURE__ */ h.createElement("label", { key: g }, Q, /* @__PURE__ */ h.createElement(
        di,
        {
          required: g !== "namespace",
          name: g,
          defaultValue: De.serverSettings[g] || ""
        }
      ))), /* @__PURE__ */ h.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ h.createElement(Be, { type: "submit" }, "Save settings"), /* @__PURE__ */ h.createElement(
        Be,
        {
          type: "button",
          variant: "outline",
          disabled: !De.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && be(async () => (await Ie("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
ev.createRoot(document.getElementById("root")).render(/* @__PURE__ */ h.createElement(xg, null));
