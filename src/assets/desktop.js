function Zy(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Nf = { exports: {} }, ue = {};
var Gd;
function Ky() {
  if (Gd) return ue;
  Gd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), A = /* @__PURE__ */ Symbol.for("react.profiler"), D = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), w = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), G = /* @__PURE__ */ Symbol.for("react.lazy"), q = /* @__PURE__ */ Symbol.for("react.activity"), K = Symbol.iterator;
  function ae(r) {
    return r === null || typeof r != "object" ? null : (r = K && r[K] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var Se = {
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
  function ce(r, _, R) {
    this.props = r, this.context = _, this.refs = le, this.updater = R || Se;
  }
  ce.prototype.isReactComponent = {}, ce.prototype.setState = function(r, _) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, _, "setState");
  }, ce.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function _e() {
  }
  _e.prototype = ce.prototype;
  function j(r, _, R) {
    this.props = r, this.context = _, this.refs = le, this.updater = R || Se;
  }
  var k = j.prototype = new _e();
  k.constructor = j, oe(k, ce.prototype), k.isPureReactComponent = !0;
  var W = Array.isArray;
  function F() {
  }
  var J = { H: null, A: null, T: null, S: null }, X = Object.prototype.hasOwnProperty;
  function ye(r, _, R) {
    var Y = R.ref;
    return {
      $$typeof: f,
      type: r,
      key: _,
      ref: Y !== void 0 ? Y : null,
      props: R
    };
  }
  function Ue(r, _) {
    return ye(r.type, _, r.props);
  }
  function Ie(r) {
    return typeof r == "object" && r !== null && r.$$typeof === f;
  }
  function je(r) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(R) {
      return _[R];
    });
  }
  var ft = /\/+/g;
  function it(r, _) {
    return typeof r == "object" && r !== null && r.key != null ? je("" + r.key) : _.toString(36);
  }
  function Te(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(F, F) : (r.status = "pending", r.then(
          function(_) {
            r.status === "pending" && (r.status = "fulfilled", r.value = _);
          },
          function(_) {
            r.status === "pending" && (r.status = "rejected", r.reason = _);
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
  function E(r, _, R, Y, I) {
    var ne = typeof r;
    (ne === "undefined" || ne === "boolean") && (r = null);
    var P = !1;
    if (r === null) P = !0;
    else
      switch (ne) {
        case "bigint":
        case "string":
        case "number":
          P = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case f:
            case y:
              P = !0;
              break;
            case G:
              return P = r._init, E(
                P(r._payload),
                _,
                R,
                Y,
                I
              );
          }
      }
    if (P)
      return I = I(r), P = Y === "" ? "." + it(r, 0) : Y, W(I) ? (R = "", P != null && (R = P.replace(ft, "$&/") + "/"), E(I, _, R, "", function(be) {
        return be;
      })) : I != null && (Ie(I) && (I = Ue(
        I,
        R + (I.key == null || r && r.key === I.key ? "" : ("" + I.key).replace(
          ft,
          "$&/"
        ) + "/") + P
      )), _.push(I)), 1;
    P = 0;
    var z = Y === "" ? "." : Y + ":";
    if (W(r))
      for (var B = 0; B < r.length; B++)
        Y = r[B], ne = z + it(Y, B), P += E(
          Y,
          _,
          R,
          ne,
          I
        );
    else if (B = ae(r), typeof B == "function")
      for (r = B.call(r), B = 0; !(Y = r.next()).done; )
        Y = Y.value, ne = z + it(Y, B++), P += E(
          Y,
          _,
          R,
          ne,
          I
        );
    else if (ne === "object") {
      if (typeof r.then == "function")
        return E(
          Te(r),
          _,
          R,
          Y,
          I
        );
      throw _ = String(r), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return P;
  }
  function U(r, _, R) {
    if (r == null) return r;
    var Y = [], I = 0;
    return E(r, Y, "", "", function(ne) {
      return _.call(R, ne, I++);
    }), Y;
  }
  function C(r) {
    if (r._status === -1) {
      var _ = r._result;
      _ = _(), _.then(
        function(R) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = R);
        },
        function(R) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = R);
        }
      ), r._status === -1 && (r._status = 0, r._result = _);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  }, pe = {
    map: U,
    forEach: function(r, _, R) {
      U(
        r,
        function() {
          _.apply(this, arguments);
        },
        R
      );
    },
    count: function(r) {
      var _ = 0;
      return U(r, function() {
        _++;
      }), _;
    },
    toArray: function(r) {
      return U(r, function(_) {
        return _;
      }) || [];
    },
    only: function(r) {
      if (!Ie(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return ue.Activity = q, ue.Children = pe, ue.Component = ce, ue.Fragment = h, ue.Profiler = A, ue.PureComponent = j, ue.StrictMode = o, ue.Suspense = x, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, ue.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return J.H.useMemoCache(r);
    }
  }, ue.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, ue.cacheSignal = function() {
    return null;
  }, ue.cloneElement = function(r, _, R) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var Y = oe({}, r.props), I = r.key;
    if (_ != null)
      for (ne in _.key !== void 0 && (I = "" + _.key), _)
        !X.call(_, ne) || ne === "key" || ne === "__self" || ne === "__source" || ne === "ref" && _.ref === void 0 || (Y[ne] = _[ne]);
    var ne = arguments.length - 2;
    if (ne === 1) Y.children = R;
    else if (1 < ne) {
      for (var P = Array(ne), z = 0; z < ne; z++)
        P[z] = arguments[z + 2];
      Y.children = P;
    }
    return ye(r.type, I, Y);
  }, ue.createContext = function(r) {
    return r = {
      $$typeof: H,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: D,
      _context: r
    }, r;
  }, ue.createElement = function(r, _, R) {
    var Y, I = {}, ne = null;
    if (_ != null)
      for (Y in _.key !== void 0 && (ne = "" + _.key), _)
        X.call(_, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (I[Y] = _[Y]);
    var P = arguments.length - 2;
    if (P === 1) I.children = R;
    else if (1 < P) {
      for (var z = Array(P), B = 0; B < P; B++)
        z[B] = arguments[B + 2];
      I.children = z;
    }
    if (r && r.defaultProps)
      for (Y in P = r.defaultProps, P)
        I[Y] === void 0 && (I[Y] = P[Y]);
    return ye(r, ne, I);
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(r) {
    return { $$typeof: w, render: r };
  }, ue.isValidElement = Ie, ue.lazy = function(r) {
    return {
      $$typeof: G,
      _payload: { _status: -1, _result: r },
      _init: C
    };
  }, ue.memo = function(r, _) {
    return {
      $$typeof: g,
      type: r,
      compare: _ === void 0 ? null : _
    };
  }, ue.startTransition = function(r) {
    var _ = J.T, R = {};
    J.T = R;
    try {
      var Y = r(), I = J.S;
      I !== null && I(R, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(F, ve);
    } catch (ne) {
      ve(ne);
    } finally {
      _ !== null && R.types !== null && (_.types = R.types), J.T = _;
    }
  }, ue.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, ue.use = function(r) {
    return J.H.use(r);
  }, ue.useActionState = function(r, _, R) {
    return J.H.useActionState(r, _, R);
  }, ue.useCallback = function(r, _) {
    return J.H.useCallback(r, _);
  }, ue.useContext = function(r) {
    return J.H.useContext(r);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(r, _) {
    return J.H.useDeferredValue(r, _);
  }, ue.useEffect = function(r, _) {
    return J.H.useEffect(r, _);
  }, ue.useEffectEvent = function(r) {
    return J.H.useEffectEvent(r);
  }, ue.useId = function() {
    return J.H.useId();
  }, ue.useImperativeHandle = function(r, _, R) {
    return J.H.useImperativeHandle(r, _, R);
  }, ue.useInsertionEffect = function(r, _) {
    return J.H.useInsertionEffect(r, _);
  }, ue.useLayoutEffect = function(r, _) {
    return J.H.useLayoutEffect(r, _);
  }, ue.useMemo = function(r, _) {
    return J.H.useMemo(r, _);
  }, ue.useOptimistic = function(r, _) {
    return J.H.useOptimistic(r, _);
  }, ue.useReducer = function(r, _, R) {
    return J.H.useReducer(r, _, R);
  }, ue.useRef = function(r) {
    return J.H.useRef(r);
  }, ue.useState = function(r) {
    return J.H.useState(r);
  }, ue.useSyncExternalStore = function(r, _, R) {
    return J.H.useSyncExternalStore(
      r,
      _,
      R
    );
  }, ue.useTransition = function() {
    return J.H.useTransition();
  }, ue.version = "19.2.3", ue;
}
var kd;
function Yf() {
  return kd || (kd = 1, Nf.exports = Ky()), Nf.exports;
}
var te = Yf();
const m = /* @__PURE__ */ Zy(te);
var Cf = { exports: {} }, Qn = {}, Df = { exports: {} }, Uf = {};
var Xd;
function Jy() {
  return Xd || (Xd = 1, (function(f) {
    function y(E, U) {
      var C = E.length;
      E.push(U);
      e: for (; 0 < C; ) {
        var ve = C - 1 >>> 1, pe = E[ve];
        if (0 < A(pe, U))
          E[ve] = U, E[C] = pe, C = ve;
        else break e;
      }
    }
    function h(E) {
      return E.length === 0 ? null : E[0];
    }
    function o(E) {
      if (E.length === 0) return null;
      var U = E[0], C = E.pop();
      if (C !== U) {
        E[0] = C;
        e: for (var ve = 0, pe = E.length, r = pe >>> 1; ve < r; ) {
          var _ = 2 * (ve + 1) - 1, R = E[_], Y = _ + 1, I = E[Y];
          if (0 > A(R, C))
            Y < pe && 0 > A(I, R) ? (E[ve] = I, E[Y] = C, ve = Y) : (E[ve] = R, E[_] = C, ve = _);
          else if (Y < pe && 0 > A(I, C))
            E[ve] = I, E[Y] = C, ve = Y;
          else break e;
        }
      }
      return U;
    }
    function A(E, U) {
      var C = E.sortIndex - U.sortIndex;
      return C !== 0 ? C : E.id - U.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var D = performance;
      f.unstable_now = function() {
        return D.now();
      };
    } else {
      var H = Date, w = H.now();
      f.unstable_now = function() {
        return H.now() - w;
      };
    }
    var x = [], g = [], G = 1, q = null, K = 3, ae = !1, Se = !1, oe = !1, le = !1, ce = typeof setTimeout == "function" ? setTimeout : null, _e = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function k(E) {
      for (var U = h(g); U !== null; ) {
        if (U.callback === null) o(g);
        else if (U.startTime <= E)
          o(g), U.sortIndex = U.expirationTime, y(x, U);
        else break;
        U = h(g);
      }
    }
    function W(E) {
      if (oe = !1, k(E), !Se)
        if (h(x) !== null)
          Se = !0, F || (F = !0, je());
        else {
          var U = h(g);
          U !== null && Te(W, U.startTime - E);
        }
    }
    var F = !1, J = -1, X = 5, ye = -1;
    function Ue() {
      return le ? !0 : !(f.unstable_now() - ye < X);
    }
    function Ie() {
      if (le = !1, F) {
        var E = f.unstable_now();
        ye = E;
        var U = !0;
        try {
          e: {
            Se = !1, oe && (oe = !1, _e(J), J = -1), ae = !0;
            var C = K;
            try {
              t: {
                for (k(E), q = h(x); q !== null && !(q.expirationTime > E && Ue()); ) {
                  var ve = q.callback;
                  if (typeof ve == "function") {
                    q.callback = null, K = q.priorityLevel;
                    var pe = ve(
                      q.expirationTime <= E
                    );
                    if (E = f.unstable_now(), typeof pe == "function") {
                      q.callback = pe, k(E), U = !0;
                      break t;
                    }
                    q === h(x) && o(x), k(E);
                  } else o(x);
                  q = h(x);
                }
                if (q !== null) U = !0;
                else {
                  var r = h(g);
                  r !== null && Te(
                    W,
                    r.startTime - E
                  ), U = !1;
                }
              }
              break e;
            } finally {
              q = null, K = C, ae = !1;
            }
            U = void 0;
          }
        } finally {
          U ? je() : F = !1;
        }
      }
    }
    var je;
    if (typeof j == "function")
      je = function() {
        j(Ie);
      };
    else if (typeof MessageChannel < "u") {
      var ft = new MessageChannel(), it = ft.port2;
      ft.port1.onmessage = Ie, je = function() {
        it.postMessage(null);
      };
    } else
      je = function() {
        ce(Ie, 0);
      };
    function Te(E, U) {
      J = ce(function() {
        E(f.unstable_now());
      }, U);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(E) {
      E.callback = null;
    }, f.unstable_forceFrameRate = function(E) {
      0 > E || 125 < E ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < E ? Math.floor(1e3 / E) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return K;
    }, f.unstable_next = function(E) {
      switch (K) {
        case 1:
        case 2:
        case 3:
          var U = 3;
          break;
        default:
          U = K;
      }
      var C = K;
      K = U;
      try {
        return E();
      } finally {
        K = C;
      }
    }, f.unstable_requestPaint = function() {
      le = !0;
    }, f.unstable_runWithPriority = function(E, U) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var C = K;
      K = E;
      try {
        return U();
      } finally {
        K = C;
      }
    }, f.unstable_scheduleCallback = function(E, U, C) {
      var ve = f.unstable_now();
      switch (typeof C == "object" && C !== null ? (C = C.delay, C = typeof C == "number" && 0 < C ? ve + C : ve) : C = ve, E) {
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
      return pe = C + pe, E = {
        id: G++,
        callback: U,
        priorityLevel: E,
        startTime: C,
        expirationTime: pe,
        sortIndex: -1
      }, C > ve ? (E.sortIndex = C, y(g, E), h(x) === null && E === h(g) && (oe ? (_e(J), J = -1) : oe = !0, Te(W, C - ve))) : (E.sortIndex = pe, y(x, E), Se || ae || (Se = !0, F || (F = !0, je()))), E;
    }, f.unstable_shouldYield = Ue, f.unstable_wrapCallback = function(E) {
      var U = K;
      return function() {
        var C = K;
        K = U;
        try {
          return E.apply(this, arguments);
        } finally {
          K = C;
        }
      };
    };
  })(Uf)), Uf;
}
var Qd;
function Wy() {
  return Qd || (Qd = 1, Df.exports = Jy()), Df.exports;
}
var Rf = { exports: {} }, ct = {};
var Ld;
function $y() {
  if (Ld) return ct;
  Ld = 1;
  var f = Yf();
  function y(x) {
    var g = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var G = 2; G < arguments.length; G++)
        g += "&args[]=" + encodeURIComponent(arguments[G]);
    }
    return "Minified React error #" + x + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h() {
  }
  var o = {
    d: {
      f: h,
      r: function() {
        throw Error(y(522));
      },
      D: h,
      C: h,
      L: h,
      m: h,
      X: h,
      S: h,
      M: h
    },
    p: 0,
    findDOMNode: null
  }, A = /* @__PURE__ */ Symbol.for("react.portal");
  function D(x, g, G) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: A,
      key: q == null ? null : "" + q,
      children: x,
      containerInfo: g,
      implementation: G
    };
  }
  var H = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function w(x, g) {
    if (x === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ct.createPortal = function(x, g) {
    var G = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(y(299));
    return D(x, g, null, G);
  }, ct.flushSync = function(x) {
    var g = H.T, G = o.p;
    try {
      if (H.T = null, o.p = 2, x) return x();
    } finally {
      H.T = g, o.p = G, o.d.f();
    }
  }, ct.preconnect = function(x, g) {
    typeof x == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(x, g));
  }, ct.prefetchDNS = function(x) {
    typeof x == "string" && o.d.D(x);
  }, ct.preinit = function(x, g) {
    if (typeof x == "string" && g && typeof g.as == "string") {
      var G = g.as, q = w(G, g.crossOrigin), K = typeof g.integrity == "string" ? g.integrity : void 0, ae = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      G === "style" ? o.d.S(
        x,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: q,
          integrity: K,
          fetchPriority: ae
        }
      ) : G === "script" && o.d.X(x, {
        crossOrigin: q,
        integrity: K,
        fetchPriority: ae,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ct.preinitModule = function(x, g) {
    if (typeof x == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var G = w(
            g.as,
            g.crossOrigin
          );
          o.d.M(x, {
            crossOrigin: G,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(x);
  }, ct.preload = function(x, g) {
    if (typeof x == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var G = g.as, q = w(G, g.crossOrigin);
      o.d.L(x, G, {
        crossOrigin: q,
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
  }, ct.preloadModule = function(x, g) {
    if (typeof x == "string")
      if (g) {
        var G = w(g.as, g.crossOrigin);
        o.d.m(x, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: G,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(x);
  }, ct.requestFormReset = function(x) {
    o.d.r(x);
  }, ct.unstable_batchedUpdates = function(x, g) {
    return x(g);
  }, ct.useFormState = function(x, g, G) {
    return H.H.useFormState(x, g, G);
  }, ct.useFormStatus = function() {
    return H.H.useHostTransitionStatus();
  }, ct.version = "19.2.3", ct;
}
var Vd;
function Fy() {
  if (Vd) return Rf.exports;
  Vd = 1;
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
  var f = Wy(), y = Yf(), h = Fy();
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
  function D(e) {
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
  function H(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function w(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function x(e) {
    if (D(e) !== e)
      throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = D(e), t === null) throw Error(o(188));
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
          if (u === l) return x(n), e;
          if (u === a) return x(n), t;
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
  function G(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = G(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var q = Object.assign, K = /* @__PURE__ */ Symbol.for("react.element"), ae = /* @__PURE__ */ Symbol.for("react.transitional.element"), Se = /* @__PURE__ */ Symbol.for("react.portal"), oe = /* @__PURE__ */ Symbol.for("react.fragment"), le = /* @__PURE__ */ Symbol.for("react.strict_mode"), ce = /* @__PURE__ */ Symbol.for("react.profiler"), _e = /* @__PURE__ */ Symbol.for("react.consumer"), j = /* @__PURE__ */ Symbol.for("react.context"), k = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), J = /* @__PURE__ */ Symbol.for("react.memo"), X = /* @__PURE__ */ Symbol.for("react.lazy"), ye = /* @__PURE__ */ Symbol.for("react.activity"), Ue = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), Ie = Symbol.iterator;
  function je(e) {
    return e === null || typeof e != "object" ? null : (e = Ie && e[Ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ft = /* @__PURE__ */ Symbol.for("react.client.reference");
  function it(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ft ? null : e.displayName || e.name || null;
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
      case ye:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Se:
          return "Portal";
        case j:
          return e.displayName || "Context";
        case _e:
          return (e._context.displayName || "Context") + ".Consumer";
        case k:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case J:
          return t = e.displayName || null, t !== null ? t : it(e.type) || "Memo";
        case X:
          t = e._payload, e = e._init;
          try {
            return it(e(t));
          } catch {
          }
      }
    return null;
  }
  var Te = Array.isArray, E = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, C = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ve = [], pe = -1;
  function r(e) {
    return { current: e };
  }
  function _(e) {
    0 > pe || (e.current = ve[pe], ve[pe] = null, pe--);
  }
  function R(e, t) {
    pe++, ve[pe] = e.current, e.current = t;
  }
  var Y = r(null), I = r(null), ne = r(null), P = r(null);
  function z(e, t) {
    switch (R(ne, t), R(I, e), R(Y, null), t.nodeType) {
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
    _(Y), R(Y, e);
  }
  function B() {
    _(Y), _(I), _(ne);
  }
  function be(e) {
    e.memoizedState !== null && R(P, e);
    var t = Y.current, l = sd(t, e.type);
    t !== l && (R(I, e), R(Y, l));
  }
  function He(e) {
    I.current === e && (_(Y), _(I)), P.current === e && (_(P), jn._currentValue = C);
  }
  var We, Yt;
  function st(e) {
    if (We === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        We = t && t[1] || "", Yt = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + We + e + Yt;
  }
  var qe = !1;
  function Kt(e, t) {
    if (!e || qe) return "";
    qe = !0;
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
                  var S = T;
                }
                Reflect.construct(e, [], N);
              } else {
                try {
                  N.call();
                } catch (T) {
                  S = T;
                }
                e.call(N.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (T) {
                S = T;
              }
              (N = e()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (T) {
            if (T && S && typeof T.stack == "string")
              return [T.stack, S.stack];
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
      qe = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? st(l) : "";
  }
  function hi(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return st(e.type);
      case 16:
        return st("Lazy");
      case 13:
        return e.child !== t && t !== null ? st("Suspense Fallback") : st("Suspense");
      case 19:
        return st("SuspenseList");
      case 0:
      case 15:
        return Kt(e.type, !1);
      case 11:
        return Kt(e.type.render, !1);
      case 1:
        return Kt(e.type, !0);
      case 31:
        return st("Activity");
      default:
        return "";
    }
  }
  function jt(e) {
    try {
      var t = "", l = null;
      do
        t += hi(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Wa = Object.prototype.hasOwnProperty, Gl = f.unstable_scheduleCallback, yi = f.unstable_cancelCallback, Am = f.unstable_shouldYield, _m = f.unstable_requestPaint, pt = f.unstable_now, Om = f.unstable_getCurrentPriorityLevel, Gf = f.unstable_ImmediatePriority, kf = f.unstable_UserBlockingPriority, Zn = f.unstable_NormalPriority, xm = f.unstable_LowPriority, Xf = f.unstable_IdlePriority, Mm = f.log, Nm = f.unstable_setDisableYieldValue, $a = null, bt = null;
  function ml(e) {
    if (typeof Mm == "function" && Nm(e), bt && typeof bt.setStrictMode == "function")
      try {
        bt.setStrictMode($a, e);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Um, Cm = Math.log, Dm = Math.LN2;
  function Um(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Cm(e) / Dm | 0) | 0;
  }
  var Kn = 256, Jn = 262144, Wn = 4194304;
  function kl(e) {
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
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = kl(a) : (i &= c, i !== 0 ? n = kl(i) : l || (l = c & ~e, l !== 0 && (n = kl(l))))) : (c = a & ~u, c !== 0 ? n = kl(c) : i !== 0 ? n = kl(i) : l || (l = a & ~e, l !== 0 && (n = kl(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Fa(e, t) {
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
  function Qf() {
    var e = Wn;
    return Wn <<= 1, (Wn & 62914560) === 0 && (Wn = 4194304), e;
  }
  function vi(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Ia(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Hm(e, t, l, a, n, u) {
    var i = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, s = e.expirationTimes, b = e.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var O = 31 - St(l), N = 1 << O;
      c[O] = 0, s[O] = -1;
      var S = b[O];
      if (S !== null)
        for (b[O] = null, O = 0; O < S.length; O++) {
          var T = S[O];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~N;
    }
    a !== 0 && Lf(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t));
  }
  function Lf(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - St(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Vf(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - St(l), n = 1 << a;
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
  var hl = Math.random().toString(36).slice(2), tt = "__reactFiber$" + hl, rt = "__reactProps$" + hl, fa = "__reactContainer$" + hl, bi = "__reactEvents$" + hl, wm = "__reactListeners$" + hl, Bm = "__reactHandles$" + hl, Wf = "__reactResources$" + hl, Pa = "__reactMarker$" + hl;
  function Si(e) {
    delete e[tt], delete e[rt], delete e[bi], delete e[wm], delete e[Bm];
  }
  function oa(e) {
    var t = e[tt];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[fa] || l[tt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = gd(e); e !== null; ) {
            if (l = e[tt]) return l;
            e = gd(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function sa(e) {
    if (e = e[tt] || e[fa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function en(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ra(e) {
    var t = e[Wf];
    return t || (t = e[Wf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Pe(e) {
    e[Pa] = !0;
  }
  var $f = /* @__PURE__ */ new Set(), Ff = {};
  function Xl(e, t) {
    da(e, t), da(e + "Capture", t);
  }
  function da(e, t) {
    for (Ff[e] = t, e = 0; e < t.length; e++)
      $f.add(t[e]);
  }
  var qm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), If = {}, Pf = {};
  function Ym(e) {
    return Wa.call(Pf, e) ? !0 : Wa.call(If, e) ? !1 : qm.test(e) ? Pf[e] = !0 : (If[e] = !0, !1);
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
  function Jt(e, t, l, a) {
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
  function Mt(e) {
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
  function Nt(e) {
    return e.replace(
      Gm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function zi(e, t, l, a, n, u, i, c) {
    e.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? e.type = i : e.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Mt(t)) : e.value !== "" + Mt(t) && (e.value = "" + Mt(t)) : i !== "submit" && i !== "reset" || e.removeAttribute("value"), t != null ? Ti(e, i, Mt(t)) : l != null ? Ti(e, i, Mt(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Mt(c) : e.removeAttribute("name");
  }
  function lo(e, t, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Ei(e);
        return;
      }
      l = l != null ? "" + Mt(l) : "", t = t != null ? "" + Mt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.name = i), Ei(e);
  }
  function Ti(e, t, l) {
    t === "number" && Pn(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function ma(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Mt(l), t = null, n = 0; n < e.length; n++) {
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
    if (t != null && (t = "" + Mt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Mt(l) : "";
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
    l = Mt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Ei(e);
  }
  function ha(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var km = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function uo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || km.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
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
  var Xm = /* @__PURE__ */ new Map([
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
  ]), Qm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function eu(e) {
    return Qm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Wt() {
  }
  var _i = null;
  function Oi(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ya = null, va = null;
  function co(e) {
    var t = sa(e);
    if (t && (e = t.stateNode)) {
      var l = e[rt] || null;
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
              'input[name="' + Nt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[rt] || null;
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
          t = l.value, t != null && ma(e, !!l.multiple, t, !1);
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
      if (xi = !1, (ya !== null || va !== null) && (ku(), ya && (t = ya, e = va, va = ya = null, co(t), e)))
        for (t = 0; t < e.length; t++) co(e[t]);
    }
  }
  function tn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[rt] || null;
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
  var $t = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Mi = !1;
  if ($t)
    try {
      var ln = {};
      Object.defineProperty(ln, "passive", {
        get: function() {
          Mi = !0;
        }
      }), window.addEventListener("test", ln, ln), window.removeEventListener("test", ln, ln);
    } catch {
      Mi = !1;
    }
  var yl = null, Ni = null, tu = null;
  function oo() {
    if (tu) return tu;
    var e, t = Ni, l = t.length, a, n = "value" in yl ? yl.value : yl.textContent, u = n.length;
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
  function dt(e) {
    function t(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? au : so, this.isPropagationStopped = so, this;
    }
    return q(t.prototype, {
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
  }, nu = dt(Ql), an = q({}, Ql, { view: 0, detail: 0 }), Lm = dt(an), Ci, Di, nn, uu = q({}, an, {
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
      return "movementX" in e ? e.movementX : (e !== nn && (nn && e.type === "mousemove" ? (Ci = e.screenX - nn.screenX, Di = e.screenY - nn.screenY) : Di = Ci = 0, nn = e), Ci);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Di;
    }
  }), ro = dt(uu), Vm = q({}, uu, { dataTransfer: 0 }), Zm = dt(Vm), Km = q({}, an, { relatedTarget: 0 }), Ui = dt(Km), Jm = q({}, Ql, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wm = dt(Jm), $m = q({}, Ql, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Fm = dt($m), Im = q({}, Ql, { data: 0 }), mo = dt(Im), Pm = {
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
  var ah = q({}, an, {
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
  }), nh = dt(ah), uh = q({}, uu, {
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
  }), ho = dt(uh), ih = q({}, an, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ri
  }), ch = dt(ih), fh = q({}, Ql, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), oh = dt(fh), sh = q({}, uu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rh = dt(sh), dh = q({}, Ql, {
    newState: 0,
    oldState: 0
  }), mh = dt(dh), hh = [9, 13, 27, 32], Hi = $t && "CompositionEvent" in window, un = null;
  $t && "documentMode" in document && (un = document.documentMode);
  var yh = $t && "TextEvent" in window && !un, yo = $t && (!Hi || un && 8 < un && 11 >= un), vo = " ", go = !1;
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
  var ga = !1;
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
    if (ga)
      return e === "compositionend" || !Hi && po(e, t) ? (e = oo(), tu = Ni = yl = null, ga = !1, e) : null;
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
    ya ? va ? va.push(a) : va = [a] : ya = a, t = Ju(t, "onChange"), 0 < t.length && (l = new nu(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var cn = null, fn = null;
  function bh(e) {
    ad(e, 0);
  }
  function iu(e) {
    var t = en(e);
    if (to(t)) return e;
  }
  function zo(e, t) {
    if (e === "change") return t;
  }
  var To = !1;
  if ($t) {
    var wi;
    if ($t) {
      var Bi = "oninput" in document;
      if (!Bi) {
        var Ao = document.createElement("div");
        Ao.setAttribute("oninput", "return;"), Bi = typeof Ao.oninput == "function";
      }
      wi = Bi;
    } else wi = !1;
    To = wi && (!document.documentMode || 9 < document.documentMode);
  }
  function _o() {
    cn && (cn.detachEvent("onpropertychange", Oo), fn = cn = null);
  }
  function Oo(e) {
    if (e.propertyName === "value" && iu(fn)) {
      var t = [];
      Eo(
        t,
        fn,
        e,
        Oi(e)
      ), fo(bh, t);
    }
  }
  function Sh(e, t, l) {
    e === "focusin" ? (_o(), cn = t, fn = l, cn.attachEvent("onpropertychange", Oo)) : e === "focusout" && _o();
  }
  function Eh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return iu(fn);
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
  var Et = typeof Object.is == "function" ? Object.is : Ah;
  function on(e, t) {
    if (Et(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Wa.call(t, n) || !Et(e[n], t[n]))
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
  function qi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _h = $t && "documentMode" in document && 11 >= document.documentMode, pa = null, Yi = null, sn = null, ji = !1;
  function Do(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ji || pa == null || pa !== Pn(a) || (a = pa, "selectionStart" in a && qi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), sn && on(sn, a) || (sn = a, a = Ju(Yi, "onSelect"), 0 < a.length && (t = new nu(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = pa)));
  }
  function Ll(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var ba = {
    animationend: Ll("Animation", "AnimationEnd"),
    animationiteration: Ll("Animation", "AnimationIteration"),
    animationstart: Ll("Animation", "AnimationStart"),
    transitionrun: Ll("Transition", "TransitionRun"),
    transitionstart: Ll("Transition", "TransitionStart"),
    transitioncancel: Ll("Transition", "TransitionCancel"),
    transitionend: Ll("Transition", "TransitionEnd")
  }, Gi = {}, Uo = {};
  $t && (Uo = document.createElement("div").style, "AnimationEvent" in window || (delete ba.animationend.animation, delete ba.animationiteration.animation, delete ba.animationstart.animation), "TransitionEvent" in window || delete ba.transitionend.transition);
  function Vl(e) {
    if (Gi[e]) return Gi[e];
    if (!ba[e]) return e;
    var t = ba[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Uo)
        return Gi[e] = t[l];
    return e;
  }
  var Ro = Vl("animationend"), Ho = Vl("animationiteration"), wo = Vl("animationstart"), Oh = Vl("transitionrun"), xh = Vl("transitionstart"), Mh = Vl("transitioncancel"), Bo = Vl("transitionend"), qo = /* @__PURE__ */ new Map(), ki = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ki.push("scrollEnd");
  function Gt(e, t) {
    qo.set(e, t), Xl(t, [e]);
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
  }, Ct = [], Sa = 0, Xi = 0;
  function fu() {
    for (var e = Sa, t = Xi = Sa = 0; t < e; ) {
      var l = Ct[t];
      Ct[t++] = null;
      var a = Ct[t];
      Ct[t++] = null;
      var n = Ct[t];
      Ct[t++] = null;
      var u = Ct[t];
      if (Ct[t++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Yo(l, n, u);
    }
  }
  function ou(e, t, l, a) {
    Ct[Sa++] = e, Ct[Sa++] = t, Ct[Sa++] = l, Ct[Sa++] = a, Xi |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Qi(e, t, l, a) {
    return ou(e, t, l, a), su(e);
  }
  function Zl(e, t) {
    return ou(e, null, null, t), su(e);
  }
  function Yo(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - St(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function su(e) {
    if (50 < Un)
      throw Un = 0, Ic = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ea = {};
  function Nh(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, l, a) {
    return new Nh(e, t, l, a);
  }
  function Li(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ft(e, t) {
    var l = e.alternate;
    return l === null ? (l = zt(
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
    if (a = e, typeof e == "function") Li(e) && (i = 1);
    else if (typeof e == "string")
      i = Hy(
        e,
        l,
        Y.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case ye:
          return e = zt(31, l, t, n), e.elementType = ye, e.lanes = u, e;
        case oe:
          return Kl(l.children, n, u, t);
        case le:
          i = 8, n |= 24;
          break;
        case ce:
          return e = zt(12, l, t, n | 2), e.elementType = ce, e.lanes = u, e;
        case W:
          return e = zt(13, l, t, n), e.elementType = W, e.lanes = u, e;
        case F:
          return e = zt(19, l, t, n), e.elementType = F, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case j:
                i = 10;
                break e;
              case _e:
                i = 9;
                break e;
              case k:
                i = 11;
                break e;
              case J:
                i = 14;
                break e;
              case X:
                i = 16, a = null;
                break e;
            }
          i = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = zt(i, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Kl(e, t, l, a) {
    return e = zt(7, e, a, t), e.lanes = l, e;
  }
  function Vi(e, t, l) {
    return e = zt(6, e, null, t), e.lanes = l, e;
  }
  function Go(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Zi(e, t, l) {
    return t = zt(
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
  var ko = /* @__PURE__ */ new WeakMap();
  function Dt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = ko.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: jt(t)
      }, ko.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: jt(t)
    };
  }
  var za = [], Ta = 0, du = null, rn = 0, Ut = [], Rt = 0, vl = null, Qt = 1, Lt = "";
  function It(e, t) {
    za[Ta++] = rn, za[Ta++] = du, du = e, rn = t;
  }
  function Xo(e, t, l) {
    Ut[Rt++] = Qt, Ut[Rt++] = Lt, Ut[Rt++] = vl, vl = e;
    var a = Qt;
    e = Lt;
    var n = 32 - St(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - St(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Qt = 1 << 32 - St(t) + n | l << n | a, Lt = u + e;
    } else
      Qt = 1 << u | l << n | a, Lt = e;
  }
  function Ki(e) {
    e.return !== null && (It(e, 1), Xo(e, 1, 0));
  }
  function Ji(e) {
    for (; e === du; )
      du = za[--Ta], za[Ta] = null, rn = za[--Ta], za[Ta] = null;
    for (; e === vl; )
      vl = Ut[--Rt], Ut[Rt] = null, Lt = Ut[--Rt], Ut[Rt] = null, Qt = Ut[--Rt], Ut[Rt] = null;
  }
  function Qo(e, t) {
    Ut[Rt++] = Qt, Ut[Rt++] = Lt, Ut[Rt++] = vl, Qt = t.id, Lt = t.overflow, vl = e;
  }
  var lt = null, we = null, ge = !1, gl = null, Ht = !1, Wi = Error(o(519));
  function pl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw dn(Dt(t, e)), Wi;
  }
  function Lo(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[tt] = e, t[rt] = a, l) {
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
        for (l = 0; l < Hn.length; l++)
          de(Hn[l], t);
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
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || cd(t.textContent, l) ? (a.popover != null && (de("beforetoggle", t), de("toggle", t)), a.onScroll != null && de("scroll", t), a.onScrollEnd != null && de("scrollend", t), a.onClick != null && (t.onclick = Wt), t = !0) : t = !1, t || pl(e, !0);
  }
  function Vo(e) {
    for (lt = e.return; lt; )
      switch (lt.tag) {
        case 5:
        case 31:
        case 13:
          Ht = !1;
          return;
        case 27:
        case 3:
          Ht = !0;
          return;
        default:
          lt = lt.return;
      }
  }
  function Aa(e) {
    if (e !== lt) return !1;
    if (!ge) return Vo(e), ge = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || hf(e.type, e.memoizedProps)), l = !l), l && we && pl(e), Vo(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      we = vd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      we = vd(e);
    } else
      t === 27 ? (t = we, Ul(e.type) ? (e = bf, bf = null, we = e) : we = t) : we = lt ? Bt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Jl() {
    we = lt = null, ge = !1;
  }
  function $i() {
    var e = gl;
    return e !== null && (vt === null ? vt = e : vt.push.apply(
      vt,
      e
    ), gl = null), e;
  }
  function dn(e) {
    gl === null ? gl = [e] : gl.push(e);
  }
  var Fi = r(null), Wl = null, Pt = null;
  function bl(e, t, l) {
    R(Fi, t._currentValue), t._currentValue = l;
  }
  function el(e) {
    e._currentValue = Fi.current, _(Fi);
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
  function _a(e, t, l, a) {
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
          Et(n.pendingProps.value, i.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === P.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(jn) : e = [jn]);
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
      if (!Et(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function $l(e) {
    Wl = e, Pt = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function at(e) {
    return Zo(Wl, e);
  }
  function hu(e, t) {
    return Wl === null && $l(e), Zo(e, t);
  }
  function Zo(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Pt === null) {
      if (e === null) throw Error(o(308));
      Pt = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Pt = Pt.next = t;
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
  }, Dh = f.unstable_scheduleCallback, Uh = f.unstable_NormalPriority, Ve = {
    $$typeof: j,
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
  function mn(e) {
    e.refCount--, e.refCount === 0 && Dh(Uh, function() {
      e.controller.abort();
    });
  }
  var hn = null, tc = 0, Oa = 0, xa = null;
  function Rh(e, t) {
    if (hn === null) {
      var l = hn = [];
      tc = 0, Oa = nf(), xa = {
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
    if (--tc === 0 && hn !== null) {
      xa !== null && (xa.status = "fulfilled");
      var e = hn;
      hn = null, Oa = 0, xa = null;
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
  var Jo = E.S;
  E.S = function(e, t) {
    Dr = pt(), typeof t == "object" && t !== null && typeof t.then == "function" && Rh(e, t), Jo !== null && Jo(e, t);
  };
  var Fl = r(null);
  function lc() {
    var e = Fl.current;
    return e !== null ? e : Re.pooledCache;
  }
  function yu(e, t) {
    t === null ? R(Fl, Fl.current) : R(Fl, t.pool);
  }
  function Wo() {
    var e = lc();
    return e === null ? null : { parent: Ve._currentValue, pool: e };
  }
  var Ma = Error(o(460)), ac = Error(o(474)), vu = Error(o(542)), gu = { then: function() {
  } };
  function $o(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Fo(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Wt, Wt), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Po(e), e;
      default:
        if (typeof t.status == "string") t.then(Wt, Wt);
        else {
          if (e = Re, e !== null && 100 < e.shellSuspendCounter)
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
        throw Pl = t, Ma;
    }
  }
  function Il(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Pl = l, Ma) : l;
    }
  }
  var Pl = null;
  function Io() {
    if (Pl === null) throw Error(o(459));
    var e = Pl;
    return Pl = null, e;
  }
  function Po(e) {
    if (e === Ma || e === vu)
      throw Error(o(483));
  }
  var Na = null, yn = 0;
  function pu(e) {
    var t = yn;
    return yn += 1, Na === null && (Na = []), Fo(Na, e, t);
  }
  function vn(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function bu(e, t) {
    throw t.$$typeof === K ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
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
      return v = Ft(v, d), v.index = 0, v.sibling = null, v;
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
      var $ = p.type;
      return $ === oe ? O(
        v,
        d,
        p.props.children,
        M,
        p.key
      ) : d !== null && (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === X && Il($) === d.type) ? (d = n(d, p.props), vn(d, p), d.return = v, d) : (d = ru(
        p.type,
        p.key,
        p.props,
        null,
        v.mode,
        M
      ), vn(d, p), d.return = v, d);
    }
    function b(v, d, p, M) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== p.containerInfo || d.stateNode.implementation !== p.implementation ? (d = Zi(p, v.mode, M), d.return = v, d) : (d = n(d, p.children || []), d.return = v, d);
    }
    function O(v, d, p, M, $) {
      return d === null || d.tag !== 7 ? (d = Kl(
        p,
        v.mode,
        M,
        $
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
          case ae:
            return p = ru(
              d.type,
              d.key,
              d.props,
              null,
              v.mode,
              p
            ), vn(p, d), p.return = v, p;
          case Se:
            return d = Zi(
              d,
              v.mode,
              p
            ), d.return = v, d;
          case X:
            return d = Il(d), N(v, d, p);
        }
        if (Te(d) || je(d))
          return d = Kl(
            d,
            v.mode,
            p,
            null
          ), d.return = v, d;
        if (typeof d.then == "function")
          return N(v, pu(d), p);
        if (d.$$typeof === j)
          return N(
            v,
            hu(v, d),
            p
          );
        bu(v, d);
      }
      return null;
    }
    function S(v, d, p, M) {
      var $ = d !== null ? d.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return $ !== null ? null : c(v, d, "" + p, M);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ae:
            return p.key === $ ? s(v, d, p, M) : null;
          case Se:
            return p.key === $ ? b(v, d, p, M) : null;
          case X:
            return p = Il(p), S(v, d, p, M);
        }
        if (Te(p) || je(p))
          return $ !== null ? null : O(v, d, p, M, null);
        if (typeof p.then == "function")
          return S(
            v,
            d,
            pu(p),
            M
          );
        if (p.$$typeof === j)
          return S(
            v,
            d,
            hu(v, p),
            M
          );
        bu(v, p);
      }
      return null;
    }
    function T(v, d, p, M, $) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return v = v.get(p) || null, c(d, v, "" + M, $);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case ae:
            return v = v.get(
              M.key === null ? p : M.key
            ) || null, s(d, v, M, $);
          case Se:
            return v = v.get(
              M.key === null ? p : M.key
            ) || null, b(d, v, M, $);
          case X:
            return M = Il(M), T(
              v,
              d,
              p,
              M,
              $
            );
        }
        if (Te(M) || je(M))
          return v = v.get(p) || null, O(d, v, M, $, null);
        if (typeof M.then == "function")
          return T(
            v,
            d,
            p,
            pu(M),
            $
          );
        if (M.$$typeof === j)
          return T(
            v,
            d,
            p,
            hu(d, M),
            $
          );
        bu(d, M);
      }
      return null;
    }
    function Q(v, d, p, M) {
      for (var $ = null, Ee = null, Z = d, fe = d = 0, he = null; Z !== null && fe < p.length; fe++) {
        Z.index > fe ? (he = Z, Z = null) : he = Z.sibling;
        var ze = S(
          v,
          Z,
          p[fe],
          M
        );
        if (ze === null) {
          Z === null && (Z = he);
          break;
        }
        e && Z && ze.alternate === null && t(v, Z), d = u(ze, d, fe), Ee === null ? $ = ze : Ee.sibling = ze, Ee = ze, Z = he;
      }
      if (fe === p.length)
        return l(v, Z), ge && It(v, fe), $;
      if (Z === null) {
        for (; fe < p.length; fe++)
          Z = N(v, p[fe], M), Z !== null && (d = u(
            Z,
            d,
            fe
          ), Ee === null ? $ = Z : Ee.sibling = Z, Ee = Z);
        return ge && It(v, fe), $;
      }
      for (Z = a(Z); fe < p.length; fe++)
        he = T(
          Z,
          v,
          fe,
          p[fe],
          M
        ), he !== null && (e && he.alternate !== null && Z.delete(
          he.key === null ? fe : he.key
        ), d = u(
          he,
          d,
          fe
        ), Ee === null ? $ = he : Ee.sibling = he, Ee = he);
      return e && Z.forEach(function(ql) {
        return t(v, ql);
      }), ge && It(v, fe), $;
    }
    function ee(v, d, p, M) {
      if (p == null) throw Error(o(151));
      for (var $ = null, Ee = null, Z = d, fe = d = 0, he = null, ze = p.next(); Z !== null && !ze.done; fe++, ze = p.next()) {
        Z.index > fe ? (he = Z, Z = null) : he = Z.sibling;
        var ql = S(v, Z, ze.value, M);
        if (ql === null) {
          Z === null && (Z = he);
          break;
        }
        e && Z && ql.alternate === null && t(v, Z), d = u(ql, d, fe), Ee === null ? $ = ql : Ee.sibling = ql, Ee = ql, Z = he;
      }
      if (ze.done)
        return l(v, Z), ge && It(v, fe), $;
      if (Z === null) {
        for (; !ze.done; fe++, ze = p.next())
          ze = N(v, ze.value, M), ze !== null && (d = u(ze, d, fe), Ee === null ? $ = ze : Ee.sibling = ze, Ee = ze);
        return ge && It(v, fe), $;
      }
      for (Z = a(Z); !ze.done; fe++, ze = p.next())
        ze = T(Z, v, fe, ze.value, M), ze !== null && (e && ze.alternate !== null && Z.delete(ze.key === null ? fe : ze.key), d = u(ze, d, fe), Ee === null ? $ = ze : Ee.sibling = ze, Ee = ze);
      return e && Z.forEach(function(Vy) {
        return t(v, Vy);
      }), ge && It(v, fe), $;
    }
    function Ce(v, d, p, M) {
      if (typeof p == "object" && p !== null && p.type === oe && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ae:
            e: {
              for (var $ = p.key; d !== null; ) {
                if (d.key === $) {
                  if ($ = p.type, $ === oe) {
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
                  } else if (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === X && Il($) === d.type) {
                    l(
                      v,
                      d.sibling
                    ), M = n(d, p.props), vn(M, p), M.return = v, v = M;
                    break e;
                  }
                  l(v, d);
                  break;
                } else t(v, d);
                d = d.sibling;
              }
              p.type === oe ? (M = Kl(
                p.props.children,
                v.mode,
                M,
                p.key
              ), M.return = v, v = M) : (M = ru(
                p.type,
                p.key,
                p.props,
                null,
                v.mode,
                M
              ), vn(M, p), M.return = v, v = M);
            }
            return i(v);
          case Se:
            e: {
              for ($ = p.key; d !== null; ) {
                if (d.key === $)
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
          case X:
            return p = Il(p), Ce(
              v,
              d,
              p,
              M
            );
        }
        if (Te(p))
          return Q(
            v,
            d,
            p,
            M
          );
        if (je(p)) {
          if ($ = je(p), typeof $ != "function") throw Error(o(150));
          return p = $.call(p), ee(
            v,
            d,
            p,
            M
          );
        }
        if (typeof p.then == "function")
          return Ce(
            v,
            d,
            pu(p),
            M
          );
        if (p.$$typeof === j)
          return Ce(
            v,
            d,
            hu(v, p),
            M
          );
        bu(v, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint" ? (p = "" + p, d !== null && d.tag === 6 ? (l(v, d.sibling), M = n(d, p), M.return = v, v = M) : (l(v, d), M = Vi(p, v.mode, M), M.return = v, v = M), i(v)) : l(v, d);
    }
    return function(v, d, p, M) {
      try {
        yn = 0;
        var $ = Ce(
          v,
          d,
          p,
          M
        );
        return Na = null, $;
      } catch (Z) {
        if (Z === Ma || Z === vu) throw Z;
        var Ee = zt(29, Z, null, v.mode);
        return Ee.lanes = M, Ee.return = v, Ee;
      }
    };
  }
  var ea = es(!0), ts = es(!1), Sl = !1;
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
  function El(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function zl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ae & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = su(e), Yo(e, null, l), t;
    }
    return ou(e, a, t, l), su(e);
  }
  function gn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Vf(e, l);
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
  function pn() {
    if (cc) {
      var e = xa;
      if (e !== null) throw e;
    }
  }
  function bn(e, t, l, a) {
    cc = !1;
    var n = e.updateQueue;
    Sl = !1;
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
        var S = c.lane & -536870913, T = S !== c.lane;
        if (T ? (me & S) === S : (a & S) === S) {
          S !== 0 && S === Oa && (cc = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, ee = c;
            S = t;
            var Ce = l;
            switch (ee.tag) {
              case 1:
                if (Q = ee.payload, typeof Q == "function") {
                  N = Q.call(Ce, N, S);
                  break e;
                }
                N = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = ee.payload, S = typeof Q == "function" ? Q.call(Ce, N, S) : Q, S == null) break e;
                N = q({}, N, S);
                break e;
              case 2:
                Sl = !0;
            }
          }
          S = c.callback, S !== null && (e.flags |= 64, T && (e.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [S] : T.push(S));
        } else
          T = {
            lane: S,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, O === null ? (b = O = T, s = N) : O = O.next = T, i |= S;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          T = c, c = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      O === null && (s = N), n.baseState = s, n.firstBaseUpdate = b, n.lastBaseUpdate = O, u === null && (n.shared.lanes = 0), xl |= i, e.lanes = i, e.memoizedState = N;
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
  var Ca = r(null), Su = r(0);
  function ns(e, t) {
    e = ol, R(Su, e), R(Ca, t), ol = e | t.baseLanes;
  }
  function fc() {
    R(Su, ol), R(Ca, Ca.current);
  }
  function oc() {
    ol = Su.current, _(Ca), _(Su);
  }
  var Tt = r(null), wt = null;
  function Tl(e) {
    var t = e.alternate;
    R(Xe, Xe.current & 1), R(Tt, e), wt === null && (t === null || Ca.current !== null || t.memoizedState !== null) && (wt = e);
  }
  function sc(e) {
    R(Xe, Xe.current), R(Tt, e), wt === null && (wt = e);
  }
  function us(e) {
    e.tag === 22 ? (R(Xe, Xe.current), R(Tt, e), wt === null && (wt = e)) : Al();
  }
  function Al() {
    R(Xe, Xe.current), R(Tt, Tt.current);
  }
  function At(e) {
    _(Tt), wt === e && (wt = null), _(Xe);
  }
  var Xe = r(0);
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
  var tl = 0, ie = null, Me = null, Ze = null, zu = !1, Da = !1, ta = !1, Tu = 0, Sn = 0, Ua = null, wh = 0;
  function Ge() {
    throw Error(o(321));
  }
  function rc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Et(e[l], t[l])) return !1;
    return !0;
  }
  function dc(e, t, l, a, n, u) {
    return tl = u, ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, E.H = e === null || e.memoizedState === null ? Xs : xc, ta = !1, u = l(a, n), ta = !1, Da && (u = cs(
      t,
      l,
      a,
      n
    )), is(e), u;
  }
  function is(e) {
    E.H = Tn;
    var t = Me !== null && Me.next !== null;
    if (tl = 0, Ze = Me = ie = null, zu = !1, Sn = 0, Ua = null, t) throw Error(o(300));
    e === null || Ke || (e = e.dependencies, e !== null && mu(e) && (Ke = !0));
  }
  function cs(e, t, l, a) {
    ie = e;
    var n = 0;
    do {
      if (Da && (Ua = null), Sn = 0, Da = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Ze = Me = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      E.H = Qs, u = t(l, a);
    } while (Da);
    return u;
  }
  function Bh() {
    var e = E.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? En(t) : t, e = e.useState()[0], (Me !== null ? Me.memoizedState : null) !== e && (ie.flags |= 1024), t;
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
    tl = 0, Ze = Me = ie = null, Da = !1, Sn = Tu = 0, Ua = null;
  }
  function ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ze === null ? ie.memoizedState = Ze = e : Ze = Ze.next = e, Ze;
  }
  function Qe() {
    if (Me === null) {
      var e = ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Me.next;
    var t = Ze === null ? ie.memoizedState : Ze.next;
    if (t !== null)
      Ze = t, Me = e;
    else {
      if (e === null)
        throw ie.alternate === null ? Error(o(467)) : Error(o(310));
      Me = e, e = {
        memoizedState: Me.memoizedState,
        baseState: Me.baseState,
        baseQueue: Me.baseQueue,
        queue: Me.queue,
        next: null
      }, Ze === null ? ie.memoizedState = Ze = e : Ze = Ze.next = e;
    }
    return Ze;
  }
  function Au() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function En(e) {
    var t = Sn;
    return Sn += 1, Ua === null && (Ua = []), e = Fo(Ua, e, t), t = ie, (Ze === null ? t.memoizedState : Ze.next) === null && (t = t.alternate, E.H = t === null || t.memoizedState === null ? Xs : xc), e;
  }
  function _u(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return En(e);
      if (e.$$typeof === j) return at(e);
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
        l[a] = Ue;
    return t.index++, l;
  }
  function ll(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ou(e) {
    var t = Qe();
    return gc(t, Me, e);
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
      var c = i = null, s = null, b = t, O = !1;
      do {
        var N = b.lane & -536870913;
        if (N !== b.lane ? (me & N) === N : (tl & N) === N) {
          var S = b.revertLane;
          if (S === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), N === Oa && (O = !0);
          else if ((tl & S) === S) {
            b = b.next, S === Oa && (O = !0);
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
            }, s === null ? (c = s = N, i = u) : s = s.next = N, ie.lanes |= S, xl |= S;
          N = b.action, ta && l(u, N), u = b.hasEagerState ? b.eagerState : l(u, N);
        } else
          S = {
            lane: N,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, s === null ? (c = s = S, i = u) : s = s.next = S, ie.lanes |= N, xl |= N;
        b = b.next;
      } while (b !== null && b !== t);
      if (s === null ? i = u : s.next = c, !Et(u, e.memoizedState) && (Ke = !0, O && (l = xa, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = i, e.baseQueue = s, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function pc(e) {
    var t = Qe(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = e(u, i.action), i = i.next;
      while (i !== n);
      Et(u, t.memoizedState) || (Ke = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function fs(e, t, l) {
    var a = ie, n = Qe(), u = ge;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var i = !Et(
      (Me || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Ke = !0), n = n.queue, Ec(rs.bind(null, a, n, e), [
      e
    ]), n.getSnapshot !== t || i || Ze !== null && Ze.memoizedState.tag & 1) {
      if (a.flags |= 2048, Ra(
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
      ), Re === null) throw Error(o(349));
      u || (tl & 127) !== 0 || os(a, t, l);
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
      return !Et(e, l);
    } catch {
      return !0;
    }
  }
  function ms(e) {
    var t = Zl(e, 2);
    t !== null && gt(t, e, 2);
  }
  function bc(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), ta) {
        ml(!0);
        try {
          l();
        } finally {
          ml(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ll,
      lastRenderedState: e
    }, t;
  }
  function hs(e, t, l, a) {
    return e.baseState = l, gc(
      e,
      Me,
      typeof a == "function" ? a : ll
    );
  }
  function qh(e, t, l, a, n) {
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
      E.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, ys(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function ys(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = E.T, i = {};
      E.T = i;
      try {
        var c = l(n, a), s = E.S;
        s !== null && s(i, c), vs(e, t, c);
      } catch (b) {
        Sc(e, t, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), E.T = u;
      }
    } else
      try {
        u = l(n, a), vs(e, t, u);
      } catch (b) {
        Sc(e, t, b);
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
    if (ge) {
      var l = Re.formState;
      if (l !== null) {
        e: {
          var a = ie;
          if (ge) {
            if (we) {
              t: {
                for (var n = we, u = Ht; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = Bt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                we = Bt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            pl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = ot(), l.memoizedState = l.baseState = t, a = {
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
    ), a = ot(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = qh.bind(
      null,
      ie,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Es(e) {
    var t = Qe();
    return zs(t, Me, e);
  }
  function zs(e, t, l) {
    if (t = gc(
      e,
      t,
      bs
    )[0], e = Ou(ll)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = En(t);
      } catch (i) {
        throw i === Ma ? vu : i;
      }
    else a = t;
    t = Qe();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (ie.flags |= 2048, Ra(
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
    var t = Qe(), l = Me;
    if (l !== null)
      return zs(t, l, e);
    Qe(), t = t.memoizedState, l = Qe();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Ra(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = ie.updateQueue, t === null && (t = Au(), ie.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function As() {
    return Qe().memoizedState;
  }
  function xu(e, t, l, a) {
    var n = ot();
    ie.flags |= e, n.memoizedState = Ra(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Mu(e, t, l, a) {
    var n = Qe();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Me !== null && a !== null && rc(a, Me.memoizedState.deps) ? n.memoizedState = Ra(t, u, l, a) : (ie.flags |= e, n.memoizedState = Ra(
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
    var t = Qe().memoizedState;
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
    var l = Qe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && rc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Us(e, t) {
    var l = Qe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && rc(t, a[1]))
      return a[0];
    if (a = e(), ta) {
      ml(!0);
      try {
        e();
      } finally {
        ml(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Tc(e, t, l) {
    return l === void 0 || (tl & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Rr(), ie.lanes |= e, xl |= e, l);
  }
  function Rs(e, t, l, a) {
    return Et(l, t) ? l : Ca.current !== null ? (e = Tc(e, l, a), Et(e, t) || (Ke = !0), e) : (tl & 42) === 0 || (tl & 1073741824) !== 0 && (me & 261930) === 0 ? (Ke = !0, e.memoizedState = l) : (e = Rr(), ie.lanes |= e, xl |= e, t);
  }
  function Hs(e, t, l, a, n) {
    var u = U.p;
    U.p = u !== 0 && 8 > u ? u : 8;
    var i = E.T, c = {};
    E.T = c, Oc(e, !1, t, l);
    try {
      var s = n(), b = E.S;
      if (b !== null && b(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var O = Hh(
          s,
          a
        );
        zn(
          e,
          t,
          O,
          xt(e)
        );
      } else
        zn(
          e,
          t,
          a,
          xt(e)
        );
    } catch (N) {
      zn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        xt()
      );
    } finally {
      U.p = u, i !== null && c.types !== null && (i.types = c.types), E.T = i;
    }
  }
  function Gh() {
  }
  function Ac(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = ws(e).queue;
    Hs(
      e,
      n,
      t,
      C,
      l === null ? Gh : function() {
        return Bs(e), l(a);
      }
    );
  }
  function ws(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: C,
      baseState: C,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ll,
        lastRenderedState: C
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
        lastRenderedReducer: ll,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Bs(e) {
    var t = ws(e);
    t.next === null && (t = e.alternate.memoizedState), zn(
      e,
      t.next.queue,
      {},
      xt()
    );
  }
  function _c() {
    return at(jn);
  }
  function qs() {
    return Qe().memoizedState;
  }
  function Ys() {
    return Qe().memoizedState;
  }
  function kh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = xt();
          e = El(l);
          var a = zl(t, e, l);
          a !== null && (gt(a, t, l), gn(a, t, l)), t = { cache: ec() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Xh(e, t, l) {
    var a = xt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Nu(e) ? Gs(t, l) : (l = Qi(e, t, l, a), l !== null && (gt(l, e, a), ks(l, t, a)));
  }
  function js(e, t, l) {
    var a = xt();
    zn(e, t, l, a);
  }
  function zn(e, t, l, a) {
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
          if (n.hasEagerState = !0, n.eagerState = c, Et(c, i))
            return ou(e, t, n, 0), Re === null && fu(), !1;
        } catch {
        }
      if (l = Qi(e, t, n, a), l !== null)
        return gt(l, e, a), ks(l, t, a), !0;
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
      t = Qi(
        e,
        l,
        a,
        2
      ), t !== null && gt(t, e, 2);
  }
  function Nu(e) {
    var t = e.alternate;
    return e === ie || t !== null && t === ie;
  }
  function Gs(e, t) {
    Da = zu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function ks(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Vf(e, l);
    }
  }
  var Tn = {
    readContext: at,
    use: _u,
    useCallback: Ge,
    useContext: Ge,
    useEffect: Ge,
    useImperativeHandle: Ge,
    useLayoutEffect: Ge,
    useInsertionEffect: Ge,
    useMemo: Ge,
    useReducer: Ge,
    useRef: Ge,
    useState: Ge,
    useDebugValue: Ge,
    useDeferredValue: Ge,
    useTransition: Ge,
    useSyncExternalStore: Ge,
    useId: Ge,
    useHostTransitionStatus: Ge,
    useFormState: Ge,
    useActionState: Ge,
    useOptimistic: Ge,
    useMemoCache: Ge,
    useCacheRefresh: Ge
  };
  Tn.useEffectEvent = Ge;
  var Xs = {
    readContext: at,
    use: _u,
    useCallback: function(e, t) {
      return ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: at,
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
      var l = ot();
      t = t === void 0 ? null : t;
      var a = e();
      if (ta) {
        ml(!0);
        try {
          e();
        } finally {
          ml(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ot();
      if (l !== void 0) {
        var n = l(t);
        if (ta) {
          ml(!0);
          try {
            l(t);
          } finally {
            ml(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = Xh.bind(
        null,
        ie,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bc(e);
      var t = e.queue, l = js.bind(null, ie, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = ot();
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
      ), ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = ie, n = ot();
      if (ge) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), Re === null)
          throw Error(o(349));
        (me & 127) !== 0 || os(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, _s(rs.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ra(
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
      var e = ot(), t = Re.identifierPrefix;
      if (ge) {
        var l = Lt, a = Qt;
        l = (a & ~(1 << 32 - St(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Tu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = wh++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: _c,
    useFormState: Ss,
    useActionState: Ss,
    useOptimistic: function(e) {
      var t = ot();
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
      return ot().memoizedState = kh.bind(
        null,
        ie
      );
    },
    useEffectEvent: function(e) {
      var t = ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ae & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, xc = {
    readContext: at,
    use: _u,
    useCallback: Ds,
    useContext: at,
    useEffect: Ec,
    useImperativeHandle: Cs,
    useInsertionEffect: xs,
    useLayoutEffect: Ms,
    useMemo: Us,
    useReducer: Ou,
    useRef: As,
    useState: function() {
      return Ou(ll);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = Qe();
      return Rs(
        l,
        Me.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ou(ll)[0], t = Qe().memoizedState;
      return [
        typeof e == "boolean" ? e : En(e),
        t
      ];
    },
    useSyncExternalStore: fs,
    useId: qs,
    useHostTransitionStatus: _c,
    useFormState: Es,
    useActionState: Es,
    useOptimistic: function(e, t) {
      var l = Qe();
      return hs(l, Me, e, t);
    },
    useMemoCache: vc,
    useCacheRefresh: Ys
  };
  xc.useEffectEvent = Os;
  var Qs = {
    readContext: at,
    use: _u,
    useCallback: Ds,
    useContext: at,
    useEffect: Ec,
    useImperativeHandle: Cs,
    useInsertionEffect: xs,
    useLayoutEffect: Ms,
    useMemo: Us,
    useReducer: pc,
    useRef: As,
    useState: function() {
      return pc(ll);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = Qe();
      return Me === null ? Tc(l, e, t) : Rs(
        l,
        Me.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = pc(ll)[0], t = Qe().memoizedState;
      return [
        typeof e == "boolean" ? e : En(e),
        t
      ];
    },
    useSyncExternalStore: fs,
    useId: qs,
    useHostTransitionStatus: _c,
    useFormState: Ts,
    useActionState: Ts,
    useOptimistic: function(e, t) {
      var l = Qe();
      return Me !== null ? hs(l, Me, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: vc,
    useCacheRefresh: Ys
  };
  Qs.useEffectEvent = Os;
  function Mc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : q({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Nc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = xt(), n = El(a);
      n.payload = t, l != null && (n.callback = l), t = zl(e, n, a), t !== null && (gt(t, e, a), gn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = xt(), n = El(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = zl(e, n, a), t !== null && (gt(t, e, a), gn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = xt(), a = El(l);
      a.tag = 2, t != null && (a.callback = t), t = zl(e, a, l), t !== null && (gt(t, e, l), gn(t, e, l));
    }
  };
  function Ls(e, t, l, a, n, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, i) : t.prototype && t.prototype.isPureReactComponent ? !on(l, a) || !on(n, u) : !0;
  }
  function Vs(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Nc.enqueueReplaceState(t, t.state, null);
  }
  function la(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = q({}, l));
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
    return l = El(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Cu(e, t);
    }, l;
  }
  function $s(e) {
    return e = El(e), e.tag = 3, e;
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
      Ws(t, l, a), typeof n != "function" && (Ml === null ? Ml = /* @__PURE__ */ new Set([this]) : Ml.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Qh(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && _a(
        t,
        l,
        n,
        !0
      ), l = Tt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return wt === null ? Xu() : l.alternate === null && ke === 0 && (ke = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === gu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), tf(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === gu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), tf(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return tf(e, a, n), Xu(), !1;
    }
    if (ge)
      return t = Tt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Wi && (e = Error(o(422), { cause: a }), dn(Dt(e, l)))) : (a !== Wi && (t = Error(o(423), {
        cause: a
      }), dn(
        Dt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Dt(a, l), n = Cc(
        e.stateNode,
        a,
        n
      ), ic(e, n), ke !== 4 && (ke = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Dt(u, l), Dn === null ? Dn = [u] : Dn.push(u), ke !== 4 && (ke = 2), t === null) return !0;
    a = Dt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Cc(l.stateNode, a, e), ic(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ml === null || !Ml.has(u))))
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
  var Dc = Error(o(461)), Ke = !1;
  function nt(e, t, l, a) {
    t.child = e === null ? ts(t, null, l, a) : ea(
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
    return $l(t), a = dc(
      e,
      t,
      l,
      i,
      u,
      n
    ), c = mc(), e !== null && !Ke ? (hc(e, t, n), al(e, t, n)) : (ge && c && Ki(t), t.flags |= 1, nt(e, t, a, n), t.child);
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
      if (l = l.compare, l = l !== null ? l : on, l(i, a) && e.ref === t.ref)
        return al(e, t, n);
    }
    return t.flags |= 1, e = Ft(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function er(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (on(u, a) && e.ref === t.ref)
        if (Ke = !1, t.pendingProps = a = u, jc(e, n))
          (e.flags & 131072) !== 0 && (Ke = !0);
        else
          return t.lanes = e.lanes, al(e, t, n);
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
      u !== null ? (yu(t, u.cachePool), ns(t, u), Al(), t.memoizedState = null) : (e !== null && yu(t, null), fc(), Al());
    return nt(e, t, n, l), t.child;
  }
  function An(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function lr(e, t, l, a, n) {
    var u = lc();
    return u = u === null ? null : { parent: Ve._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && yu(t, null), fc(), us(t), e !== null && _a(e, t, a, !0), t.childLanes = n, null;
  }
  function Du(e, t) {
    return t = Ru(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ar(e, t, l) {
    return ea(t, e.child, null, l), e = Du(t, t.pendingProps), e.flags |= 2, At(t), t.memoizedState = null, e;
  }
  function Lh(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ge) {
        if (a.mode === "hidden")
          return e = Du(t, a), t.lanes = 536870912, An(null, e);
        if (sc(t), (e = we) ? (e = yd(
          e,
          Ht
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: vl !== null ? { id: Qt, overflow: Lt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(e), l.return = t, t.child = l, lt = t, we = null)) : e = null, e === null) throw pl(t);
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
      else if (Ke || _a(e, t, l, !1), n = (l & e.childLanes) !== 0, Ke || n) {
        if (a = Re, a !== null && (i = Zf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, Zl(e, i), gt(a, e, i), Dc;
        Xu(), t = ar(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, we = Bt(i.nextSibling), lt = t, ge = !0, gl = null, Ht = !1, e !== null && Qo(t, e), t = Du(t, a), t.flags |= 4096;
      return t;
    }
    return e = Ft(e.child, {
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
    return $l(t), l = dc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = mc(), e !== null && !Ke ? (hc(e, t, n), al(e, t, n)) : (ge && a && Ki(t), t.flags |= 1, nt(e, t, l, n), t.child);
  }
  function nr(e, t, l, a, n, u) {
    return $l(t), t.updateQueue = null, l = cs(
      t,
      a,
      l,
      n
    ), is(e), a = mc(), e !== null && !Ke ? (hc(e, t, u), al(e, t, u)) : (ge && a && Ki(t), t.flags |= 1, nt(e, t, l, u), t.child);
  }
  function ur(e, t, l, a, n) {
    if ($l(t), t.stateNode === null) {
      var u = Ea, i = l.contextType;
      typeof i == "object" && i !== null && (u = at(i)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Nc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, nc(t), i = l.contextType, u.context = typeof i == "object" && i !== null ? at(i) : Ea, u.state = t.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Mc(
        t,
        l,
        i,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Nc.enqueueReplaceState(u, u.state, null), bn(t, a, u, n), pn(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, s = la(l, c);
      u.props = s;
      var b = u.context, O = l.contextType;
      i = Ea, typeof O == "object" && O !== null && (i = at(O));
      var N = l.getDerivedStateFromProps;
      O = typeof N == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || b !== i) && Vs(
        t,
        u,
        a,
        i
      ), Sl = !1;
      var S = t.memoizedState;
      u.state = S, bn(t, a, u, n), pn(), b = t.memoizedState, c || S !== b || Sl ? (typeof N == "function" && (Mc(
        t,
        l,
        N,
        a
      ), b = t.memoizedState), (s = Sl || Ls(
        t,
        l,
        s,
        a,
        S,
        b,
        i
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = b), u.props = a, u.state = b, u.context = i, a = s) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, uc(e, t), i = t.memoizedProps, O = la(l, i), u.props = O, N = t.pendingProps, S = u.context, b = l.contextType, s = Ea, typeof b == "object" && b !== null && (s = at(b)), c = l.getDerivedStateFromProps, (b = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== N || S !== s) && Vs(
        t,
        u,
        a,
        s
      ), Sl = !1, S = t.memoizedState, u.state = S, bn(t, a, u, n), pn();
      var T = t.memoizedState;
      i !== N || S !== T || Sl || e !== null && e.dependencies !== null && mu(e.dependencies) ? (typeof c == "function" && (Mc(
        t,
        l,
        c,
        a
      ), T = t.memoizedState), (O = Sl || Ls(
        t,
        l,
        O,
        a,
        S,
        T,
        s
      ) || e !== null && e.dependencies !== null && mu(e.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        s
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = T), u.props = a, u.state = T, u.context = s, a = O) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Uu(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = ea(
      t,
      e.child,
      null,
      n
    ), t.child = ea(
      t,
      null,
      l,
      n
    )) : nt(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = al(
      e,
      t,
      n
    ), e;
  }
  function ir(e, t, l, a) {
    return Jl(), t.flags |= 256, nt(e, t, l, a), t.child;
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
  function wc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Ot), e;
  }
  function cr(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? !1 : (Xe.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ge) {
        if (n ? Tl(t) : Al(), (e = we) ? (e = yd(
          e,
          Ht
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: vl !== null ? { id: Qt, overflow: Lt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Go(e), l.return = t, t.child = l, lt = t, we = null)) : e = null, e === null) throw pl(t);
        return pf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (Al(), n = t.mode, c = Ru(
        { mode: "hidden", children: c },
        n
      ), a = Kl(
        a,
        n,
        l,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Hc(l), a.childLanes = wc(
        e,
        i,
        l
      ), t.memoizedState = Rc, An(null, a)) : (Tl(t), Bc(t, c));
    }
    var s = e.memoizedState;
    if (s !== null && (c = s.dehydrated, c !== null)) {
      if (u)
        t.flags & 256 ? (Tl(t), t.flags &= -257, t = qc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (Al(), t.child = e.child, t.flags |= 128, t = null) : (Al(), c = a.fallback, n = t.mode, a = Ru(
          { mode: "visible", children: a.children },
          n
        ), c = Kl(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = t, c.return = t, a.sibling = c, t.child = a, ea(
          t,
          e.child,
          null,
          l
        ), a = t.child, a.memoizedState = Hc(l), a.childLanes = wc(
          e,
          i,
          l
        ), t.memoizedState = Rc, t = An(null, a));
      else if (Tl(t), pf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var b = i.dgst;
        i = b, a = Error(o(419)), a.stack = "", a.digest = i, dn({ value: a, source: null, stack: null }), t = qc(
          e,
          t,
          l
        );
      } else if (Ke || _a(e, t, l, !1), i = (l & e.childLanes) !== 0, Ke || i) {
        if (i = Re, i !== null && (a = Zf(i, l), a !== 0 && a !== s.retryLane))
          throw s.retryLane = a, Zl(e, a), gt(i, e, a), Dc;
        gf(c) || Xu(), t = qc(
          e,
          t,
          l
        );
      } else
        gf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = s.treeContext, we = Bt(
          c.nextSibling
        ), lt = t, ge = !0, gl = null, Ht = !1, e !== null && Qo(t, e), t = Bc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (Al(), c = a.fallback, n = t.mode, s = e.child, b = s.sibling, a = Ft(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 65011712, b !== null ? c = Ft(
      b,
      c
    ) : (c = Kl(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = t, a.return = t, a.sibling = c, t.child = a, An(null, a), a = t.child, c = e.child.memoizedState, c === null ? c = Hc(l) : (n = c.cachePool, n !== null ? (s = Ve._currentValue, n = n.parent !== s ? { parent: s, pool: s } : n) : n = Wo(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = wc(
      e,
      i,
      l
    ), t.memoizedState = Rc, An(e.child, a)) : (Tl(t), l = e.child, e = l.sibling, l = Ft(l, {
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
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function qc(e, t, l) {
    return ea(t, e.child, null, l), e = Bc(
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
    var i = Xe.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, R(Xe, i), nt(e, t, a, l), a = ge ? rn : 0, !c && e !== null && (e.flags & 128) !== 0)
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
  function al(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), xl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (_a(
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
      for (e = t.child, l = Ft(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Ft(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && mu(e)));
  }
  function Vh(e, t, l) {
    switch (t.tag) {
      case 3:
        z(t, t.stateNode.containerInfo), bl(t, Ve, e.memoizedState.cache), Jl();
        break;
      case 27:
      case 5:
        be(t);
        break;
      case 4:
        z(t, t.stateNode.containerInfo);
        break;
      case 10:
        bl(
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
          return a.dehydrated !== null ? (Tl(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? cr(e, t, l) : (Tl(t), e = al(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        Tl(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (a = (l & t.childLanes) !== 0, a || (_a(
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
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), R(Xe, Xe.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, tr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        bl(t, Ve, e.memoizedState.cache);
    }
    return al(e, t, l);
  }
  function sr(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ke = !0;
      else {
        if (!jc(e, l) && (t.flags & 128) === 0)
          return Ke = !1, Vh(
            e,
            t,
            l
          );
        Ke = (e.flags & 131072) !== 0;
      }
    else
      Ke = !1, ge && (t.flags & 1048576) !== 0 && Xo(t, rn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Il(t.elementType), t.type = e, typeof e == "function")
            Li(e) ? (a = la(e, a), t.tag = 1, t = ur(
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
              if (n === k) {
                t.tag = 11, t = Is(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === J) {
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
            throw t = it(e) || e, Error(o(306, t, ""));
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
        return a = t.type, n = la(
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
          if (z(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, uc(e, t), bn(t, a, null, l);
          var i = t.memoizedState;
          if (a = i.cache, bl(t, Ve, a), a !== u.cache && Pi(
            t,
            [Ve],
            l,
            !0
          ), pn(), a = i.element, u.isDehydrated)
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
              n = Dt(
                Error(o(424)),
                t
              ), dn(n), t = ir(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, we = Bt(e.firstChild), lt = t, ge = !0, gl = null, Ht = !0, l = ts(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Jl(), a === n) {
              t = al(
                e,
                t,
                l
              );
              break e;
            }
            nt(e, t, a, l);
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
        )) ? t.memoizedState = l : ge || (l = t.type, e = t.pendingProps, a = Wu(
          ne.current
        ).createElement(l), a[tt] = t, a[rt] = e, ut(a, l, e), Pe(a), t.stateNode = a) : t.memoizedState = Ed(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return be(t), e === null && ge && (a = t.stateNode = pd(
          t.type,
          t.pendingProps,
          ne.current
        ), lt = t, Ht = !0, n = we, Ul(t.type) ? (bf = n, we = Bt(a.firstChild)) : we = n), nt(
          e,
          t,
          t.pendingProps.children,
          l
        ), Uu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ge && ((n = a = we) && (a = Ey(
          a,
          t.type,
          t.pendingProps,
          Ht
        ), a !== null ? (t.stateNode = a, lt = t, we = Bt(a.firstChild), Ht = !1, n = !0) : n = !1), n || pl(t)), be(t), n = t.type, u = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = u.children, hf(n, u) ? a = null : i !== null && hf(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = dc(
          e,
          t,
          Bh,
          null,
          null,
          l
        ), jn._currentValue = n), Uu(e, t), nt(e, t, a, l), t.child;
      case 6:
        return e === null && ge && ((e = l = we) && (l = zy(
          l,
          t.pendingProps,
          Ht
        ), l !== null ? (t.stateNode = l, lt = t, we = null, e = !0) : e = !1), e || pl(t)), null;
      case 13:
        return cr(e, t, l);
      case 4:
        return z(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ea(
          t,
          null,
          a,
          l
        ) : nt(e, t, a, l), t.child;
      case 11:
        return Is(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return nt(
          e,
          t,
          t.pendingProps,
          l
        ), t.child;
      case 8:
        return nt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return nt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return a = t.pendingProps, bl(t, t.type, a.value), nt(e, t, a.children, l), t.child;
      case 9:
        return n = t.type._context, a = t.pendingProps.children, $l(t), n = at(n), a = a(n), t.flags |= 1, nt(e, t, a, l), t.child;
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
        return Lh(e, t, l);
      case 22:
        return tr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return $l(t), a = at(Ve), e === null ? (n = lc(), n === null && (n = Re, u = ec(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, nc(t), bl(t, Ve, n)) : ((e.lanes & l) !== 0 && (uc(e, t), bn(t, null, null, l), pn()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), bl(t, Ve, a)) : (a = u.cache, bl(t, Ve, a), a !== n.cache && Pi(
          t,
          [Ve],
          l,
          !0
        ))), nt(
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
  function nl(e) {
    e.flags |= 4;
  }
  function Gc(e, t, l, a, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (qr()) e.flags |= 8192;
        else
          throw Pl = gu, ac;
    } else e.flags &= -16777217;
  }
  function rr(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Od(t))
      if (qr()) e.flags |= 8192;
      else
        throw Pl = gu, ac;
  }
  function Hu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Qf() : 536870912, e.lanes |= t, qa |= t);
  }
  function _n(e, t) {
    if (!ge)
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
  function Be(e) {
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
        return Be(t), null;
      case 1:
        return Be(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), el(Ve), B(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Aa(t) ? nl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, $i())), Be(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (nl(t), u !== null ? (Be(t), rr(t, u)) : (Be(t), Gc(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (nl(t), Be(t), rr(t, u)) : (Be(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && nl(t), Be(t), Gc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (He(t), l = ne.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && nl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Be(t), null;
          }
          e = Y.current, Aa(t) ? Lo(t) : (e = pd(n, a, l), t.stateNode = e, nl(t));
        }
        return Be(t), null;
      case 5:
        if (He(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && nl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Be(t), null;
          }
          if (u = Y.current, Aa(t))
            Lo(t);
          else {
            var i = Wu(
              ne.current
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
            u[tt] = t, u[rt] = a;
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
            e: switch (ut(u, n, a), n) {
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
            a && nl(t);
          }
        }
        return Be(t), Gc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && nl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ne.current, Aa(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = lt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[tt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || cd(e.nodeValue, l)), e || pl(t, !0);
          } else
            e = Wu(e).createTextNode(
              a
            ), e[tt] = t, t.stateNode = e;
        }
        return Be(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Aa(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[tt] = t;
            } else
              Jl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Be(t), e = !1;
          } else
            l = $i(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (At(t), t) : (At(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Be(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Aa(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[tt] = t;
            } else
              Jl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Be(t), n = !1;
          } else
            n = $i(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (At(t), t) : (At(t), null);
        }
        return At(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Hu(t, t.updateQueue), Be(t), null);
      case 4:
        return B(), e === null && of(t.stateNode.containerInfo), Be(t), null;
      case 10:
        return el(t.type), Be(t), null;
      case 19:
        if (_(Xe), a = t.memoizedState, a === null) return Be(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) _n(a, !1);
          else {
            if (ke !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Eu(e), u !== null) {
                  for (t.flags |= 128, _n(a, !1), e = u.updateQueue, t.updateQueue = e, Hu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    jo(l, e), l = l.sibling;
                  return R(
                    Xe,
                    Xe.current & 1 | 2
                  ), ge && It(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && pt() > ju && (t.flags |= 128, n = !0, _n(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Eu(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Hu(t, e), _n(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !ge)
                return Be(t), null;
            } else
              2 * pt() - a.renderingStartTime > ju && l !== 536870912 && (t.flags |= 128, n = !0, _n(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = pt(), e.sibling = null, l = Xe.current, R(
          Xe,
          n ? l & 1 | 2 : l & 1
        ), ge && It(t, a.treeForkCount), e) : (Be(t), null);
      case 22:
      case 23:
        return At(t), oc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Be(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Be(t), l = t.updateQueue, l !== null && Hu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && _(Fl), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), el(Ve), Be(t), null;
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
        return el(Ve), B(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return He(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (At(t), t.alternate === null)
            throw Error(o(340));
          Jl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (At(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Jl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return _(Xe), null;
      case 4:
        return B(), null;
      case 10:
        return el(t.type), null;
      case 22:
      case 23:
        return At(t), oc(), e !== null && _(Fl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return el(Ve), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dr(e, t) {
    switch (Ji(t), t.tag) {
      case 3:
        el(Ve), B();
        break;
      case 26:
      case 27:
      case 5:
        He(t);
        break;
      case 4:
        B();
        break;
      case 31:
        t.memoizedState !== null && At(t);
        break;
      case 13:
        At(t);
        break;
      case 19:
        _(Xe);
        break;
      case 10:
        el(t.type);
        break;
      case 22:
      case 23:
        At(t), oc(), e !== null && _(Fl);
        break;
      case 24:
        el(Ve);
    }
  }
  function On(e, t) {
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
      xe(t, t.return, c);
    }
  }
  function _l(e, t, l) {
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
                xe(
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
      xe(t, t.return, O);
    }
  }
  function mr(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        as(t, l);
      } catch (a) {
        xe(e, e.return, a);
      }
    }
  }
  function hr(e, t, l) {
    l.props = la(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      xe(e, t, a);
    }
  }
  function xn(e, t) {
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
      xe(e, t, n);
    }
  }
  function Vt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          xe(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          xe(e, t, n);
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
      xe(e, e.return, n);
    }
  }
  function kc(e, t, l) {
    try {
      var a = e.stateNode;
      yy(a, e.type, l, t), a[rt] = t;
    } catch (n) {
      xe(e, e.return, n);
    }
  }
  function vr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ul(e.type) || e.tag === 4;
  }
  function Xc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || vr(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ul(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Qc(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Wt));
    else if (a !== 4 && (a === 27 && Ul(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (Qc(e, t, l), e = e.sibling; e !== null; )
        Qc(e, t, l), e = e.sibling;
  }
  function wu(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (a !== 4 && (a === 27 && Ul(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (wu(e, t, l), e = e.sibling; e !== null; )
        wu(e, t, l), e = e.sibling;
  }
  function gr(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ut(t, a, l), t[tt] = e, t[rt] = l;
    } catch (u) {
      xe(e, e.return, u);
    }
  }
  var ul = !1, Je = !1, Lc = !1, pr = typeof WeakSet == "function" ? WeakSet : Set, et = null;
  function Jh(e, t) {
    if (e = e.containerInfo, df = li, e = Co(e), qi(e)) {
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
            var i = 0, c = -1, s = -1, b = 0, O = 0, N = e, S = null;
            t: for (; ; ) {
              for (var T; N !== l || n !== 0 && N.nodeType !== 3 || (c = i + n), N !== u || a !== 0 && N.nodeType !== 3 || (s = i + a), N.nodeType === 3 && (i += N.nodeValue.length), (T = N.firstChild) !== null; )
                S = N, N = T;
              for (; ; ) {
                if (N === e) break t;
                if (S === l && ++b === n && (c = i), S === u && ++O === a && (s = i), (T = N.nextSibling) !== null) break;
                N = S, S = N.parentNode;
              }
              N = T;
            }
            l = c === -1 || s === -1 ? null : { start: c, end: s };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (mf = { focusedElem: e, selectionRange: l }, li = !1, et = t; et !== null; )
      if (t = et, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, et = e;
      else
        for (; et !== null; ) {
          switch (t = et, u = t.alternate, e = t.flags, t.tag) {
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
                  var Q = la(
                    l.type,
                    n
                  );
                  e = a.getSnapshotBeforeUpdate(
                    Q,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ee) {
                  xe(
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
            e.return = t.return, et = e;
            break;
          }
          et = t.return;
        }
  }
  function br(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        cl(e, l), a & 4 && On(5, l);
        break;
      case 1:
        if (cl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (i) {
              xe(l, l.return, i);
            }
          else {
            var n = la(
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
              xe(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && mr(l), a & 512 && xn(l, l.return);
        break;
      case 3:
        if (cl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            xe(l, l.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && gr(l);
      case 26:
      case 5:
        cl(e, l), t === null && a & 4 && yr(l), a & 512 && xn(l, l.return);
        break;
      case 12:
        cl(e, l);
        break;
      case 31:
        cl(e, l), a & 4 && zr(e, l);
        break;
      case 13:
        cl(e, l), a & 4 && Tr(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = ay.bind(
          null,
          l
        ), Ty(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ul, !a) {
          t = t !== null && t.memoizedState !== null || Je, n = ul;
          var u = Je;
          ul = a, (Je = t) && !u ? fl(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : cl(e, l), ul = n, Je = u;
        }
        break;
      case 30:
        break;
      default:
        cl(e, l);
    }
  }
  function Sr(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Sr(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Si(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ye = null, mt = !1;
  function il(e, t, l) {
    for (l = l.child; l !== null; )
      Er(e, t, l), l = l.sibling;
  }
  function Er(e, t, l) {
    if (bt && typeof bt.onCommitFiberUnmount == "function")
      try {
        bt.onCommitFiberUnmount($a, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Je || Vt(l, t), il(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Je || Vt(l, t);
        var a = Ye, n = mt;
        Ul(l.type) && (Ye = l.stateNode, mt = !1), il(
          e,
          t,
          l
        ), Bn(l.stateNode), Ye = a, mt = n;
        break;
      case 5:
        Je || Vt(l, t);
      case 6:
        if (a = Ye, n = mt, Ye = null, il(
          e,
          t,
          l
        ), Ye = a, mt = n, Ye !== null)
          if (mt)
            try {
              (Ye.nodeType === 9 ? Ye.body : Ye.nodeName === "HTML" ? Ye.ownerDocument.body : Ye).removeChild(l.stateNode);
            } catch (u) {
              xe(
                l,
                t,
                u
              );
            }
          else
            try {
              Ye.removeChild(l.stateNode);
            } catch (u) {
              xe(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        Ye !== null && (mt ? (e = Ye, md(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Va(e)) : md(Ye, l.stateNode));
        break;
      case 4:
        a = Ye, n = mt, Ye = l.stateNode.containerInfo, mt = !0, il(
          e,
          t,
          l
        ), Ye = a, mt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        _l(2, l, t), Je || _l(4, l, t), il(
          e,
          t,
          l
        );
        break;
      case 1:
        Je || (Vt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && hr(
          l,
          t,
          a
        )), il(
          e,
          t,
          l
        );
        break;
      case 21:
        il(
          e,
          t,
          l
        );
        break;
      case 22:
        Je = (a = Je) || l.memoizedState !== null, il(
          e,
          t,
          l
        ), Je = a;
        break;
      default:
        il(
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
        xe(t, t.return, l);
      }
    }
  }
  function Tr(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Va(e);
      } catch (l) {
        xe(t, t.return, l);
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
  function ht(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = e, i = t, c = i;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Ul(c.type)) {
                Ye = c.stateNode, mt = !1;
                break e;
              }
              break;
            case 5:
              Ye = c.stateNode, mt = !1;
              break e;
            case 3:
            case 4:
              Ye = c.stateNode.containerInfo, mt = !0;
              break e;
          }
          c = c.return;
        }
        if (Ye === null) throw Error(o(160));
        Er(u, i, n), Ye = null, mt = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ar(t, e), t = t.sibling;
  }
  var kt = null;
  function Ar(e, t) {
    var l = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ht(t, e), yt(e), a & 4 && (_l(3, e, e.return), On(3, e), _l(5, e, e.return));
        break;
      case 1:
        ht(t, e), yt(e), a & 512 && (Je || l === null || Vt(l, l.return)), a & 64 && ul && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = kt;
        if (ht(t, e), yt(e), a & 512 && (Je || l === null || Vt(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, l = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[Pa] || u[tt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), ut(u, a, l), u[tt] = e, Pe(u), a = u;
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
                      u = n.createElement(a), ut(u, a, l), n.head.appendChild(u);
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
                      u = n.createElement(a), ut(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[tt] = e, Pe(u), a = u;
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
            )) : a === null && e.stateNode !== null && kc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        ht(t, e), yt(e), a & 512 && (Je || l === null || Vt(l, l.return)), l !== null && a & 4 && kc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (ht(t, e), yt(e), a & 512 && (Je || l === null || Vt(l, l.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            ha(n, "");
          } catch (Q) {
            xe(e, e.return, Q);
          }
        }
        a & 4 && e.stateNode != null && (n = e.memoizedProps, kc(
          e,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Lc = !0);
        break;
      case 6:
        if (ht(t, e), yt(e), a & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          a = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = a;
          } catch (Q) {
            xe(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (Iu = null, n = kt, kt = $u(t.containerInfo), ht(t, e), kt = n, yt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Va(t.containerInfo);
          } catch (Q) {
            xe(e, e.return, Q);
          }
        Lc && (Lc = !1, _r(e));
        break;
      case 4:
        a = kt, kt = $u(
          e.stateNode.containerInfo
        ), ht(t, e), yt(e), kt = a;
        break;
      case 12:
        ht(t, e), yt(e);
        break;
      case 31:
        ht(t, e), yt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Bu(e, a)));
        break;
      case 13:
        ht(t, e), yt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Yu = pt()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Bu(e, a)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var s = l !== null && l.memoizedState !== null, b = ul, O = Je;
        if (ul = b || n, Je = O || s, ht(t, e), Je = O, ul = b, yt(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (l === null || s || ul || Je || aa(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                s = l = t;
                try {
                  if (u = s.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = s.stateNode;
                    var N = s.memoizedProps.style, S = N != null && N.hasOwnProperty("display") ? N.display : null;
                    c.style.display = S == null || typeof S == "boolean" ? "" : ("" + S).trim();
                  }
                } catch (Q) {
                  xe(s, s.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                s = t;
                try {
                  s.stateNode.nodeValue = n ? "" : s.memoizedProps;
                } catch (Q) {
                  xe(s, s.return, Q);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                s = t;
                try {
                  var T = s.stateNode;
                  n ? hd(T, !0) : hd(s.stateNode, !1);
                } catch (Q) {
                  xe(s, s.return, Q);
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
        ht(t, e), yt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Bu(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ht(t, e), yt(e);
    }
  }
  function yt(e) {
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
            wu(e, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (ha(i, ""), l.flags &= -33);
            var c = Xc(e);
            wu(e, c, i);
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
        xe(e, e.return, O);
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
  function cl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        br(e, t.alternate, t), t = t.sibling;
  }
  function aa(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          _l(4, t, t.return), aa(t);
          break;
        case 1:
          Vt(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && hr(
            t,
            t.return,
            l
          ), aa(t);
          break;
        case 27:
          Bn(t.stateNode);
        case 26:
        case 5:
          Vt(t, t.return), aa(t);
          break;
        case 22:
          t.memoizedState === null && aa(t);
          break;
        case 30:
          aa(t);
          break;
        default:
          aa(t);
      }
      e = e.sibling;
    }
  }
  function fl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          fl(
            n,
            u,
            l
          ), On(4, u);
          break;
        case 1:
          if (fl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (b) {
              xe(a, a.return, b);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var s = n.shared.hiddenCallbacks;
              if (s !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < s.length; n++)
                  ls(s[n], c);
            } catch (b) {
              xe(a, a.return, b);
            }
          }
          l && i & 64 && mr(u), xn(u, u.return);
          break;
        case 27:
          gr(u);
        case 26:
        case 5:
          fl(
            n,
            u,
            l
          ), l && a === null && i & 4 && yr(u), xn(u, u.return);
          break;
        case 12:
          fl(
            n,
            u,
            l
          );
          break;
        case 31:
          fl(
            n,
            u,
            l
          ), l && i & 4 && zr(n, u);
          break;
        case 13:
          fl(
            n,
            u,
            l
          ), l && i & 4 && Tr(n, u);
          break;
        case 22:
          u.memoizedState === null && fl(
            n,
            u,
            l
          ), xn(u, u.return);
          break;
        case 30:
          break;
        default:
          fl(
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
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && mn(l));
  }
  function Zc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && mn(e));
  }
  function Xt(e, t, l, a) {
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
        Xt(
          e,
          t,
          l,
          a
        ), n & 2048 && On(9, t);
        break;
      case 1:
        Xt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Xt(
          e,
          t,
          l,
          a
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && mn(e)));
        break;
      case 12:
        if (n & 2048) {
          Xt(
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
            xe(t, t.return, s);
          }
        } else
          Xt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Xt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Xt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, i = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Xt(
          e,
          t,
          l,
          a
        ) : Mn(e, t) : u._visibility & 2 ? Xt(
          e,
          t,
          l,
          a
        ) : (u._visibility |= 2, Ha(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && Vc(i, t);
        break;
      case 24:
        Xt(
          e,
          t,
          l,
          a
        ), n & 2048 && Zc(t.alternate, t);
        break;
      default:
        Xt(
          e,
          t,
          l,
          a
        );
    }
  }
  function Ha(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, i = t, c = l, s = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ha(
            u,
            i,
            c,
            s,
            n
          ), On(8, i);
          break;
        case 23:
          break;
        case 22:
          var O = i.stateNode;
          i.memoizedState !== null ? O._visibility & 2 ? Ha(
            u,
            i,
            c,
            s,
            n
          ) : Mn(
            u,
            i
          ) : (O._visibility |= 2, Ha(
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
          Ha(
            u,
            i,
            c,
            s,
            n
          ), n && b & 2048 && Zc(i.alternate, i);
          break;
        default:
          Ha(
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
  function Mn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            Mn(l, a), n & 2048 && Vc(
              a.alternate,
              a
            );
            break;
          case 24:
            Mn(l, a), n & 2048 && Zc(a.alternate, a);
            break;
          default:
            Mn(l, a);
        }
        t = t.sibling;
      }
  }
  var Nn = 8192;
  function wa(e, t, l) {
    if (e.subtreeFlags & Nn)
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
        wa(
          e,
          t,
          l
        ), e.flags & Nn && e.memoizedState !== null && wy(
          l,
          kt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        wa(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var a = kt;
        kt = $u(e.stateNode.containerInfo), wa(
          e,
          t,
          l
        ), kt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Nn, Nn = 16777216, wa(
          e,
          t,
          l
        ), Nn = a) : wa(
          e,
          t,
          l
        ));
        break;
      default:
        wa(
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
  function Cn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          et = a, Cr(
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
        Cn(e), e.flags & 2048 && _l(9, e, e.return);
        break;
      case 3:
        Cn(e);
        break;
      case 12:
        Cn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, qu(e)) : Cn(e);
        break;
      default:
        Cn(e);
    }
  }
  function qu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          et = a, Cr(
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
          _l(8, t, t.return), qu(t);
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
    for (; et !== null; ) {
      var l = et;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          _l(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          mn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, et = a;
      else
        e: for (l = e; et !== null; ) {
          a = et;
          var n = a.sibling, u = a.return;
          if (Sr(a), a === l) {
            et = null;
            break e;
          }
          if (n !== null) {
            n.return = u, et = n;
            break e;
          }
          et = u;
        }
    }
  }
  var $h = {
    getCacheForType: function(e) {
      var t = at(Ve), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return at(Ve).controller.signal;
    }
  }, Fh = typeof WeakMap == "function" ? WeakMap : Map, Ae = 0, Re = null, re = null, me = 0, Oe = 0, _t = null, Ol = !1, Ba = !1, Kc = !1, ol = 0, ke = 0, xl = 0, na = 0, Jc = 0, Ot = 0, qa = 0, Dn = null, vt = null, Wc = !1, Yu = 0, Dr = 0, ju = 1 / 0, Gu = null, Ml = null, $e = 0, Nl = null, Ya = null, sl = 0, $c = 0, Fc = null, Ur = null, Un = 0, Ic = null;
  function xt() {
    return (Ae & 2) !== 0 && me !== 0 ? me & -me : E.T !== null ? nf() : Kf();
  }
  function Rr() {
    if (Ot === 0)
      if ((me & 536870912) === 0 || ge) {
        var e = Jn;
        Jn <<= 1, (Jn & 3932160) === 0 && (Jn = 262144), Ot = e;
      } else Ot = 536870912;
    return e = Tt.current, e !== null && (e.flags |= 32), Ot;
  }
  function gt(e, t, l) {
    (e === Re && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null) && (ja(e, 0), Cl(
      e,
      me,
      Ot,
      !1
    )), Ia(e, l), ((Ae & 2) === 0 || e !== Re) && (e === Re && ((Ae & 2) === 0 && (na |= l), ke === 4 && Cl(
      e,
      me,
      Ot,
      !1
    )), Zt(e));
  }
  function Hr(e, t, l) {
    if ((Ae & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Fa(e, t), n = a ? ey(e, t) : ef(e, t, !0), u = a;
    do {
      if (n === 0) {
        Ba && !a && Cl(e, t, 0, !1);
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
              n = Dn;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (ja(c, i).flags |= 256), i = ef(
                c,
                i,
                !1
              ), i !== 2) {
                if (Kc && !s) {
                  c.errorRecoveryDisabledLanes |= u, na |= u, n = 4;
                  break e;
                }
                u = vt, vt = n, u !== null && (vt === null ? vt = u : vt.push.apply(
                  vt,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          ja(e, 0), Cl(e, t, 0, !0);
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
              Cl(
                a,
                t,
                Ot,
                !Ol
              );
              break e;
            case 2:
              vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Yu + 300 - pt(), 10 < n)) {
            if (Cl(
              a,
              t,
              Ot,
              !Ol
            ), $n(a, 0, !0) !== 0) break e;
            sl = t, a.timeoutHandle = rd(
              wr.bind(
                null,
                a,
                l,
                vt,
                Gu,
                Wc,
                t,
                Ot,
                na,
                qa,
                Ol,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          wr(
            a,
            l,
            vt,
            Gu,
            Wc,
            t,
            Ot,
            na,
            qa,
            Ol,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Zt(e);
  }
  function wr(e, t, l, a, n, u, i, c, s, b, O, N, S, T) {
    if (e.timeoutHandle = -1, N = t.subtreeFlags, N & 8192 || (N & 16785408) === 16785408) {
      N = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Wt
      }, xr(
        t,
        u,
        N
      );
      var Q = (u & 62914560) === u ? Yu - pt() : (u & 4194048) === u ? Dr - pt() : 0;
      if (Q = By(
        N,
        Q
      ), Q !== null) {
        sl = u, e.cancelPendingCommit = Q(
          Qr.bind(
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
            S,
            T
          )
        ), Cl(e, u, i, !b);
        return;
      }
    }
    Qr(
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
            if (!Et(u(), n)) return !1;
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
  function Cl(e, t, l, a) {
    t &= ~Jc, t &= ~na, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - St(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Lf(e, l, t);
  }
  function ku() {
    return (Ae & 6) === 0 ? (Rn(0), !1) : !0;
  }
  function Pc() {
    if (re !== null) {
      if (Oe === 0)
        var e = re.return;
      else
        e = re, Pt = Wl = null, yc(e), Na = null, yn = 0, e = re;
      for (; e !== null; )
        dr(e.alternate, e), e = e.return;
      re = null;
    }
  }
  function ja(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, py(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), sl = 0, Pc(), Re = e, re = l = Ft(e.current, null), me = t, Oe = 0, _t = null, Ol = !1, Ba = Fa(e, t), Kc = !1, qa = Ot = Jc = na = xl = ke = 0, vt = Dn = null, Wc = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - St(a), u = 1 << n;
        t |= e[n], a &= ~u;
      }
    return ol = t, fu(), l;
  }
  function Br(e, t) {
    ie = null, E.H = Tn, t === Ma || t === vu ? (t = Io(), Oe = 3) : t === ac ? (t = Io(), Oe = 4) : Oe = t === Dc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, re === null && (ke = 1, Cu(
      e,
      Dt(t, e.current)
    ));
  }
  function qr() {
    var e = Tt.current;
    return e === null ? !0 : (me & 4194048) === me ? wt === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === wt : !1;
  }
  function Yr() {
    var e = E.H;
    return E.H = Tn, e === null ? Tn : e;
  }
  function jr() {
    var e = E.A;
    return E.A = $h, e;
  }
  function Xu() {
    ke = 4, Ol || (me & 4194048) !== me && Tt.current !== null || (Ba = !0), (xl & 134217727) === 0 && (na & 134217727) === 0 || Re === null || Cl(
      Re,
      me,
      Ot,
      !1
    );
  }
  function ef(e, t, l) {
    var a = Ae;
    Ae |= 2;
    var n = Yr(), u = jr();
    (Re !== e || me !== t) && (Gu = null, ja(e, t)), t = !1;
    var i = ke;
    e: do
      try {
        if (Oe !== 0 && re !== null) {
          var c = re, s = _t;
          switch (Oe) {
            case 8:
              Pc(), i = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Tt.current === null && (t = !0);
              var b = Oe;
              if (Oe = 0, _t = null, Ga(e, c, s, b), l && Ba) {
                i = 0;
                break e;
              }
              break;
            default:
              b = Oe, Oe = 0, _t = null, Ga(e, c, s, b);
          }
        }
        Ph(), i = ke;
        break;
      } catch (O) {
        Br(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Pt = Wl = null, Ae = a, E.H = n, E.A = u, re === null && (Re = null, me = 0, fu()), i;
  }
  function Ph() {
    for (; re !== null; ) Gr(re);
  }
  function ey(e, t) {
    var l = Ae;
    Ae |= 2;
    var a = Yr(), n = jr();
    Re !== e || me !== t ? (Gu = null, ju = pt() + 500, ja(e, t)) : Ba = Fa(
      e,
      t
    );
    e: do
      try {
        if (Oe !== 0 && re !== null) {
          t = re;
          var u = _t;
          t: switch (Oe) {
            case 1:
              Oe = 0, _t = null, Ga(e, t, u, 1);
              break;
            case 2:
            case 9:
              if ($o(u)) {
                Oe = 0, _t = null, kr(t);
                break;
              }
              t = function() {
                Oe !== 2 && Oe !== 9 || Re !== e || (Oe = 7), Zt(e);
              }, u.then(t, t);
              break e;
            case 3:
              Oe = 7;
              break e;
            case 4:
              Oe = 5;
              break e;
            case 7:
              $o(u) ? (Oe = 0, _t = null, kr(t)) : (Oe = 0, _t = null, Ga(e, t, u, 7));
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
                    Oe = 0, _t = null;
                    var s = c.sibling;
                    if (s !== null) re = s;
                    else {
                      var b = c.return;
                      b !== null ? (re = b, Qu(b)) : re = null;
                    }
                    break t;
                  }
              }
              Oe = 0, _t = null, Ga(e, t, u, 5);
              break;
            case 6:
              Oe = 0, _t = null, Ga(e, t, u, 6);
              break;
            case 8:
              Pc(), ke = 6;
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
    return Pt = Wl = null, E.H = a, E.A = n, Ae = l, re !== null ? 0 : (Re = null, me = 0, fu(), ke);
  }
  function ty() {
    for (; re !== null && !Am(); )
      Gr(re);
  }
  function Gr(e) {
    var t = sr(e.alternate, e, ol);
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : re = t;
  }
  function kr(e) {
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
        dr(l, t), t = re = jo(t, ol), t = sr(l, t, ol);
    }
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : re = t;
  }
  function Ga(e, t, l, a) {
    Pt = Wl = null, yc(t), Na = null, yn = 0;
    var n = t.return;
    try {
      if (Qh(
        e,
        n,
        t,
        l,
        me
      )) {
        ke = 1, Cu(
          e,
          Dt(l, e.current)
        ), re = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw re = n, u;
      ke = 1, Cu(
        e,
        Dt(l, e.current)
      ), re = null;
      return;
    }
    t.flags & 32768 ? (ge || a === 1 ? e = !0 : Ba || (me & 536870912) !== 0 ? e = !1 : (Ol = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Tt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Xr(t, e)) : Qu(t);
  }
  function Qu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Xr(
          t,
          Ol
        );
        return;
      }
      e = t.return;
      var l = Zh(
        t.alternate,
        t,
        ol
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
    ke === 0 && (ke = 5);
  }
  function Xr(e, t) {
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
    ke = 6, re = null;
  }
  function Qr(e, t, l, a, n, u, i, c, s) {
    e.cancelPendingCommit = null;
    do
      Lu();
    while ($e !== 0);
    if ((Ae & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= Xi, Hm(
        e,
        l,
        u,
        i,
        c,
        s
      ), e === Re && (re = Re = null, me = 0), Ya = t, Nl = e, sl = l, $c = u, Fc = n, Ur = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, uy(Zn, function() {
        return Jr(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = E.T, E.T = null, n = U.p, U.p = 2, i = Ae, Ae |= 4;
        try {
          Jh(e, t, l);
        } finally {
          Ae = i, U.p = n, E.T = a;
        }
      }
      $e = 1, Lr(), Vr(), Zr();
    }
  }
  function Lr() {
    if ($e === 1) {
      $e = 0;
      var e = Nl, t = Ya, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = E.T, E.T = null;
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
            if (s !== null && qi(c)) {
              var b = s.start, O = s.end;
              if (O === void 0 && (O = b), "selectionStart" in c)
                c.selectionStart = b, c.selectionEnd = Math.min(
                  O,
                  c.value.length
                );
              else {
                var N = c.ownerDocument || document, S = N && N.defaultView || window;
                if (S.getSelection) {
                  var T = S.getSelection(), Q = c.textContent.length, ee = Math.min(s.start, Q), Ce = s.end === void 0 ? ee : Math.min(s.end, Q);
                  !T.extend && ee > Ce && (i = Ce, Ce = ee, ee = i);
                  var v = Mo(
                    c,
                    ee
                  ), d = Mo(
                    c,
                    Ce
                  );
                  if (v && d && (T.rangeCount !== 1 || T.anchorNode !== v.node || T.anchorOffset !== v.offset || T.focusNode !== d.node || T.focusOffset !== d.offset)) {
                    var p = N.createRange();
                    p.setStart(v.node, v.offset), T.removeAllRanges(), ee > Ce ? (T.addRange(p), T.extend(d.node, d.offset)) : (p.setEnd(d.node, d.offset), T.addRange(p));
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
              var M = N[c];
              M.element.scrollLeft = M.left, M.element.scrollTop = M.top;
            }
          }
          li = !!df, mf = df = null;
        } finally {
          Ae = n, U.p = a, E.T = l;
        }
      }
      e.current = t, $e = 2;
    }
  }
  function Vr() {
    if ($e === 2) {
      $e = 0;
      var e = Nl, t = Ya, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = E.T, E.T = null;
        var a = U.p;
        U.p = 2;
        var n = Ae;
        Ae |= 4;
        try {
          br(e, t.alternate, t);
        } finally {
          Ae = n, U.p = a, E.T = l;
        }
      }
      $e = 3;
    }
  }
  function Zr() {
    if ($e === 4 || $e === 3) {
      $e = 0, _m();
      var e = Nl, t = Ya, l = sl, a = Ur;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? $e = 5 : ($e = 0, Ya = Nl = null, Kr(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (Ml = null), pi(l), t = t.stateNode, bt && typeof bt.onCommitFiberRoot == "function")
        try {
          bt.onCommitFiberRoot(
            $a,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = E.T, n = U.p, U.p = 2, E.T = null;
        try {
          for (var u = e.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          E.T = t, U.p = n;
        }
      }
      (sl & 3) !== 0 && Lu(), Zt(e), n = e.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? e === Ic ? Un++ : (Un = 0, Ic = e) : Un = 0, Rn(0);
    }
  }
  function Kr(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, mn(t)));
  }
  function Lu() {
    return Lr(), Vr(), Zr(), Jr();
  }
  function Jr() {
    if ($e !== 5) return !1;
    var e = Nl, t = $c;
    $c = 0;
    var l = pi(sl), a = E.T, n = U.p;
    try {
      U.p = 32 > l ? 32 : l, E.T = null, l = Fc, Fc = null;
      var u = Nl, i = sl;
      if ($e = 0, Ya = Nl = null, sl = 0, (Ae & 6) !== 0) throw Error(o(331));
      var c = Ae;
      if (Ae |= 4, Nr(u.current), Or(
        u,
        u.current,
        i,
        l
      ), Ae = c, Rn(0, !1), bt && typeof bt.onPostCommitFiberRoot == "function")
        try {
          bt.onPostCommitFiberRoot($a, u);
        } catch {
        }
      return !0;
    } finally {
      U.p = n, E.T = a, Kr(e, t);
    }
  }
  function Wr(e, t, l) {
    t = Dt(l, t), t = Cc(e.stateNode, t, 2), e = zl(e, t, 2), e !== null && (Ia(e, 2), Zt(e));
  }
  function xe(e, t, l) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ml === null || !Ml.has(a))) {
            e = Dt(l, e), l = $s(2), a = zl(t, l, 2), a !== null && (Fs(
              l,
              a,
              t,
              e
            ), Ia(a, 2), Zt(a));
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
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Re === e && (me & l) === l && (ke === 4 || ke === 3 && (me & 62914560) === me && 300 > pt() - Yu ? (Ae & 2) === 0 && ja(e, 0) : Jc |= l, qa === me && (qa = 0)), Zt(e);
  }
  function $r(e, t) {
    t === 0 && (t = Qf()), e = Zl(e, t), e !== null && (Ia(e, t), Zt(e));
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
    return Gl(e, t);
  }
  var Vu = null, ka = null, lf = !1, Zu = !1, af = !1, Dl = 0;
  function Zt(e) {
    e !== ka && e.next === null && (ka === null ? Vu = ka = e : ka = ka.next = e), Zu = !0, lf || (lf = !0, cy());
  }
  function Rn(e, t) {
    if (!af && Zu) {
      af = !0;
      do
        for (var l = !1, a = Vu; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - St(42 | e) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, ed(a, u));
          } else
            u = me, u = $n(
              a,
              a === Re ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Fa(a, u) || (l = !0, ed(a, u));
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
    Dl !== 0 && gy() && (e = Dl);
    for (var t = pt(), l = null, a = Vu; a !== null; ) {
      var n = a.next, u = Ir(a, t);
      u === 0 ? (a.next = null, l === null ? Vu = n : l.next = n, n === null && (ka = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (Zu = !0)), a = n;
    }
    $e !== 0 && $e !== 5 || Rn(e), Dl !== 0 && (Dl = 0);
  }
  function Ir(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - St(u), c = 1 << i, s = n[i];
      s === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Rm(c, t)) : s <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = Re, l = me, l = $n(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && yi(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Fa(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && yi(a), pi(l)) {
        case 2:
        case 8:
          l = kf;
          break;
        case 32:
          l = Zn;
          break;
        case 268435456:
          l = Xf;
          break;
        default:
          l = Zn;
      }
      return a = Pr.bind(null, e), l = Gl(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && yi(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Pr(e, t) {
    if ($e !== 0 && $e !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Lu() && e.callbackNode !== l)
      return null;
    var a = me;
    return a = $n(
      e,
      e === Re ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Hr(e, a, t), Ir(e, pt()), e.callbackNode != null && e.callbackNode === l ? Pr.bind(null, e) : null);
  }
  function ed(e, t) {
    if (Lu()) return null;
    Hr(e, t, !0);
  }
  function cy() {
    by(function() {
      (Ae & 6) !== 0 ? Gl(
        Gf,
        iy
      ) : Fr();
    });
  }
  function nf() {
    if (Dl === 0) {
      var e = Oa;
      e === 0 && (e = Kn, Kn <<= 1, (Kn & 261888) === 0 && (Kn = 256)), Dl = e;
    }
    return Dl;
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
        (n[rt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[rt] || null) ? td(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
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
                if (Dl !== 0) {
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
  for (var uf = 0; uf < ki.length; uf++) {
    var cf = ki[uf], oy = cf.toLowerCase(), sy = cf[0].toUpperCase() + cf.slice(1);
    Gt(
      oy,
      "on" + sy
    );
  }
  Gt(Ro, "onAnimationEnd"), Gt(Ho, "onAnimationIteration"), Gt(wo, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(Oh, "onTransitionRun"), Gt(xh, "onTransitionStart"), Gt(Mh, "onTransitionCancel"), Gt(Bo, "onTransitionEnd"), da("onMouseEnter", ["mouseout", "mouseover"]), da("onMouseLeave", ["mouseout", "mouseover"]), da("onPointerEnter", ["pointerout", "pointerover"]), da("onPointerLeave", ["pointerout", "pointerover"]), Xl(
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
  var Hn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ry = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hn)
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
              cu(O);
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
              cu(O);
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
            if (i = oa(c), i === null) return;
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
      var b = u, O = Oi(l), N = [];
      e: {
        var S = qo.get(e);
        if (S !== void 0) {
          var T = nu, Q = e;
          switch (e) {
            case "keypress":
              if (lu(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = nh;
              break;
            case "focusin":
              Q = "focus", T = Ui;
              break;
            case "focusout":
              Q = "blur", T = Ui;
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
            case wo:
              T = Wm;
              break;
            case Bo:
              T = oh;
              break;
            case "scroll":
            case "scrollend":
              T = Lm;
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
          var ee = (t & 4) !== 0, Ce = !ee && (e === "scroll" || e === "scrollend"), v = ee ? S !== null ? S + "Capture" : null : S;
          ee = [];
          for (var d = b, p; d !== null; ) {
            var M = d;
            if (p = M.stateNode, M = M.tag, M !== 5 && M !== 26 && M !== 27 || p === null || v === null || (M = tn(d, v), M != null && ee.push(
              wn(d, M, p)
            )), Ce) break;
            d = d.return;
          }
          0 < ee.length && (S = new T(
            S,
            Q,
            null,
            l,
            O
          ), N.push({ event: S, listeners: ee }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (S = e === "mouseover" || e === "pointerover", T = e === "mouseout" || e === "pointerout", S && l !== _i && (Q = l.relatedTarget || l.fromElement) && (oa(Q) || Q[fa]))
            break e;
          if ((T || S) && (S = O.window === O ? O : (S = O.ownerDocument) ? S.defaultView || S.parentWindow : window, T ? (Q = l.relatedTarget || l.toElement, T = b, Q = Q ? oa(Q) : null, Q !== null && (Ce = D(Q), ee = Q.tag, Q !== Ce || ee !== 5 && ee !== 27 && ee !== 6) && (Q = null)) : (T = null, Q = b), T !== Q)) {
            if (ee = ro, M = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (ee = ho, M = "onPointerLeave", v = "onPointerEnter", d = "pointer"), Ce = T == null ? S : en(T), p = Q == null ? S : en(Q), S = new ee(
              M,
              d + "leave",
              T,
              l,
              O
            ), S.target = Ce, S.relatedTarget = p, M = null, oa(O) === b && (ee = new ee(
              v,
              d + "enter",
              Q,
              l,
              O
            ), ee.target = p, ee.relatedTarget = Ce, M = ee), Ce = M, T && Q)
              t: {
                for (ee = dy, v = T, d = Q, p = 0, M = v; M; M = ee(M))
                  p++;
                M = 0;
                for (var $ = d; $; $ = ee($))
                  M++;
                for (; 0 < p - M; )
                  v = ee(v), p--;
                for (; 0 < M - p; )
                  d = ee(d), M--;
                for (; p--; ) {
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
              S,
              T,
              ee,
              !1
            ), Q !== null && Ce !== null && ud(
              N,
              Ce,
              Q,
              ee,
              !0
            );
          }
        }
        e: {
          if (S = b ? en(b) : window, T = S.nodeName && S.nodeName.toLowerCase(), T === "select" || T === "input" && S.type === "file")
            var Ee = zo;
          else if (So(S))
            if (To)
              Ee = Th;
            else {
              Ee = Eh;
              var Z = Sh;
            }
          else
            T = S.nodeName, !T || T.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? b && Ai(b.elementType) && (Ee = zo) : Ee = zh;
          if (Ee && (Ee = Ee(e, b))) {
            Eo(
              N,
              Ee,
              l,
              O
            );
            break e;
          }
          Z && Z(e, S, b), e === "focusout" && b && S.type === "number" && b.memoizedProps.value != null && Ti(S, "number", S.value);
        }
        switch (Z = b ? en(b) : window, e) {
          case "focusin":
            (So(Z) || Z.contentEditable === "true") && (pa = Z, Yi = b, sn = null);
            break;
          case "focusout":
            sn = Yi = pa = null;
            break;
          case "mousedown":
            ji = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ji = !1, Do(N, l, O);
            break;
          case "selectionchange":
            if (_h) break;
          case "keydown":
          case "keyup":
            Do(N, l, O);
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
          ga ? po(e, l) && (he = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (he = "onCompositionStart");
        he && (yo && l.locale !== "ko" && (ga || he !== "onCompositionStart" ? he === "onCompositionEnd" && ga && (fe = oo()) : (yl = O, Ni = "value" in yl ? yl.value : yl.textContent, ga = !0)), Z = Ju(b, he), 0 < Z.length && (he = new mo(
          he,
          e,
          null,
          l,
          O
        ), N.push({ event: he, listeners: Z }), fe ? he.data = fe : (fe = bo(l), fe !== null && (he.data = fe)))), (fe = yh ? vh(e, l) : gh(e, l)) && (he = Ju(b, "onBeforeInput"), 0 < he.length && (Z = new mo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), N.push({
          event: Z,
          listeners: he
        }), Z.data = fe)), fy(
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
  function wn(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Ju(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = tn(e, l), n != null && a.unshift(
        wn(e, n, u)
      ), n = tn(e, t), n != null && a.push(
        wn(e, n, u)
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
      c !== 5 && c !== 26 && c !== 27 || b === null || (s = b, n ? (b = tn(l, u), b != null && i.unshift(
        wn(l, b, s)
      )) : n || (b = tn(l, u), b != null && i.push(
        wn(l, b, s)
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
  function Ne(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || ha(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && ha(e, "" + a);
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
          typeof u == "function" && (l === "formAction" ? (t !== "input" && Ne(e, t, "name", n.name, n, null), Ne(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ne(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ne(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ne(e, t, "encType", n.encType, n, null), Ne(e, t, "method", n.method, n, null), Ne(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = eu("" + a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = Wt);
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
        Jt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Jt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Jt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Jt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Jt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Jt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Jt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Jt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Jt(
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
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Xm.get(l) || l, Fn(e, l, a));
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
        typeof a == "string" ? ha(e, a) : (typeof a == "number" || typeof a == "bigint") && ha(e, "" + a);
        break;
      case "onScroll":
        a != null && de("scroll", e);
        break;
      case "onScrollEnd":
        a != null && de("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = Wt);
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
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), t = l.slice(2, n ? l.length - 7 : void 0), u = e[rt] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, n);
              break e;
            }
            l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Fn(e, l, a);
          }
    }
  }
  function ut(e, t, l) {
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
                  Ne(e, t, u, i, l, null);
              }
          }
        n && Ne(e, t, "srcSet", l.srcSet, l, null), a && Ne(e, t, "src", l.src, l, null);
        return;
      case "input":
        de("invalid", e);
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
                  Ne(e, t, a, O, l, null);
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
                Ne(e, t, n, c, l, null);
            }
        t = u, l = i, e.multiple = !!a, t != null ? ma(e, !!a, t, !1) : l != null && ma(e, !!a, l, !0);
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
                Ne(e, t, i, c, l, null);
            }
        no(e, a, n, u);
        return;
      case "option":
        for (s in l)
          l.hasOwnProperty(s) && (a = l[s], a != null) && (s === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ne(e, t, s, a, l, null));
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
        for (a = 0; a < Hn.length; a++)
          de(Hn[a], e);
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
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ne(e, t, b, a, l, null);
            }
        return;
      default:
        if (Ai(t)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && rf(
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
      l.hasOwnProperty(c) && (a = l[c], a != null && Ne(e, t, c, a, l, null));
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
                a.hasOwnProperty(T) || Ne(e, t, T, null, a, N);
            }
        }
        for (var S in a) {
          var T = a[S];
          if (N = l[S], a.hasOwnProperty(S) && (T != null || N != null))
            switch (S) {
              case "type":
                u = T;
                break;
              case "name":
                n = T;
                break;
              case "checked":
                b = T;
                break;
              case "defaultChecked":
                O = T;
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
                T !== N && Ne(
                  e,
                  t,
                  S,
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
          b,
          O,
          u,
          n
        );
        return;
      case "select":
        T = i = c = S = null;
        for (u in l)
          if (s = l[u], l.hasOwnProperty(u) && s != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = s;
              default:
                a.hasOwnProperty(u) || Ne(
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
                S = u;
                break;
              case "defaultValue":
                c = u;
                break;
              case "multiple":
                i = u;
              default:
                u !== s && Ne(
                  e,
                  t,
                  n,
                  u,
                  a,
                  s
                );
            }
        t = c, l = i, a = T, S != null ? ma(e, !!l, S, !1) : !!a != !!l && (t != null ? ma(e, !!l, t, !0) : ma(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = S = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ne(e, t, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                S = n;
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
                n !== u && Ne(e, t, i, n, a, u);
            }
        ao(e, S, T);
        return;
      case "option":
        for (var Q in l)
          S = l[Q], l.hasOwnProperty(Q) && S != null && !a.hasOwnProperty(Q) && (Q === "selected" ? e.selected = !1 : Ne(
            e,
            t,
            Q,
            null,
            a,
            S
          ));
        for (s in a)
          S = a[s], T = l[s], a.hasOwnProperty(s) && S !== T && (S != null || T != null) && (s === "selected" ? e.selected = S && typeof S != "function" && typeof S != "symbol" : Ne(
            e,
            t,
            s,
            S,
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
          S = l[ee], l.hasOwnProperty(ee) && S != null && !a.hasOwnProperty(ee) && Ne(e, t, ee, null, a, S);
        for (b in a)
          if (S = a[b], T = l[b], a.hasOwnProperty(b) && S !== T && (S != null || T != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(o(137, t));
                break;
              default:
                Ne(
                  e,
                  t,
                  b,
                  S,
                  a,
                  T
                );
            }
        return;
      default:
        if (Ai(t)) {
          for (var Ce in l)
            S = l[Ce], l.hasOwnProperty(Ce) && S !== void 0 && !a.hasOwnProperty(Ce) && rf(
              e,
              t,
              Ce,
              void 0,
              a,
              S
            );
          for (O in a)
            S = a[O], T = l[O], !a.hasOwnProperty(O) || S === T || S === void 0 && T === void 0 || rf(
              e,
              t,
              O,
              S,
              a,
              T
            );
          return;
        }
    }
    for (var v in l)
      S = l[v], l.hasOwnProperty(v) && S != null && !a.hasOwnProperty(v) && Ne(e, t, v, null, a, S);
    for (N in a)
      S = a[N], T = l[N], !a.hasOwnProperty(N) || S === T || S == null && T == null || Ne(e, t, N, S, a, T);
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
  function Ul(e) {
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
          Bn(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, Bn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[Pa] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Bn(e.ownerDocument.body);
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
        if (!e[Pa])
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
      if (e = Bt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function zy(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Bt(e.nextSibling), e === null)) return null;
    return e;
  }
  function yd(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Bt(e.nextSibling), e === null)) return null;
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
  function Bt(e) {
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
            return Bt(e.nextSibling);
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
  function Bn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Si(e);
  }
  var qt = /* @__PURE__ */ new Map(), bd = /* @__PURE__ */ new Set();
  function $u(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var rl = U.d;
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
    var e = rl.f(), t = ku();
    return e || t;
  }
  function _y(e) {
    var t = sa(e);
    t !== null && t.tag === 5 && t.type === "form" ? Bs(t) : rl.r(e);
  }
  var Xa = typeof document > "u" ? null : document;
  function Sd(e, t, l) {
    var a = Xa;
    if (a && typeof t == "string" && t) {
      var n = Nt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), bd.has(n) || (bd.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ut(t, "link", e), Pe(t), a.head.appendChild(t)));
    }
  }
  function Oy(e) {
    rl.D(e), Sd("dns-prefetch", e, null);
  }
  function xy(e, t) {
    rl.C(e, t), Sd("preconnect", e, t);
  }
  function My(e, t, l) {
    rl.L(e, t, l);
    var a = Xa;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Nt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Nt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Nt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Nt(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = Qa(e);
          break;
        case "script":
          u = La(e);
      }
      qt.has(u) || (e = q(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), qt.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(qn(u)) || t === "script" && a.querySelector(Yn(u)) || (t = a.createElement("link"), ut(t, "link", e), Pe(t), a.head.appendChild(t)));
    }
  }
  function Ny(e, t) {
    rl.m(e, t);
    var l = Xa;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Nt(a) + '"][href="' + Nt(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = La(e);
      }
      if (!qt.has(u) && (e = q({ rel: "modulepreload", href: e }, t), qt.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Yn(u)))
              return;
        }
        a = l.createElement("link"), ut(a, "link", e), Pe(a), l.head.appendChild(a);
      }
    }
  }
  function Cy(e, t, l) {
    rl.S(e, t, l);
    var a = Xa;
    if (a && e) {
      var n = ra(a).hoistableStyles, u = Qa(e);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          qn(u)
        ))
          c.loading = 5;
        else {
          e = q(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = qt.get(u)) && Sf(e, l);
          var s = i = a.createElement("link");
          Pe(s), ut(s, "link", e), s._p = new Promise(function(b, O) {
            s.onload = b, s.onerror = O;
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
    rl.X(e, t);
    var l = Xa;
    if (l && e) {
      var a = ra(l).hoistableScripts, n = La(e), u = a.get(n);
      u || (u = l.querySelector(Yn(n)), u || (e = q({ src: e, async: !0 }, t), (t = qt.get(n)) && Ef(e, t), u = l.createElement("script"), Pe(u), ut(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Uy(e, t) {
    rl.M(e, t);
    var l = Xa;
    if (l && e) {
      var a = ra(l).hoistableScripts, n = La(e), u = a.get(n);
      u || (u = l.querySelector(Yn(n)), u || (e = q({ src: e, async: !0, type: "module" }, t), (t = qt.get(n)) && Ef(e, t), u = l.createElement("script"), Pe(u), ut(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ed(e, t, l, a) {
    var n = (n = ne.current) ? $u(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = Qa(l.href), l = ra(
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
          var u = ra(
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = La(l), l = ra(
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
    return 'href="' + Nt(e) + '"';
  }
  function qn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function zd(e) {
    return q({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ry(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), ut(t, "link", l), Pe(t), e.head.appendChild(t));
  }
  function La(e) {
    return '[src="' + Nt(e) + '"]';
  }
  function Yn(e) {
    return "script[async]" + e;
  }
  function Td(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Nt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, Pe(a), a;
          var n = q({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Pe(a), ut(a, "style", n), Fu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = Qa(l.href);
          var u = e.querySelector(
            qn(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Pe(u), u;
          a = zd(l), (n = qt.get(n)) && Sf(a, n), u = (e.ownerDocument || e).createElement("link"), Pe(u);
          var i = u;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), ut(u, "link", a), t.state.loading |= 4, Fu(u, l.precedence, e), t.instance = u;
        case "script":
          return u = La(l.src), (n = e.querySelector(
            Yn(u)
          )) ? (t.instance = n, Pe(n), n) : (a = l, (n = qt.get(u)) && (a = q({}, l), Ef(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), Pe(n), ut(n, "link", a), e.head.appendChild(n), t.instance = n);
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
      if (!(u[Pa] || u[tt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function wy(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Qa(a.href), u = t.querySelector(
          qn(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Pu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, Pe(u);
          return;
        }
        u = t.ownerDocument || t, a = zd(a), (n = qt.get(n)) && Sf(a, n), u = u.createElement("link"), Pe(u);
        var i = u;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), ut(u, "link", a), l.instance = u;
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
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ei = /* @__PURE__ */ new Map(), t.forEach(qy, e), ei = null, Pu.call(e));
  }
  function qy(e, t) {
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
  var jn = {
    $$typeof: j,
    Provider: null,
    Consumer: null,
    _currentValue: C,
    _currentValue2: C,
    _threadCount: 0
  };
  function Yy(e, t, l, a, n, u, i, c, s) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vi(0), this.hiddenUpdates = vi(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.incompleteTransitions = /* @__PURE__ */ new Map();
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
    ), t = 1, u === !0 && (t |= 24), u = zt(3, null, null, t), e.current = u, u.stateNode = e, t = ec(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, nc(u), e;
  }
  function Md(e) {
    return e ? (e = Ea, e) : Ea;
  }
  function Nd(e, t, l, a, n, u) {
    n = Md(n), a.context === null ? a.context = n : a.pendingContext = n, a = El(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = zl(e, a, t), l !== null && (gt(l, e, t), gn(l, e, t));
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
      var t = Zl(e, 67108864);
      t !== null && gt(t, e, 67108864), Tf(e, 67108864);
    }
  }
  function Ud(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = xt();
      t = gi(t);
      var l = Zl(e, t);
      l !== null && gt(l, e, t), Tf(e, t);
    }
  }
  var li = !0;
  function jy(e, t, l, a) {
    var n = E.T;
    E.T = null;
    var u = U.p;
    try {
      U.p = 2, Af(e, t, l, a);
    } finally {
      U.p = u, E.T = n;
    }
  }
  function Gy(e, t, l, a) {
    var n = E.T;
    E.T = null;
    var u = U.p;
    try {
      U.p = 8, Af(e, t, l, a);
    } finally {
      U.p = u, E.T = n;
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
      else if (Xy(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Hd(e, a), t & 4 && -1 < ky.indexOf(e)) {
        for (; n !== null; ) {
          var u = sa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = kl(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - St(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Zt(u), (Ae & 6) === 0 && (ju = pt() + 500, Rn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Zl(u, 2), c !== null && gt(c, u, 2), ku(), Tf(u, 2);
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
    if (ai = null, e = oa(e), e !== null) {
      var t = D(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = H(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = w(t), e !== null) return e;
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
          case kf:
            return 8;
          case Zn:
          case xm:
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
  var xf = !1, Rl = null, Hl = null, wl = null, Gn = /* @__PURE__ */ new Map(), kn = /* @__PURE__ */ new Map(), Bl = [], ky = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Hd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Rl = null;
        break;
      case "dragenter":
      case "dragleave":
        Hl = null;
        break;
      case "mouseover":
      case "mouseout":
        wl = null;
        break;
      case "pointerover":
      case "pointerout":
        Gn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        kn.delete(t.pointerId);
    }
  }
  function Xn(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = sa(t), t !== null && Dd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Xy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Rl = Xn(
          Rl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Hl = Xn(
          Hl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return wl = Xn(
          wl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Gn.set(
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
      case "gotpointercapture":
        return u = n.pointerId, kn.set(
          u,
          Xn(
            kn.get(u) || null,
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
  function wd(e) {
    var t = oa(e.target);
    if (t !== null) {
      var l = D(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = H(l), t !== null) {
            e.blockedOn = t, Jf(e.priority, function() {
              Ud(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = w(l), t !== null) {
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
        return t = sa(l), t !== null && Dd(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Bd(e, t, l) {
    ni(e) && l.delete(t);
  }
  function Qy() {
    xf = !1, Rl !== null && ni(Rl) && (Rl = null), Hl !== null && ni(Hl) && (Hl = null), wl !== null && ni(wl) && (wl = null), Gn.forEach(Bd), kn.forEach(Bd);
  }
  function ui(e, t) {
    e.blockedOn === t && (e.blockedOn = null, xf || (xf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Qy
    )));
  }
  var ii = null;
  function qd(e) {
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
          var u = sa(l);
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
    Rl !== null && ui(Rl, e), Hl !== null && ui(Hl, e), wl !== null && ui(wl, e), Gn.forEach(t), kn.forEach(t);
    for (var l = 0; l < Bl.length; l++) {
      var a = Bl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Bl.length && (l = Bl[0], l.blockedOn === null); )
      wd(l), l.blockedOn === null && Bl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[rt] || null;
        if (typeof u == "function")
          i || qd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[rt] || null)
              c = i.formAction;
            else if (Of(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), qd(l);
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
    var l = t.current, a = xt();
    Nd(l, a, e, t, null, null);
  }, ci.prototype.unmount = Mf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nd(e.current, 2, null, e, null, null), ku(), t[fa] = null;
    }
  };
  function ci(e) {
    this._internalRoot = e;
  }
  ci.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Kf();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Bl.length && t !== 0 && t < Bl[l].priority; l++) ;
      Bl.splice(l, 0, e), l === 0 && wd(e);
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
    return e = g(t), e = e !== null ? G(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ly = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: E,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fi.isDisabled && fi.supportsFiber)
      try {
        $a = fi.inject(
          Ly
        ), bt = fi;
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
    ), e[fa] = t.current, of(e), new Mf(t);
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
    ), t.context = Md(null), l = t.current, a = xt(), a = gi(a), n = El(a), n.callback = null, zl(l, n, a), l = a, t.current.lanes = l, Ia(t, l), Zt(t), e[fa] = t.current, of(e), new ci(t);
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
const im = (...f) => f.filter((y, h, o) => !!y && y.trim() !== "" && o.indexOf(y) === h).join(" ").trim();
const tv = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const lv = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (y, h, o) => o ? o.toUpperCase() : h.toLowerCase()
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
    strokeWidth: h = 2,
    absoluteStrokeWidth: o,
    className: A = "",
    children: D,
    iconNode: H,
    ...w
  }, x) => te.createElement(
    "svg",
    {
      ref: x,
      ...av,
      width: y,
      height: y,
      stroke: f,
      strokeWidth: o ? Number(h) * 24 / Number(y) : h,
      className: im("lucide", A),
      ...!D && !nv(w) && { "aria-hidden": "true" },
      ...w
    },
    [
      ...H.map(([g, G]) => te.createElement(g, G)),
      ...Array.isArray(D) ? D : [D]
    ]
  )
);
const ia = (f, y) => {
  const h = te.forwardRef(
    ({ className: o, ...A }, D) => te.createElement(uv, {
      ref: D,
      iconNode: y,
      className: im(
        `lucide-${tv(Jd(f))}`,
        `lucide-${f}`,
        o
      ),
      ...A
    })
  );
  return h.displayName = Jd(f), h;
};
const iv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], cv = ia("copy", iv);
const fv = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], cm = ia("key-round", fv);
const ov = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], fm = ia("monitor", ov);
const sv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], rv = ia("refresh-cw", sv);
const dv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], mv = ia("settings", dv);
const hv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], yv = ia("shield-check", hv);
const vv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], om = ia("usb", vv);
function sm(f) {
  var y, h, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var A = f.length;
    for (y = 0; y < A; y++) f[y] && (h = sm(f[y])) && (o && (o += " "), o += h);
  } else for (h in f) f[h] && (o && (o += " "), o += h);
  return o;
}
function rm() {
  for (var f, y, h = 0, o = "", A = arguments.length; h < A; h++) (f = arguments[h]) && (y = sm(f)) && (o && (o += " "), o += y);
  return o;
}
const Wd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, $d = rm, gv = (f, y) => (h) => {
  var o;
  if (y?.variants == null) return $d(f, h?.class, h?.className);
  const { variants: A, defaultVariants: D } = y, H = Object.keys(A).map((g) => {
    const G = h?.[g], q = D?.[g];
    if (G === null) return null;
    const K = Wd(G) || Wd(q);
    return A[g][K];
  }), w = h && Object.entries(h).reduce((g, G) => {
    let [q, K] = G;
    return K === void 0 || (g[q] = K), g;
  }, {}), x = y == null || (o = y.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((g, G) => {
    let { class: q, className: K, ...ae } = G;
    return Object.entries(ae).every((Se) => {
      let [oe, le] = Se;
      return Array.isArray(le) ? le.includes({
        ...D,
        ...w
      }[oe]) : {
        ...D,
        ...w
      }[oe] === le;
    }) ? [
      ...g,
      q,
      K
    ] : g;
  }, []);
  return $d(f, H, x, h?.class, h?.className);
}, pv = (f, y) => {
  const h = new Array(f.length + y.length);
  for (let o = 0; o < f.length; o++)
    h[o] = f[o];
  for (let o = 0; o < y.length; o++)
    h[f.length + o] = y[o];
  return h;
}, bv = (f, y) => ({
  classGroupId: f,
  validator: y
}), dm = (f = /* @__PURE__ */ new Map(), y = null, h) => ({
  nextPart: f,
  validators: y,
  classGroupId: h
}), mi = "-", Fd = [], Sv = "arbitrary..", Ev = (f) => {
  const y = Tv(f), {
    conflictingClassGroups: h,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (H) => {
      if (H.startsWith("[") && H.endsWith("]"))
        return zv(H);
      const w = H.split(mi), x = w[0] === "" && w.length > 1 ? 1 : 0;
      return mm(w, x, y);
    },
    getConflictingClassGroupIds: (H, w) => {
      if (w) {
        const x = o[H], g = h[H];
        return x ? g ? pv(g, x) : x : g || Fd;
      }
      return h[H] || Fd;
    }
  };
}, mm = (f, y, h) => {
  if (f.length - y === 0)
    return h.classGroupId;
  const A = f[y], D = h.nextPart.get(A);
  if (D) {
    const g = mm(f, y + 1, D);
    if (g) return g;
  }
  const H = h.validators;
  if (H === null)
    return;
  const w = y === 0 ? f.join(mi) : f.slice(y).join(mi), x = H.length;
  for (let g = 0; g < x; g++) {
    const G = H[g];
    if (G.validator(w))
      return G.classGroupId;
  }
}, zv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const y = f.slice(1, -1), h = y.indexOf(":"), o = y.slice(0, h);
  return o ? Sv + o : void 0;
})(), Tv = (f) => {
  const {
    theme: y,
    classGroups: h
  } = f;
  return Av(h, y);
}, Av = (f, y) => {
  const h = dm();
  for (const o in f) {
    const A = f[o];
    jf(A, h, o, y);
  }
  return h;
}, jf = (f, y, h, o) => {
  const A = f.length;
  for (let D = 0; D < A; D++) {
    const H = f[D];
    _v(H, y, h, o);
  }
}, _v = (f, y, h, o) => {
  if (typeof f == "string") {
    Ov(f, y, h);
    return;
  }
  if (typeof f == "function") {
    xv(f, y, h, o);
    return;
  }
  Mv(f, y, h, o);
}, Ov = (f, y, h) => {
  const o = f === "" ? y : hm(y, f);
  o.classGroupId = h;
}, xv = (f, y, h, o) => {
  if (Nv(f)) {
    jf(f(o), y, h, o);
    return;
  }
  y.validators === null && (y.validators = []), y.validators.push(bv(h, f));
}, Mv = (f, y, h, o) => {
  const A = Object.entries(f), D = A.length;
  for (let H = 0; H < D; H++) {
    const [w, x] = A[H];
    jf(x, hm(y, w), h, o);
  }
}, hm = (f, y) => {
  let h = f;
  const o = y.split(mi), A = o.length;
  for (let D = 0; D < A; D++) {
    const H = o[D];
    let w = h.nextPart.get(H);
    w || (w = dm(), h.nextPart.set(H, w)), h = w;
  }
  return h;
}, Nv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, Cv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let y = 0, h = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  const A = (D, H) => {
    h[D] = H, y++, y > f && (y = 0, o = h, h = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(D) {
      let H = h[D];
      if (H !== void 0)
        return H;
      if ((H = o[D]) !== void 0)
        return A(D, H), H;
    },
    set(D, H) {
      D in h ? h[D] = H : A(D, H);
    }
  };
}, qf = "!", Id = ":", Dv = [], Pd = (f, y, h, o, A) => ({
  modifiers: f,
  hasImportantModifier: y,
  baseClassName: h,
  maybePostfixModifierPosition: o,
  isExternal: A
}), Uv = (f) => {
  const {
    prefix: y,
    experimentalParseClassName: h
  } = f;
  let o = (A) => {
    const D = [];
    let H = 0, w = 0, x = 0, g;
    const G = A.length;
    for (let oe = 0; oe < G; oe++) {
      const le = A[oe];
      if (H === 0 && w === 0) {
        if (le === Id) {
          D.push(A.slice(x, oe)), x = oe + 1;
          continue;
        }
        if (le === "/") {
          g = oe;
          continue;
        }
      }
      le === "[" ? H++ : le === "]" ? H-- : le === "(" ? w++ : le === ")" && w--;
    }
    const q = D.length === 0 ? A : A.slice(x);
    let K = q, ae = !1;
    q.endsWith(qf) ? (K = q.slice(0, -1), ae = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      q.startsWith(qf) && (K = q.slice(1), ae = !0)
    );
    const Se = g && g > x ? g - x : void 0;
    return Pd(D, ae, K, Se);
  };
  if (y) {
    const A = y + Id, D = o;
    o = (H) => H.startsWith(A) ? D(H.slice(A.length)) : Pd(Dv, !1, H, void 0, !0);
  }
  if (h) {
    const A = o;
    o = (D) => h({
      className: D,
      parseClassName: A
    });
  }
  return o;
}, Rv = (f) => {
  const y = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((h, o) => {
    y.set(h, 1e6 + o);
  }), (h) => {
    const o = [];
    let A = [];
    for (let D = 0; D < h.length; D++) {
      const H = h[D], w = H[0] === "[", x = y.has(H);
      w || x ? (A.length > 0 && (A.sort(), o.push(...A), A = []), o.push(H)) : A.push(H);
    }
    return A.length > 0 && (A.sort(), o.push(...A)), o;
  };
}, Hv = (f) => ({
  cache: Cv(f.cacheSize),
  parseClassName: Uv(f),
  sortModifiers: Rv(f),
  ...Ev(f)
}), wv = /\s+/, Bv = (f, y) => {
  const {
    parseClassName: h,
    getClassGroupId: o,
    getConflictingClassGroupIds: A,
    sortModifiers: D
  } = y, H = [], w = f.trim().split(wv);
  let x = "";
  for (let g = w.length - 1; g >= 0; g -= 1) {
    const G = w[g], {
      isExternal: q,
      modifiers: K,
      hasImportantModifier: ae,
      baseClassName: Se,
      maybePostfixModifierPosition: oe
    } = h(G);
    if (q) {
      x = G + (x.length > 0 ? " " + x : x);
      continue;
    }
    let le = !!oe, ce = o(le ? Se.substring(0, oe) : Se);
    if (!ce) {
      if (!le) {
        x = G + (x.length > 0 ? " " + x : x);
        continue;
      }
      if (ce = o(Se), !ce) {
        x = G + (x.length > 0 ? " " + x : x);
        continue;
      }
      le = !1;
    }
    const _e = K.length === 0 ? "" : K.length === 1 ? K[0] : D(K).join(":"), j = ae ? _e + qf : _e, k = j + ce;
    if (H.indexOf(k) > -1)
      continue;
    H.push(k);
    const W = A(ce, le);
    for (let F = 0; F < W.length; ++F) {
      const J = W[F];
      H.push(j + J);
    }
    x = G + (x.length > 0 ? " " + x : x);
  }
  return x;
}, qv = (...f) => {
  let y = 0, h, o, A = "";
  for (; y < f.length; )
    (h = f[y++]) && (o = ym(h)) && (A && (A += " "), A += o);
  return A;
}, ym = (f) => {
  if (typeof f == "string")
    return f;
  let y, h = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (y = ym(f[o])) && (h && (h += " "), h += y);
  return h;
}, Yv = (f, ...y) => {
  let h, o, A, D;
  const H = (x) => {
    const g = y.reduce((G, q) => q(G), f());
    return h = Hv(g), o = h.cache.get, A = h.cache.set, D = w, w(x);
  }, w = (x) => {
    const g = o(x);
    if (g)
      return g;
    const G = Bv(x, h);
    return A(x, G), G;
  };
  return D = H, (...x) => D(qv(...x));
}, jv = [], Fe = (f) => {
  const y = (h) => h[f] || jv;
  return y.isThemeGetter = !0, y;
}, vm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, gm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gv = /^\d+\/\d+$/, kv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Xv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Qv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Lv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Vv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Za = (f) => Gv.test(f), se = (f) => !!f && !Number.isNaN(Number(f)), Yl = (f) => !!f && Number.isInteger(Number(f)), Hf = (f) => f.endsWith("%") && se(f.slice(0, -1)), dl = (f) => kv.test(f), Zv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Xv.test(f) && !Qv.test(f)
), pm = () => !1, Jv = (f) => Lv.test(f), Wv = (f) => Vv.test(f), $v = (f) => !L(f) && !V(f), Fv = (f) => Ka(f, Em, pm), L = (f) => vm.test(f), ua = (f) => Ka(f, zm, Kv), wf = (f) => Ka(f, lg, se), em = (f) => Ka(f, bm, pm), Iv = (f) => Ka(f, Sm, Wv), oi = (f) => Ka(f, Tm, Jv), V = (f) => gm.test(f), Ln = (f) => Ja(f, zm), Pv = (f) => Ja(f, ag), tm = (f) => Ja(f, bm), eg = (f) => Ja(f, Em), tg = (f) => Ja(f, Sm), si = (f) => Ja(f, Tm, !0), Ka = (f, y, h) => {
  const o = vm.exec(f);
  return o ? o[1] ? y(o[1]) : h(o[2]) : !1;
}, Ja = (f, y, h = !1) => {
  const o = gm.exec(f);
  return o ? o[1] ? y(o[1]) : h : !1;
}, bm = (f) => f === "position" || f === "percentage", Sm = (f) => f === "image" || f === "url", Em = (f) => f === "length" || f === "size" || f === "bg-size", zm = (f) => f === "length", lg = (f) => f === "number", ag = (f) => f === "family-name", Tm = (f) => f === "shadow", ng = () => {
  const f = Fe("color"), y = Fe("font"), h = Fe("text"), o = Fe("font-weight"), A = Fe("tracking"), D = Fe("leading"), H = Fe("breakpoint"), w = Fe("container"), x = Fe("spacing"), g = Fe("radius"), G = Fe("shadow"), q = Fe("inset-shadow"), K = Fe("text-shadow"), ae = Fe("drop-shadow"), Se = Fe("blur"), oe = Fe("perspective"), le = Fe("aspect"), ce = Fe("ease"), _e = Fe("animate"), j = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], k = () => [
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
  ], W = () => [...k(), V, L], F = () => ["auto", "hidden", "clip", "visible", "scroll"], J = () => ["auto", "contain", "none"], X = () => [V, L, x], ye = () => [Za, "full", "auto", ...X()], Ue = () => [Yl, "none", "subgrid", V, L], Ie = () => ["auto", {
    span: ["full", Yl, V, L]
  }, Yl, V, L], je = () => [Yl, "auto", V, L], ft = () => ["auto", "min", "max", "fr", V, L], it = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Te = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], E = () => ["auto", ...X()], U = () => [Za, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...X()], C = () => [f, V, L], ve = () => [...k(), tm, em, {
    position: [V, L]
  }], pe = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], r = () => ["auto", "cover", "contain", eg, Fv, {
    size: [V, L]
  }], _ = () => [Hf, Ln, ua], R = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    g,
    V,
    L
  ], Y = () => ["", se, Ln, ua], I = () => ["solid", "dashed", "dotted", "double"], ne = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], P = () => [se, Hf, tm, em], z = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    Se,
    V,
    L
  ], B = () => ["none", se, V, L], be = () => ["none", se, V, L], He = () => [se, V, L], We = () => [Za, "full", ...X()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [dl],
      breakpoint: [dl],
      color: [Zv],
      container: [dl],
      "drop-shadow": [dl],
      ease: ["in", "out", "in-out"],
      font: [$v],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [dl],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [dl],
      shadow: [dl],
      spacing: ["px", se],
      text: [dl],
      "text-shadow": [dl],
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
        aspect: ["auto", "square", Za, L, V, le]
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
        columns: [se, L, V, w]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": j()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": j()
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
        inset: ye()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": ye()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": ye()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: ye()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: ye()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: ye()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: ye()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: ye()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: ye()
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
        z: [Yl, "auto", V, L]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Za, "full", "auto", w, ...X()]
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
        flex: [se, Za, "auto", "initial", "none", L]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", se, V, L]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", se, V, L]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Yl, "first", "last", "none", V, L]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": Ue()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: Ie()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": je()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": je()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": Ue()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: Ie()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": je()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": je()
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
        "auto-cols": ft()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ft()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: X()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": X()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": X()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...it(), "normal"]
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
        content: ["normal", ...it()]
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
        "place-content": it()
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
        p: X()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: X()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: X()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: X()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: X()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: X()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: X()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: X()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: X()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: E()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: E()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: E()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: E()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: E()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: E()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: E()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: E()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: E()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": X()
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
        "space-y": X()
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
        w: [w, "screen", ...U()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          w,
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
          w,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [H]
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
        text: ["base", h, Ln, ua]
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
        font: [o, V, wf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Hf, L]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Pv, L, y]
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
        tracking: [A, V, L]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [se, "none", V, wf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          D,
          ...X()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", V, L]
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
        list: ["disc", "decimal", "none", V, L]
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
        placeholder: C()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: C()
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
        decoration: [se, "from-font", "auto", V, ua]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: C()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [se, "auto", V, L]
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
        indent: X()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", V, L]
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
        content: ["none", V, L]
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
        bg: ve()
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
          }, Yl, V, L],
          radial: ["", V, L],
          conic: [Yl, V, L]
        }, tg, Iv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: C()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: _()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: _()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: _()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: C()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: C()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: C()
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
        border: Y()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": Y()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": Y()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": Y()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": Y()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": Y()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": Y()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": Y()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": Y()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": Y()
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
        "divide-y": Y()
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
        border: C()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": C()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": C()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": C()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": C()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": C()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": C()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": C()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": C()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: C()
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
        "outline-offset": [se, V, L]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", se, Ln, ua]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: C()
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
          G,
          si,
          oi
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: C()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", q, si, oi]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": C()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: Y()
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
        ring: C()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [se, ua]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": C()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": Y()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": C()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", K, si, oi]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": C()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [se, V, L]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ne(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ne()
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
        "mask-linear-from": P()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": P()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": C()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": C()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": P()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": P()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": C()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": C()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": P()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": P()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": C()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": C()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": P()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": P()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": C()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": C()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": P()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": P()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": C()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": C()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": P()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": P()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": C()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": C()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": P()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": P()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": C()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": C()
      }],
      "mask-image-radial": [{
        "mask-radial": [V, L]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": P()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": P()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": C()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": C()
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
        "mask-radial-at": k()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [se]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": P()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": P()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": C()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": C()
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
        mask: ve()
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
        mask: ["none", V, L]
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
          L
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: z()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [se, V, L]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [se, V, L]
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
        "drop-shadow": C()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", se, V, L]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [se, V, L]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", se, V, L]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [se, V, L]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", se, V, L]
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
          L
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": z()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [se, V, L]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [se, V, L]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", se, V, L]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [se, V, L]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", se, V, L]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [se, V, L]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [se, V, L]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", se, V, L]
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
        "border-spacing": X()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": X()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": X()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", V, L]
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
        duration: [se, "initial", V, L]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", ce, V, L]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [se, V, L]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", _e, V, L]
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
        perspective: [oe, V, L]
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
        rotate: B()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": B()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": B()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": B()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: be()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": be()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": be()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": be()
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
        skew: He()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": He()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": He()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [V, L, "", "none", "gpu", "cpu"]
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
        translate: We()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": We()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": We()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": We()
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
        accent: C()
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
        caret: C()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", V, L]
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
        "scroll-m": X()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": X()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": X()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": X()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": X()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": X()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": X()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": X()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": X()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": X()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": X()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": X()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": X()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": X()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": X()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": X()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": X()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": X()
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
        "will-change": ["auto", "scroll", "contents", "transform", V, L]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...C()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [se, Ln, ua, wf]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...C()]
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
function ca(...f) {
  return ug(rm(f));
}
function lm(f, y) {
  if (typeof f == "function")
    return f(y);
  f != null && (f.current = y);
}
function ig(...f) {
  return (y) => {
    let h = !1;
    const o = f.map((A) => {
      const D = lm(A, y);
      return !h && typeof D == "function" && (h = !0), D;
    });
    if (h)
      return () => {
        for (let A = 0; A < o.length; A++) {
          const D = o[A];
          typeof D == "function" ? D() : lm(f[A], null);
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
  function h(o, A, D) {
    var H = null;
    if (D !== void 0 && (H = "" + D), A.key !== void 0 && (H = "" + A.key), "key" in A) {
      D = {};
      for (var w in A)
        w !== "key" && (D[w] = A[w]);
    } else D = A;
    return A = D.ref, {
      $$typeof: f,
      type: o,
      key: H,
      ref: A !== void 0 ? A : null,
      props: D
    };
  }
  return Vn.Fragment = y, Vn.jsx = h, Vn.jsxs = h, Vn;
}
var nm;
function fg() {
  return nm || (nm = 1, Bf.exports = cg()), Bf.exports;
}
var um = fg();
// @__NO_SIDE_EFFECTS__
function og(f) {
  const y = /* @__PURE__ */ rg(f), h = te.forwardRef((o, A) => {
    const { children: D, ...H } = o, w = te.Children.toArray(D), x = w.find(mg);
    if (x) {
      const g = x.props.children, G = w.map((q) => q === x ? te.Children.count(g) > 1 ? te.Children.only(null) : te.isValidElement(g) ? g.props.children : null : q);
      return /* @__PURE__ */ um.jsx(y, { ...H, ref: A, children: te.isValidElement(g) ? te.cloneElement(g, void 0, G) : null });
    }
    return /* @__PURE__ */ um.jsx(y, { ...H, ref: A, children: D });
  });
  return h.displayName = `${f}.Slot`, h;
}
var sg = /* @__PURE__ */ og("Slot");
// @__NO_SIDE_EFFECTS__
function rg(f) {
  const y = te.forwardRef((h, o) => {
    const { children: A, ...D } = h;
    if (te.isValidElement(A)) {
      const H = yg(A), w = hg(D, A.props);
      return A.type !== te.Fragment && (w.ref = o ? ig(o, H) : H), te.cloneElement(A, w);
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
  const h = { ...y };
  for (const o in y) {
    const A = f[o], D = y[o];
    /^on[A-Z]/.test(o) ? A && D ? h[o] = (...w) => {
      const x = D(...w);
      return A(...w), x;
    } : A && (h[o] = A) : o === "style" ? h[o] = { ...A, ...D } : o === "className" && (h[o] = [A, D].filter(Boolean).join(" "));
  }
  return { ...f, ...h };
}
function yg(f) {
  let y = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, h = y && "isReactWarning" in y && y.isReactWarning;
  return h ? f.ref : (y = Object.getOwnPropertyDescriptor(f, "ref")?.get, h = y && "isReactWarning" in y && y.isReactWarning, h ? f.props.ref : f.props.ref || f.ref);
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
function De({
  className: f,
  variant: y = "default",
  size: h = "default",
  asChild: o = !1,
  ...A
}) {
  const D = o ? sg : "button";
  return /* @__PURE__ */ te.createElement(
    D,
    {
      "data-slot": "button",
      "data-variant": y,
      "data-size": h,
      className: ca(vg({ variant: y, size: h, className: f })),
      ...A
    }
  );
}
function di({ className: f, type: y, ...h }) {
  return /* @__PURE__ */ te.createElement(
    "input",
    {
      type: y,
      "data-slot": "input",
      className: ca(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        f
      ),
      ...h
    }
  );
}
function gg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card",
      className: ca(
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
      className: ca(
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
      className: ca("leading-none font-semibold", f),
      ...y
    }
  );
}
function Sg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: ca("text-sm text-muted-foreground", f),
      ...y
    }
  );
}
function Eg({ className: f, ...y }) {
  return /* @__PURE__ */ te.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: ca("px-6", f),
      ...y
    }
  );
}
function zg({ value: f, slot: y }) {
  const [h, o] = te.useState(""), [A, D] = te.useState(null), [H, w] = te.useState(!1), [x, g] = te.useState(""), [G, q] = te.useState(!1);
  m.useEffect(() => {
    let le = !0;
    const ce = async () => {
      const j = await window.__TAURI__.core.invoke("ssh_unlocked").catch(() => !1);
      le && q(j === !0);
    };
    ce();
    const _e = window.setInterval(ce, 3e3);
    return () => {
      le = !1, window.clearInterval(_e);
    };
  }, []);
  async function K(le) {
    w(!0), g(
      le ? "Enter your fresh PIN in the native YubiKey dialog." : "Checking saved certificate…"
    );
    try {
      const ce = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: le, slot: y }
      );
      D(ce), le && q(!0), g(
        ce.enabled ? ce.path ? le ? "Keep the client in the tray to allow new SSH connections." : "Saved certificate verified." : "Ready to enroll" : "SSH issuer not configured for this build."
      );
    } catch (ce) {
      D(null), g(String(ce));
    } finally {
      w(!1);
    }
  }
  m.useEffect(() => {
    K(!1);
  }, [f]);
  const [ae, Se] = te.useState("");
  m.useEffect(() => {
    const le = Uint8Array.from(
      atob(f.split(" ")[1]),
      (ce) => ce.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", le).then((ce) => {
      Se(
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
  return /* @__PURE__ */ m.createElement("article", null, /* @__PURE__ */ m.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ m.createElement(cm, { size: 18 }), " SSH access · Slot ", y), /* @__PURE__ */ m.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ m.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, G ? "The tray agent is unlocked." : "Connect to a configured host to unlock with your PIV PIN. You can also unlock here before testing.", " ", "Lock from the tray at any time. The deadline never extends. Active connections remain open."), /* @__PURE__ */ m.createElement("p", { role: "status" }, x), A?.expires && /* @__PURE__ */ m.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ m.createElement("p", null, A.principal, " · Expires", " ", new Date(A.expires * 1e3).toLocaleString()), /* @__PURE__ */ m.createElement("code", { className: "block break-all text-xs select-all" }, A.path)), /* @__PURE__ */ m.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ m.createElement(
    De,
    {
      disabled: G || H || !ae || A?.enabled === !1,
      onClick: () => K(!0)
    },
    G ? "SSH unlocked" : "Unlock SSH for 5 hours"
  ), G && /* @__PURE__ */ m.createElement(De, { variant: "outline", onClick: async () => {
    await window.__TAURI__.core.invoke("lock_ssh"), q(!1), g("SSH locked. Open connections remain active.");
  } }, "Lock SSH now"), /* @__PURE__ */ m.createElement(
    De,
    {
      variant: "outline",
      disabled: H,
      onClick: () => K(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ m.createElement("p", { className: "break-all font-mono text-xs" }, ae), A?.enabled === !1 && /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ m.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ m.createElement(De, { disabled: !ae, onClick: oe }, /* @__PURE__ */ m.createElement(cv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ m.createElement("p", { "aria-live": "polite" }, h)), A && (!A.enabled || A.path) && /* @__PURE__ */ m.createElement(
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
  const [h, o] = te.useState(!1), [A, D] = te.useState([]), [H, w] = te.useState(""), [x, g] = te.useState(""), G = A.length === 2 && A.every((ae) => ae.authenticated);
  function q() {
    D([]), g(""), w("");
  }
  async function K(ae) {
    if (ae.preventDefault(), h) return;
    const Se = new FormData(ae.currentTarget), oe = (_e) => String(Se.get(_e) || "").trim(), le = [oe("first"), oe("second")], ce = oe("user");
    if (q(), !ce || le.some((_e) => !_e) || le[0].toLowerCase() === le[1].toLowerCase()) {
      w("Enter your username and two different hosts.");
      return;
    }
    o(!0), w(
      "Checking both hosts with the tray agent. Cancel an unexpected PIN prompt."
    );
    try {
      const _e = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: ce, hosts: le, key: f, certificate: !!y }
      );
      D(_e), w(
        _e.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (_e) {
      w(String(_e));
    } finally {
      o(!1);
    }
  }
  return /* @__PURE__ */ m.createElement(
    "form",
    {
      onSubmit: K,
      onChange: q,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ m.createElement("h2", { className: "font-semibold" }, y ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ m.createElement("fieldset", { className: "grid gap-3", disabled: h }, /* @__PURE__ */ m.createElement("label", null, y ? "Certificate principal" : "SSH username", /* @__PURE__ */ m.createElement(
      di,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: y || "",
        readOnly: !!y,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ m.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ m.createElement("label", null, "First host", /* @__PURE__ */ m.createElement(
      di,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ m.createElement("label", null, "Second host", /* @__PURE__ */ m.createElement(
      di,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ m.createElement(De, { type: "submit", variant: "outline" }, h ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ m.createElement("p", { role: "status" }, H),
    A.map((ae) => /* @__PURE__ */ m.createElement("p", { key: ae.host, className: "break-all" }, /* @__PURE__ */ m.createElement("strong", null, ae.host), " · ", ae.detail)),
    G && /* @__PURE__ */ m.createElement("section", null, /* @__PURE__ */ m.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ m.createElement("p", null, "Count PIN entries across both machines."), /* @__PURE__ */ m.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((ae) => /* @__PURE__ */ m.createElement(
      De,
      {
        type: "button",
        key: ae,
        variant: x === ae ? "default" : "outline",
        "aria-pressed": x === ae,
        onClick: () => g(ae)
      },
      ae
    ))), /* @__PURE__ */ m.createElement("p", { "aria-live": "polite" }, x === "One" ? "One PIN covered both hosts in this test." : x === "None" ? "Both logins worked without a fresh PIN. The current SSH window is still active." : x ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function Ag(f, y) {
  function h(j) {
    const k = new Set(j.ekuOids ?? []), W = [];
    return k.has("1.3.6.1.5.5.7.3.2") && W.push("mTLS / client authentication"), k.has("1.3.6.1.5.5.7.3.4") && W.push("S/MIME email protection"), k.has("1.3.6.1.4.1.311.10.3.12") && W.push("Office document signing"), k.has("1.3.6.1.5.5.7.3.3") && W.push("code signing"), !W.length && k.size && W.push("Other certificate usage"), W.length || W.push("No enhanced key usage listed"), W.join(" / ");
  }
  function o(j) {
    const k = Date.parse(j);
    return Number.isNaN(k) ? j : new Date(k).toLocaleString();
  }
  function A(j) {
    const k = Date.parse(j.notAfter);
    return !Number.isNaN(k) && k <= Date.now();
  }
  function D(j) {
    return j.expected_eku_oids ?? j.expectedEkuOids ?? [];
  }
  function H(j, k) {
    if (!k) return !0;
    const W = k.toLowerCase();
    return (j.simpleName ?? "").toLowerCase() === W || (j.subject ?? "").split(",").some((F) => F.trim().toLowerCase() === `cn=${W}`) || (j.dnsNames ?? []).some(
      (F) => F.toLowerCase() === W
    ) || (j.emailNames ?? []).some(
      (F) => F.toLowerCase() === W
    );
  }
  function w(j) {
    const k = f?.profiles ?? [], W = new Map(
      (f?.profileIdentities ?? []).map((F) => [F.profileId, F])
    );
    return k.filter((F) => {
      const J = D(F), X = W.get(F.id), ye = X ? H(j, X.identity) || X.san && H(j, X.san) : !1, Ue = J.length > 0 ? J.every((Ie) => (j.ekuOids ?? []).includes(Ie)) : !0;
      return ye || !f?.session && Ue;
    });
  }
  function x() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((j) => j.pki_mount ?? j.pkiMount).filter(Boolean)
      )
    ];
  }
  function g(j) {
    const W = w(j).map((J) => J.pki_mount ?? J.pkiMount).find(Boolean);
    if (W) return W;
    const F = x();
    return F.length === 1 ? F[0] : null;
  }
  function G(j) {
    const k = (j.issuer ?? "").toLowerCase();
    return k.includes("northlake pki") || k.includes("northlake identity issuing ca") || k.includes("openbao");
  }
  function q(j) {
    return w(j).length > 0 || G(j);
  }
  function K(j) {
    const k = j.issuer?.trim().toLowerCase();
    return k && k === j.subject?.trim().toLowerCase() ? "Self-issued" : j.thumbprint && [...y.values()].some(
      (F) => F.some((J) => J.thumbprint?.toLowerCase() === j.thumbprint.toLowerCase())
    ) || G(j) || /\bnorthlake\b/i.test(k || "") ? f.deploymentName || "OpenBao" : null;
  }
  function ae(j, k) {
    const W = D(k);
    if (!W.length) return "";
    const F = W.filter(
      (J) => !(j.ekuOids ?? []).includes(J)
    );
    return F.length ? ` Missing expected EKU ${F.join(", ")}.` : "";
  }
  function Se(j) {
    const k = new Set(j.ekuOids ?? []);
    return k.has("1.3.6.1.5.5.7.3.2") ? { label: "TLS client-auth ready", className: "good", message: "" } : k.size ? {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication."
    } : {
      label: "No client-auth EKU",
      className: "warning",
      message: "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present."
    };
  }
  function oe(j) {
    return [...y.get(j) ?? []].filter((W) => !A(W)).sort((W, F) => Date.parse(F.notAfter) - Date.parse(W.notAfter))[0] ?? null;
  }
  function le(j) {
    if (A(j))
      return { label: "Expired", className: "expired" };
    const k = w(j);
    return k.length ? k.some((F) => oe(F.id)?.thumbprint?.toLowerCase() === j.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : G(j) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function ce(j, k = 14) {
    const W = Date.parse(j.notAfter);
    return !Number.isNaN(W) && W > Date.now() && W <= Date.now() + k * 24 * 60 * 60 * 1e3;
  }
  function _e(j) {
    const k = w(j);
    if (!k.length)
      return G(j) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const W = k.map((X) => X.label).join(", "), F = k.map((X) => ae(j, X)).filter(Boolean).join(" "), J = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${k.length > 1 ? "s" : ""} on ${J}: ${W}.${F}` : `Matches configured OpenBao profile EKU${k.length > 1 ? "s" : ""} on ${J}: ${W}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: h,
    formatCertificateDate: o,
    isExpired: A,
    matchingConfiguredProfiles: w,
    pkiMountForCertificate: g,
    isAppManageableCertificate: q,
    inventoryOrigin: K,
    tlsReadiness: Se,
    certificateLifecycle: le,
    expiringSoon: ce,
    configuredProfileLabel: _e
  };
}
const { invoke: Le } = window.__TAURI__.core, _g = [
  ["mTLS", fm],
  ["SSH", cm],
  ["Inventory", om],
  ["Trust", yv],
  ["Settings", mv]
], Og = ["9a", "9c", "9d", "9e"];
function ri({ title: f, value: y, set: h, items: o }) {
  return /* @__PURE__ */ m.createElement("label", null, f, /* @__PURE__ */ m.createElement("select", { value: y, onChange: (A) => h(A.target.value) }, o.map((A) => /* @__PURE__ */ m.createElement("option", { key: A }, A))));
}
function jl({ title: f, detail: y, children: h }) {
  return /* @__PURE__ */ m.createElement(gg, null, /* @__PURE__ */ m.createElement(pg, null, /* @__PURE__ */ m.createElement(bg, null, f), y && /* @__PURE__ */ m.createElement(Sg, null, y)), /* @__PURE__ */ m.createElement(Eg, { className: "space-y-4" }, h));
}
function xg() {
  const [f, y] = te.useState(null), [h, o] = te.useState("mTLS"), [A, D] = te.useState("Windows"), [H, w] = te.useState(""), [x, g] = te.useState(!1), [G, q] = te.useState(!1), [K, ae] = te.useState("9a"), [Se, oe] = te.useState("eccp256"), [le, ce] = te.useState("once"), [_e, j] = te.useState("never"), [k, W] = te.useState("9a"), F = te.useRef(0), J = te.useRef(!1);
  async function X() {
    const z = ++F.current;
    y((B) => B?.loadError !== void 0 ? null : B);
    try {
      const B = await Le("get_app_status");
      if (z !== F.current) return;
      y((qe) => qe?.status ? { ...qe, status: B } : qe), B.session || w((qe) => qe === "Signed in." ? "" : qe);
      const [be, He, We, Yt] = await Promise.allSettled([
        Le("list_embedded_roots"),
        Le("list_all_personal_certificates"),
        Le("list_yubikey_certificates"),
        B.session ? Le("list_certificate_status") : Promise.resolve([])
      ]);
      if (z !== F.current) return;
      const st = {
        status: B,
        roots: be.value || [],
        personal: He.value || [],
        card: We.value || [],
        index: new Map(
          (Yt.value || []).map((qe) => [qe.profileId, qe.certificates])
        ),
        errors: [be, He, We, Yt].map(
          (qe) => qe.status === "rejected" ? String(qe.reason) : ""
        )
      };
      y(
        (qe) => !qe?.status && He.status === "rejected" ? { loadError: String(He.reason) } : st
      );
    } catch (B) {
      z === F.current && y({ loadError: String(B) });
    }
  }
  te.useEffect(() => {
    let z = !1;
    const B = window.__TAURI__.event.listen("session-changed", () => {
      z || X();
    });
    return X(), () => {
      z = !0, B.then((be) => be());
    };
  }, []);
  async function ye(z, B = "Working…") {
    if (!J.current) {
      J.current = !0, q(!0), w(B);
      try {
        w(await z() || "Done.");
      } catch (be) {
        w(String(be));
      } finally {
        await X(), J.current = !1, q(!1);
      }
    }
  }
  if (!f || f.loadError !== void 0)
    return /* @__PURE__ */ m.createElement("main", { className: "grid min-h-dvh place-content-center gap-3 text-center" }, f ? /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("p", { role: "alert" }, "Could not load certificate stores. ", f.loadError), /* @__PURE__ */ m.createElement(De, { className: "justify-self-center", onClick: X }, "Retry")) : /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("p", { id: "startup-progress-label" }, "Opening certificate stores…"), /* @__PURE__ */ m.createElement(
      "progress",
      {
        className: "h-2 w-56 justify-self-center accent-current",
        "aria-labelledby": "startup-progress-label"
      }
    )));
  const { status: Ue, roots: Ie, personal: je, card: ft, index: it, errors: Te } = f, E = Ue.session, U = Ag(Ue, it), C = ft.find((z) => z.slot === k), ve = C?.sshPublicKey, pe = (Ue.profiles || []).filter((z) => !z.ssh_piv), r = (Ue.profiles || []).find((z) => z.ssh_piv), _ = ft.find((z) => z.slot === K);
  function R(z, B = null) {
    const be = !!z.ssh_piv, He = be ? "9d" : B?.slot || K, We = be ? "rsa2048" : Se, Yt = be ? "once" : le, st = be ? "cached" : _e;
    confirm(
      B ? B.certificate ? "Reuse the key in " + He + " and replace certificate " + B.certificate.serialNumber + "?" : "Resume with the existing key in " + He + " for " + z.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + We + " key in " + He + "? PIN " + Yt + ", touch " + st + ". Interrupted issuance may leave a key on the card."
    ) && ye(async () => {
      let qe;
      try {
        qe = await Le("issue_yubikey_certificate", {
          request: {
            profileId: z.id,
            slot: He,
            algorithm: We,
            pinPolicy: Yt,
            touchPolicy: st,
            replaceExisting: !!B,
            expectedThumbprint: B?.certificate?.thumbprint ?? null
          }
        });
      } catch (Kt) {
        return String(Kt) + " · Check slot " + He + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + qe.thumbprint + " · " + (qe.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  const Y = [], I = [];
  for (const z of je) {
    const B = U.inventoryOrigin(z);
    B ? Y.push({ c: z, origin: B }) : I.push(z);
  }
  function ne(z, B = null, be = null) {
    const He = U.pkiMountForCertificate(z), We = U.isAppManageableCertificate(z) && (B || be && be !== "Self-issued"), Yt = U.certificateLifecycle(z), st = !B && (Yt.className === "neutral" || !We && !U.isExpired(z)) ? "Valid" : Yt.label, qe = U.isExpired(z), Kt = U.tlsReadiness(z), hi = U.matchingConfiguredProfiles(z), jt = !B && !We && qe;
    function Wa() {
      confirm(
        jt ? "Remove this expired local Windows copy only?" : "Revoke " + z.serialNumber + " at " + He + " and remove the certificate? SSH access remains active. " + (B ? "The key remains in slot " + B.slot + "." : "")
      ) && ye(async () => (B ? await Le("remove_yubikey_certificate", {
        request: {
          slot: B.slot,
          serialNumber: z.serialNumber,
          pkiMount: He
        }
      }) : await Le("remove_personal_certificate", {
        request: {
          thumbprint: z.thumbprint,
          serialNumber: jt ? "" : z.serialNumber,
          pkiMount: jt ? null : He,
          revoke: !jt
        }
      }), jt ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ m.createElement("article", { key: z.thumbprint }, /* @__PURE__ */ m.createElement("div", { className: "cert-heading" }, /* @__PURE__ */ m.createElement("strong", null, z.simpleName || z.subject || z.thumbprint), be && /* @__PURE__ */ m.createElement("span", null, be)), /* @__PURE__ */ m.createElement("p", null, st, " · ", Kt.label, " ", U.expiringSoon(z) && "· Expires soon"), /* @__PURE__ */ m.createElement("p", null, U.certificatePurpose(z), " ·", " ", z.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ m.createElement("p", null, "Expires ", U.formatCertificateDate(z.notAfter)), (B || be && be !== "Self-issued") && /* @__PURE__ */ m.createElement("p", null, U.configuredProfileLabel(z)), Kt.message && /* @__PURE__ */ m.createElement("p", { role: "alert" }, Kt.message), /* @__PURE__ */ m.createElement("details", null, /* @__PURE__ */ m.createElement("summary", null, "Certificate details"), /* @__PURE__ */ m.createElement("p", null, z.subject), /* @__PURE__ */ m.createElement("p", null, "Issuer · ", z.issuer), /* @__PURE__ */ m.createElement("p", null, "Serial · ", z.serialNumber), /* @__PURE__ */ m.createElement("p", null, z.thumbprint), /* @__PURE__ */ m.createElement("p", null, [...z.emailNames || [], ...z.dnsNames || []].join(", "))), /* @__PURE__ */ m.createElement("div", { className: "flex flex-wrap gap-2" }, B && We && B.hasPrivateKey && hi.map((Gl) => /* @__PURE__ */ m.createElement(
      De,
      {
        key: Gl.id,
        disabled: !E,
        onClick: () => R(Gl, B)
      },
      "Renew ",
      Gl.label
    )), (We || jt) && /* @__PURE__ */ m.createElement(
      De,
      {
        variant: "destructive",
        disabled: !jt && (!E || !He),
        onClick: Wa
      },
      jt ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function P() {
    if (x) {
      try {
        await Le("cancel_login");
      } catch (z) {
        w(String(z));
      }
      return;
    }
    g(!0), w("Finish sign-in in your browser.");
    try {
      const z = await Le("login");
      y((B) => B?.status ? { ...B, status: { ...B.status, session: z } } : B), w("Signed in.");
    } catch (z) {
      w(String(z));
    } finally {
      g(!1), await X();
    }
  }
  return /* @__PURE__ */ m.createElement("main", null, /* @__PURE__ */ m.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("small", null, Ue.deploymentName), /* @__PURE__ */ m.createElement("h1", null, "Certificates")), /* @__PURE__ */ m.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ m.createElement(
    De,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: G || x,
      onClick: X
    },
    /* @__PURE__ */ m.createElement(rv, { size: 16 })
  ), /* @__PURE__ */ m.createElement(
    De,
    {
      disabled: G || !Ue.configured,
      onClick: () => E ? ye(async () => (await Le("logout"), "Signed out.")) : P()
    },
    x ? "Cancel" : E ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ m.createElement("p", null, E ? E.identity + " · Session expires " + new Date(E.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke mTLS certificates."), !Ue.configured && /* @__PURE__ */ m.createElement("p", { role: "alert" }, Ue.configurationMessage), /* @__PURE__ */ m.createElement("nav", { className: "flex flex-wrap gap-1" }, _g.map(([z, B]) => /* @__PURE__ */ m.createElement(
    De,
    {
      key: z,
      variant: h === z ? "default" : "ghost",
      "aria-pressed": h === z,
      onClick: () => o(z)
    },
    /* @__PURE__ */ m.createElement(B, { size: 15 }),
    z
  ))), H && /* @__PURE__ */ m.createElement("p", { role: "status" }, H), /* @__PURE__ */ m.createElement("fieldset", { disabled: G || x }, h === "mTLS" && /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement(
    jl,
    {
      title: (Ue.deploymentName || "Northlake") + " mTLS",
      detail: "Choose where to create the private key for browser and client authentication."
    },
    /* @__PURE__ */ m.createElement("div", { role: "group", "aria-label": "Private key location", className: "key-location" }, /* @__PURE__ */ m.createElement(
      De,
      {
        "aria-pressed": A === "Windows",
        variant: A === "Windows" ? "default" : "outline",
        onClick: () => D("Windows")
      },
      /* @__PURE__ */ m.createElement(fm, { size: 16 }),
      " Windows"
    ), /* @__PURE__ */ m.createElement(
      De,
      {
        "aria-pressed": A === "YubiKey",
        variant: A === "YubiKey" ? "default" : "outline",
        onClick: () => D("YubiKey")
      },
      /* @__PURE__ */ m.createElement(om, { size: 16 }),
      " YubiKey PIV"
    )),
    /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, A === "Windows" ? "This PC only. Windows keeps the key in your user account." : "Portable. The YubiKey must be connected to use the certificate.", " ", "Each request creates a separate certificate. The private key stays where it was created.")
  ), A === "Windows" ? /* @__PURE__ */ m.createElement(
    jl,
    {
      title: "Windows personal store",
      detail: "Use this Windows account on this PC. The private key stays in the Windows software key store."
    },
    Te[3] && /* @__PURE__ */ m.createElement("p", { role: "alert" }, Te[3]),
    !pe.length && /* @__PURE__ */ m.createElement("p", null, "No profiles configured."),
    pe.map((z) => {
      const B = it.get(z.id) || [];
      return /* @__PURE__ */ m.createElement("article", { key: z.id }, /* @__PURE__ */ m.createElement("strong", null, z.label), /* @__PURE__ */ m.createElement("p", null, z.description), /* @__PURE__ */ m.createElement("p", null, B.length, " installed ·", " ", B.filter(U.isExpired).length, " expired"), /* @__PURE__ */ m.createElement(
        De,
        {
          disabled: !E || !!Te[3],
          onClick: () => {
            confirm(
              B.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && ye(async () => {
              const be = await Le("issue_certificate", {
                profileId: z.id,
                replaceExisting: B.length > 0
              });
              return "Installed " + be.thumbprint + " " + (be.warnings || []).join(" ");
            });
          }
        },
        B.length ? "Replace in Windows" : "Install in Windows"
      ));
    })
  ) : /* @__PURE__ */ m.createElement(
    jl,
    {
      title: "YubiKey PIV enrollment",
      detail: "Create a key on the card or reuse an existing key. If the card flashes, touch it. Slot writes use the card management key: factory-default and PIN-protected cards need no extra entry; only a custom key asks for hex in the native dialog."
    },
    Te[2] && /* @__PURE__ */ m.createElement("p", { role: "alert" }, Te[2]),
    _ && !_.hasPrivateKey && !_.certificate && /* @__PURE__ */ m.createElement("p", { role: "status" }, "YubiKey connected. Slot ", K, " is empty. The selected certificate profile determines which services can use it."),
    /* @__PURE__ */ m.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ m.createElement(
      ri,
      {
        title: "Slot",
        value: K,
        set: ae,
        items: Og
      }
    ), /* @__PURE__ */ m.createElement(
      "fieldset",
      {
        disabled: !_ || _.hasPrivateKey || !!_.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ m.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ m.createElement(
        ri,
        {
          title: "Algorithm",
          value: Se,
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
      /* @__PURE__ */ m.createElement(
        ri,
        {
          title: "PIN policy",
          value: le,
          set: ce,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ m.createElement(
        ri,
        {
          title: "Touch policy",
          value: _e,
          set: j,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    K === "9a" && _?.hasPrivateKey && /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, "SSH can also use slot 9a. Renewing with the same key preserves its fingerprint. For a separate browser identity, choose Windows or an unused compatible slot."),
    K !== "9a" && /* @__PURE__ */ m.createElement("p", { role: "alert" }, "9a is the authentication slot. Other slots may not appear in browser certificate choosers."),
    !_?.hasPrivateKey && !_?.certificate && _e === "never" && /* @__PURE__ */ m.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !_?.hasPrivateKey && le === "never" && /* @__PURE__ */ m.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    _ && (_.hasPrivateKey || _.certificate) && /* @__PURE__ */ m.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    _?.hasPrivateKey && !_.certificate && /* @__PURE__ */ m.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    _?.certificate && /* @__PURE__ */ m.createElement("div", { className: "slot-summary" }, /* @__PURE__ */ m.createElement("strong", null, "Slot ", K, " is occupied"), /* @__PURE__ */ m.createElement("p", null, _.certificate.simpleName || _.certificate.subject), /* @__PURE__ */ m.createElement("p", null, "Existing PIN and touch policies stay with this key. Review it in Inventory before replacing a certificate."), /* @__PURE__ */ m.createElement(De, { variant: "outline", onClick: () => o("Inventory") }, "View installed certificates")),
    pe.map((z) => /* @__PURE__ */ m.createElement("article", { key: z.id }, /* @__PURE__ */ m.createElement("strong", null, z.label), /* @__PURE__ */ m.createElement("p", null, z.description), /* @__PURE__ */ m.createElement(
      De,
      {
        disabled: !E || !_ || !!_.certificate,
        onClick: () => R(z, _?.hasPrivateKey ? _ : null)
      },
      _?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      K
    )))
  )), h === "Inventory" && /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement(
    jl,
    {
      title: "Installed certificates",
      detail: "Windows · Current user · Personal"
    },
    Te[1] ? /* @__PURE__ */ m.createElement("p", { role: "alert" }, Te[1]) : je.length ? /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("div", { className: "cert-list" }, /* @__PURE__ */ m.createElement("h2", { className: "cert-label" }, Ue.deploymentName || "OpenBao", " and self-issued", /* @__PURE__ */ m.createElement("span", null, Y.length)), Y.map(({ c: z, origin: B }) => ne(z, null, B)), !Y.length && /* @__PURE__ */ m.createElement("p", null, "No matching certificates installed.")), I.length > 0 && /* @__PURE__ */ m.createElement("details", { className: "other-certs" }, /* @__PURE__ */ m.createElement("summary", null, "Not managed by this app ", /* @__PURE__ */ m.createElement("span", null, I.length)), I.map((z) => ne(z)))) : /* @__PURE__ */ m.createElement("p", null, "No personal certificates.")
  ), /* @__PURE__ */ m.createElement(jl, { title: "On the YubiKey", detail: "PIV slots on the connected card" }, Te[2] && /* @__PURE__ */ m.createElement("p", { role: "alert" }, Te[2]), !Te[2] && /* @__PURE__ */ m.createElement("p", { role: "status" }, ft.length ? "YubiKey connected." : "Connect a YubiKey and refresh."), ft.map((z) => /* @__PURE__ */ m.createElement("div", { key: z.slot }, /* @__PURE__ */ m.createElement("strong", null, z.slot, " · ", z.label), /* @__PURE__ */ m.createElement("p", null, z.hasPrivateKey ? [
    z.keyAlgorithm,
    "PIN " + z.pinPolicy,
    "Touch " + z.touchPolicy
  ].join(" · ") : "No private key detected"), z.certificate ? ne(z.certificate, z) : /* @__PURE__ */ m.createElement("p", null, "No certificate"), z.hasPrivateKey && /* @__PURE__ */ m.createElement(
    De,
    {
      variant: "destructive",
      "aria-label": `Delete private key in slot ${z.slot}`,
      onClick: () => ye(async () => (await Le("delete_yubikey_private_key", { slot: z.slot }), `Private key deleted from slot ${z.slot}. Any stored certificate remains.`), "Review the card and slot in the native confirmation dialog.")
    },
    "Delete private key"
  ))))), h === "SSH" && /* @__PURE__ */ m.createElement(
    jl,
    {
      title: "SSH access",
      detail: "OpenBao-managed Windows SSH hosts prompt for your PIV PIN when you connect while locked. An approved window lasts up to five hours."
    },
    /* @__PURE__ */ m.createElement("div", { className: "flex gap-2" }, ["9a", "9d"].map((z) => /* @__PURE__ */ m.createElement(
      De,
      {
        key: z,
        variant: k === z ? "default" : "outline",
        "aria-pressed": k === z,
        onClick: () => W(z)
      },
      z === "9a" ? "9a · Shared sign-in key" : "9d · Dedicated SSH key"
    ))),
    /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, k === "9a" ? "Reuse the authentication key in slot 9a for both SSH and web sign-in." : "Use a different key and client certificate in slot 9d for SSH. This keeps the SSH identity separate from web sign-in in 9a.", " ", "This selector only changes what you view or unlock here. Set the same slot in the Windows SSH setup script to switch your host connections."),
    k === "9d" && r && C && !C.certificate && /* @__PURE__ */ m.createElement("div", null, /* @__PURE__ */ m.createElement("p", null, E ? "This enrolls slot 9d with the dedicated SSH client CA. Slot 9a is kept for web sign-in." : "Sign in with the approved OpenBao pilot account to enroll slot 9d."), /* @__PURE__ */ m.createElement(De, { disabled: !E, onClick: () => R(r, C.hasPrivateKey ? C : null) }, C.hasPrivateKey ? "Resume dedicated SSH enrollment" : "Enroll dedicated SSH key")),
    k === "9d" && C?.certificate && C.hasPrivateKey && /* @__PURE__ */ m.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ m.createElement(De, { variant: "outline", onClick: () => ye(async () => (await Le("link_ssh_certificate_to_windows"), "The slot 9d certificate is linked to its YubiKey key in Windows.")) }, "Link certificate to Windows"), r && /* @__PURE__ */ m.createElement(De, { variant: "outline", disabled: !E, onClick: () => R(r, C) }, "Renew dedicated SSH certificate"), r && /* @__PURE__ */ m.createElement(De, { disabled: !E, onClick: () => {
      confirm("Use slot 9d for the SSH hosts already managed by OpenBao? Your SSH config will be backed up.") && ye(async () => (await Le("use_dedicated_ssh_key"), "Your configured OpenBao SSH hosts now use slot 9d. Connect from VS Code to unlock."));
    } }, "Use 9d for configured SSH hosts")),
    Te[2] || (ve ? /* @__PURE__ */ m.createElement(m.Fragment, null, /* @__PURE__ */ m.createElement("p", { className: "text-sm text-muted-foreground" }, "Current key: PIN ", C?.pinPolicy || "unknown", " · Touch ", C?.touchPolicy || "unknown", ".", C?.touchPolicy?.toLowerCase() === "cached" && " Touch is cached for 15 seconds.", " ", "New-key defaults never change existing keys."), /* @__PURE__ */ m.createElement(zg, { key: ve, value: ve, slot: k })) : /* @__PURE__ */ m.createElement("p", null, C && !C.hasPrivateKey && !C.certificate ? /* @__PURE__ */ m.createElement(m.Fragment, null, "YubiKey connected. Slot ", k, " is empty. ", k === "9d" && r ? "Use the dedicated enrollment above." : "SSH needs a key and a client certificate from the CA your SSH issuer accepts. If no SSH-compatible profile is available, have your administrator provision one before creating a key for SSH.") : /* @__PURE__ */ m.createElement(m.Fragment, null, "Check slot ", k, " in Inventory and refresh. SSH requires a P-256 or RSA-2048 key, its client certificate, and a matching smart-card identity in Windows Personal.")))
  ), h === "Trust" && /* @__PURE__ */ m.createElement(
    jl,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    Te[0] || (Ie.length ? Ie.map((z) => /* @__PURE__ */ m.createElement("article", { key: z.id }, /* @__PURE__ */ m.createElement("strong", null, z.subject), /* @__PURE__ */ m.createElement("p", { className: "font-mono break-all" }, z.fingerprint), /* @__PURE__ */ m.createElement("p", null, z.installed ? "Trusted for this user" : z.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", z.notBefore, " – ", z.notAfter), /* @__PURE__ */ m.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ m.createElement(
      De,
      {
        variant: z.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (z.installed ? "Remove trust for " : "Trust ") + z.subject + `?
` + z.fingerprint
          ) && ye(
            () => Le(
              z.installed ? "remove_root" : "install_root",
              { rootId: z.id }
            )
          );
        }
      },
      z.installed ? "Remove" : "Trust"
    ), z.installed && z.refreshable && /* @__PURE__ */ m.createElement(
      De,
      {
        variant: "outline",
        onClick: () => ye(async () => {
          const B = await Le("check_root_update", {
            rootId: z.id
          });
          return B.installed ? "Already current." : confirm(
            `Trust updated root?
` + B.subject + `
SHA256 ` + B.fingerprint
          ) ? (await Le("approve_root_update", {
            rootId: B.id,
            expectedFingerprint: B.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  ), h === "Settings" && /* @__PURE__ */ m.createElement(
    jl,
    {
      title: "Server settings",
      detail: Ue.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ m.createElement(
      De,
      {
        variant: "outline",
        disabled: !Ue.configured,
        onClick: () => ye(async () => "Connection trusted. " + ((await Le("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ m.createElement(
      "form",
      {
        key: JSON.stringify(Ue.serverSettings),
        onSubmit: (z) => {
          z.preventDefault();
          const B = Object.fromEntries(
            Array.from(new FormData(z.currentTarget), ([be, He]) => [
              be,
              String(He).trim() || null
            ])
          );
          ye(async () => (await Le("save_server_settings", {
            settings: { ...B, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ m.createElement("fieldset", { disabled: !!E || x, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([z, B]) => /* @__PURE__ */ m.createElement("label", { key: z }, B, /* @__PURE__ */ m.createElement(
        di,
        {
          required: z !== "namespace",
          name: z,
          defaultValue: Ue.serverSettings[z] || ""
        }
      ))), /* @__PURE__ */ m.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ m.createElement(De, { type: "submit" }, "Save settings"), /* @__PURE__ */ m.createElement(
        De,
        {
          type: "button",
          variant: "outline",
          disabled: !Ue.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && ye(async () => (await Le("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
ev.createRoot(document.getElementById("root")).render(/* @__PURE__ */ m.createElement(xg, null));
