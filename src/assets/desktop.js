function Ky(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Yf = { exports: {} }, ue = {};
var Zd;
function Jy() {
  if (Zd) return ue;
  Zd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), E = /* @__PURE__ */ Symbol.for("react.profiler"), U = /* @__PURE__ */ Symbol.for("react.consumer"), R = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), Y = /* @__PURE__ */ Symbol.for("react.lazy"), w = /* @__PURE__ */ Symbol.for("react.activity"), F = Symbol.iterator;
  function te(d) {
    return d === null || typeof d != "object" ? null : (d = F && d[F] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var oe = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, j = Object.assign, k = {};
  function G(d, N, D) {
    this.props = d, this.context = N, this.refs = k, this.updater = D || oe;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(d, N) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, N, "setState");
  }, G.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function P() {
  }
  P.prototype = G.prototype;
  function se(d, N, D) {
    this.props = d, this.context = N, this.refs = k, this.updater = D || oe;
  }
  var Ae = se.prototype = new P();
  Ae.constructor = se, j(Ae, G.prototype), Ae.isPureReactComponent = !0;
  var Re = Array.isArray;
  function I() {
  }
  var le = { H: null, A: null, T: null, S: null }, K = Object.prototype.hasOwnProperty;
  function Be(d, N, D) {
    var q = D.ref;
    return {
      $$typeof: f,
      type: d,
      key: N,
      ref: q !== void 0 ? q : null,
      props: D
    };
  }
  function Ze(d, N) {
    return Be(d.type, N, d.props);
  }
  function dt(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function Ye(d) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(D) {
      return N[D];
    });
  }
  var Rt = /\/+/g;
  function Pe(d, N) {
    return typeof d == "object" && d !== null && d.key != null ? Ye("" + d.key) : N.toString(36);
  }
  function ke(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(I, I) : (d.status = "pending", d.then(
          function(N) {
            d.status === "pending" && (d.status = "fulfilled", d.value = N);
          },
          function(N) {
            d.status === "pending" && (d.status = "rejected", d.reason = N);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function z(d, N, D, q, J) {
    var ae = typeof d;
    (ae === "undefined" || ae === "boolean") && (d = null);
    var Q = !1;
    if (d === null) Q = !0;
    else
      switch (ae) {
        case "bigint":
        case "string":
        case "number":
          Q = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case f:
            case y:
              Q = !0;
              break;
            case Y:
              return Q = d._init, z(
                Q(d._payload),
                N,
                D,
                q,
                J
              );
          }
      }
    if (Q)
      return J = J(d), Q = q === "" ? "." + Pe(d, 0) : q, Re(J) ? (D = "", Q != null && (D = Q.replace(Rt, "$&/") + "/"), z(J, N, D, "", function(lt) {
        return lt;
      })) : J != null && (dt(J) && (J = Ze(
        J,
        D + (J.key == null || d && d.key === J.key ? "" : ("" + J.key).replace(
          Rt,
          "$&/"
        ) + "/") + Q
      )), N.push(J)), 1;
    Q = 0;
    var je = q === "" ? "." : q + ":";
    if (Re(d))
      for (var xe = 0; xe < d.length; xe++)
        q = d[xe], ae = je + Pe(q, xe), Q += z(
          q,
          N,
          D,
          ae,
          J
        );
    else if (xe = te(d), typeof xe == "function")
      for (d = xe.call(d), xe = 0; !(q = d.next()).done; )
        q = q.value, ae = je + Pe(q, xe++), Q += z(
          q,
          N,
          D,
          ae,
          J
        );
    else if (ae === "object") {
      if (typeof d.then == "function")
        return z(
          ke(d),
          N,
          D,
          q,
          J
        );
      throw N = String(d), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Q;
  }
  function H(d, N, D) {
    if (d == null) return d;
    var q = [], J = 0;
    return z(d, q, "", "", function(ae) {
      return N.call(D, ae, J++);
    }), q;
  }
  function M(d) {
    if (d._status === -1) {
      var N = d._result;
      N = N(), N.then(
        function(D) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = D);
        },
        function(D) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = D);
        }
      ), d._status === -1 && (d._status = 0, d._result = N);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  }, pe = {
    map: H,
    forEach: function(d, N, D) {
      H(
        d,
        function() {
          N.apply(this, arguments);
        },
        D
      );
    },
    count: function(d) {
      var N = 0;
      return H(d, function() {
        N++;
      }), N;
    },
    toArray: function(d) {
      return H(d, function(N) {
        return N;
      }) || [];
    },
    only: function(d) {
      if (!dt(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return ue.Activity = w, ue.Children = pe, ue.Component = G, ue.Fragment = h, ue.Profiler = E, ue.PureComponent = se, ue.StrictMode = o, ue.Suspense = _, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = le, ue.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return le.H.useMemoCache(d);
    }
  }, ue.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, ue.cacheSignal = function() {
    return null;
  }, ue.cloneElement = function(d, N, D) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var q = j({}, d.props), J = d.key;
    if (N != null)
      for (ae in N.key !== void 0 && (J = "" + N.key), N)
        !K.call(N, ae) || ae === "key" || ae === "__self" || ae === "__source" || ae === "ref" && N.ref === void 0 || (q[ae] = N[ae]);
    var ae = arguments.length - 2;
    if (ae === 1) q.children = D;
    else if (1 < ae) {
      for (var Q = Array(ae), je = 0; je < ae; je++)
        Q[je] = arguments[je + 2];
      q.children = Q;
    }
    return Be(d.type, J, q);
  }, ue.createContext = function(d) {
    return d = {
      $$typeof: R,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: U,
      _context: d
    }, d;
  }, ue.createElement = function(d, N, D) {
    var q, J = {}, ae = null;
    if (N != null)
      for (q in N.key !== void 0 && (ae = "" + N.key), N)
        K.call(N, q) && q !== "key" && q !== "__self" && q !== "__source" && (J[q] = N[q]);
    var Q = arguments.length - 2;
    if (Q === 1) J.children = D;
    else if (1 < Q) {
      for (var je = Array(Q), xe = 0; xe < Q; xe++)
        je[xe] = arguments[xe + 2];
      J.children = je;
    }
    if (d && d.defaultProps)
      for (q in Q = d.defaultProps, Q)
        J[q] === void 0 && (J[q] = Q[q]);
    return Be(d, ae, J);
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(d) {
    return { $$typeof: B, render: d };
  }, ue.isValidElement = dt, ue.lazy = function(d) {
    return {
      $$typeof: Y,
      _payload: { _status: -1, _result: d },
      _init: M
    };
  }, ue.memo = function(d, N) {
    return {
      $$typeof: g,
      type: d,
      compare: N === void 0 ? null : N
    };
  }, ue.startTransition = function(d) {
    var N = le.T, D = {};
    le.T = D;
    try {
      var q = d(), J = le.S;
      J !== null && J(D, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(I, ve);
    } catch (ae) {
      ve(ae);
    } finally {
      N !== null && D.types !== null && (N.types = D.types), le.T = N;
    }
  }, ue.unstable_useCacheRefresh = function() {
    return le.H.useCacheRefresh();
  }, ue.use = function(d) {
    return le.H.use(d);
  }, ue.useActionState = function(d, N, D) {
    return le.H.useActionState(d, N, D);
  }, ue.useCallback = function(d, N) {
    return le.H.useCallback(d, N);
  }, ue.useContext = function(d) {
    return le.H.useContext(d);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(d, N) {
    return le.H.useDeferredValue(d, N);
  }, ue.useEffect = function(d, N) {
    return le.H.useEffect(d, N);
  }, ue.useEffectEvent = function(d) {
    return le.H.useEffectEvent(d);
  }, ue.useId = function() {
    return le.H.useId();
  }, ue.useImperativeHandle = function(d, N, D) {
    return le.H.useImperativeHandle(d, N, D);
  }, ue.useInsertionEffect = function(d, N) {
    return le.H.useInsertionEffect(d, N);
  }, ue.useLayoutEffect = function(d, N) {
    return le.H.useLayoutEffect(d, N);
  }, ue.useMemo = function(d, N) {
    return le.H.useMemo(d, N);
  }, ue.useOptimistic = function(d, N) {
    return le.H.useOptimistic(d, N);
  }, ue.useReducer = function(d, N, D) {
    return le.H.useReducer(d, N, D);
  }, ue.useRef = function(d) {
    return le.H.useRef(d);
  }, ue.useState = function(d) {
    return le.H.useState(d);
  }, ue.useSyncExternalStore = function(d, N, D) {
    return le.H.useSyncExternalStore(
      d,
      N,
      D
    );
  }, ue.useTransition = function() {
    return le.H.useTransition();
  }, ue.version = "19.2.3", ue;
}
var Kd;
function Kf() {
  return Kd || (Kd = 1, Yf.exports = Jy()), Yf.exports;
}
var $ = Kf();
const s = /* @__PURE__ */ Ky($);
var kf = { exports: {} }, In = {}, jf = { exports: {} }, Gf = {};
var Jd;
function Wy() {
  return Jd || (Jd = 1, (function(f) {
    function y(z, H) {
      var M = z.length;
      z.push(H);
      e: for (; 0 < M; ) {
        var ve = M - 1 >>> 1, pe = z[ve];
        if (0 < E(pe, H))
          z[ve] = H, z[M] = pe, M = ve;
        else break e;
      }
    }
    function h(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var H = z[0], M = z.pop();
      if (M !== H) {
        z[0] = M;
        e: for (var ve = 0, pe = z.length, d = pe >>> 1; ve < d; ) {
          var N = 2 * (ve + 1) - 1, D = z[N], q = N + 1, J = z[q];
          if (0 > E(D, M))
            q < pe && 0 > E(J, D) ? (z[ve] = J, z[q] = M, ve = q) : (z[ve] = D, z[N] = M, ve = N);
          else if (q < pe && 0 > E(J, M))
            z[ve] = J, z[q] = M, ve = q;
          else break e;
        }
      }
      return H;
    }
    function E(z, H) {
      var M = z.sortIndex - H.sortIndex;
      return M !== 0 ? M : z.id - H.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var U = performance;
      f.unstable_now = function() {
        return U.now();
      };
    } else {
      var R = Date, B = R.now();
      f.unstable_now = function() {
        return R.now() - B;
      };
    }
    var _ = [], g = [], Y = 1, w = null, F = 3, te = !1, oe = !1, j = !1, k = !1, G = typeof setTimeout == "function" ? setTimeout : null, P = typeof clearTimeout == "function" ? clearTimeout : null, se = typeof setImmediate < "u" ? setImmediate : null;
    function Ae(z) {
      for (var H = h(g); H !== null; ) {
        if (H.callback === null) o(g);
        else if (H.startTime <= z)
          o(g), H.sortIndex = H.expirationTime, y(_, H);
        else break;
        H = h(g);
      }
    }
    function Re(z) {
      if (j = !1, Ae(z), !oe)
        if (h(_) !== null)
          oe = !0, I || (I = !0, Ye());
        else {
          var H = h(g);
          H !== null && ke(Re, H.startTime - z);
        }
    }
    var I = !1, le = -1, K = 5, Be = -1;
    function Ze() {
      return k ? !0 : !(f.unstable_now() - Be < K);
    }
    function dt() {
      if (k = !1, I) {
        var z = f.unstable_now();
        Be = z;
        var H = !0;
        try {
          e: {
            oe = !1, j && (j = !1, P(le), le = -1), te = !0;
            var M = F;
            try {
              t: {
                for (Ae(z), w = h(_); w !== null && !(w.expirationTime > z && Ze()); ) {
                  var ve = w.callback;
                  if (typeof ve == "function") {
                    w.callback = null, F = w.priorityLevel;
                    var pe = ve(
                      w.expirationTime <= z
                    );
                    if (z = f.unstable_now(), typeof pe == "function") {
                      w.callback = pe, Ae(z), H = !0;
                      break t;
                    }
                    w === h(_) && o(_), Ae(z);
                  } else o(_);
                  w = h(_);
                }
                if (w !== null) H = !0;
                else {
                  var d = h(g);
                  d !== null && ke(
                    Re,
                    d.startTime - z
                  ), H = !1;
                }
              }
              break e;
            } finally {
              w = null, F = M, te = !1;
            }
            H = void 0;
          }
        } finally {
          H ? Ye() : I = !1;
        }
      }
    }
    var Ye;
    if (typeof se == "function")
      Ye = function() {
        se(dt);
      };
    else if (typeof MessageChannel < "u") {
      var Rt = new MessageChannel(), Pe = Rt.port2;
      Rt.port1.onmessage = dt, Ye = function() {
        Pe.postMessage(null);
      };
    } else
      Ye = function() {
        G(dt, 0);
      };
    function ke(z, H) {
      le = G(function() {
        z(f.unstable_now());
      }, H);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, f.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : K = 0 < z ? Math.floor(1e3 / z) : 5;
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
      var M = F;
      F = H;
      try {
        return z();
      } finally {
        F = M;
      }
    }, f.unstable_requestPaint = function() {
      k = !0;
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
      var M = F;
      F = z;
      try {
        return H();
      } finally {
        F = M;
      }
    }, f.unstable_scheduleCallback = function(z, H, M) {
      var ve = f.unstable_now();
      switch (typeof M == "object" && M !== null ? (M = M.delay, M = typeof M == "number" && 0 < M ? ve + M : ve) : M = ve, z) {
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
      return pe = M + pe, z = {
        id: Y++,
        callback: H,
        priorityLevel: z,
        startTime: M,
        expirationTime: pe,
        sortIndex: -1
      }, M > ve ? (z.sortIndex = M, y(g, z), h(_) === null && z === h(g) && (j ? (P(le), le = -1) : j = !0, ke(Re, M - ve))) : (z.sortIndex = pe, y(_, z), oe || te || (oe = !0, I || (I = !0, Ye()))), z;
    }, f.unstable_shouldYield = Ze, f.unstable_wrapCallback = function(z) {
      var H = F;
      return function() {
        var M = F;
        F = H;
        try {
          return z.apply(this, arguments);
        } finally {
          F = M;
        }
      };
    };
  })(Gf)), Gf;
}
var Wd;
function $y() {
  return Wd || (Wd = 1, jf.exports = Wy()), jf.exports;
}
var Xf = { exports: {} }, st = {};
var $d;
function Fy() {
  if ($d) return st;
  $d = 1;
  var f = Kf();
  function y(_) {
    var g = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Y = 2; Y < arguments.length; Y++)
        g += "&args[]=" + encodeURIComponent(arguments[Y]);
    }
    return "Minified React error #" + _ + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, E = /* @__PURE__ */ Symbol.for("react.portal");
  function U(_, g, Y) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: E,
      key: w == null ? null : "" + w,
      children: _,
      containerInfo: g,
      implementation: Y
    };
  }
  var R = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(_, g) {
    if (_ === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, st.createPortal = function(_, g) {
    var Y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(y(299));
    return U(_, g, null, Y);
  }, st.flushSync = function(_) {
    var g = R.T, Y = o.p;
    try {
      if (R.T = null, o.p = 2, _) return _();
    } finally {
      R.T = g, o.p = Y, o.d.f();
    }
  }, st.preconnect = function(_, g) {
    typeof _ == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(_, g));
  }, st.prefetchDNS = function(_) {
    typeof _ == "string" && o.d.D(_);
  }, st.preinit = function(_, g) {
    if (typeof _ == "string" && g && typeof g.as == "string") {
      var Y = g.as, w = B(Y, g.crossOrigin), F = typeof g.integrity == "string" ? g.integrity : void 0, te = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      Y === "style" ? o.d.S(
        _,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: w,
          integrity: F,
          fetchPriority: te
        }
      ) : Y === "script" && o.d.X(_, {
        crossOrigin: w,
        integrity: F,
        fetchPriority: te,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, st.preinitModule = function(_, g) {
    if (typeof _ == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var Y = B(
            g.as,
            g.crossOrigin
          );
          o.d.M(_, {
            crossOrigin: Y,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(_);
  }, st.preload = function(_, g) {
    if (typeof _ == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var Y = g.as, w = B(Y, g.crossOrigin);
      o.d.L(_, Y, {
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
  }, st.preloadModule = function(_, g) {
    if (typeof _ == "string")
      if (g) {
        var Y = B(g.as, g.crossOrigin);
        o.d.m(_, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: Y,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(_);
  }, st.requestFormReset = function(_) {
    o.d.r(_);
  }, st.unstable_batchedUpdates = function(_, g) {
    return _(g);
  }, st.useFormState = function(_, g, Y) {
    return R.H.useFormState(_, g, Y);
  }, st.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, st.version = "19.2.3", st;
}
var Fd;
function Iy() {
  if (Fd) return Xf.exports;
  Fd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), Xf.exports = Fy(), Xf.exports;
}
var Id;
function Py() {
  if (Id) return In;
  Id = 1;
  var f = $y(), y = Kf(), h = Iy();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function U(e) {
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
  function B(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _(e) {
    if (U(e) !== e)
      throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = U(e), t === null) throw Error(o(188));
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
  function Y(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = Y(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var w = Object.assign, F = /* @__PURE__ */ Symbol.for("react.element"), te = /* @__PURE__ */ Symbol.for("react.transitional.element"), oe = /* @__PURE__ */ Symbol.for("react.portal"), j = /* @__PURE__ */ Symbol.for("react.fragment"), k = /* @__PURE__ */ Symbol.for("react.strict_mode"), G = /* @__PURE__ */ Symbol.for("react.profiler"), P = /* @__PURE__ */ Symbol.for("react.consumer"), se = /* @__PURE__ */ Symbol.for("react.context"), Ae = /* @__PURE__ */ Symbol.for("react.forward_ref"), Re = /* @__PURE__ */ Symbol.for("react.suspense"), I = /* @__PURE__ */ Symbol.for("react.suspense_list"), le = /* @__PURE__ */ Symbol.for("react.memo"), K = /* @__PURE__ */ Symbol.for("react.lazy"), Be = /* @__PURE__ */ Symbol.for("react.activity"), Ze = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), dt = Symbol.iterator;
  function Ye(e) {
    return e === null || typeof e != "object" ? null : (e = dt && e[dt] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Rt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Pe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Rt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case j:
        return "Fragment";
      case G:
        return "Profiler";
      case k:
        return "StrictMode";
      case Re:
        return "Suspense";
      case I:
        return "SuspenseList";
      case Be:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case oe:
          return "Portal";
        case se:
          return e.displayName || "Context";
        case P:
          return (e._context.displayName || "Context") + ".Consumer";
        case Ae:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case le:
          return t = e.displayName || null, t !== null ? t : Pe(e.type) || "Memo";
        case K:
          t = e._payload, e = e._init;
          try {
            return Pe(e(t));
          } catch {
          }
      }
    return null;
  }
  var ke = Array.isArray, z = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ve = [], pe = -1;
  function d(e) {
    return { current: e };
  }
  function N(e) {
    0 > pe || (e.current = ve[pe], ve[pe] = null, pe--);
  }
  function D(e, t) {
    pe++, ve[pe] = e.current, e.current = t;
  }
  var q = d(null), J = d(null), ae = d(null), Q = d(null);
  function je(e, t) {
    switch (D(ae, t), D(J, e), D(q, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? yd(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = yd(t), e = vd(t, e);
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
    N(q), D(q, e);
  }
  function xe() {
    N(q), N(J), N(ae);
  }
  function lt(e) {
    e.memoizedState !== null && D(Q, e);
    var t = q.current, l = vd(t, e.type);
    t !== l && (D(J, e), D(q, l));
  }
  function Se(e) {
    J.current === e && (N(q), N(J)), Q.current === e && (N(Q), Jn._currentValue = M);
  }
  var zt, Kl;
  function Ht(e) {
    if (zt === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        zt = t && t[1] || "", Kl = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + zt + e + Kl;
  }
  var Jl = !1;
  function ga(e, t) {
    if (!e || Jl) return "";
    Jl = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var C = function() {
                throw Error();
              };
              if (Object.defineProperty(C.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(C, []);
                } catch (T) {
                  var S = T;
                }
                Reflect.construct(e, [], C);
              } else {
                try {
                  C.call();
                } catch (T) {
                  S = T;
                }
                e.call(C.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (T) {
                S = T;
              }
              (C = e()) && typeof C.catch == "function" && C.catch(function() {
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
        var r = i.split(`
`), b = c.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === b.length)
          for (a = r.length - 1, n = b.length - 1; 1 <= a && 0 <= n && r[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== b[n]) {
                  var x = `
` + r[a].replace(" at new ", " at ");
                  return e.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", e.displayName)), x;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Jl = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Ht(l) : "";
  }
  function A(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ht(e.type);
      case 16:
        return Ht("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ht("Suspense Fallback") : Ht("Suspense");
      case 19:
        return Ht("SuspenseList");
      case 0:
      case 15:
        return ga(e.type, !1);
      case 11:
        return ga(e.type.render, !1);
      case 1:
        return ga(e.type, !0);
      case 31:
        return Ht("Activity");
      default:
        return "";
    }
  }
  function X(e) {
    try {
      var t = "", l = null;
      do
        t += A(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var be = Object.prototype.hasOwnProperty, Ee = f.unstable_scheduleCallback, ot = f.unstable_cancelCallback, at = f.unstable_shouldYield, wt = f.unstable_requestPaint, Qe = f.unstable_now, ht = f.unstable_getCurrentPriorityLevel, el = f.unstable_ImmediatePriority, Wt = f.unstable_UserBlockingPriority, Tt = f.unstable_NormalPriority, Ai = f.unstable_LowPriority, lu = f.unstable_IdlePriority, Wl = f.log, Mm = f.unstable_setDisableYieldValue, un = null, At = null;
  function Sl(e) {
    if (typeof Wl == "function" && Mm(e), At && typeof At.setStrictMode == "function")
      try {
        At.setStrictMode(un, e);
      } catch {
      }
  }
  var _t = Math.clz32 ? Math.clz32 : Rm, Um = Math.log, Dm = Math.LN2;
  function Rm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Um(e) / Dm | 0) | 0;
  }
  var au = 256, nu = 262144, uu = 4194304;
  function $l(e) {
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
  function iu(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = e.suspendedLanes, i = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = $l(a) : (i &= c, i !== 0 ? n = $l(i) : l || (l = c & ~e, l !== 0 && (n = $l(l))))) : (c = a & ~u, c !== 0 ? n = $l(c) : i !== 0 ? n = $l(i) : l || (l = a & ~e, l !== 0 && (n = $l(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function cn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Hm(e, t) {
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
  function Wf() {
    var e = uu;
    return uu <<= 1, (uu & 62914560) === 0 && (uu = 4194304), e;
  }
  function _i(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function fn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function wm(e, t, l, a, n, u) {
    var i = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, r = e.expirationTimes, b = e.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var x = 31 - _t(l), C = 1 << x;
      c[x] = 0, r[x] = -1;
      var S = b[x];
      if (S !== null)
        for (b[x] = null, x = 0; x < S.length; x++) {
          var T = S[x];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~C;
    }
    a !== 0 && $f(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t));
  }
  function $f(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - _t(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Ff(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - _t(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function If(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : xi(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function xi(e) {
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
  function Ni(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Pf() {
    var e = H.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : kd(e.type));
  }
  function eo(e, t) {
    var l = H.p;
    try {
      return H.p = e, t();
    } finally {
      H.p = l;
    }
  }
  var El = Math.random().toString(36).slice(2), nt = "__reactFiber$" + El, yt = "__reactProps$" + El, pa = "__reactContainer$" + El, Oi = "__reactEvents$" + El, Bm = "__reactListeners$" + El, qm = "__reactHandles$" + El, to = "__reactResources$" + El, on = "__reactMarker$" + El;
  function Ci(e) {
    delete e[nt], delete e[yt], delete e[Oi], delete e[Bm], delete e[qm];
  }
  function ba(e) {
    var t = e[nt];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[pa] || l[nt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Td(e); e !== null; ) {
            if (l = e[nt]) return l;
            e = Td(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Sa(e) {
    if (e = e[nt] || e[pa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function sn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ea(e) {
    var t = e[to];
    return t || (t = e[to] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function et(e) {
    e[on] = !0;
  }
  var lo = /* @__PURE__ */ new Set(), ao = {};
  function Fl(e, t) {
    za(e, t), za(e + "Capture", t);
  }
  function za(e, t) {
    for (ao[e] = t, e = 0; e < t.length; e++)
      lo.add(t[e]);
  }
  var Ym = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), no = {}, uo = {};
  function km(e) {
    return be.call(uo, e) ? !0 : be.call(no, e) ? !1 : Ym.test(e) ? uo[e] = !0 : (no[e] = !0, !1);
  }
  function cu(e, t, l) {
    if (km(t))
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
  function fu(e, t, l) {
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
  function tl(e, t, l, a) {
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
  function Bt(e) {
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
  function io(e) {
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
  function Mi(e) {
    if (!e._valueTracker) {
      var t = io(e) ? "checked" : "value";
      e._valueTracker = jm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function co(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = io(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  function ou(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Gm = /[\n"\\]/g;
  function qt(e) {
    return e.replace(
      Gm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ui(e, t, l, a, n, u, i, c) {
    e.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? e.type = i : e.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Bt(t)) : e.value !== "" + Bt(t) && (e.value = "" + Bt(t)) : i !== "submit" && i !== "reset" || e.removeAttribute("value"), t != null ? Di(e, i, Bt(t)) : l != null ? Di(e, i, Bt(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Bt(c) : e.removeAttribute("name");
  }
  function fo(e, t, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Mi(e);
        return;
      }
      l = l != null ? "" + Bt(l) : "", t = t != null ? "" + Bt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.name = i), Mi(e);
  }
  function Di(e, t, l) {
    t === "number" && ou(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function Ta(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Bt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function oo(e, t, l) {
    if (t != null && (t = "" + Bt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Bt(l) : "";
  }
  function so(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (ke(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Bt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Mi(e);
  }
  function Aa(e, t) {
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
  function ro(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Xm.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function mo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && ro(e, n, a);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && ro(e, u, t[u]);
  }
  function Ri(e) {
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
  function su(e) {
    return Lm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function ll() {
  }
  var Hi = null;
  function wi(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var _a = null, xa = null;
  function ho(e) {
    var t = Sa(e);
    if (t && (e = t.stateNode)) {
      var l = e[yt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ui(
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
              'input[name="' + qt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[yt] || null;
                if (!n) throw Error(o(90));
                Ui(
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
              a = l[t], a.form === e.form && co(a);
          }
          break e;
        case "textarea":
          oo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ta(e, !!l.multiple, t, !1);
      }
    }
  }
  var Bi = !1;
  function yo(e, t, l) {
    if (Bi) return e(t, l);
    Bi = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Bi = !1, (_a !== null || xa !== null) && (Fu(), _a && (t = _a, e = xa, xa = _a = null, ho(t), e)))
        for (t = 0; t < e.length; t++) ho(e[t]);
    }
  }
  function rn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[yt] || null;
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
  var al = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), qi = !1;
  if (al)
    try {
      var dn = {};
      Object.defineProperty(dn, "passive", {
        get: function() {
          qi = !0;
        }
      }), window.addEventListener("test", dn, dn), window.removeEventListener("test", dn, dn);
    } catch {
      qi = !1;
    }
  var zl = null, Yi = null, ru = null;
  function vo() {
    if (ru) return ru;
    var e, t = Yi, l = t.length, a, n = "value" in zl ? zl.value : zl.textContent, u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var i = l - e;
    for (a = 1; a <= i && t[l - a] === n[u - a]; a++) ;
    return ru = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function du(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function mu() {
    return !0;
  }
  function go() {
    return !1;
  }
  function vt(e) {
    function t(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? mu : go, this.isPropagationStopped = go, this;
    }
    return w(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = mu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = mu);
      },
      persist: function() {
      },
      isPersistent: mu
    }), t;
  }
  var Il = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, hu = vt(Il), mn = w({}, Il, { view: 0, detail: 0 }), Vm = vt(mn), ki, ji, hn, yu = w({}, mn, {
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
    getModifierState: Xi,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== hn && (hn && e.type === "mousemove" ? (ki = e.screenX - hn.screenX, ji = e.screenY - hn.screenY) : ji = ki = 0, hn = e), ki);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ji;
    }
  }), po = vt(yu), Zm = w({}, yu, { dataTransfer: 0 }), Km = vt(Zm), Jm = w({}, mn, { relatedTarget: 0 }), Gi = vt(Jm), Wm = w({}, Il, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $m = vt(Wm), Fm = w({}, Il, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Im = vt(Fm), Pm = w({}, Il, { data: 0 }), bo = vt(Pm), eh = {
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
  }, th = {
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
  }, lh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ah(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = lh[e]) ? !!t[e] : !1;
  }
  function Xi() {
    return ah;
  }
  var nh = w({}, mn, {
    key: function(e) {
      if (e.key) {
        var t = eh[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = du(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? th[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Xi,
    charCode: function(e) {
      return e.type === "keypress" ? du(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? du(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), uh = vt(nh), ih = w({}, yu, {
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
  }), So = vt(ih), ch = w({}, mn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Xi
  }), fh = vt(ch), oh = w({}, Il, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), sh = vt(oh), rh = w({}, yu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), dh = vt(rh), mh = w({}, Il, {
    newState: 0,
    oldState: 0
  }), hh = vt(mh), yh = [9, 13, 27, 32], Qi = al && "CompositionEvent" in window, yn = null;
  al && "documentMode" in document && (yn = document.documentMode);
  var vh = al && "TextEvent" in window && !yn, Eo = al && (!Qi || yn && 8 < yn && 11 >= yn), zo = " ", To = !1;
  function Ao(e, t) {
    switch (e) {
      case "keyup":
        return yh.indexOf(t.keyCode) !== -1;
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
  function _o(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Na = !1;
  function gh(e, t) {
    switch (e) {
      case "compositionend":
        return _o(t);
      case "keypress":
        return t.which !== 32 ? null : (To = !0, zo);
      case "textInput":
        return e = t.data, e === zo && To ? null : e;
      default:
        return null;
    }
  }
  function ph(e, t) {
    if (Na)
      return e === "compositionend" || !Qi && Ao(e, t) ? (e = vo(), ru = Yi = zl = null, Na = !1, e) : null;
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
        return Eo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var bh = {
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
  function xo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!bh[e.type] : t === "textarea";
  }
  function No(e, t, l, a) {
    _a ? xa ? xa.push(a) : xa = [a] : _a = a, t = ni(t, "onChange"), 0 < t.length && (l = new hu(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var vn = null, gn = null;
  function Sh(e) {
    od(e, 0);
  }
  function vu(e) {
    var t = sn(e);
    if (co(t)) return e;
  }
  function Oo(e, t) {
    if (e === "change") return t;
  }
  var Co = !1;
  if (al) {
    var Li;
    if (al) {
      var Vi = "oninput" in document;
      if (!Vi) {
        var Mo = document.createElement("div");
        Mo.setAttribute("oninput", "return;"), Vi = typeof Mo.oninput == "function";
      }
      Li = Vi;
    } else Li = !1;
    Co = Li && (!document.documentMode || 9 < document.documentMode);
  }
  function Uo() {
    vn && (vn.detachEvent("onpropertychange", Do), gn = vn = null);
  }
  function Do(e) {
    if (e.propertyName === "value" && vu(gn)) {
      var t = [];
      No(
        t,
        gn,
        e,
        wi(e)
      ), yo(Sh, t);
    }
  }
  function Eh(e, t, l) {
    e === "focusin" ? (Uo(), vn = t, gn = l, vn.attachEvent("onpropertychange", Do)) : e === "focusout" && Uo();
  }
  function zh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return vu(gn);
  }
  function Th(e, t) {
    if (e === "click") return vu(t);
  }
  function Ah(e, t) {
    if (e === "input" || e === "change")
      return vu(t);
  }
  function _h(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var xt = typeof Object.is == "function" ? Object.is : _h;
  function pn(e, t) {
    if (xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!be.call(t, n) || !xt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ro(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ho(e, t) {
    var l = Ro(e);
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
      l = Ro(l);
    }
  }
  function wo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Bo(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ou(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = ou(e.document);
    }
    return t;
  }
  function Zi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var xh = al && "documentMode" in document && 11 >= document.documentMode, Oa = null, Ki = null, bn = null, Ji = !1;
  function qo(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ji || Oa == null || Oa !== ou(a) || (a = Oa, "selectionStart" in a && Zi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), bn && pn(bn, a) || (bn = a, a = ni(Ki, "onSelect"), 0 < a.length && (t = new hu(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Oa)));
  }
  function Pl(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Ca = {
    animationend: Pl("Animation", "AnimationEnd"),
    animationiteration: Pl("Animation", "AnimationIteration"),
    animationstart: Pl("Animation", "AnimationStart"),
    transitionrun: Pl("Transition", "TransitionRun"),
    transitionstart: Pl("Transition", "TransitionStart"),
    transitioncancel: Pl("Transition", "TransitionCancel"),
    transitionend: Pl("Transition", "TransitionEnd")
  }, Wi = {}, Yo = {};
  al && (Yo = document.createElement("div").style, "AnimationEvent" in window || (delete Ca.animationend.animation, delete Ca.animationiteration.animation, delete Ca.animationstart.animation), "TransitionEvent" in window || delete Ca.transitionend.transition);
  function ea(e) {
    if (Wi[e]) return Wi[e];
    if (!Ca[e]) return e;
    var t = Ca[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Yo)
        return Wi[e] = t[l];
    return e;
  }
  var ko = ea("animationend"), jo = ea("animationiteration"), Go = ea("animationstart"), Nh = ea("transitionrun"), Oh = ea("transitionstart"), Ch = ea("transitioncancel"), Xo = ea("transitionend"), Qo = /* @__PURE__ */ new Map(), $i = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  $i.push("scrollEnd");
  function Zt(e, t) {
    Qo.set(e, t), Fl(t, [e]);
  }
  var gu = typeof reportError == "function" ? reportError : function(e) {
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
  }, Yt = [], Ma = 0, Fi = 0;
  function pu() {
    for (var e = Ma, t = Fi = Ma = 0; t < e; ) {
      var l = Yt[t];
      Yt[t++] = null;
      var a = Yt[t];
      Yt[t++] = null;
      var n = Yt[t];
      Yt[t++] = null;
      var u = Yt[t];
      if (Yt[t++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Lo(l, n, u);
    }
  }
  function bu(e, t, l, a) {
    Yt[Ma++] = e, Yt[Ma++] = t, Yt[Ma++] = l, Yt[Ma++] = a, Fi |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Ii(e, t, l, a) {
    return bu(e, t, l, a), Su(e);
  }
  function ta(e, t) {
    return bu(e, null, null, t), Su(e);
  }
  function Lo(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - _t(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function Su(e) {
    if (50 < Gn)
      throw Gn = 0, ff = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ua = {};
  function Mh(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Nt(e, t, l, a) {
    return new Mh(e, t, l, a);
  }
  function Pi(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function nl(e, t) {
    var l = e.alternate;
    return l === null ? (l = Nt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 65011712, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Vo(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Eu(e, t, l, a, n, u) {
    var i = 0;
    if (a = e, typeof e == "function") Pi(e) && (i = 1);
    else if (typeof e == "string")
      i = wy(
        e,
        l,
        q.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case Be:
          return e = Nt(31, l, t, n), e.elementType = Be, e.lanes = u, e;
        case j:
          return la(l.children, n, u, t);
        case k:
          i = 8, n |= 24;
          break;
        case G:
          return e = Nt(12, l, t, n | 2), e.elementType = G, e.lanes = u, e;
        case Re:
          return e = Nt(13, l, t, n), e.elementType = Re, e.lanes = u, e;
        case I:
          return e = Nt(19, l, t, n), e.elementType = I, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case se:
                i = 10;
                break e;
              case P:
                i = 9;
                break e;
              case Ae:
                i = 11;
                break e;
              case le:
                i = 14;
                break e;
              case K:
                i = 16, a = null;
                break e;
            }
          i = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Nt(i, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function la(e, t, l, a) {
    return e = Nt(7, e, a, t), e.lanes = l, e;
  }
  function ec(e, t, l) {
    return e = Nt(6, e, null, t), e.lanes = l, e;
  }
  function Zo(e) {
    var t = Nt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function tc(e, t, l) {
    return t = Nt(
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
  var Ko = /* @__PURE__ */ new WeakMap();
  function kt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Ko.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: X(t)
      }, Ko.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: X(t)
    };
  }
  var Da = [], Ra = 0, zu = null, Sn = 0, jt = [], Gt = 0, Tl = null, $t = 1, Ft = "";
  function ul(e, t) {
    Da[Ra++] = Sn, Da[Ra++] = zu, zu = e, Sn = t;
  }
  function Jo(e, t, l) {
    jt[Gt++] = $t, jt[Gt++] = Ft, jt[Gt++] = Tl, Tl = e;
    var a = $t;
    e = Ft;
    var n = 32 - _t(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - _t(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, $t = 1 << 32 - _t(t) + n | l << n | a, Ft = u + e;
    } else
      $t = 1 << u | l << n | a, Ft = e;
  }
  function lc(e) {
    e.return !== null && (ul(e, 1), Jo(e, 1, 0));
  }
  function ac(e) {
    for (; e === zu; )
      zu = Da[--Ra], Da[Ra] = null, Sn = Da[--Ra], Da[Ra] = null;
    for (; e === Tl; )
      Tl = jt[--Gt], jt[Gt] = null, Ft = jt[--Gt], jt[Gt] = null, $t = jt[--Gt], jt[Gt] = null;
  }
  function Wo(e, t) {
    jt[Gt++] = $t, jt[Gt++] = Ft, jt[Gt++] = Tl, $t = t.id, Ft = t.overflow, Tl = e;
  }
  var ut = null, He = null, ye = !1, Al = null, Xt = !1, nc = Error(o(519));
  function _l(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw En(kt(t, e)), nc;
  }
  function $o(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[nt] = e, t[yt] = a, l) {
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
        for (l = 0; l < Qn.length; l++)
          de(Qn[l], t);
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
        de("invalid", t), fo(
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
        de("invalid", t), so(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || md(t.textContent, l) ? (a.popover != null && (de("beforetoggle", t), de("toggle", t)), a.onScroll != null && de("scroll", t), a.onScrollEnd != null && de("scrollend", t), a.onClick != null && (t.onclick = ll), t = !0) : t = !1, t || _l(e, !0);
  }
  function Fo(e) {
    for (ut = e.return; ut; )
      switch (ut.tag) {
        case 5:
        case 31:
        case 13:
          Xt = !1;
          return;
        case 27:
        case 3:
          Xt = !0;
          return;
        default:
          ut = ut.return;
      }
  }
  function Ha(e) {
    if (e !== ut) return !1;
    if (!ye) return Fo(e), ye = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Tf(e.type, e.memoizedProps)), l = !l), l && He && _l(e), Fo(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      He = zd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      He = zd(e);
    } else
      t === 27 ? (t = He, kl(e.type) ? (e = Of, Of = null, He = e) : He = t) : He = ut ? Lt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    He = ut = null, ye = !1;
  }
  function uc() {
    var e = Al;
    return e !== null && (St === null ? St = e : St.push.apply(
      St,
      e
    ), Al = null), e;
  }
  function En(e) {
    Al === null ? Al = [e] : Al.push(e);
  }
  var ic = d(null), na = null, il = null;
  function xl(e, t, l) {
    D(ic, t._currentValue), t._currentValue = l;
  }
  function cl(e) {
    e._currentValue = ic.current, N(ic);
  }
  function cc(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function fc(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var r = 0; r < t.length; r++)
            if (c.context === t[r]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), cc(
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
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), cc(i, l, e), i = null;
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
  function wa(e, t, l, a) {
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
          xt(n.pendingProps.value, i.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === Q.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Jn) : e = [Jn]);
      }
      n = n.return;
    }
    e !== null && fc(
      t,
      e,
      l,
      a
    ), t.flags |= 262144;
  }
  function Tu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!xt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ua(e) {
    na = e, il = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function it(e) {
    return Io(na, e);
  }
  function Au(e, t) {
    return na === null && ua(e), Io(e, t);
  }
  function Io(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, il === null) {
      if (e === null) throw Error(o(308));
      il = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else il = il.next = t;
    return l;
  }
  var Uh = typeof AbortController < "u" ? AbortController : function() {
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
  }, Dh = f.unstable_scheduleCallback, Rh = f.unstable_NormalPriority, Ke = {
    $$typeof: se,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function oc() {
    return {
      controller: new Uh(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function zn(e) {
    e.refCount--, e.refCount === 0 && Dh(Rh, function() {
      e.controller.abort();
    });
  }
  var Tn = null, sc = 0, Ba = 0, qa = null;
  function Hh(e, t) {
    if (Tn === null) {
      var l = Tn = [];
      sc = 0, Ba = hf(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return sc++, t.then(Po, Po), t;
  }
  function Po() {
    if (--sc === 0 && Tn !== null) {
      qa !== null && (qa.status = "fulfilled");
      var e = Tn;
      Tn = null, Ba = 0, qa = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function wh(e, t) {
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
  var es = z.S;
  z.S = function(e, t) {
    qr = Qe(), typeof t == "object" && t !== null && typeof t.then == "function" && Hh(e, t), es !== null && es(e, t);
  };
  var ia = d(null);
  function rc() {
    var e = ia.current;
    return e !== null ? e : De.pooledCache;
  }
  function _u(e, t) {
    t === null ? D(ia, ia.current) : D(ia, t.pool);
  }
  function ts() {
    var e = rc();
    return e === null ? null : { parent: Ke._currentValue, pool: e };
  }
  var Ya = Error(o(460)), dc = Error(o(474)), xu = Error(o(542)), Nu = { then: function() {
  } };
  function ls(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function as(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(ll, ll), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, us(e), e;
      default:
        if (typeof t.status == "string") t.then(ll, ll);
        else {
          if (e = De, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, us(e), e;
        }
        throw fa = t, Ya;
    }
  }
  function ca(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (fa = l, Ya) : l;
    }
  }
  var fa = null;
  function ns() {
    if (fa === null) throw Error(o(459));
    var e = fa;
    return fa = null, e;
  }
  function us(e) {
    if (e === Ya || e === xu)
      throw Error(o(483));
  }
  var ka = null, An = 0;
  function Ou(e) {
    var t = An;
    return An += 1, ka === null && (ka = []), as(ka, e, t);
  }
  function _n(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Cu(e, t) {
    throw t.$$typeof === F ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function is(e) {
    function t(v, m) {
      if (e) {
        var p = v.deletions;
        p === null ? (v.deletions = [m], v.flags |= 16) : p.push(m);
      }
    }
    function l(v, m) {
      if (!e) return null;
      for (; m !== null; )
        t(v, m), m = m.sibling;
      return null;
    }
    function a(v) {
      for (var m = /* @__PURE__ */ new Map(); v !== null; )
        v.key !== null ? m.set(v.key, v) : m.set(v.index, v), v = v.sibling;
      return m;
    }
    function n(v, m) {
      return v = nl(v, m), v.index = 0, v.sibling = null, v;
    }
    function u(v, m, p) {
      return v.index = p, e ? (p = v.alternate, p !== null ? (p = p.index, p < m ? (v.flags |= 67108866, m) : p) : (v.flags |= 67108866, m)) : (v.flags |= 1048576, m);
    }
    function i(v) {
      return e && v.alternate === null && (v.flags |= 67108866), v;
    }
    function c(v, m, p, O) {
      return m === null || m.tag !== 6 ? (m = ec(p, v.mode, O), m.return = v, m) : (m = n(m, p), m.return = v, m);
    }
    function r(v, m, p, O) {
      var ee = p.type;
      return ee === j ? x(
        v,
        m,
        p.props.children,
        O,
        p.key
      ) : m !== null && (m.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === K && ca(ee) === m.type) ? (m = n(m, p.props), _n(m, p), m.return = v, m) : (m = Eu(
        p.type,
        p.key,
        p.props,
        null,
        v.mode,
        O
      ), _n(m, p), m.return = v, m);
    }
    function b(v, m, p, O) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== p.containerInfo || m.stateNode.implementation !== p.implementation ? (m = tc(p, v.mode, O), m.return = v, m) : (m = n(m, p.children || []), m.return = v, m);
    }
    function x(v, m, p, O, ee) {
      return m === null || m.tag !== 7 ? (m = la(
        p,
        v.mode,
        O,
        ee
      ), m.return = v, m) : (m = n(m, p), m.return = v, m);
    }
    function C(v, m, p) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = ec(
          "" + m,
          v.mode,
          p
        ), m.return = v, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case te:
            return p = Eu(
              m.type,
              m.key,
              m.props,
              null,
              v.mode,
              p
            ), _n(p, m), p.return = v, p;
          case oe:
            return m = tc(
              m,
              v.mode,
              p
            ), m.return = v, m;
          case K:
            return m = ca(m), C(v, m, p);
        }
        if (ke(m) || Ye(m))
          return m = la(
            m,
            v.mode,
            p,
            null
          ), m.return = v, m;
        if (typeof m.then == "function")
          return C(v, Ou(m), p);
        if (m.$$typeof === se)
          return C(
            v,
            Au(v, m),
            p
          );
        Cu(v, m);
      }
      return null;
    }
    function S(v, m, p, O) {
      var ee = m !== null ? m.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return ee !== null ? null : c(v, m, "" + p, O);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case te:
            return p.key === ee ? r(v, m, p, O) : null;
          case oe:
            return p.key === ee ? b(v, m, p, O) : null;
          case K:
            return p = ca(p), S(v, m, p, O);
        }
        if (ke(p) || Ye(p))
          return ee !== null ? null : x(v, m, p, O, null);
        if (typeof p.then == "function")
          return S(
            v,
            m,
            Ou(p),
            O
          );
        if (p.$$typeof === se)
          return S(
            v,
            m,
            Au(v, p),
            O
          );
        Cu(v, p);
      }
      return null;
    }
    function T(v, m, p, O, ee) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return v = v.get(p) || null, c(m, v, "" + O, ee);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case te:
            return v = v.get(
              O.key === null ? p : O.key
            ) || null, r(m, v, O, ee);
          case oe:
            return v = v.get(
              O.key === null ? p : O.key
            ) || null, b(m, v, O, ee);
          case K:
            return O = ca(O), T(
              v,
              m,
              p,
              O,
              ee
            );
        }
        if (ke(O) || Ye(O))
          return v = v.get(p) || null, x(m, v, O, ee, null);
        if (typeof O.then == "function")
          return T(
            v,
            m,
            p,
            Ou(O),
            ee
          );
        if (O.$$typeof === se)
          return T(
            v,
            m,
            p,
            Au(m, O),
            ee
          );
        Cu(m, O);
      }
      return null;
    }
    function L(v, m, p, O) {
      for (var ee = null, ze = null, W = m, ce = m = 0, he = null; W !== null && ce < p.length; ce++) {
        W.index > ce ? (he = W, W = null) : he = W.sibling;
        var Te = S(
          v,
          W,
          p[ce],
          O
        );
        if (Te === null) {
          W === null && (W = he);
          break;
        }
        e && W && Te.alternate === null && t(v, W), m = u(Te, m, ce), ze === null ? ee = Te : ze.sibling = Te, ze = Te, W = he;
      }
      if (ce === p.length)
        return l(v, W), ye && ul(v, ce), ee;
      if (W === null) {
        for (; ce < p.length; ce++)
          W = C(v, p[ce], O), W !== null && (m = u(
            W,
            m,
            ce
          ), ze === null ? ee = W : ze.sibling = W, ze = W);
        return ye && ul(v, ce), ee;
      }
      for (W = a(W); ce < p.length; ce++)
        he = T(
          W,
          v,
          ce,
          p[ce],
          O
        ), he !== null && (e && he.alternate !== null && W.delete(
          he.key === null ? ce : he.key
        ), m = u(
          he,
          m,
          ce
        ), ze === null ? ee = he : ze.sibling = he, ze = he);
      return e && W.forEach(function(Ll) {
        return t(v, Ll);
      }), ye && ul(v, ce), ee;
    }
    function ne(v, m, p, O) {
      if (p == null) throw Error(o(151));
      for (var ee = null, ze = null, W = m, ce = m = 0, he = null, Te = p.next(); W !== null && !Te.done; ce++, Te = p.next()) {
        W.index > ce ? (he = W, W = null) : he = W.sibling;
        var Ll = S(v, W, Te.value, O);
        if (Ll === null) {
          W === null && (W = he);
          break;
        }
        e && W && Ll.alternate === null && t(v, W), m = u(Ll, m, ce), ze === null ? ee = Ll : ze.sibling = Ll, ze = Ll, W = he;
      }
      if (Te.done)
        return l(v, W), ye && ul(v, ce), ee;
      if (W === null) {
        for (; !Te.done; ce++, Te = p.next())
          Te = C(v, Te.value, O), Te !== null && (m = u(Te, m, ce), ze === null ? ee = Te : ze.sibling = Te, ze = Te);
        return ye && ul(v, ce), ee;
      }
      for (W = a(W); !Te.done; ce++, Te = p.next())
        Te = T(W, v, ce, Te.value, O), Te !== null && (e && Te.alternate !== null && W.delete(Te.key === null ? ce : Te.key), m = u(Te, m, ce), ze === null ? ee = Te : ze.sibling = Te, ze = Te);
      return e && W.forEach(function(Zy) {
        return t(v, Zy);
      }), ye && ul(v, ce), ee;
    }
    function Ue(v, m, p, O) {
      if (typeof p == "object" && p !== null && p.type === j && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case te:
            e: {
              for (var ee = p.key; m !== null; ) {
                if (m.key === ee) {
                  if (ee = p.type, ee === j) {
                    if (m.tag === 7) {
                      l(
                        v,
                        m.sibling
                      ), O = n(
                        m,
                        p.props.children
                      ), O.return = v, v = O;
                      break e;
                    }
                  } else if (m.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === K && ca(ee) === m.type) {
                    l(
                      v,
                      m.sibling
                    ), O = n(m, p.props), _n(O, p), O.return = v, v = O;
                    break e;
                  }
                  l(v, m);
                  break;
                } else t(v, m);
                m = m.sibling;
              }
              p.type === j ? (O = la(
                p.props.children,
                v.mode,
                O,
                p.key
              ), O.return = v, v = O) : (O = Eu(
                p.type,
                p.key,
                p.props,
                null,
                v.mode,
                O
              ), _n(O, p), O.return = v, v = O);
            }
            return i(v);
          case oe:
            e: {
              for (ee = p.key; m !== null; ) {
                if (m.key === ee)
                  if (m.tag === 4 && m.stateNode.containerInfo === p.containerInfo && m.stateNode.implementation === p.implementation) {
                    l(
                      v,
                      m.sibling
                    ), O = n(m, p.children || []), O.return = v, v = O;
                    break e;
                  } else {
                    l(v, m);
                    break;
                  }
                else t(v, m);
                m = m.sibling;
              }
              O = tc(p, v.mode, O), O.return = v, v = O;
            }
            return i(v);
          case K:
            return p = ca(p), Ue(
              v,
              m,
              p,
              O
            );
        }
        if (ke(p))
          return L(
            v,
            m,
            p,
            O
          );
        if (Ye(p)) {
          if (ee = Ye(p), typeof ee != "function") throw Error(o(150));
          return p = ee.call(p), ne(
            v,
            m,
            p,
            O
          );
        }
        if (typeof p.then == "function")
          return Ue(
            v,
            m,
            Ou(p),
            O
          );
        if (p.$$typeof === se)
          return Ue(
            v,
            m,
            Au(v, p),
            O
          );
        Cu(v, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint" ? (p = "" + p, m !== null && m.tag === 6 ? (l(v, m.sibling), O = n(m, p), O.return = v, v = O) : (l(v, m), O = ec(p, v.mode, O), O.return = v, v = O), i(v)) : l(v, m);
    }
    return function(v, m, p, O) {
      try {
        An = 0;
        var ee = Ue(
          v,
          m,
          p,
          O
        );
        return ka = null, ee;
      } catch (W) {
        if (W === Ya || W === xu) throw W;
        var ze = Nt(29, W, null, v.mode);
        return ze.lanes = O, ze.return = v, ze;
      }
    };
  }
  var oa = is(!0), cs = is(!1), Nl = !1;
  function mc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function hc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ol(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Cl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (_e & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Su(e), Lo(e, null, l), t;
    }
    return bu(e, a, t, l), Su(e);
  }
  function xn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Ff(e, l);
    }
  }
  function yc(e, t) {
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
  var vc = !1;
  function Nn() {
    if (vc) {
      var e = qa;
      if (e !== null) throw e;
    }
  }
  function On(e, t, l, a) {
    vc = !1;
    var n = e.updateQueue;
    Nl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var r = c, b = r.next;
      r.next = null, i === null ? u = b : i.next = b, i = r;
      var x = e.alternate;
      x !== null && (x = x.updateQueue, c = x.lastBaseUpdate, c !== i && (c === null ? x.firstBaseUpdate = b : c.next = b, x.lastBaseUpdate = r));
    }
    if (u !== null) {
      var C = n.baseState;
      i = 0, x = b = r = null, c = u;
      do {
        var S = c.lane & -536870913, T = S !== c.lane;
        if (T ? (me & S) === S : (a & S) === S) {
          S !== 0 && S === Ba && (vc = !0), x !== null && (x = x.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var L = e, ne = c;
            S = t;
            var Ue = l;
            switch (ne.tag) {
              case 1:
                if (L = ne.payload, typeof L == "function") {
                  C = L.call(Ue, C, S);
                  break e;
                }
                C = L;
                break e;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = ne.payload, S = typeof L == "function" ? L.call(Ue, C, S) : L, S == null) break e;
                C = w({}, C, S);
                break e;
              case 2:
                Nl = !0;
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
          }, x === null ? (b = x = T, r = C) : x = x.next = T, i |= S;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          T = c, c = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      x === null && (r = C), n.baseState = r, n.firstBaseUpdate = b, n.lastBaseUpdate = x, u === null && (n.shared.lanes = 0), Hl |= i, e.lanes = i, e.memoizedState = C;
    }
  }
  function fs(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function os(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        fs(l[e], t);
  }
  var ja = d(null), Mu = d(0);
  function ss(e, t) {
    e = vl, D(Mu, e), D(ja, t), vl = e | t.baseLanes;
  }
  function gc() {
    D(Mu, vl), D(ja, ja.current);
  }
  function pc() {
    vl = Mu.current, N(ja), N(Mu);
  }
  var Ot = d(null), Qt = null;
  function Ml(e) {
    var t = e.alternate;
    D(Le, Le.current & 1), D(Ot, e), Qt === null && (t === null || ja.current !== null || t.memoizedState !== null) && (Qt = e);
  }
  function bc(e) {
    D(Le, Le.current), D(Ot, e), Qt === null && (Qt = e);
  }
  function rs(e) {
    e.tag === 22 ? (D(Le, Le.current), D(Ot, e), Qt === null && (Qt = e)) : Ul();
  }
  function Ul() {
    D(Le, Le.current), D(Ot, Ot.current);
  }
  function Ct(e) {
    N(Ot), Qt === e && (Qt = null), N(Le);
  }
  var Le = d(0);
  function Uu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || xf(l) || Nf(l)))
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
  var fl = 0, ie = null, Ce = null, Je = null, Du = !1, Ga = !1, sa = !1, Ru = 0, Cn = 0, Xa = null, Bh = 0;
  function Ge() {
    throw Error(o(321));
  }
  function Sc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!xt(e[l], t[l])) return !1;
    return !0;
  }
  function Ec(e, t, l, a, n, u) {
    return fl = u, ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? Js : Bc, sa = !1, u = l(a, n), sa = !1, Ga && (u = ms(
      t,
      l,
      a,
      n
    )), ds(e), u;
  }
  function ds(e) {
    z.H = Dn;
    var t = Ce !== null && Ce.next !== null;
    if (fl = 0, Je = Ce = ie = null, Du = !1, Cn = 0, Xa = null, t) throw Error(o(300));
    e === null || We || (e = e.dependencies, e !== null && Tu(e) && (We = !0));
  }
  function ms(e, t, l, a) {
    ie = e;
    var n = 0;
    do {
      if (Ga && (Xa = null), Cn = 0, Ga = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Je = Ce = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      z.H = Ws, u = t(l, a);
    } while (Ga);
    return u;
  }
  function qh() {
    var e = z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Mn(t) : t, e = e.useState()[0], (Ce !== null ? Ce.memoizedState : null) !== e && (ie.flags |= 1024), t;
  }
  function zc() {
    var e = Ru !== 0;
    return Ru = 0, e;
  }
  function Tc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Ac(e) {
    if (Du) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Du = !1;
    }
    fl = 0, Je = Ce = ie = null, Ga = !1, Cn = Ru = 0, Xa = null;
  }
  function mt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Je === null ? ie.memoizedState = Je = e : Je = Je.next = e, Je;
  }
  function Ve() {
    if (Ce === null) {
      var e = ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ce.next;
    var t = Je === null ? ie.memoizedState : Je.next;
    if (t !== null)
      Je = t, Ce = e;
    else {
      if (e === null)
        throw ie.alternate === null ? Error(o(467)) : Error(o(310));
      Ce = e, e = {
        memoizedState: Ce.memoizedState,
        baseState: Ce.baseState,
        baseQueue: Ce.baseQueue,
        queue: Ce.queue,
        next: null
      }, Je === null ? ie.memoizedState = Je = e : Je = Je.next = e;
    }
    return Je;
  }
  function Hu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Mn(e) {
    var t = Cn;
    return Cn += 1, Xa === null && (Xa = []), e = as(Xa, e, t), t = ie, (Je === null ? t.memoizedState : Je.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? Js : Bc), e;
  }
  function wu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Mn(e);
      if (e.$$typeof === se) return it(e);
    }
    throw Error(o(438, String(e)));
  }
  function _c(e) {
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
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Hu(), ie.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Ze;
    return t.index++, l;
  }
  function ol(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Bu(e) {
    var t = Ve();
    return xc(t, Ce, e);
  }
  function xc(e, t, l) {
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
      var c = i = null, r = null, b = t, x = !1;
      do {
        var C = b.lane & -536870913;
        if (C !== b.lane ? (me & C) === C : (fl & C) === C) {
          var S = b.revertLane;
          if (S === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), C === Ba && (x = !0);
          else if ((fl & S) === S) {
            b = b.next, S === Ba && (x = !0);
            continue;
          } else
            C = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, r === null ? (c = r = C, i = u) : r = r.next = C, ie.lanes |= S, Hl |= S;
          C = b.action, sa && l(u, C), u = b.hasEagerState ? b.eagerState : l(u, C);
        } else
          S = {
            lane: C,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, r === null ? (c = r = S, i = u) : r = r.next = S, ie.lanes |= C, Hl |= C;
        b = b.next;
      } while (b !== null && b !== t);
      if (r === null ? i = u : r.next = c, !xt(u, e.memoizedState) && (We = !0, x && (l = qa, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = i, e.baseQueue = r, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Nc(e) {
    var t = Ve(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = e(u, i.action), i = i.next;
      while (i !== n);
      xt(u, t.memoizedState) || (We = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function hs(e, t, l) {
    var a = ie, n = Ve(), u = ye;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var i = !xt(
      (Ce || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, We = !0), n = n.queue, Mc(gs.bind(null, a, n, e), [
      e
    ]), n.getSnapshot !== t || i || Je !== null && Je.memoizedState.tag & 1) {
      if (a.flags |= 2048, Qa(
        9,
        { destroy: void 0 },
        vs.bind(
          null,
          a,
          n,
          l,
          t
        ),
        null
      ), De === null) throw Error(o(349));
      u || (fl & 127) !== 0 || ys(a, t, l);
    }
    return l;
  }
  function ys(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = ie.updateQueue, t === null ? (t = Hu(), ie.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function vs(e, t, l, a) {
    t.value = l, t.getSnapshot = a, ps(t) && bs(e);
  }
  function gs(e, t, l) {
    return l(function() {
      ps(t) && bs(e);
    });
  }
  function ps(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !xt(e, l);
    } catch {
      return !0;
    }
  }
  function bs(e) {
    var t = ta(e, 2);
    t !== null && Et(t, e, 2);
  }
  function Oc(e) {
    var t = mt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), sa) {
        Sl(!0);
        try {
          l();
        } finally {
          Sl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ol,
      lastRenderedState: e
    }, t;
  }
  function Ss(e, t, l, a) {
    return e.baseState = l, xc(
      e,
      Ce,
      typeof a == "function" ? a : ol
    );
  }
  function Yh(e, t, l, a, n) {
    if (ku(e)) throw Error(o(485));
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
      z.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, Es(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function Es(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = z.T, i = {};
      z.T = i;
      try {
        var c = l(n, a), r = z.S;
        r !== null && r(i, c), zs(e, t, c);
      } catch (b) {
        Cc(e, t, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), z.T = u;
      }
    } else
      try {
        u = l(n, a), zs(e, t, u);
      } catch (b) {
        Cc(e, t, b);
      }
  }
  function zs(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Ts(e, t, a);
      },
      function(a) {
        return Cc(e, t, a);
      }
    ) : Ts(e, t, l);
  }
  function Ts(e, t, l) {
    t.status = "fulfilled", t.value = l, As(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Es(e, l)));
  }
  function Cc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, As(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function As(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function _s(e, t) {
    return t;
  }
  function xs(e, t) {
    if (ye) {
      var l = De.formState;
      if (l !== null) {
        e: {
          var a = ie;
          if (ye) {
            if (He) {
              t: {
                for (var n = He, u = Xt; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = Lt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                He = Lt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            _l(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = mt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _s,
      lastRenderedState: t
    }, l.queue = a, l = Vs.bind(
      null,
      ie,
      a
    ), a.dispatch = l, a = Oc(!1), u = wc.bind(
      null,
      ie,
      !1,
      a.queue
    ), a = mt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = Yh.bind(
      null,
      ie,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Ns(e) {
    var t = Ve();
    return Os(t, Ce, e);
  }
  function Os(e, t, l) {
    if (t = xc(
      e,
      t,
      _s
    )[0], e = Bu(ol)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Mn(t);
      } catch (i) {
        throw i === Ya ? xu : i;
      }
    else a = t;
    t = Ve();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (ie.flags |= 2048, Qa(
      9,
      { destroy: void 0 },
      kh.bind(null, n, l),
      null
    )), [a, u, e];
  }
  function kh(e, t) {
    e.action = t;
  }
  function Cs(e) {
    var t = Ve(), l = Ce;
    if (l !== null)
      return Os(t, l, e);
    Ve(), t = t.memoizedState, l = Ve();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Qa(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = ie.updateQueue, t === null && (t = Hu(), ie.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Ms() {
    return Ve().memoizedState;
  }
  function qu(e, t, l, a) {
    var n = mt();
    ie.flags |= e, n.memoizedState = Qa(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Yu(e, t, l, a) {
    var n = Ve();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ce !== null && a !== null && Sc(a, Ce.memoizedState.deps) ? n.memoizedState = Qa(t, u, l, a) : (ie.flags |= e, n.memoizedState = Qa(
      1 | t,
      u,
      l,
      a
    ));
  }
  function Us(e, t) {
    qu(8390656, 8, e, t);
  }
  function Mc(e, t) {
    Yu(2048, 8, e, t);
  }
  function jh(e) {
    ie.flags |= 4;
    var t = ie.updateQueue;
    if (t === null)
      t = Hu(), ie.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Ds(e) {
    var t = Ve().memoizedState;
    return jh({ ref: t, nextImpl: e }), function() {
      if ((_e & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Rs(e, t) {
    return Yu(4, 2, e, t);
  }
  function Hs(e, t) {
    return Yu(4, 4, e, t);
  }
  function ws(e, t) {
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
  function Bs(e, t, l) {
    l = l != null ? l.concat([e]) : null, Yu(4, 4, ws.bind(null, t, e), l);
  }
  function Uc() {
  }
  function qs(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Sc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Ys(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Sc(t, a[1]))
      return a[0];
    if (a = e(), sa) {
      Sl(!0);
      try {
        e();
      } finally {
        Sl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Dc(e, t, l) {
    return l === void 0 || (fl & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = kr(), ie.lanes |= e, Hl |= e, l);
  }
  function ks(e, t, l, a) {
    return xt(l, t) ? l : ja.current !== null ? (e = Dc(e, l, a), xt(e, t) || (We = !0), e) : (fl & 42) === 0 || (fl & 1073741824) !== 0 && (me & 261930) === 0 ? (We = !0, e.memoizedState = l) : (e = kr(), ie.lanes |= e, Hl |= e, t);
  }
  function js(e, t, l, a, n) {
    var u = H.p;
    H.p = u !== 0 && 8 > u ? u : 8;
    var i = z.T, c = {};
    z.T = c, wc(e, !1, t, l);
    try {
      var r = n(), b = z.S;
      if (b !== null && b(c, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var x = wh(
          r,
          a
        );
        Un(
          e,
          t,
          x,
          Dt(e)
        );
      } else
        Un(
          e,
          t,
          a,
          Dt(e)
        );
    } catch (C) {
      Un(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: C },
        Dt()
      );
    } finally {
      H.p = u, i !== null && c.types !== null && (i.types = c.types), z.T = i;
    }
  }
  function Gh() {
  }
  function Rc(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = Gs(e).queue;
    js(
      e,
      n,
      t,
      M,
      l === null ? Gh : function() {
        return Xs(e), l(a);
      }
    );
  }
  function Gs(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: M,
      baseState: M,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ol,
        lastRenderedState: M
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
        lastRenderedReducer: ol,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Xs(e) {
    var t = Gs(e);
    t.next === null && (t = e.alternate.memoizedState), Un(
      e,
      t.next.queue,
      {},
      Dt()
    );
  }
  function Hc() {
    return it(Jn);
  }
  function Qs() {
    return Ve().memoizedState;
  }
  function Ls() {
    return Ve().memoizedState;
  }
  function Xh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Dt();
          e = Ol(l);
          var a = Cl(t, e, l);
          a !== null && (Et(a, t, l), xn(a, t, l)), t = { cache: oc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Qh(e, t, l) {
    var a = Dt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ku(e) ? Zs(t, l) : (l = Ii(e, t, l, a), l !== null && (Et(l, e, a), Ks(l, t, a)));
  }
  function Vs(e, t, l) {
    var a = Dt();
    Un(e, t, l, a);
  }
  function Un(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ku(e)) Zs(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var i = t.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, xt(c, i))
            return bu(e, t, n, 0), De === null && pu(), !1;
        } catch {
        }
      if (l = Ii(e, t, n, a), l !== null)
        return Et(l, e, a), Ks(l, t, a), !0;
    }
    return !1;
  }
  function wc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: hf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ku(e)) {
      if (t) throw Error(o(479));
    } else
      t = Ii(
        e,
        l,
        a,
        2
      ), t !== null && Et(t, e, 2);
  }
  function ku(e) {
    var t = e.alternate;
    return e === ie || t !== null && t === ie;
  }
  function Zs(e, t) {
    Ga = Du = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Ks(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Ff(e, l);
    }
  }
  var Dn = {
    readContext: it,
    use: wu,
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
  Dn.useEffectEvent = Ge;
  var Js = {
    readContext: it,
    use: wu,
    useCallback: function(e, t) {
      return mt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: it,
    useEffect: Us,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, qu(
        4194308,
        4,
        ws.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return qu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      qu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = mt();
      t = t === void 0 ? null : t;
      var a = e();
      if (sa) {
        Sl(!0);
        try {
          e();
        } finally {
          Sl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = mt();
      if (l !== void 0) {
        var n = l(t);
        if (sa) {
          Sl(!0);
          try {
            l(t);
          } finally {
            Sl(!1);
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
      var t = mt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Oc(e);
      var t = e.queue, l = Vs.bind(null, ie, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Uc,
    useDeferredValue: function(e, t) {
      var l = mt();
      return Dc(l, e, t);
    },
    useTransition: function() {
      var e = Oc(!1);
      return e = js.bind(
        null,
        ie,
        e.queue,
        !0,
        !1
      ), mt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = ie, n = mt();
      if (ye) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), De === null)
          throw Error(o(349));
        (me & 127) !== 0 || ys(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, Us(gs.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Qa(
        9,
        { destroy: void 0 },
        vs.bind(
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
      var e = mt(), t = De.identifierPrefix;
      if (ye) {
        var l = Ft, a = $t;
        l = (a & ~(1 << 32 - _t(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Ru++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Bh++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Hc,
    useFormState: xs,
    useActionState: xs,
    useOptimistic: function(e) {
      var t = mt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = wc.bind(
        null,
        ie,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: _c,
    useCacheRefresh: function() {
      return mt().memoizedState = Xh.bind(
        null,
        ie
      );
    },
    useEffectEvent: function(e) {
      var t = mt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((_e & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Bc = {
    readContext: it,
    use: wu,
    useCallback: qs,
    useContext: it,
    useEffect: Mc,
    useImperativeHandle: Bs,
    useInsertionEffect: Rs,
    useLayoutEffect: Hs,
    useMemo: Ys,
    useReducer: Bu,
    useRef: Ms,
    useState: function() {
      return Bu(ol);
    },
    useDebugValue: Uc,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return ks(
        l,
        Ce.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Bu(ol)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : Mn(e),
        t
      ];
    },
    useSyncExternalStore: hs,
    useId: Qs,
    useHostTransitionStatus: Hc,
    useFormState: Ns,
    useActionState: Ns,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Ss(l, Ce, e, t);
    },
    useMemoCache: _c,
    useCacheRefresh: Ls
  };
  Bc.useEffectEvent = Ds;
  var Ws = {
    readContext: it,
    use: wu,
    useCallback: qs,
    useContext: it,
    useEffect: Mc,
    useImperativeHandle: Bs,
    useInsertionEffect: Rs,
    useLayoutEffect: Hs,
    useMemo: Ys,
    useReducer: Nc,
    useRef: Ms,
    useState: function() {
      return Nc(ol);
    },
    useDebugValue: Uc,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return Ce === null ? Dc(l, e, t) : ks(
        l,
        Ce.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Nc(ol)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : Mn(e),
        t
      ];
    },
    useSyncExternalStore: hs,
    useId: Qs,
    useHostTransitionStatus: Hc,
    useFormState: Cs,
    useActionState: Cs,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Ce !== null ? Ss(l, Ce, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: _c,
    useCacheRefresh: Ls
  };
  Ws.useEffectEvent = Ds;
  function qc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : w({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Yc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Dt(), n = Ol(a);
      n.payload = t, l != null && (n.callback = l), t = Cl(e, n, a), t !== null && (Et(t, e, a), xn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Dt(), n = Ol(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Cl(e, n, a), t !== null && (Et(t, e, a), xn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Dt(), a = Ol(l);
      a.tag = 2, t != null && (a.callback = t), t = Cl(e, a, l), t !== null && (Et(t, e, l), xn(t, e, l));
    }
  };
  function $s(e, t, l, a, n, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, i) : t.prototype && t.prototype.isPureReactComponent ? !pn(l, a) || !pn(n, u) : !0;
  }
  function Fs(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Yc.enqueueReplaceState(t, t.state, null);
  }
  function ra(e, t) {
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
  function Is(e) {
    gu(e);
  }
  function Ps(e) {
    console.error(e);
  }
  function er(e) {
    gu(e);
  }
  function ju(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function tr(e, t, l) {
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
  function kc(e, t, l) {
    return l = Ol(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      ju(e, t);
    }, l;
  }
  function lr(e) {
    return e = Ol(e), e.tag = 3, e;
  }
  function ar(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        tr(t, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (e.callback = function() {
      tr(t, l, a), typeof n != "function" && (wl === null ? wl = /* @__PURE__ */ new Set([this]) : wl.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Lh(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && wa(
        t,
        l,
        n,
        !0
      ), l = Ot.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Qt === null ? Iu() : l.alternate === null && Xe === 0 && (Xe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Nu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), rf(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Nu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), rf(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return rf(e, a, n), Iu(), !1;
    }
    if (ye)
      return t = Ot.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== nc && (e = Error(o(422), { cause: a }), En(kt(e, l)))) : (a !== nc && (t = Error(o(423), {
        cause: a
      }), En(
        kt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = kt(a, l), n = kc(
        e.stateNode,
        a,
        n
      ), yc(e, n), Xe !== 4 && (Xe = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = kt(u, l), jn === null ? jn = [u] : jn.push(u), Xe !== 4 && (Xe = 2), t === null) return !0;
    a = kt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = kc(l.stateNode, a, e), yc(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (wl === null || !wl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = lr(n), ar(
              n,
              e,
              l,
              a
            ), yc(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var jc = Error(o(461)), We = !1;
  function ct(e, t, l, a) {
    t.child = e === null ? cs(t, null, l, a) : oa(
      t,
      e.child,
      l,
      a
    );
  }
  function nr(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return ua(t), a = Ec(
      e,
      t,
      l,
      i,
      u,
      n
    ), c = zc(), e !== null && !We ? (Tc(e, t, n), sl(e, t, n)) : (ye && c && lc(t), t.flags |= 1, ct(e, t, a, n), t.child);
  }
  function ur(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !Pi(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, ir(
        e,
        t,
        u,
        a,
        n
      )) : (e = Eu(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Jc(e, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : pn, l(i, a) && e.ref === t.ref)
        return sl(e, t, n);
    }
    return t.flags |= 1, e = nl(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ir(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (pn(u, a) && e.ref === t.ref)
        if (We = !1, t.pendingProps = a = u, Jc(e, n))
          (e.flags & 131072) !== 0 && (We = !0);
        else
          return t.lanes = e.lanes, sl(e, t, n);
    }
    return Gc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function cr(e, t, l, a) {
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
        return fr(
          e,
          t,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && _u(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? ss(t, u) : gc(), rs(t);
      else
        return a = t.lanes = 536870912, fr(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (_u(t, u.cachePool), ss(t, u), Ul(), t.memoizedState = null) : (e !== null && _u(t, null), gc(), Ul());
    return ct(e, t, n, l), t.child;
  }
  function Rn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function fr(e, t, l, a, n) {
    var u = rc();
    return u = u === null ? null : { parent: Ke._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && _u(t, null), gc(), rs(t), e !== null && wa(e, t, a, !0), t.childLanes = n, null;
  }
  function Gu(e, t) {
    return t = Qu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function or(e, t, l) {
    return oa(t, e.child, null, l), e = Gu(t, t.pendingProps), e.flags |= 2, Ct(t), t.memoizedState = null, e;
  }
  function Vh(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ye) {
        if (a.mode === "hidden")
          return e = Gu(t, a), t.lanes = 536870912, Rn(null, e);
        if (bc(t), (e = He) ? (e = Ed(
          e,
          Xt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Tl !== null ? { id: $t, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Zo(e), l.return = t, t.child = l, ut = t, He = null)) : e = null, e === null) throw _l(t);
        return t.lanes = 536870912, null;
      }
      return Gu(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (bc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = or(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (We || wa(e, t, l, !1), n = (l & e.childLanes) !== 0, We || n) {
        if (a = De, a !== null && (i = If(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, ta(e, i), Et(a, e, i), jc;
        Iu(), t = or(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, He = Lt(i.nextSibling), ut = t, ye = !0, Al = null, Xt = !1, e !== null && Wo(t, e), t = Gu(t, a), t.flags |= 4096;
      return t;
    }
    return e = nl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Xu(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Gc(e, t, l, a, n) {
    return ua(t), l = Ec(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = zc(), e !== null && !We ? (Tc(e, t, n), sl(e, t, n)) : (ye && a && lc(t), t.flags |= 1, ct(e, t, l, n), t.child);
  }
  function sr(e, t, l, a, n, u) {
    return ua(t), t.updateQueue = null, l = ms(
      t,
      a,
      l,
      n
    ), ds(e), a = zc(), e !== null && !We ? (Tc(e, t, u), sl(e, t, u)) : (ye && a && lc(t), t.flags |= 1, ct(e, t, l, u), t.child);
  }
  function rr(e, t, l, a, n) {
    if (ua(t), t.stateNode === null) {
      var u = Ua, i = l.contextType;
      typeof i == "object" && i !== null && (u = it(i)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Yc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, mc(t), i = l.contextType, u.context = typeof i == "object" && i !== null ? it(i) : Ua, u.state = t.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (qc(
        t,
        l,
        i,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Yc.enqueueReplaceState(u, u.state, null), On(t, a, u, n), Nn(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, r = ra(l, c);
      u.props = r;
      var b = u.context, x = l.contextType;
      i = Ua, typeof x == "object" && x !== null && (i = it(x));
      var C = l.getDerivedStateFromProps;
      x = typeof C == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, x || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || b !== i) && Fs(
        t,
        u,
        a,
        i
      ), Nl = !1;
      var S = t.memoizedState;
      u.state = S, On(t, a, u, n), Nn(), b = t.memoizedState, c || S !== b || Nl ? (typeof C == "function" && (qc(
        t,
        l,
        C,
        a
      ), b = t.memoizedState), (r = Nl || $s(
        t,
        l,
        r,
        a,
        S,
        b,
        i
      )) ? (x || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = b), u.props = a, u.state = b, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, hc(e, t), i = t.memoizedProps, x = ra(l, i), u.props = x, C = t.pendingProps, S = u.context, b = l.contextType, r = Ua, typeof b == "object" && b !== null && (r = it(b)), c = l.getDerivedStateFromProps, (b = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== C || S !== r) && Fs(
        t,
        u,
        a,
        r
      ), Nl = !1, S = t.memoizedState, u.state = S, On(t, a, u, n), Nn();
      var T = t.memoizedState;
      i !== C || S !== T || Nl || e !== null && e.dependencies !== null && Tu(e.dependencies) ? (typeof c == "function" && (qc(
        t,
        l,
        c,
        a
      ), T = t.memoizedState), (x = Nl || $s(
        t,
        l,
        x,
        a,
        S,
        T,
        r
      ) || e !== null && e.dependencies !== null && Tu(e.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        r
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = T), u.props = a, u.state = T, u.context = r, a = x) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Xu(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = oa(
      t,
      e.child,
      null,
      n
    ), t.child = oa(
      t,
      null,
      l,
      n
    )) : ct(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = sl(
      e,
      t,
      n
    ), e;
  }
  function dr(e, t, l, a) {
    return aa(), t.flags |= 256, ct(e, t, l, a), t.child;
  }
  var Xc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Qc(e) {
    return { baseLanes: e, cachePool: ts() };
  }
  function Lc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Ut), e;
  }
  function mr(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? !1 : (Le.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ye) {
        if (n ? Ml(t) : Ul(), (e = He) ? (e = Ed(
          e,
          Xt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Tl !== null ? { id: $t, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Zo(e), l.return = t, t.child = l, ut = t, He = null)) : e = null, e === null) throw _l(t);
        return Nf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (Ul(), n = t.mode, c = Qu(
        { mode: "hidden", children: c },
        n
      ), a = la(
        a,
        n,
        l,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Qc(l), a.childLanes = Lc(
        e,
        i,
        l
      ), t.memoizedState = Xc, Rn(null, a)) : (Ml(t), Vc(t, c));
    }
    var r = e.memoizedState;
    if (r !== null && (c = r.dehydrated, c !== null)) {
      if (u)
        t.flags & 256 ? (Ml(t), t.flags &= -257, t = Zc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (Ul(), t.child = e.child, t.flags |= 128, t = null) : (Ul(), c = a.fallback, n = t.mode, a = Qu(
          { mode: "visible", children: a.children },
          n
        ), c = la(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = t, c.return = t, a.sibling = c, t.child = a, oa(
          t,
          e.child,
          null,
          l
        ), a = t.child, a.memoizedState = Qc(l), a.childLanes = Lc(
          e,
          i,
          l
        ), t.memoizedState = Xc, t = Rn(null, a));
      else if (Ml(t), Nf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var b = i.dgst;
        i = b, a = Error(o(419)), a.stack = "", a.digest = i, En({ value: a, source: null, stack: null }), t = Zc(
          e,
          t,
          l
        );
      } else if (We || wa(e, t, l, !1), i = (l & e.childLanes) !== 0, We || i) {
        if (i = De, i !== null && (a = If(i, l), a !== 0 && a !== r.retryLane))
          throw r.retryLane = a, ta(e, a), Et(i, e, a), jc;
        xf(c) || Iu(), t = Zc(
          e,
          t,
          l
        );
      } else
        xf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = r.treeContext, He = Lt(
          c.nextSibling
        ), ut = t, ye = !0, Al = null, Xt = !1, e !== null && Wo(t, e), t = Vc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (Ul(), c = a.fallback, n = t.mode, r = e.child, b = r.sibling, a = nl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 65011712, b !== null ? c = nl(
      b,
      c
    ) : (c = la(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = t, a.return = t, a.sibling = c, t.child = a, Rn(null, a), a = t.child, c = e.child.memoizedState, c === null ? c = Qc(l) : (n = c.cachePool, n !== null ? (r = Ke._currentValue, n = n.parent !== r ? { parent: r, pool: r } : n) : n = ts(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = Lc(
      e,
      i,
      l
    ), t.memoizedState = Xc, Rn(e.child, a)) : (Ml(t), l = e.child, e = l.sibling, l = nl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Vc(e, t) {
    return t = Qu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Qu(e, t) {
    return e = Nt(22, e, null, t), e.lanes = 0, e;
  }
  function Zc(e, t, l) {
    return oa(t, e.child, null, l), e = Vc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function hr(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), cc(e.return, t, l);
  }
  function Kc(e, t, l, a, n, u) {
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
  function yr(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = Le.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, D(Le, i), ct(e, t, a, l), a = ye ? Sn : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && hr(e, l, t);
        else if (e.tag === 19)
          hr(e, l, t);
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
          e = l.alternate, e !== null && Uu(e) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Kc(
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
          if (e = n.alternate, e !== null && Uu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Kc(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Kc(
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
  function sl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Hl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (wa(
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
      for (e = t.child, l = nl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = nl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Tu(e)));
  }
  function Zh(e, t, l) {
    switch (t.tag) {
      case 3:
        je(t, t.stateNode.containerInfo), xl(t, Ke, e.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        lt(t);
        break;
      case 4:
        je(t, t.stateNode.containerInfo);
        break;
      case 10:
        xl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, bc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (Ml(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? mr(e, t, l) : (Ml(t), e = sl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        Ml(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (a = (l & t.childLanes) !== 0, a || (wa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return yr(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), D(Le, Le.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, cr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        xl(t, Ke, e.memoizedState.cache);
    }
    return sl(e, t, l);
  }
  function vr(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        We = !0;
      else {
        if (!Jc(e, l) && (t.flags & 128) === 0)
          return We = !1, Zh(
            e,
            t,
            l
          );
        We = (e.flags & 131072) !== 0;
      }
    else
      We = !1, ye && (t.flags & 1048576) !== 0 && Jo(t, Sn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ca(t.elementType), t.type = e, typeof e == "function")
            Pi(e) ? (a = ra(e, a), t.tag = 1, t = rr(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Gc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === Ae) {
                t.tag = 11, t = nr(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === le) {
                t.tag = 14, t = ur(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              }
            }
            throw t = Pe(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Gc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = ra(
          a,
          t.pendingProps
        ), rr(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (je(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, hc(e, t), On(t, a, null, l);
          var i = t.memoizedState;
          if (a = i.cache, xl(t, Ke, a), a !== u.cache && fc(
            t,
            [Ke],
            l,
            !0
          ), Nn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = dr(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = kt(
                Error(o(424)),
                t
              ), En(n), t = dr(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, He = Lt(e.firstChild), ut = t, ye = !0, Al = null, Xt = !0, l = cs(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (aa(), a === n) {
              t = sl(
                e,
                t,
                l
              );
              break e;
            }
            ct(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Xu(e, t), e === null ? (l = Nd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ye || (l = t.type, e = t.pendingProps, a = ui(
          ae.current
        ).createElement(l), a[nt] = t, a[yt] = e, ft(a, l, e), et(a), t.stateNode = a) : t.memoizedState = Nd(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return lt(t), e === null && ye && (a = t.stateNode = Ad(
          t.type,
          t.pendingProps,
          ae.current
        ), ut = t, Xt = !0, n = He, kl(t.type) ? (Of = n, He = Lt(a.firstChild)) : He = n), ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), Xu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ye && ((n = a = He) && (a = zy(
          a,
          t.type,
          t.pendingProps,
          Xt
        ), a !== null ? (t.stateNode = a, ut = t, He = Lt(a.firstChild), Xt = !1, n = !0) : n = !1), n || _l(t)), lt(t), n = t.type, u = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = u.children, Tf(n, u) ? a = null : i !== null && Tf(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = Ec(
          e,
          t,
          qh,
          null,
          null,
          l
        ), Jn._currentValue = n), Xu(e, t), ct(e, t, a, l), t.child;
      case 6:
        return e === null && ye && ((e = l = He) && (l = Ty(
          l,
          t.pendingProps,
          Xt
        ), l !== null ? (t.stateNode = l, ut = t, He = null, e = !0) : e = !1), e || _l(t)), null;
      case 13:
        return mr(e, t, l);
      case 4:
        return je(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = oa(
          t,
          null,
          a,
          l
        ) : ct(e, t, a, l), t.child;
      case 11:
        return nr(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return ct(
          e,
          t,
          t.pendingProps,
          l
        ), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return a = t.pendingProps, xl(t, t.type, a.value), ct(e, t, a.children, l), t.child;
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ua(t), n = it(n), a = a(n), t.flags |= 1, ct(e, t, a, l), t.child;
      case 14:
        return ur(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return ir(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return yr(e, t, l);
      case 31:
        return Vh(e, t, l);
      case 22:
        return cr(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return ua(t), a = it(Ke), e === null ? (n = rc(), n === null && (n = De, u = oc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, mc(t), xl(t, Ke, n)) : ((e.lanes & l) !== 0 && (hc(e, t), On(t, null, null, l), Nn()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), xl(t, Ke, a)) : (a = u.cache, xl(t, Ke, a), a !== n.cache && fc(
          t,
          [Ke],
          l,
          !0
        ))), ct(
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
  function rl(e) {
    e.flags |= 4;
  }
  function Wc(e, t, l, a, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Qr()) e.flags |= 8192;
        else
          throw fa = Nu, dc;
    } else e.flags &= -16777217;
  }
  function gr(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Dd(t))
      if (Qr()) e.flags |= 8192;
      else
        throw fa = Nu, dc;
  }
  function Lu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Wf() : 536870912, e.lanes |= t, Ka |= t);
  }
  function Hn(e, t) {
    if (!ye)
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
  function we(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Kh(e, t, l) {
    var a = t.pendingProps;
    switch (ac(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return we(t), null;
      case 1:
        return we(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), cl(Ke), xe(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Ha(t) ? rl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, uc())), we(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (rl(t), u !== null ? (we(t), gr(t, u)) : (we(t), Wc(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (rl(t), we(t), gr(t, u)) : (we(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && rl(t), we(t), Wc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Se(t), l = ae.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return we(t), null;
          }
          e = q.current, Ha(t) ? $o(t) : (e = Ad(n, a, l), t.stateNode = e, rl(t));
        }
        return we(t), null;
      case 5:
        if (Se(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return we(t), null;
          }
          if (u = q.current, Ha(t))
            $o(t);
          else {
            var i = ui(
              ae.current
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
            u[nt] = t, u[yt] = a;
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
            e: switch (ft(u, n, a), n) {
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
            a && rl(t);
          }
        }
        return we(t), Wc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && rl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ae.current, Ha(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = ut, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[nt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || md(e.nodeValue, l)), e || _l(t, !0);
          } else
            e = ui(e).createTextNode(
              a
            ), e[nt] = t, t.stateNode = e;
        }
        return we(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ha(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[nt] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            we(t), e = !1;
          } else
            l = uc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ct(t), t) : (Ct(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return we(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Ha(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[nt] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            we(t), n = !1;
          } else
            n = uc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Ct(t), t) : (Ct(t), null);
        }
        return Ct(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Lu(t, t.updateQueue), we(t), null);
      case 4:
        return xe(), e === null && pf(t.stateNode.containerInfo), we(t), null;
      case 10:
        return cl(t.type), we(t), null;
      case 19:
        if (N(Le), a = t.memoizedState, a === null) return we(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Hn(a, !1);
          else {
            if (Xe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Uu(e), u !== null) {
                  for (t.flags |= 128, Hn(a, !1), e = u.updateQueue, t.updateQueue = e, Lu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Vo(l, e), l = l.sibling;
                  return D(
                    Le,
                    Le.current & 1 | 2
                  ), ye && ul(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Qe() > Wu && (t.flags |= 128, n = !0, Hn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Uu(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Lu(t, e), Hn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !ye)
                return we(t), null;
            } else
              2 * Qe() - a.renderingStartTime > Wu && l !== 536870912 && (t.flags |= 128, n = !0, Hn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Qe(), e.sibling = null, l = Le.current, D(
          Le,
          n ? l & 1 | 2 : l & 1
        ), ye && ul(t, a.treeForkCount), e) : (we(t), null);
      case 22:
      case 23:
        return Ct(t), pc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (we(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : we(t), l = t.updateQueue, l !== null && Lu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && N(ia), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), cl(Ke), we(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Jh(e, t) {
    switch (ac(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return cl(Ke), xe(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Se(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ct(t), t.alternate === null)
            throw Error(o(340));
          aa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ct(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          aa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return N(Le), null;
      case 4:
        return xe(), null;
      case 10:
        return cl(t.type), null;
      case 22:
      case 23:
        return Ct(t), pc(), e !== null && N(ia), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return cl(Ke), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function pr(e, t) {
    switch (ac(t), t.tag) {
      case 3:
        cl(Ke), xe();
        break;
      case 26:
      case 27:
      case 5:
        Se(t);
        break;
      case 4:
        xe();
        break;
      case 31:
        t.memoizedState !== null && Ct(t);
        break;
      case 13:
        Ct(t);
        break;
      case 19:
        N(Le);
        break;
      case 10:
        cl(t.type);
        break;
      case 22:
      case 23:
        Ct(t), pc(), e !== null && N(ia);
        break;
      case 24:
        cl(Ke);
    }
  }
  function wn(e, t) {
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
  function Dl(e, t, l) {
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
              var r = l, b = c;
              try {
                b();
              } catch (x) {
                Oe(
                  n,
                  r,
                  x
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (x) {
      Oe(t, t.return, x);
    }
  }
  function br(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        os(t, l);
      } catch (a) {
        Oe(e, e.return, a);
      }
    }
  }
  function Sr(e, t, l) {
    l.props = ra(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  function Bn(e, t) {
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
  function It(e, t) {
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
  function Er(e) {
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
  function $c(e, t, l) {
    try {
      var a = e.stateNode;
      vy(a, e.type, l, t), a[yt] = t;
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function zr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && kl(e.type) || e.tag === 4;
  }
  function Fc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || zr(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && kl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ic(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = ll));
    else if (a !== 4 && (a === 27 && kl(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (Ic(e, t, l), e = e.sibling; e !== null; )
        Ic(e, t, l), e = e.sibling;
  }
  function Vu(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (a !== 4 && (a === 27 && kl(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (Vu(e, t, l), e = e.sibling; e !== null; )
        Vu(e, t, l), e = e.sibling;
  }
  function Tr(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ft(t, a, l), t[nt] = e, t[yt] = l;
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  var dl = !1, $e = !1, Pc = !1, Ar = typeof WeakSet == "function" ? WeakSet : Set, tt = null;
  function Wh(e, t) {
    if (e = e.containerInfo, Ef = di, e = Bo(e), Zi(e)) {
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
            var i = 0, c = -1, r = -1, b = 0, x = 0, C = e, S = null;
            t: for (; ; ) {
              for (var T; C !== l || n !== 0 && C.nodeType !== 3 || (c = i + n), C !== u || a !== 0 && C.nodeType !== 3 || (r = i + a), C.nodeType === 3 && (i += C.nodeValue.length), (T = C.firstChild) !== null; )
                S = C, C = T;
              for (; ; ) {
                if (C === e) break t;
                if (S === l && ++b === n && (c = i), S === u && ++x === a && (r = i), (T = C.nextSibling) !== null) break;
                C = S, S = C.parentNode;
              }
              C = T;
            }
            l = c === -1 || r === -1 ? null : { start: c, end: r };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (zf = { focusedElem: e, selectionRange: l }, di = !1, tt = t; tt !== null; )
      if (t = tt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, tt = e;
      else
        for (; tt !== null; ) {
          switch (t = tt, u = t.alternate, e = t.flags, t.tag) {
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
                  var L = ra(
                    l.type,
                    n
                  );
                  e = a.getSnapshotBeforeUpdate(
                    L,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ne) {
                  Oe(
                    l,
                    l.return,
                    ne
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9)
                  _f(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      _f(e);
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
            e.return = t.return, tt = e;
            break;
          }
          tt = t.return;
        }
  }
  function _r(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        hl(e, l), a & 4 && wn(5, l);
        break;
      case 1:
        if (hl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (i) {
              Oe(l, l.return, i);
            }
          else {
            var n = ra(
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
        a & 64 && br(l), a & 512 && Bn(l, l.return);
        break;
      case 3:
        if (hl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            os(e, t);
          } catch (i) {
            Oe(l, l.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Tr(l);
      case 26:
      case 5:
        hl(e, l), t === null && a & 4 && Er(l), a & 512 && Bn(l, l.return);
        break;
      case 12:
        hl(e, l);
        break;
      case 31:
        hl(e, l), a & 4 && Or(e, l);
        break;
      case 13:
        hl(e, l), a & 4 && Cr(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = ny.bind(
          null,
          l
        ), Ay(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || dl, !a) {
          t = t !== null && t.memoizedState !== null || $e, n = dl;
          var u = $e;
          dl = a, ($e = t) && !u ? yl(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : hl(e, l), dl = n, $e = u;
        }
        break;
      case 30:
        break;
      default:
        hl(e, l);
    }
  }
  function xr(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, xr(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ci(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var qe = null, gt = !1;
  function ml(e, t, l) {
    for (l = l.child; l !== null; )
      Nr(e, t, l), l = l.sibling;
  }
  function Nr(e, t, l) {
    if (At && typeof At.onCommitFiberUnmount == "function")
      try {
        At.onCommitFiberUnmount(un, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        $e || It(l, t), ml(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        $e || It(l, t);
        var a = qe, n = gt;
        kl(l.type) && (qe = l.stateNode, gt = !1), ml(
          e,
          t,
          l
        ), Vn(l.stateNode), qe = a, gt = n;
        break;
      case 5:
        $e || It(l, t);
      case 6:
        if (a = qe, n = gt, qe = null, ml(
          e,
          t,
          l
        ), qe = a, gt = n, qe !== null)
          if (gt)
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
        qe !== null && (gt ? (e = qe, bd(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), tn(e)) : bd(qe, l.stateNode));
        break;
      case 4:
        a = qe, n = gt, qe = l.stateNode.containerInfo, gt = !0, ml(
          e,
          t,
          l
        ), qe = a, gt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Dl(2, l, t), $e || Dl(4, l, t), ml(
          e,
          t,
          l
        );
        break;
      case 1:
        $e || (It(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Sr(
          l,
          t,
          a
        )), ml(
          e,
          t,
          l
        );
        break;
      case 21:
        ml(
          e,
          t,
          l
        );
        break;
      case 22:
        $e = (a = $e) || l.memoizedState !== null, ml(
          e,
          t,
          l
        ), $e = a;
        break;
      default:
        ml(
          e,
          t,
          l
        );
    }
  }
  function Or(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        tn(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
    }
  }
  function Cr(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        tn(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
  }
  function $h(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Ar()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Ar()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Zu(e, t) {
    var l = $h(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = uy.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function pt(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = e, i = t, c = i;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (kl(c.type)) {
                qe = c.stateNode, gt = !1;
                break e;
              }
              break;
            case 5:
              qe = c.stateNode, gt = !1;
              break e;
            case 3:
            case 4:
              qe = c.stateNode.containerInfo, gt = !0;
              break e;
          }
          c = c.return;
        }
        if (qe === null) throw Error(o(160));
        Nr(u, i, n), qe = null, gt = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Mr(t, e), t = t.sibling;
  }
  var Kt = null;
  function Mr(e, t) {
    var l = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        pt(t, e), bt(e), a & 4 && (Dl(3, e, e.return), wn(3, e), Dl(5, e, e.return));
        break;
      case 1:
        pt(t, e), bt(e), a & 512 && ($e || l === null || It(l, l.return)), a & 64 && dl && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = Kt;
        if (pt(t, e), bt(e), a & 512 && ($e || l === null || It(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, l = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[on] || u[nt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), ft(u, a, l), u[nt] = e, et(u), a = u;
                      break e;
                    case "link":
                      var i = Md(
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
                      u = n.createElement(a), ft(u, a, l), n.head.appendChild(u);
                      break;
                    case "meta":
                      if (i = Md(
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
                      u = n.createElement(a), ft(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  u[nt] = e, et(u), a = u;
                }
                e.stateNode = a;
              } else
                Ud(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Cd(
                n,
                a,
                e.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? Ud(
              n,
              e.type,
              e.stateNode
            ) : Cd(
              n,
              a,
              e.memoizedProps
            )) : a === null && e.stateNode !== null && $c(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        pt(t, e), bt(e), a & 512 && ($e || l === null || It(l, l.return)), l !== null && a & 4 && $c(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (pt(t, e), bt(e), a & 512 && ($e || l === null || It(l, l.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Aa(n, "");
          } catch (L) {
            Oe(e, e.return, L);
          }
        }
        a & 4 && e.stateNode != null && (n = e.memoizedProps, $c(
          e,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Pc = !0);
        break;
      case 6:
        if (pt(t, e), bt(e), a & 4) {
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
        if (fi = null, n = Kt, Kt = ii(t.containerInfo), pt(t, e), Kt = n, bt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            tn(t.containerInfo);
          } catch (L) {
            Oe(e, e.return, L);
          }
        Pc && (Pc = !1, Ur(e));
        break;
      case 4:
        a = Kt, Kt = ii(
          e.stateNode.containerInfo
        ), pt(t, e), bt(e), Kt = a;
        break;
      case 12:
        pt(t, e), bt(e);
        break;
      case 31:
        pt(t, e), bt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Zu(e, a)));
        break;
      case 13:
        pt(t, e), bt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Ju = Qe()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Zu(e, a)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var r = l !== null && l.memoizedState !== null, b = dl, x = $e;
        if (dl = b || n, $e = x || r, pt(t, e), $e = x, dl = b, bt(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (l === null || r || dl || $e || da(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                r = l = t;
                try {
                  if (u = r.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = r.stateNode;
                    var C = r.memoizedProps.style, S = C != null && C.hasOwnProperty("display") ? C.display : null;
                    c.style.display = S == null || typeof S == "boolean" ? "" : ("" + S).trim();
                  }
                } catch (L) {
                  Oe(r, r.return, L);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                r = t;
                try {
                  r.stateNode.nodeValue = n ? "" : r.memoizedProps;
                } catch (L) {
                  Oe(r, r.return, L);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                r = t;
                try {
                  var T = r.stateNode;
                  n ? Sd(T, !0) : Sd(r.stateNode, !1);
                } catch (L) {
                  Oe(r, r.return, L);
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
        a & 4 && (a = e.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Zu(e, l))));
        break;
      case 19:
        pt(t, e), bt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Zu(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        pt(t, e), bt(e);
    }
  }
  function bt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (zr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = Fc(e);
            Vu(e, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (Aa(i, ""), l.flags &= -33);
            var c = Fc(e);
            Vu(e, c, i);
            break;
          case 3:
          case 4:
            var r = l.stateNode.containerInfo, b = Fc(e);
            Ic(
              e,
              b,
              r
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (x) {
        Oe(e, e.return, x);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ur(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ur(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function hl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _r(e, t.alternate, t), t = t.sibling;
  }
  function da(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Dl(4, t, t.return), da(t);
          break;
        case 1:
          It(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && Sr(
            t,
            t.return,
            l
          ), da(t);
          break;
        case 27:
          Vn(t.stateNode);
        case 26:
        case 5:
          It(t, t.return), da(t);
          break;
        case 22:
          t.memoizedState === null && da(t);
          break;
        case 30:
          da(t);
          break;
        default:
          da(t);
      }
      e = e.sibling;
    }
  }
  function yl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          yl(
            n,
            u,
            l
          ), wn(4, u);
          break;
        case 1:
          if (yl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (b) {
              Oe(a, a.return, b);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var r = n.shared.hiddenCallbacks;
              if (r !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < r.length; n++)
                  fs(r[n], c);
            } catch (b) {
              Oe(a, a.return, b);
            }
          }
          l && i & 64 && br(u), Bn(u, u.return);
          break;
        case 27:
          Tr(u);
        case 26:
        case 5:
          yl(
            n,
            u,
            l
          ), l && a === null && i & 4 && Er(u), Bn(u, u.return);
          break;
        case 12:
          yl(
            n,
            u,
            l
          );
          break;
        case 31:
          yl(
            n,
            u,
            l
          ), l && i & 4 && Or(n, u);
          break;
        case 13:
          yl(
            n,
            u,
            l
          ), l && i & 4 && Cr(n, u);
          break;
        case 22:
          u.memoizedState === null && yl(
            n,
            u,
            l
          ), Bn(u, u.return);
          break;
        case 30:
          break;
        default:
          yl(
            n,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function ef(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && zn(l));
  }
  function tf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && zn(e));
  }
  function Jt(e, t, l, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Dr(
          e,
          t,
          l,
          a
        ), t = t.sibling;
  }
  function Dr(e, t, l, a) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Jt(
          e,
          t,
          l,
          a
        ), n & 2048 && wn(9, t);
        break;
      case 1:
        Jt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Jt(
          e,
          t,
          l,
          a
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && zn(e)));
        break;
      case 12:
        if (n & 2048) {
          Jt(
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
          } catch (r) {
            Oe(t, t.return, r);
          }
        } else
          Jt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Jt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Jt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, i = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Jt(
          e,
          t,
          l,
          a
        ) : qn(e, t) : u._visibility & 2 ? Jt(
          e,
          t,
          l,
          a
        ) : (u._visibility |= 2, La(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && ef(i, t);
        break;
      case 24:
        Jt(
          e,
          t,
          l,
          a
        ), n & 2048 && tf(t.alternate, t);
        break;
      default:
        Jt(
          e,
          t,
          l,
          a
        );
    }
  }
  function La(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, i = t, c = l, r = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          La(
            u,
            i,
            c,
            r,
            n
          ), wn(8, i);
          break;
        case 23:
          break;
        case 22:
          var x = i.stateNode;
          i.memoizedState !== null ? x._visibility & 2 ? La(
            u,
            i,
            c,
            r,
            n
          ) : qn(
            u,
            i
          ) : (x._visibility |= 2, La(
            u,
            i,
            c,
            r,
            n
          )), n && b & 2048 && ef(
            i.alternate,
            i
          );
          break;
        case 24:
          La(
            u,
            i,
            c,
            r,
            n
          ), n && b & 2048 && tf(i.alternate, i);
          break;
        default:
          La(
            u,
            i,
            c,
            r,
            n
          );
      }
      t = t.sibling;
    }
  }
  function qn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            qn(l, a), n & 2048 && ef(
              a.alternate,
              a
            );
            break;
          case 24:
            qn(l, a), n & 2048 && tf(a.alternate, a);
            break;
          default:
            qn(l, a);
        }
        t = t.sibling;
      }
  }
  var Yn = 8192;
  function Va(e, t, l) {
    if (e.subtreeFlags & Yn)
      for (e = e.child; e !== null; )
        Rr(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function Rr(e, t, l) {
    switch (e.tag) {
      case 26:
        Va(
          e,
          t,
          l
        ), e.flags & Yn && e.memoizedState !== null && By(
          l,
          Kt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Va(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var a = Kt;
        Kt = ii(e.stateNode.containerInfo), Va(
          e,
          t,
          l
        ), Kt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Yn, Yn = 16777216, Va(
          e,
          t,
          l
        ), Yn = a) : Va(
          e,
          t,
          l
        ));
        break;
      default:
        Va(
          e,
          t,
          l
        );
    }
  }
  function Hr(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function kn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          tt = a, Br(
            a,
            e
          );
        }
      Hr(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        wr(e), e = e.sibling;
  }
  function wr(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        kn(e), e.flags & 2048 && Dl(9, e, e.return);
        break;
      case 3:
        kn(e);
        break;
      case 12:
        kn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ku(e)) : kn(e);
        break;
      default:
        kn(e);
    }
  }
  function Ku(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          tt = a, Br(
            a,
            e
          );
        }
      Hr(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Dl(8, t, t.return), Ku(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Ku(t));
          break;
        default:
          Ku(t);
      }
      e = e.sibling;
    }
  }
  function Br(e, t) {
    for (; tt !== null; ) {
      var l = tt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Dl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          zn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, tt = a;
      else
        e: for (l = e; tt !== null; ) {
          a = tt;
          var n = a.sibling, u = a.return;
          if (xr(a), a === l) {
            tt = null;
            break e;
          }
          if (n !== null) {
            n.return = u, tt = n;
            break e;
          }
          tt = u;
        }
    }
  }
  var Fh = {
    getCacheForType: function(e) {
      var t = it(Ke), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return it(Ke).controller.signal;
    }
  }, Ih = typeof WeakMap == "function" ? WeakMap : Map, _e = 0, De = null, re = null, me = 0, Ne = 0, Mt = null, Rl = !1, Za = !1, lf = !1, vl = 0, Xe = 0, Hl = 0, ma = 0, af = 0, Ut = 0, Ka = 0, jn = null, St = null, nf = !1, Ju = 0, qr = 0, Wu = 1 / 0, $u = null, wl = null, Fe = 0, Bl = null, Ja = null, gl = 0, uf = 0, cf = null, Yr = null, Gn = 0, ff = null;
  function Dt() {
    return (_e & 2) !== 0 && me !== 0 ? me & -me : z.T !== null ? hf() : Pf();
  }
  function kr() {
    if (Ut === 0)
      if ((me & 536870912) === 0 || ye) {
        var e = nu;
        nu <<= 1, (nu & 3932160) === 0 && (nu = 262144), Ut = e;
      } else Ut = 536870912;
    return e = Ot.current, e !== null && (e.flags |= 32), Ut;
  }
  function Et(e, t, l) {
    (e === De && (Ne === 2 || Ne === 9) || e.cancelPendingCommit !== null) && (Wa(e, 0), ql(
      e,
      me,
      Ut,
      !1
    )), fn(e, l), ((_e & 2) === 0 || e !== De) && (e === De && ((_e & 2) === 0 && (ma |= l), Xe === 4 && ql(
      e,
      me,
      Ut,
      !1
    )), Pt(e));
  }
  function jr(e, t, l) {
    if ((_e & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || cn(e, t), n = a ? ty(e, t) : sf(e, t, !0), u = a;
    do {
      if (n === 0) {
        Za && !a && ql(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !Ph(l)) {
          n = sf(e, t, !1), u = !1;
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
              n = jn;
              var r = c.current.memoizedState.isDehydrated;
              if (r && (Wa(c, i).flags |= 256), i = sf(
                c,
                i,
                !1
              ), i !== 2) {
                if (lf && !r) {
                  c.errorRecoveryDisabledLanes |= u, ma |= u, n = 4;
                  break e;
                }
                u = St, St = n, u !== null && (St === null ? St = u : St.push.apply(
                  St,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Wa(e, 0), ql(e, t, 0, !0);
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
              ql(
                a,
                t,
                Ut,
                !Rl
              );
              break e;
            case 2:
              St = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Ju + 300 - Qe(), 10 < n)) {
            if (ql(
              a,
              t,
              Ut,
              !Rl
            ), iu(a, 0, !0) !== 0) break e;
            gl = t, a.timeoutHandle = gd(
              Gr.bind(
                null,
                a,
                l,
                St,
                $u,
                nf,
                t,
                Ut,
                ma,
                Ka,
                Rl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Gr(
            a,
            l,
            St,
            $u,
            nf,
            t,
            Ut,
            ma,
            Ka,
            Rl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pt(e);
  }
  function Gr(e, t, l, a, n, u, i, c, r, b, x, C, S, T) {
    if (e.timeoutHandle = -1, C = t.subtreeFlags, C & 8192 || (C & 16785408) === 16785408) {
      C = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: ll
      }, Rr(
        t,
        u,
        C
      );
      var L = (u & 62914560) === u ? Ju - Qe() : (u & 4194048) === u ? qr - Qe() : 0;
      if (L = qy(
        C,
        L
      ), L !== null) {
        gl = u, e.cancelPendingCommit = L(
          Wr.bind(
            null,
            e,
            t,
            u,
            l,
            a,
            n,
            i,
            c,
            r,
            x,
            C,
            null,
            S,
            T
          )
        ), ql(e, u, i, !b);
        return;
      }
    }
    Wr(
      e,
      t,
      u,
      l,
      a,
      n,
      i,
      c,
      r
    );
  }
  function Ph(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!xt(u(), n)) return !1;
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
  function ql(e, t, l, a) {
    t &= ~af, t &= ~ma, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - _t(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && $f(e, l, t);
  }
  function Fu() {
    return (_e & 6) === 0 ? (Xn(0), !1) : !0;
  }
  function of() {
    if (re !== null) {
      if (Ne === 0)
        var e = re.return;
      else
        e = re, il = na = null, Ac(e), ka = null, An = 0, e = re;
      for (; e !== null; )
        pr(e.alternate, e), e = e.return;
      re = null;
    }
  }
  function Wa(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, by(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), gl = 0, of(), De = e, re = l = nl(e.current, null), me = t, Ne = 0, Mt = null, Rl = !1, Za = cn(e, t), lf = !1, Ka = Ut = af = ma = Hl = Xe = 0, St = jn = null, nf = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - _t(a), u = 1 << n;
        t |= e[n], a &= ~u;
      }
    return vl = t, pu(), l;
  }
  function Xr(e, t) {
    ie = null, z.H = Dn, t === Ya || t === xu ? (t = ns(), Ne = 3) : t === dc ? (t = ns(), Ne = 4) : Ne = t === jc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Mt = t, re === null && (Xe = 1, ju(
      e,
      kt(t, e.current)
    ));
  }
  function Qr() {
    var e = Ot.current;
    return e === null ? !0 : (me & 4194048) === me ? Qt === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === Qt : !1;
  }
  function Lr() {
    var e = z.H;
    return z.H = Dn, e === null ? Dn : e;
  }
  function Vr() {
    var e = z.A;
    return z.A = Fh, e;
  }
  function Iu() {
    Xe = 4, Rl || (me & 4194048) !== me && Ot.current !== null || (Za = !0), (Hl & 134217727) === 0 && (ma & 134217727) === 0 || De === null || ql(
      De,
      me,
      Ut,
      !1
    );
  }
  function sf(e, t, l) {
    var a = _e;
    _e |= 2;
    var n = Lr(), u = Vr();
    (De !== e || me !== t) && ($u = null, Wa(e, t)), t = !1;
    var i = Xe;
    e: do
      try {
        if (Ne !== 0 && re !== null) {
          var c = re, r = Mt;
          switch (Ne) {
            case 8:
              of(), i = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ot.current === null && (t = !0);
              var b = Ne;
              if (Ne = 0, Mt = null, $a(e, c, r, b), l && Za) {
                i = 0;
                break e;
              }
              break;
            default:
              b = Ne, Ne = 0, Mt = null, $a(e, c, r, b);
          }
        }
        ey(), i = Xe;
        break;
      } catch (x) {
        Xr(e, x);
      }
    while (!0);
    return t && e.shellSuspendCounter++, il = na = null, _e = a, z.H = n, z.A = u, re === null && (De = null, me = 0, pu()), i;
  }
  function ey() {
    for (; re !== null; ) Zr(re);
  }
  function ty(e, t) {
    var l = _e;
    _e |= 2;
    var a = Lr(), n = Vr();
    De !== e || me !== t ? ($u = null, Wu = Qe() + 500, Wa(e, t)) : Za = cn(
      e,
      t
    );
    e: do
      try {
        if (Ne !== 0 && re !== null) {
          t = re;
          var u = Mt;
          t: switch (Ne) {
            case 1:
              Ne = 0, Mt = null, $a(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (ls(u)) {
                Ne = 0, Mt = null, Kr(t);
                break;
              }
              t = function() {
                Ne !== 2 && Ne !== 9 || De !== e || (Ne = 7), Pt(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ne = 7;
              break e;
            case 4:
              Ne = 5;
              break e;
            case 7:
              ls(u) ? (Ne = 0, Mt = null, Kr(t)) : (Ne = 0, Mt = null, $a(e, t, u, 7));
              break;
            case 5:
              var i = null;
              switch (re.tag) {
                case 26:
                  i = re.memoizedState;
                case 5:
                case 27:
                  var c = re;
                  if (i ? Dd(i) : c.stateNode.complete) {
                    Ne = 0, Mt = null;
                    var r = c.sibling;
                    if (r !== null) re = r;
                    else {
                      var b = c.return;
                      b !== null ? (re = b, Pu(b)) : re = null;
                    }
                    break t;
                  }
              }
              Ne = 0, Mt = null, $a(e, t, u, 5);
              break;
            case 6:
              Ne = 0, Mt = null, $a(e, t, u, 6);
              break;
            case 8:
              of(), Xe = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        ly();
        break;
      } catch (x) {
        Xr(e, x);
      }
    while (!0);
    return il = na = null, z.H = a, z.A = n, _e = l, re !== null ? 0 : (De = null, me = 0, pu(), Xe);
  }
  function ly() {
    for (; re !== null && !at(); )
      Zr(re);
  }
  function Zr(e) {
    var t = vr(e.alternate, e, vl);
    e.memoizedProps = e.pendingProps, t === null ? Pu(e) : re = t;
  }
  function Kr(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = sr(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          me
        );
        break;
      case 11:
        t = sr(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          me
        );
        break;
      case 5:
        Ac(t);
      default:
        pr(l, t), t = re = Vo(t, vl), t = vr(l, t, vl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Pu(e) : re = t;
  }
  function $a(e, t, l, a) {
    il = na = null, Ac(t), ka = null, An = 0;
    var n = t.return;
    try {
      if (Lh(
        e,
        n,
        t,
        l,
        me
      )) {
        Xe = 1, ju(
          e,
          kt(l, e.current)
        ), re = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw re = n, u;
      Xe = 1, ju(
        e,
        kt(l, e.current)
      ), re = null;
      return;
    }
    t.flags & 32768 ? (ye || a === 1 ? e = !0 : Za || (me & 536870912) !== 0 ? e = !1 : (Rl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Ot.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Jr(t, e)) : Pu(t);
  }
  function Pu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Jr(
          t,
          Rl
        );
        return;
      }
      e = t.return;
      var l = Kh(
        t.alternate,
        t,
        vl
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
    Xe === 0 && (Xe = 5);
  }
  function Jr(e, t) {
    do {
      var l = Jh(e.alternate, e);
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
    Xe = 6, re = null;
  }
  function Wr(e, t, l, a, n, u, i, c, r) {
    e.cancelPendingCommit = null;
    do
      ei();
    while (Fe !== 0);
    if ((_e & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= Fi, wm(
        e,
        l,
        u,
        i,
        c,
        r
      ), e === De && (re = De = null, me = 0), Ja = t, Bl = e, gl = l, uf = u, cf = n, Yr = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, iy(Tt, function() {
        return ed(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null, n = H.p, H.p = 2, i = _e, _e |= 4;
        try {
          Wh(e, t, l);
        } finally {
          _e = i, H.p = n, z.T = a;
        }
      }
      Fe = 1, $r(), Fr(), Ir();
    }
  }
  function $r() {
    if (Fe === 1) {
      Fe = 0;
      var e = Bl, t = Ja, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null;
        var a = H.p;
        H.p = 2;
        var n = _e;
        _e |= 4;
        try {
          Mr(t, e);
          var u = zf, i = Bo(e.containerInfo), c = u.focusedElem, r = u.selectionRange;
          if (i !== c && c && c.ownerDocument && wo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (r !== null && Zi(c)) {
              var b = r.start, x = r.end;
              if (x === void 0 && (x = b), "selectionStart" in c)
                c.selectionStart = b, c.selectionEnd = Math.min(
                  x,
                  c.value.length
                );
              else {
                var C = c.ownerDocument || document, S = C && C.defaultView || window;
                if (S.getSelection) {
                  var T = S.getSelection(), L = c.textContent.length, ne = Math.min(r.start, L), Ue = r.end === void 0 ? ne : Math.min(r.end, L);
                  !T.extend && ne > Ue && (i = Ue, Ue = ne, ne = i);
                  var v = Ho(
                    c,
                    ne
                  ), m = Ho(
                    c,
                    Ue
                  );
                  if (v && m && (T.rangeCount !== 1 || T.anchorNode !== v.node || T.anchorOffset !== v.offset || T.focusNode !== m.node || T.focusOffset !== m.offset)) {
                    var p = C.createRange();
                    p.setStart(v.node, v.offset), T.removeAllRanges(), ne > Ue ? (T.addRange(p), T.extend(m.node, m.offset)) : (p.setEnd(m.node, m.offset), T.addRange(p));
                  }
                }
              }
            }
            for (C = [], T = c; T = T.parentNode; )
              T.nodeType === 1 && C.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < C.length; c++) {
              var O = C[c];
              O.element.scrollLeft = O.left, O.element.scrollTop = O.top;
            }
          }
          di = !!Ef, zf = Ef = null;
        } finally {
          _e = n, H.p = a, z.T = l;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function Fr() {
    if (Fe === 2) {
      Fe = 0;
      var e = Bl, t = Ja, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = z.T, z.T = null;
        var a = H.p;
        H.p = 2;
        var n = _e;
        _e |= 4;
        try {
          _r(e, t.alternate, t);
        } finally {
          _e = n, H.p = a, z.T = l;
        }
      }
      Fe = 3;
    }
  }
  function Ir() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0, wt();
      var e = Bl, t = Ja, l = gl, a = Yr;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Fe = 5 : (Fe = 0, Ja = Bl = null, Pr(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (wl = null), Ni(l), t = t.stateNode, At && typeof At.onCommitFiberRoot == "function")
        try {
          At.onCommitFiberRoot(
            un,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = z.T, n = H.p, H.p = 2, z.T = null;
        try {
          for (var u = e.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          z.T = t, H.p = n;
        }
      }
      (gl & 3) !== 0 && ei(), Pt(e), n = e.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? e === ff ? Gn++ : (Gn = 0, ff = e) : Gn = 0, Xn(0);
    }
  }
  function Pr(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, zn(t)));
  }
  function ei() {
    return $r(), Fr(), Ir(), ed();
  }
  function ed() {
    if (Fe !== 5) return !1;
    var e = Bl, t = uf;
    uf = 0;
    var l = Ni(gl), a = z.T, n = H.p;
    try {
      H.p = 32 > l ? 32 : l, z.T = null, l = cf, cf = null;
      var u = Bl, i = gl;
      if (Fe = 0, Ja = Bl = null, gl = 0, (_e & 6) !== 0) throw Error(o(331));
      var c = _e;
      if (_e |= 4, wr(u.current), Dr(
        u,
        u.current,
        i,
        l
      ), _e = c, Xn(0, !1), At && typeof At.onPostCommitFiberRoot == "function")
        try {
          At.onPostCommitFiberRoot(un, u);
        } catch {
        }
      return !0;
    } finally {
      H.p = n, z.T = a, Pr(e, t);
    }
  }
  function td(e, t, l) {
    t = kt(l, t), t = kc(e.stateNode, t, 2), e = Cl(e, t, 2), e !== null && (fn(e, 2), Pt(e));
  }
  function Oe(e, t, l) {
    if (e.tag === 3)
      td(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          td(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (wl === null || !wl.has(a))) {
            e = kt(l, e), l = lr(2), a = Cl(t, l, 2), a !== null && (ar(
              l,
              a,
              t,
              e
            ), fn(a, 2), Pt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function rf(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Ih();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (lf = !0, n.add(l), e = ay.bind(null, e, t, l), t.then(e, e));
  }
  function ay(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, De === e && (me & l) === l && (Xe === 4 || Xe === 3 && (me & 62914560) === me && 300 > Qe() - Ju ? (_e & 2) === 0 && Wa(e, 0) : af |= l, Ka === me && (Ka = 0)), Pt(e);
  }
  function ld(e, t) {
    t === 0 && (t = Wf()), e = ta(e, t), e !== null && (fn(e, t), Pt(e));
  }
  function ny(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), ld(e, l);
  }
  function uy(e, t) {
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
    a !== null && a.delete(t), ld(e, l);
  }
  function iy(e, t) {
    return Ee(e, t);
  }
  var ti = null, Fa = null, df = !1, li = !1, mf = !1, Yl = 0;
  function Pt(e) {
    e !== Fa && e.next === null && (Fa === null ? ti = Fa = e : Fa = Fa.next = e), li = !0, df || (df = !0, fy());
  }
  function Xn(e, t) {
    if (!mf && li) {
      mf = !0;
      do
        for (var l = !1, a = ti; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - _t(42 | e) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, id(a, u));
          } else
            u = me, u = iu(
              a,
              a === De ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || cn(a, u) || (l = !0, id(a, u));
          a = a.next;
        }
      while (l);
      mf = !1;
    }
  }
  function cy() {
    ad();
  }
  function ad() {
    li = df = !1;
    var e = 0;
    Yl !== 0 && py() && (e = Yl);
    for (var t = Qe(), l = null, a = ti; a !== null; ) {
      var n = a.next, u = nd(a, t);
      u === 0 ? (a.next = null, l === null ? ti = n : l.next = n, n === null && (Fa = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && (li = !0)), a = n;
    }
    Fe !== 0 && Fe !== 5 || Xn(e), Yl !== 0 && (Yl = 0);
  }
  function nd(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - _t(u), c = 1 << i, r = n[i];
      r === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Hm(c, t)) : r <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = De, l = me, l = iu(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ne === 2 || Ne === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ot(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || cn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && ot(a), Ni(l)) {
        case 2:
        case 8:
          l = Wt;
          break;
        case 32:
          l = Tt;
          break;
        case 268435456:
          l = lu;
          break;
        default:
          l = Tt;
      }
      return a = ud.bind(null, e), l = Ee(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && ot(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ud(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (ei() && e.callbackNode !== l)
      return null;
    var a = me;
    return a = iu(
      e,
      e === De ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (jr(e, a, t), nd(e, Qe()), e.callbackNode != null && e.callbackNode === l ? ud.bind(null, e) : null);
  }
  function id(e, t) {
    if (ei()) return null;
    jr(e, t, !0);
  }
  function fy() {
    Sy(function() {
      (_e & 6) !== 0 ? Ee(
        el,
        cy
      ) : ad();
    });
  }
  function hf() {
    if (Yl === 0) {
      var e = Ba;
      e === 0 && (e = au, au <<= 1, (au & 261888) === 0 && (au = 256)), Yl = e;
    }
    return Yl;
  }
  function cd(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : su("" + e);
  }
  function fd(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function oy(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = cd(
        (n[yt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[yt] || null) ? cd(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
      var c = new hu(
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
                if (Yl !== 0) {
                  var r = i ? fd(n, i) : new FormData(n);
                  Rc(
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
                typeof u == "function" && (c.preventDefault(), r = i ? fd(n, i) : new FormData(n), Rc(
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
  for (var yf = 0; yf < $i.length; yf++) {
    var vf = $i[yf], sy = vf.toLowerCase(), ry = vf[0].toUpperCase() + vf.slice(1);
    Zt(
      sy,
      "on" + ry
    );
  }
  Zt(ko, "onAnimationEnd"), Zt(jo, "onAnimationIteration"), Zt(Go, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(Nh, "onTransitionRun"), Zt(Oh, "onTransitionStart"), Zt(Ch, "onTransitionCancel"), Zt(Xo, "onTransitionEnd"), za("onMouseEnter", ["mouseout", "mouseover"]), za("onMouseLeave", ["mouseout", "mouseover"]), za("onPointerEnter", ["pointerout", "pointerover"]), za("onPointerLeave", ["pointerout", "pointerover"]), Fl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Fl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Fl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Fl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Fl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Fl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Qn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), dy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qn)
  );
  function od(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], r = c.instance, b = c.currentTarget;
            if (c = c.listener, r !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = b;
            try {
              u(n);
            } catch (x) {
              gu(x);
            }
            n.currentTarget = null, u = r;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], r = c.instance, b = c.currentTarget, c = c.listener, r !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = b;
            try {
              u(n);
            } catch (x) {
              gu(x);
            }
            n.currentTarget = null, u = r;
          }
      }
    }
  }
  function de(e, t) {
    var l = t[Oi];
    l === void 0 && (l = t[Oi] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (sd(t, e, 2, !1), l.add(a));
  }
  function gf(e, t, l) {
    var a = 0;
    t && (a |= 4), sd(
      l,
      e,
      a,
      t
    );
  }
  var ai = "_reactListening" + Math.random().toString(36).slice(2);
  function pf(e) {
    if (!e[ai]) {
      e[ai] = !0, lo.forEach(function(l) {
        l !== "selectionchange" && (dy.has(l) || gf(l, !1, e), gf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ai] || (t[ai] = !0, gf("selectionchange", !1, t));
    }
  }
  function sd(e, t, l, a) {
    switch (kd(t)) {
      case 2:
        var n = jy;
        break;
      case 8:
        n = Gy;
        break;
      default:
        n = Rf;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !qi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function bf(e, t, l, a, n) {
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
              var r = i.tag;
              if ((r === 3 || r === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = ba(c), i === null) return;
            if (r = i.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = u = i;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    yo(function() {
      var b = u, x = wi(l), C = [];
      e: {
        var S = Qo.get(e);
        if (S !== void 0) {
          var T = hu, L = e;
          switch (e) {
            case "keypress":
              if (du(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = uh;
              break;
            case "focusin":
              L = "focus", T = Gi;
              break;
            case "focusout":
              L = "blur", T = Gi;
              break;
            case "beforeblur":
            case "afterblur":
              T = Gi;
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
              T = po;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = Km;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = fh;
              break;
            case ko:
            case jo:
            case Go:
              T = $m;
              break;
            case Xo:
              T = sh;
              break;
            case "scroll":
            case "scrollend":
              T = Vm;
              break;
            case "wheel":
              T = dh;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = Im;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = So;
              break;
            case "toggle":
            case "beforetoggle":
              T = hh;
          }
          var ne = (t & 4) !== 0, Ue = !ne && (e === "scroll" || e === "scrollend"), v = ne ? S !== null ? S + "Capture" : null : S;
          ne = [];
          for (var m = b, p; m !== null; ) {
            var O = m;
            if (p = O.stateNode, O = O.tag, O !== 5 && O !== 26 && O !== 27 || p === null || v === null || (O = rn(m, v), O != null && ne.push(
              Ln(m, O, p)
            )), Ue) break;
            m = m.return;
          }
          0 < ne.length && (S = new T(
            S,
            L,
            null,
            l,
            x
          ), C.push({ event: S, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (S = e === "mouseover" || e === "pointerover", T = e === "mouseout" || e === "pointerout", S && l !== Hi && (L = l.relatedTarget || l.fromElement) && (ba(L) || L[pa]))
            break e;
          if ((T || S) && (S = x.window === x ? x : (S = x.ownerDocument) ? S.defaultView || S.parentWindow : window, T ? (L = l.relatedTarget || l.toElement, T = b, L = L ? ba(L) : null, L !== null && (Ue = U(L), ne = L.tag, L !== Ue || ne !== 5 && ne !== 27 && ne !== 6) && (L = null)) : (T = null, L = b), T !== L)) {
            if (ne = po, O = "onMouseLeave", v = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (ne = So, O = "onPointerLeave", v = "onPointerEnter", m = "pointer"), Ue = T == null ? S : sn(T), p = L == null ? S : sn(L), S = new ne(
              O,
              m + "leave",
              T,
              l,
              x
            ), S.target = Ue, S.relatedTarget = p, O = null, ba(x) === b && (ne = new ne(
              v,
              m + "enter",
              L,
              l,
              x
            ), ne.target = p, ne.relatedTarget = Ue, O = ne), Ue = O, T && L)
              t: {
                for (ne = my, v = T, m = L, p = 0, O = v; O; O = ne(O))
                  p++;
                O = 0;
                for (var ee = m; ee; ee = ne(ee))
                  O++;
                for (; 0 < p - O; )
                  v = ne(v), p--;
                for (; 0 < O - p; )
                  m = ne(m), O--;
                for (; p--; ) {
                  if (v === m || m !== null && v === m.alternate) {
                    ne = v;
                    break t;
                  }
                  v = ne(v), m = ne(m);
                }
                ne = null;
              }
            else ne = null;
            T !== null && rd(
              C,
              S,
              T,
              ne,
              !1
            ), L !== null && Ue !== null && rd(
              C,
              Ue,
              L,
              ne,
              !0
            );
          }
        }
        e: {
          if (S = b ? sn(b) : window, T = S.nodeName && S.nodeName.toLowerCase(), T === "select" || T === "input" && S.type === "file")
            var ze = Oo;
          else if (xo(S))
            if (Co)
              ze = Ah;
            else {
              ze = zh;
              var W = Eh;
            }
          else
            T = S.nodeName, !T || T.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? b && Ri(b.elementType) && (ze = Oo) : ze = Th;
          if (ze && (ze = ze(e, b))) {
            No(
              C,
              ze,
              l,
              x
            );
            break e;
          }
          W && W(e, S, b), e === "focusout" && b && S.type === "number" && b.memoizedProps.value != null && Di(S, "number", S.value);
        }
        switch (W = b ? sn(b) : window, e) {
          case "focusin":
            (xo(W) || W.contentEditable === "true") && (Oa = W, Ki = b, bn = null);
            break;
          case "focusout":
            bn = Ki = Oa = null;
            break;
          case "mousedown":
            Ji = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ji = !1, qo(C, l, x);
            break;
          case "selectionchange":
            if (xh) break;
          case "keydown":
          case "keyup":
            qo(C, l, x);
        }
        var ce;
        if (Qi)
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
          Na ? Ao(e, l) && (he = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (he = "onCompositionStart");
        he && (Eo && l.locale !== "ko" && (Na || he !== "onCompositionStart" ? he === "onCompositionEnd" && Na && (ce = vo()) : (zl = x, Yi = "value" in zl ? zl.value : zl.textContent, Na = !0)), W = ni(b, he), 0 < W.length && (he = new bo(
          he,
          e,
          null,
          l,
          x
        ), C.push({ event: he, listeners: W }), ce ? he.data = ce : (ce = _o(l), ce !== null && (he.data = ce)))), (ce = vh ? gh(e, l) : ph(e, l)) && (he = ni(b, "onBeforeInput"), 0 < he.length && (W = new bo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          x
        ), C.push({
          event: W,
          listeners: he
        }), W.data = ce)), oy(
          C,
          e,
          b,
          l,
          x
        );
      }
      od(C, t);
    });
  }
  function Ln(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function ni(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = rn(e, l), n != null && a.unshift(
        Ln(e, n, u)
      ), n = rn(e, t), n != null && a.push(
        Ln(e, n, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function my(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function rd(e, t, l, a, n) {
    for (var u = t._reactName, i = []; l !== null && l !== a; ) {
      var c = l, r = c.alternate, b = c.stateNode;
      if (c = c.tag, r !== null && r === a) break;
      c !== 5 && c !== 26 && c !== 27 || b === null || (r = b, n ? (b = rn(l, u), b != null && i.unshift(
        Ln(l, b, r)
      )) : n || (b = rn(l, u), b != null && i.push(
        Ln(l, b, r)
      ))), l = l.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var hy = /\r\n?/g, yy = /\u0000|\uFFFD/g;
  function dd(e) {
    return (typeof e == "string" ? e : "" + e).replace(hy, `
`).replace(yy, "");
  }
  function md(e, t) {
    return t = dd(t), dd(e) === t;
  }
  function Me(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || Aa(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && Aa(e, "" + a);
        break;
      case "className":
        fu(e, "class", a);
        break;
      case "tabIndex":
        fu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        fu(e, l, a);
        break;
      case "style":
        mo(e, a, u);
        break;
      case "data":
        if (t !== "object") {
          fu(e, "data", a);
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
        a = su("" + a), e.setAttribute(l, a);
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
        a = su("" + a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = ll);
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
        l = su("" + a), e.setAttributeNS(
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
        de("beforetoggle", e), de("toggle", e), cu(e, "popover", a);
        break;
      case "xlinkActuate":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        cu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Qm.get(l) || l, cu(e, l, a));
    }
  }
  function Sf(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        mo(e, a, u);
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
        typeof a == "string" ? Aa(e, a) : (typeof a == "number" || typeof a == "bigint") && Aa(e, "" + a);
        break;
      case "onScroll":
        a != null && de("scroll", e);
        break;
      case "onScrollEnd":
        a != null && de("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = ll);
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
        if (!ao.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), t = l.slice(2, n ? l.length - 7 : void 0), u = e[yt] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, n);
              break e;
            }
            l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : cu(e, l, a);
          }
    }
  }
  function ft(e, t, l) {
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
        var c = u = i = n = null, r = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var x = l[a];
            if (x != null)
              switch (a) {
                case "name":
                  n = x;
                  break;
                case "type":
                  i = x;
                  break;
                case "checked":
                  r = x;
                  break;
                case "defaultChecked":
                  b = x;
                  break;
                case "value":
                  u = x;
                  break;
                case "defaultValue":
                  c = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Me(e, t, a, x, l, null);
              }
          }
        fo(
          e,
          u,
          c,
          r,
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
                Me(e, t, n, c, l, null);
            }
        t = u, l = i, e.multiple = !!a, t != null ? Ta(e, !!a, t, !1) : l != null && Ta(e, !!a, l, !0);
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
        so(e, a, n, u);
        return;
      case "option":
        for (r in l)
          l.hasOwnProperty(r) && (a = l[r], a != null) && (r === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Me(e, t, r, a, l, null));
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
        for (a = 0; a < Qn.length; a++)
          de(Qn[a], e);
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
                Me(e, t, b, a, l, null);
            }
        return;
      default:
        if (Ri(t)) {
          for (x in l)
            l.hasOwnProperty(x) && (a = l[x], a !== void 0 && Sf(
              e,
              t,
              x,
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
  function vy(e, t, l, a) {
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
        var n = null, u = null, i = null, c = null, r = null, b = null, x = null;
        for (T in l) {
          var C = l[T];
          if (l.hasOwnProperty(T) && C != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = C;
              default:
                a.hasOwnProperty(T) || Me(e, t, T, null, a, C);
            }
        }
        for (var S in a) {
          var T = a[S];
          if (C = l[S], a.hasOwnProperty(S) && (T != null || C != null))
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
                x = T;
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
                T !== C && Me(
                  e,
                  t,
                  S,
                  T,
                  a,
                  C
                );
            }
        }
        Ui(
          e,
          i,
          c,
          r,
          b,
          x,
          u,
          n
        );
        return;
      case "select":
        T = i = c = S = null;
        for (u in l)
          if (r = l[u], l.hasOwnProperty(u) && r != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = r;
              default:
                a.hasOwnProperty(u) || Me(
                  e,
                  t,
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
                S = u;
                break;
              case "defaultValue":
                c = u;
                break;
              case "multiple":
                i = u;
              default:
                u !== r && Me(
                  e,
                  t,
                  n,
                  u,
                  a,
                  r
                );
            }
        t = c, l = i, a = T, S != null ? Ta(e, !!l, S, !1) : !!a != !!l && (t != null ? Ta(e, !!l, t, !0) : Ta(e, !!l, l ? [] : "", !1));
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
                Me(e, t, c, null, a, n);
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
                n !== u && Me(e, t, i, n, a, u);
            }
        oo(e, S, T);
        return;
      case "option":
        for (var L in l)
          S = l[L], l.hasOwnProperty(L) && S != null && !a.hasOwnProperty(L) && (L === "selected" ? e.selected = !1 : Me(
            e,
            t,
            L,
            null,
            a,
            S
          ));
        for (r in a)
          S = a[r], T = l[r], a.hasOwnProperty(r) && S !== T && (S != null || T != null) && (r === "selected" ? e.selected = S && typeof S != "function" && typeof S != "symbol" : Me(
            e,
            t,
            r,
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
        for (var ne in l)
          S = l[ne], l.hasOwnProperty(ne) && S != null && !a.hasOwnProperty(ne) && Me(e, t, ne, null, a, S);
        for (b in a)
          if (S = a[b], T = l[b], a.hasOwnProperty(b) && S !== T && (S != null || T != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(o(137, t));
                break;
              default:
                Me(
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
        if (Ri(t)) {
          for (var Ue in l)
            S = l[Ue], l.hasOwnProperty(Ue) && S !== void 0 && !a.hasOwnProperty(Ue) && Sf(
              e,
              t,
              Ue,
              void 0,
              a,
              S
            );
          for (x in a)
            S = a[x], T = l[x], !a.hasOwnProperty(x) || S === T || S === void 0 && T === void 0 || Sf(
              e,
              t,
              x,
              S,
              a,
              T
            );
          return;
        }
    }
    for (var v in l)
      S = l[v], l.hasOwnProperty(v) && S != null && !a.hasOwnProperty(v) && Me(e, t, v, null, a, S);
    for (C in a)
      S = a[C], T = l[C], !a.hasOwnProperty(C) || S === T || S == null && T == null || Me(e, t, C, S, a, T);
  }
  function hd(e) {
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
  function gy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && hd(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], b = r.startTime;
            if (b > c) break;
            var x = r.transferSize, C = r.initiatorType;
            x && hd(C) && (r = r.responseEnd, i += x * (r < c ? 1 : (c - b) / (r - b)));
          }
          if (--a, t += 8 * (u + i) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ef = null, zf = null;
  function ui(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function yd(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function vd(e, t) {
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
  function Tf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Af = null;
  function py() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Af ? !1 : (Af = e, !0) : (Af = null, !1);
  }
  var gd = typeof setTimeout == "function" ? setTimeout : void 0, by = typeof clearTimeout == "function" ? clearTimeout : void 0, pd = typeof Promise == "function" ? Promise : void 0, Sy = typeof queueMicrotask == "function" ? queueMicrotask : typeof pd < "u" ? function(e) {
    return pd.resolve(null).then(e).catch(Ey);
  } : gd;
  function Ey(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function kl(e) {
    return e === "head";
  }
  function bd(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), tn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Vn(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, Vn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[on] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Vn(e.ownerDocument.body);
      l = n;
    } while (l);
    tn(t);
  }
  function Sd(e, t) {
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
  function _f(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          _f(l), Ci(l);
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
  function zy(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[on])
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
      if (e = Lt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Ty(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Lt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ed(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Lt(e.nextSibling), e === null)) return null;
    return e;
  }
  function xf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Nf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Ay(e, t) {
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
  function Lt(e) {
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
  var Of = null;
  function zd(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Lt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Td(e) {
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
  function Ad(e, t, l) {
    switch (t = ui(l), e) {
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
  function Vn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Ci(e);
  }
  var Vt = /* @__PURE__ */ new Map(), _d = /* @__PURE__ */ new Set();
  function ii(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var pl = H.d;
  H.d = {
    f: _y,
    r: xy,
    D: Ny,
    C: Oy,
    L: Cy,
    m: My,
    X: Dy,
    S: Uy,
    M: Ry
  };
  function _y() {
    var e = pl.f(), t = Fu();
    return e || t;
  }
  function xy(e) {
    var t = Sa(e);
    t !== null && t.tag === 5 && t.type === "form" ? Xs(t) : pl.r(e);
  }
  var Ia = typeof document > "u" ? null : document;
  function xd(e, t, l) {
    var a = Ia;
    if (a && typeof t == "string" && t) {
      var n = qt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), _d.has(n) || (_d.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ft(t, "link", e), et(t), a.head.appendChild(t)));
    }
  }
  function Ny(e) {
    pl.D(e), xd("dns-prefetch", e, null);
  }
  function Oy(e, t) {
    pl.C(e, t), xd("preconnect", e, t);
  }
  function Cy(e, t, l) {
    pl.L(e, t, l);
    var a = Ia;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + qt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + qt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + qt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + qt(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = Pa(e);
          break;
        case "script":
          u = en(e);
      }
      Vt.has(u) || (e = w(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Vt.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(Zn(u)) || t === "script" && a.querySelector(Kn(u)) || (t = a.createElement("link"), ft(t, "link", e), et(t), a.head.appendChild(t)));
    }
  }
  function My(e, t) {
    pl.m(e, t);
    var l = Ia;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + qt(a) + '"][href="' + qt(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = en(e);
      }
      if (!Vt.has(u) && (e = w({ rel: "modulepreload", href: e }, t), Vt.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Kn(u)))
              return;
        }
        a = l.createElement("link"), ft(a, "link", e), et(a), l.head.appendChild(a);
      }
    }
  }
  function Uy(e, t, l) {
    pl.S(e, t, l);
    var a = Ia;
    if (a && e) {
      var n = Ea(a).hoistableStyles, u = Pa(e);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Zn(u)
        ))
          c.loading = 5;
        else {
          e = w(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Vt.get(u)) && Cf(e, l);
          var r = i = a.createElement("link");
          et(r), ft(r, "link", e), r._p = new Promise(function(b, x) {
            r.onload = b, r.onerror = x;
          }), r.addEventListener("load", function() {
            c.loading |= 1;
          }), r.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, ci(i, t, a);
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
    pl.X(e, t);
    var l = Ia;
    if (l && e) {
      var a = Ea(l).hoistableScripts, n = en(e), u = a.get(n);
      u || (u = l.querySelector(Kn(n)), u || (e = w({ src: e, async: !0 }, t), (t = Vt.get(n)) && Mf(e, t), u = l.createElement("script"), et(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ry(e, t) {
    pl.M(e, t);
    var l = Ia;
    if (l && e) {
      var a = Ea(l).hoistableScripts, n = en(e), u = a.get(n);
      u || (u = l.querySelector(Kn(n)), u || (e = w({ src: e, async: !0, type: "module" }, t), (t = Vt.get(n)) && Mf(e, t), u = l.createElement("script"), et(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Nd(e, t, l, a) {
    var n = (n = ae.current) ? ii(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = Pa(l.href), l = Ea(
          n
        ).hoistableStyles, a = l.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Pa(l.href);
          var u = Ea(
            n
          ).hoistableStyles, i = u.get(e);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, i), (u = n.querySelector(
            Zn(e)
          )) && !u._p && (i.instance = u, i.state.loading = 5), Vt.has(e) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Vt.set(e, l), u || Hy(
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = en(l), l = Ea(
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
  function Pa(e) {
    return 'href="' + qt(e) + '"';
  }
  function Zn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Od(e) {
    return w({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Hy(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), ft(t, "link", l), et(t), e.head.appendChild(t));
  }
  function en(e) {
    return '[src="' + qt(e) + '"]';
  }
  function Kn(e) {
    return "script[async]" + e;
  }
  function Cd(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + qt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, et(a), a;
          var n = w({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), et(a), ft(a, "style", n), ci(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = Pa(l.href);
          var u = e.querySelector(
            Zn(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, et(u), u;
          a = Od(l), (n = Vt.get(n)) && Cf(a, n), u = (e.ownerDocument || e).createElement("link"), et(u);
          var i = u;
          return i._p = new Promise(function(c, r) {
            i.onload = c, i.onerror = r;
          }), ft(u, "link", a), t.state.loading |= 4, ci(u, l.precedence, e), t.instance = u;
        case "script":
          return u = en(l.src), (n = e.querySelector(
            Kn(u)
          )) ? (t.instance = n, et(n), n) : (a = l, (n = Vt.get(u)) && (a = w({}, l), Mf(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), et(n), ft(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ci(a, l.precedence, e));
    return t.instance;
  }
  function ci(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Cf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Mf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var fi = null;
  function Md(e, t, l) {
    if (fi === null) {
      var a = /* @__PURE__ */ new Map(), n = fi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = fi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[on] || u[nt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(t) || "";
        i = e + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Ud(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function wy(e, t, l) {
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
  function Dd(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function By(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Pa(a.href), u = t.querySelector(
          Zn(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = oi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, et(u);
          return;
        }
        u = t.ownerDocument || t, a = Od(a), (n = Vt.get(n)) && Cf(a, n), u = u.createElement("link"), et(u);
        var i = u;
        i._p = new Promise(function(c, r) {
          i.onload = c, i.onerror = r;
        }), ft(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = oi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Uf = 0;
  function qy(e, t) {
    return e.stylesheets && e.count === 0 && ri(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ri(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Uf === 0 && (Uf = 62500 * gy());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ri(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Uf ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function oi() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) ri(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var si = null;
  function ri(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, si = /* @__PURE__ */ new Map(), t.forEach(Yy, e), si = null, oi.call(e));
  }
  function Yy(e, t) {
    if (!(t.state.loading & 4)) {
      var l = si.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), si.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = t.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = oi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Jn = {
    $$typeof: se,
    Provider: null,
    Consumer: null,
    _currentValue: M,
    _currentValue2: M,
    _threadCount: 0
  };
  function ky(e, t, l, a, n, u, i, c, r) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = _i(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _i(0), this.hiddenUpdates = _i(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Rd(e, t, l, a, n, u, i, c, r, b, x, C) {
    return e = new ky(
      e,
      t,
      l,
      i,
      r,
      b,
      x,
      C,
      c
    ), t = 1, u === !0 && (t |= 24), u = Nt(3, null, null, t), e.current = u, u.stateNode = e, t = oc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, mc(u), e;
  }
  function Hd(e) {
    return e ? (e = Ua, e) : Ua;
  }
  function wd(e, t, l, a, n, u) {
    n = Hd(n), a.context === null ? a.context = n : a.pendingContext = n, a = Ol(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Cl(e, a, t), l !== null && (Et(l, e, t), xn(l, e, t));
  }
  function Bd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Df(e, t) {
    Bd(e, t), (e = e.alternate) && Bd(e, t);
  }
  function qd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ta(e, 67108864);
      t !== null && Et(t, e, 67108864), Df(e, 67108864);
    }
  }
  function Yd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Dt();
      t = xi(t);
      var l = ta(e, t);
      l !== null && Et(l, e, t), Df(e, t);
    }
  }
  var di = !0;
  function jy(e, t, l, a) {
    var n = z.T;
    z.T = null;
    var u = H.p;
    try {
      H.p = 2, Rf(e, t, l, a);
    } finally {
      H.p = u, z.T = n;
    }
  }
  function Gy(e, t, l, a) {
    var n = z.T;
    z.T = null;
    var u = H.p;
    try {
      H.p = 8, Rf(e, t, l, a);
    } finally {
      H.p = u, z.T = n;
    }
  }
  function Rf(e, t, l, a) {
    if (di) {
      var n = Hf(a);
      if (n === null)
        bf(
          e,
          t,
          a,
          mi,
          l
        ), jd(e, a);
      else if (Qy(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (jd(e, a), t & 4 && -1 < Xy.indexOf(e)) {
        for (; n !== null; ) {
          var u = Sa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = $l(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var r = 1 << 31 - _t(i);
                      c.entanglements[1] |= r, i &= ~r;
                    }
                    Pt(u), (_e & 6) === 0 && (Wu = Qe() + 500, Xn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ta(u, 2), c !== null && Et(c, u, 2), Fu(), Df(u, 2);
            }
          if (u = Hf(a), u === null && bf(
            e,
            t,
            a,
            mi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        bf(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Hf(e) {
    return e = wi(e), wf(e);
  }
  var mi = null;
  function wf(e) {
    if (mi = null, e = ba(e), e !== null) {
      var t = U(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = R(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = B(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return mi = e, null;
  }
  function kd(e) {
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
        switch (ht()) {
          case el:
            return 2;
          case Wt:
            return 8;
          case Tt:
          case Ai:
            return 32;
          case lu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Bf = !1, jl = null, Gl = null, Xl = null, Wn = /* @__PURE__ */ new Map(), $n = /* @__PURE__ */ new Map(), Ql = [], Xy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function jd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        jl = null;
        break;
      case "dragenter":
      case "dragleave":
        Gl = null;
        break;
      case "mouseover":
      case "mouseout":
        Xl = null;
        break;
      case "pointerover":
      case "pointerout":
        Wn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        $n.delete(t.pointerId);
    }
  }
  function Fn(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = Sa(t), t !== null && qd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Qy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return jl = Fn(
          jl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Gl = Fn(
          Gl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Xl = Fn(
          Xl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Wn.set(
          u,
          Fn(
            Wn.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, $n.set(
          u,
          Fn(
            $n.get(u) || null,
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
  function Gd(e) {
    var t = ba(e.target);
    if (t !== null) {
      var l = U(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = R(l), t !== null) {
            e.blockedOn = t, eo(e.priority, function() {
              Yd(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = B(l), t !== null) {
            e.blockedOn = t, eo(e.priority, function() {
              Yd(l);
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
  function hi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Hf(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Hi = a, l.target.dispatchEvent(a), Hi = null;
      } else
        return t = Sa(l), t !== null && qd(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Xd(e, t, l) {
    hi(e) && l.delete(t);
  }
  function Ly() {
    Bf = !1, jl !== null && hi(jl) && (jl = null), Gl !== null && hi(Gl) && (Gl = null), Xl !== null && hi(Xl) && (Xl = null), Wn.forEach(Xd), $n.forEach(Xd);
  }
  function yi(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Bf || (Bf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Ly
    )));
  }
  var vi = null;
  function Qd(e) {
    vi !== e && (vi = e, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        vi === e && (vi = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (wf(a || l) === null)
              continue;
            break;
          }
          var u = Sa(l);
          u !== null && (e.splice(t, 3), t -= 3, Rc(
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
  function tn(e) {
    function t(r) {
      return yi(r, e);
    }
    jl !== null && yi(jl, e), Gl !== null && yi(Gl, e), Xl !== null && yi(Xl, e), Wn.forEach(t), $n.forEach(t);
    for (var l = 0; l < Ql.length; l++) {
      var a = Ql[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ql.length && (l = Ql[0], l.blockedOn === null); )
      Gd(l), l.blockedOn === null && Ql.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[yt] || null;
        if (typeof u == "function")
          i || Qd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[yt] || null)
              c = i.formAction;
            else if (wf(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), Qd(l);
        }
      }
  }
  function Ld() {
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
  function qf(e) {
    this._internalRoot = e;
  }
  gi.prototype.render = qf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = Dt();
    wd(l, a, e, t, null, null);
  }, gi.prototype.unmount = qf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      wd(e.current, 2, null, e, null, null), Fu(), t[pa] = null;
    }
  };
  function gi(e) {
    this._internalRoot = e;
  }
  gi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Pf();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Ql.length && t !== 0 && t < Ql[l].priority; l++) ;
      Ql.splice(l, 0, e), l === 0 && Gd(e);
    }
  };
  var Vd = y.version;
  if (Vd !== "19.2.3")
    throw Error(
      o(
        527,
        Vd,
        "19.2.3"
      )
    );
  H.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = g(t), e = e !== null ? Y(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vy = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var pi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!pi.isDisabled && pi.supportsFiber)
      try {
        un = pi.inject(
          Vy
        ), At = pi;
      } catch {
      }
  }
  return In.createRoot = function(e, t) {
    if (!E(e)) throw Error(o(299));
    var l = !1, a = "", n = Is, u = Ps, i = er;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Rd(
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
      Ld
    ), e[pa] = t.current, pf(e), new qf(t);
  }, In.hydrateRoot = function(e, t, l) {
    if (!E(e)) throw Error(o(299));
    var a = !1, n = "", u = Is, i = Ps, c = er, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), t = Rd(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      r,
      u,
      i,
      c,
      Ld
    ), t.context = Hd(null), l = t.current, a = Dt(), a = xi(a), n = Ol(a), n.callback = null, Cl(l, n, a), l = a, t.current.lanes = l, fn(t, l), Pt(t), e[pa] = t.current, pf(e), new gi(t);
  }, In.version = "19.2.3", In;
}
var Pd;
function ev() {
  if (Pd) return kf.exports;
  Pd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), kf.exports = Py(), kf.exports;
}
var tv = ev();
const dm = (...f) => f.filter((y, h, o) => !!y && y.trim() !== "" && o.indexOf(y) === h).join(" ").trim();
const lv = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const av = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (y, h, o) => o ? o.toUpperCase() : h.toLowerCase()
);
const em = (f) => {
  const y = av(f);
  return y.charAt(0).toUpperCase() + y.slice(1);
};
var nv = {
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
const uv = (f) => {
  for (const y in f)
    if (y.startsWith("aria-") || y === "role" || y === "title")
      return !0;
  return !1;
};
const iv = $.forwardRef(
  ({
    color: f = "currentColor",
    size: y = 24,
    strokeWidth: h = 2,
    absoluteStrokeWidth: o,
    className: E = "",
    children: U,
    iconNode: R,
    ...B
  }, _) => $.createElement(
    "svg",
    {
      ref: _,
      ...nv,
      width: y,
      height: y,
      stroke: f,
      strokeWidth: o ? Number(h) * 24 / Number(y) : h,
      className: dm("lucide", E),
      ...!U && !uv(B) && { "aria-hidden": "true" },
      ...B
    },
    [
      ...R.map(([g, Y]) => $.createElement(g, Y)),
      ...Array.isArray(U) ? U : [U]
    ]
  )
);
const ya = (f, y) => {
  const h = $.forwardRef(
    ({ className: o, ...E }, U) => $.createElement(iv, {
      ref: U,
      iconNode: y,
      className: dm(
        `lucide-${lv(em(f))}`,
        `lucide-${f}`,
        o
      ),
      ...E
    })
  );
  return h.displayName = em(f), h;
};
const cv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], fv = ya("copy", cv);
const ov = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], mm = ya("key-round", ov);
const sv = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], hm = ya("monitor", sv);
const rv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], dv = ya("refresh-cw", rv);
const mv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], hv = ya("settings", mv);
const yv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], vv = ya("shield-check", yv);
const gv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], ym = ya("usb", gv);
function vm(f) {
  var y, h, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var E = f.length;
    for (y = 0; y < E; y++) f[y] && (h = vm(f[y])) && (o && (o += " "), o += h);
  } else for (h in f) f[h] && (o && (o += " "), o += h);
  return o;
}
function gm() {
  for (var f, y, h = 0, o = "", E = arguments.length; h < E; h++) (f = arguments[h]) && (y = vm(f)) && (o && (o += " "), o += y);
  return o;
}
const tm = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, lm = gm, pv = (f, y) => (h) => {
  var o;
  if (y?.variants == null) return lm(f, h?.class, h?.className);
  const { variants: E, defaultVariants: U } = y, R = Object.keys(E).map((g) => {
    const Y = h?.[g], w = U?.[g];
    if (Y === null) return null;
    const F = tm(Y) || tm(w);
    return E[g][F];
  }), B = h && Object.entries(h).reduce((g, Y) => {
    let [w, F] = Y;
    return F === void 0 || (g[w] = F), g;
  }, {}), _ = y == null || (o = y.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((g, Y) => {
    let { class: w, className: F, ...te } = Y;
    return Object.entries(te).every((oe) => {
      let [j, k] = oe;
      return Array.isArray(k) ? k.includes({
        ...U,
        ...B
      }[j]) : {
        ...U,
        ...B
      }[j] === k;
    }) ? [
      ...g,
      w,
      F
    ] : g;
  }, []);
  return lm(f, R, _, h?.class, h?.className);
}, bv = (f, y) => {
  const h = new Array(f.length + y.length);
  for (let o = 0; o < f.length; o++)
    h[o] = f[o];
  for (let o = 0; o < y.length; o++)
    h[f.length + o] = y[o];
  return h;
}, Sv = (f, y) => ({
  classGroupId: f,
  validator: y
}), pm = (f = /* @__PURE__ */ new Map(), y = null, h) => ({
  nextPart: f,
  validators: y,
  classGroupId: h
}), Ti = "-", am = [], Ev = "arbitrary..", zv = (f) => {
  const y = Av(f), {
    conflictingClassGroups: h,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (R) => {
      if (R.startsWith("[") && R.endsWith("]"))
        return Tv(R);
      const B = R.split(Ti), _ = B[0] === "" && B.length > 1 ? 1 : 0;
      return bm(B, _, y);
    },
    getConflictingClassGroupIds: (R, B) => {
      if (B) {
        const _ = o[R], g = h[R];
        return _ ? g ? bv(g, _) : _ : g || am;
      }
      return h[R] || am;
    }
  };
}, bm = (f, y, h) => {
  if (f.length - y === 0)
    return h.classGroupId;
  const E = f[y], U = h.nextPart.get(E);
  if (U) {
    const g = bm(f, y + 1, U);
    if (g) return g;
  }
  const R = h.validators;
  if (R === null)
    return;
  const B = y === 0 ? f.join(Ti) : f.slice(y).join(Ti), _ = R.length;
  for (let g = 0; g < _; g++) {
    const Y = R[g];
    if (Y.validator(B))
      return Y.classGroupId;
  }
}, Tv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const y = f.slice(1, -1), h = y.indexOf(":"), o = y.slice(0, h);
  return o ? Ev + o : void 0;
})(), Av = (f) => {
  const {
    theme: y,
    classGroups: h
  } = f;
  return _v(h, y);
}, _v = (f, y) => {
  const h = pm();
  for (const o in f) {
    const E = f[o];
    Jf(E, h, o, y);
  }
  return h;
}, Jf = (f, y, h, o) => {
  const E = f.length;
  for (let U = 0; U < E; U++) {
    const R = f[U];
    xv(R, y, h, o);
  }
}, xv = (f, y, h, o) => {
  if (typeof f == "string") {
    Nv(f, y, h);
    return;
  }
  if (typeof f == "function") {
    Ov(f, y, h, o);
    return;
  }
  Cv(f, y, h, o);
}, Nv = (f, y, h) => {
  const o = f === "" ? y : Sm(y, f);
  o.classGroupId = h;
}, Ov = (f, y, h, o) => {
  if (Mv(f)) {
    Jf(f(o), y, h, o);
    return;
  }
  y.validators === null && (y.validators = []), y.validators.push(Sv(h, f));
}, Cv = (f, y, h, o) => {
  const E = Object.entries(f), U = E.length;
  for (let R = 0; R < U; R++) {
    const [B, _] = E[R];
    Jf(_, Sm(y, B), h, o);
  }
}, Sm = (f, y) => {
  let h = f;
  const o = y.split(Ti), E = o.length;
  for (let U = 0; U < E; U++) {
    const R = o[U];
    let B = h.nextPart.get(R);
    B || (B = pm(), h.nextPart.set(R, B)), h = B;
  }
  return h;
}, Mv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, Uv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let y = 0, h = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  const E = (U, R) => {
    h[U] = R, y++, y > f && (y = 0, o = h, h = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(U) {
      let R = h[U];
      if (R !== void 0)
        return R;
      if ((R = o[U]) !== void 0)
        return E(U, R), R;
    },
    set(U, R) {
      U in h ? h[U] = R : E(U, R);
    }
  };
}, Zf = "!", nm = ":", Dv = [], um = (f, y, h, o, E) => ({
  modifiers: f,
  hasImportantModifier: y,
  baseClassName: h,
  maybePostfixModifierPosition: o,
  isExternal: E
}), Rv = (f) => {
  const {
    prefix: y,
    experimentalParseClassName: h
  } = f;
  let o = (E) => {
    const U = [];
    let R = 0, B = 0, _ = 0, g;
    const Y = E.length;
    for (let j = 0; j < Y; j++) {
      const k = E[j];
      if (R === 0 && B === 0) {
        if (k === nm) {
          U.push(E.slice(_, j)), _ = j + 1;
          continue;
        }
        if (k === "/") {
          g = j;
          continue;
        }
      }
      k === "[" ? R++ : k === "]" ? R-- : k === "(" ? B++ : k === ")" && B--;
    }
    const w = U.length === 0 ? E : E.slice(_);
    let F = w, te = !1;
    w.endsWith(Zf) ? (F = w.slice(0, -1), te = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      w.startsWith(Zf) && (F = w.slice(1), te = !0)
    );
    const oe = g && g > _ ? g - _ : void 0;
    return um(U, te, F, oe);
  };
  if (y) {
    const E = y + nm, U = o;
    o = (R) => R.startsWith(E) ? U(R.slice(E.length)) : um(Dv, !1, R, void 0, !0);
  }
  if (h) {
    const E = o;
    o = (U) => h({
      className: U,
      parseClassName: E
    });
  }
  return o;
}, Hv = (f) => {
  const y = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((h, o) => {
    y.set(h, 1e6 + o);
  }), (h) => {
    const o = [];
    let E = [];
    for (let U = 0; U < h.length; U++) {
      const R = h[U], B = R[0] === "[", _ = y.has(R);
      B || _ ? (E.length > 0 && (E.sort(), o.push(...E), E = []), o.push(R)) : E.push(R);
    }
    return E.length > 0 && (E.sort(), o.push(...E)), o;
  };
}, wv = (f) => ({
  cache: Uv(f.cacheSize),
  parseClassName: Rv(f),
  sortModifiers: Hv(f),
  ...zv(f)
}), Bv = /\s+/, qv = (f, y) => {
  const {
    parseClassName: h,
    getClassGroupId: o,
    getConflictingClassGroupIds: E,
    sortModifiers: U
  } = y, R = [], B = f.trim().split(Bv);
  let _ = "";
  for (let g = B.length - 1; g >= 0; g -= 1) {
    const Y = B[g], {
      isExternal: w,
      modifiers: F,
      hasImportantModifier: te,
      baseClassName: oe,
      maybePostfixModifierPosition: j
    } = h(Y);
    if (w) {
      _ = Y + (_.length > 0 ? " " + _ : _);
      continue;
    }
    let k = !!j, G = o(k ? oe.substring(0, j) : oe);
    if (!G) {
      if (!k) {
        _ = Y + (_.length > 0 ? " " + _ : _);
        continue;
      }
      if (G = o(oe), !G) {
        _ = Y + (_.length > 0 ? " " + _ : _);
        continue;
      }
      k = !1;
    }
    const P = F.length === 0 ? "" : F.length === 1 ? F[0] : U(F).join(":"), se = te ? P + Zf : P, Ae = se + G;
    if (R.indexOf(Ae) > -1)
      continue;
    R.push(Ae);
    const Re = E(G, k);
    for (let I = 0; I < Re.length; ++I) {
      const le = Re[I];
      R.push(se + le);
    }
    _ = Y + (_.length > 0 ? " " + _ : _);
  }
  return _;
}, Yv = (...f) => {
  let y = 0, h, o, E = "";
  for (; y < f.length; )
    (h = f[y++]) && (o = Em(h)) && (E && (E += " "), E += o);
  return E;
}, Em = (f) => {
  if (typeof f == "string")
    return f;
  let y, h = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (y = Em(f[o])) && (h && (h += " "), h += y);
  return h;
}, kv = (f, ...y) => {
  let h, o, E, U;
  const R = (_) => {
    const g = y.reduce((Y, w) => w(Y), f());
    return h = wv(g), o = h.cache.get, E = h.cache.set, U = B, B(_);
  }, B = (_) => {
    const g = o(_);
    if (g)
      return g;
    const Y = qv(_, h);
    return E(_, Y), Y;
  };
  return U = R, (..._) => U(Yv(..._));
}, jv = [], Ie = (f) => {
  const y = (h) => h[f] || jv;
  return y.isThemeGetter = !0, y;
}, zm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Tm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gv = /^\d+\/\d+$/, Xv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Lv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Vv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Zv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ln = (f) => Gv.test(f), fe = (f) => !!f && !Number.isNaN(Number(f)), Vl = (f) => !!f && Number.isInteger(Number(f)), Qf = (f) => f.endsWith("%") && fe(f.slice(0, -1)), bl = (f) => Xv.test(f), Kv = () => !0, Jv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Qv.test(f) && !Lv.test(f)
), Am = () => !1, Wv = (f) => Vv.test(f), $v = (f) => Zv.test(f), Fv = (f) => !V(f) && !Z(f), Iv = (f) => an(f, Nm, Am), V = (f) => zm.test(f), ha = (f) => an(f, Om, Jv), Lf = (f) => an(f, ag, fe), im = (f) => an(f, _m, Am), Pv = (f) => an(f, xm, $v), bi = (f) => an(f, Cm, Wv), Z = (f) => Tm.test(f), Pn = (f) => nn(f, Om), eg = (f) => nn(f, ng), cm = (f) => nn(f, _m), tg = (f) => nn(f, Nm), lg = (f) => nn(f, xm), Si = (f) => nn(f, Cm, !0), an = (f, y, h) => {
  const o = zm.exec(f);
  return o ? o[1] ? y(o[1]) : h(o[2]) : !1;
}, nn = (f, y, h = !1) => {
  const o = Tm.exec(f);
  return o ? o[1] ? y(o[1]) : h : !1;
}, _m = (f) => f === "position" || f === "percentage", xm = (f) => f === "image" || f === "url", Nm = (f) => f === "length" || f === "size" || f === "bg-size", Om = (f) => f === "length", ag = (f) => f === "number", ng = (f) => f === "family-name", Cm = (f) => f === "shadow", ug = () => {
  const f = Ie("color"), y = Ie("font"), h = Ie("text"), o = Ie("font-weight"), E = Ie("tracking"), U = Ie("leading"), R = Ie("breakpoint"), B = Ie("container"), _ = Ie("spacing"), g = Ie("radius"), Y = Ie("shadow"), w = Ie("inset-shadow"), F = Ie("text-shadow"), te = Ie("drop-shadow"), oe = Ie("blur"), j = Ie("perspective"), k = Ie("aspect"), G = Ie("ease"), P = Ie("animate"), se = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], Ae = () => [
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
  ], Re = () => [...Ae(), Z, V], I = () => ["auto", "hidden", "clip", "visible", "scroll"], le = () => ["auto", "contain", "none"], K = () => [Z, V, _], Be = () => [ln, "full", "auto", ...K()], Ze = () => [Vl, "none", "subgrid", Z, V], dt = () => ["auto", {
    span: ["full", Vl, Z, V]
  }, Vl, Z, V], Ye = () => [Vl, "auto", Z, V], Rt = () => ["auto", "min", "max", "fr", Z, V], Pe = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], ke = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], z = () => ["auto", ...K()], H = () => [ln, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...K()], M = () => [f, Z, V], ve = () => [...Ae(), cm, im, {
    position: [Z, V]
  }], pe = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], d = () => ["auto", "cover", "contain", tg, Iv, {
    size: [Z, V]
  }], N = () => [Qf, Pn, ha], D = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    g,
    Z,
    V
  ], q = () => ["", fe, Pn, ha], J = () => ["solid", "dashed", "dotted", "double"], ae = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], Q = () => [fe, Qf, cm, im], je = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    oe,
    Z,
    V
  ], xe = () => ["none", fe, Z, V], lt = () => ["none", fe, Z, V], Se = () => [fe, Z, V], zt = () => [ln, "full", ...K()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [bl],
      breakpoint: [bl],
      color: [Kv],
      container: [bl],
      "drop-shadow": [bl],
      ease: ["in", "out", "in-out"],
      font: [Fv],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [bl],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [bl],
      shadow: [bl],
      spacing: ["px", fe],
      text: [bl],
      "text-shadow": [bl],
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
        aspect: ["auto", "square", ln, V, Z, k]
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
        columns: [fe, V, Z, B]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": se()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": se()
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
        object: Re()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: I()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": I()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": I()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: le()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": le()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": le()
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
        inset: Be()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": Be()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": Be()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: Be()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: Be()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: Be()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: Be()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: Be()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: Be()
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
        z: [Vl, "auto", Z, V]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [ln, "full", "auto", B, ...K()]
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
        flex: [fe, ln, "auto", "initial", "none", V]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", fe, Z, V]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", fe, Z, V]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Vl, "first", "last", "none", Z, V]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": Ze()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: dt()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Ye()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Ye()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": Ze()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: dt()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Ye()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Ye()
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
        "auto-cols": Rt()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Rt()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: K()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": K()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": K()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Pe(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...ke(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...ke()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Pe()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...ke(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...ke(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Pe()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...ke(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...ke()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: K()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: K()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: K()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: K()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: K()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: K()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: K()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: K()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: K()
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
        "space-x": K()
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
        "space-y": K()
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
        text: ["base", h, Pn, ha]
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
        font: [o, Z, Lf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Qf, V]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [eg, V, y]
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
        tracking: [E, Z, V]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [fe, "none", Z, Lf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          U,
          ...K()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", Z, V]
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
        list: ["disc", "decimal", "none", Z, V]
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
        placeholder: M()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: M()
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
        decoration: [...J(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [fe, "from-font", "auto", Z, ha]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: M()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [fe, "auto", Z, V]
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
        indent: K()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Z, V]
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
        content: ["none", Z, V]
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
        bg: d()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Vl, Z, V],
          radial: ["", Z, V],
          conic: [Vl, Z, V]
        }, lg, Pv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: M()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: N()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: N()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: N()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: M()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: M()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: M()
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
        border: [...J(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...J(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: M()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": M()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": M()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": M()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": M()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": M()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": M()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": M()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": M()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: M()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...J(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [fe, Z, V]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", fe, Pn, ha]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: M()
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
          Y,
          Si,
          bi
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: M()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", w, Si, bi]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": M()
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
        ring: M()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [fe, ha]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": M()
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
        "inset-ring": M()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", F, Si, bi]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": M()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [fe, Z, V]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ae(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ae()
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
        "mask-linear-from": M()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": M()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": Q()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": Q()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": M()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": M()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": Q()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": Q()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": M()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": M()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": Q()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": Q()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": M()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": M()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": Q()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": Q()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": M()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": M()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": Q()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": Q()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": M()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": M()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": Q()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": Q()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": M()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": M()
      }],
      "mask-image-radial": [{
        "mask-radial": [Z, V]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": Q()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": Q()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": M()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": M()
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
        "mask-radial-at": Ae()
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
        "mask-conic-from": M()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": M()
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
        mask: d()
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
        mask: ["none", Z, V]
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
          Z,
          V
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: je()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [fe, Z, V]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [fe, Z, V]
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
          te,
          Si,
          bi
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": M()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", fe, Z, V]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [fe, Z, V]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", fe, Z, V]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [fe, Z, V]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", fe, Z, V]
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
          Z,
          V
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": je()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [fe, Z, V]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [fe, Z, V]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", fe, Z, V]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [fe, Z, V]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", fe, Z, V]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [fe, Z, V]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [fe, Z, V]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", fe, Z, V]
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
        "border-spacing": K()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": K()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": K()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Z, V]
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
        duration: [fe, "initial", Z, V]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", G, Z, V]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [fe, Z, V]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", P, Z, V]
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
        perspective: [j, Z, V]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": Re()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: xe()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": xe()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": xe()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": xe()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: lt()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": lt()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": lt()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": lt()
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
        skew: Se()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Se()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Se()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [Z, V, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: Re()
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
        translate: zt()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": zt()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": zt()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": zt()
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
        accent: M()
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
        caret: M()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Z, V]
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
        "scroll-m": K()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": K()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": K()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": K()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": K()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": K()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": K()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": K()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": K()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": K()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": K()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": K()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": K()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": K()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": K()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": K()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": K()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": K()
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
        "will-change": ["auto", "scroll", "contents", "transform", Z, V]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...M()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [fe, Pn, ha, Lf]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...M()]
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
}, ig = /* @__PURE__ */ kv(ug);
function va(...f) {
  return ig(gm(f));
}
function fm(f, y) {
  if (typeof f == "function")
    return f(y);
  f != null && (f.current = y);
}
function cg(...f) {
  return (y) => {
    let h = !1;
    const o = f.map((E) => {
      const U = fm(E, y);
      return !h && typeof U == "function" && (h = !0), U;
    });
    if (h)
      return () => {
        for (let E = 0; E < o.length; E++) {
          const U = o[E];
          typeof U == "function" ? U() : fm(f[E], null);
        }
      };
  };
}
var Vf = { exports: {} }, eu = {};
var om;
function fg() {
  if (om) return eu;
  om = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function h(o, E, U) {
    var R = null;
    if (U !== void 0 && (R = "" + U), E.key !== void 0 && (R = "" + E.key), "key" in E) {
      U = {};
      for (var B in E)
        B !== "key" && (U[B] = E[B]);
    } else U = E;
    return E = U.ref, {
      $$typeof: f,
      type: o,
      key: R,
      ref: E !== void 0 ? E : null,
      props: U
    };
  }
  return eu.Fragment = y, eu.jsx = h, eu.jsxs = h, eu;
}
var sm;
function og() {
  return sm || (sm = 1, Vf.exports = fg()), Vf.exports;
}
var rm = og();
// @__NO_SIDE_EFFECTS__
function sg(f) {
  const y = /* @__PURE__ */ dg(f), h = $.forwardRef((o, E) => {
    const { children: U, ...R } = o, B = $.Children.toArray(U), _ = B.find(hg);
    if (_) {
      const g = _.props.children, Y = B.map((w) => w === _ ? $.Children.count(g) > 1 ? $.Children.only(null) : $.isValidElement(g) ? g.props.children : null : w);
      return /* @__PURE__ */ rm.jsx(y, { ...R, ref: E, children: $.isValidElement(g) ? $.cloneElement(g, void 0, Y) : null });
    }
    return /* @__PURE__ */ rm.jsx(y, { ...R, ref: E, children: U });
  });
  return h.displayName = `${f}.Slot`, h;
}
var rg = /* @__PURE__ */ sg("Slot");
// @__NO_SIDE_EFFECTS__
function dg(f) {
  const y = $.forwardRef((h, o) => {
    const { children: E, ...U } = h;
    if ($.isValidElement(E)) {
      const R = vg(E), B = yg(U, E.props);
      return E.type !== $.Fragment && (B.ref = o ? cg(o, R) : R), $.cloneElement(E, B);
    }
    return $.Children.count(E) > 1 ? $.Children.only(null) : null;
  });
  return y.displayName = `${f}.SlotClone`, y;
}
var mg = /* @__PURE__ */ Symbol("radix.slottable");
function hg(f) {
  return $.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === mg;
}
function yg(f, y) {
  const h = { ...y };
  for (const o in y) {
    const E = f[o], U = y[o];
    /^on[A-Z]/.test(o) ? E && U ? h[o] = (...B) => {
      const _ = U(...B);
      return E(...B), _;
    } : E && (h[o] = E) : o === "style" ? h[o] = { ...E, ...U } : o === "className" && (h[o] = [E, U].filter(Boolean).join(" "));
  }
  return { ...f, ...h };
}
function vg(f) {
  let y = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, h = y && "isReactWarning" in y && y.isReactWarning;
  return h ? f.ref : (y = Object.getOwnPropertyDescriptor(f, "ref")?.get, h = y && "isReactWarning" in y && y.isReactWarning, h ? f.props.ref : f.props.ref || f.ref);
}
const gg = pv(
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
function ge({
  className: f,
  variant: y = "default",
  size: h = "default",
  asChild: o = !1,
  ...E
}) {
  const U = o ? rg : "button";
  return /* @__PURE__ */ $.createElement(
    U,
    {
      "data-slot": "button",
      "data-variant": y,
      "data-size": h,
      className: va(gg({ variant: y, size: h, className: f })),
      ...E
    }
  );
}
function pg({ className: f, ...y }) {
  return /* @__PURE__ */ $.createElement(
    "div",
    {
      "data-slot": "card",
      className: va(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        f
      ),
      ...y
    }
  );
}
function bg({ className: f, ...y }) {
  return /* @__PURE__ */ $.createElement(
    "div",
    {
      "data-slot": "card-header",
      className: va(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        f
      ),
      ...y
    }
  );
}
function Sg({ className: f, ...y }) {
  return /* @__PURE__ */ $.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: va("leading-none font-semibold", f),
      ...y
    }
  );
}
function Eg({ className: f, ...y }) {
  return /* @__PURE__ */ $.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: va("text-sm text-muted-foreground", f),
      ...y
    }
  );
}
function zg({ className: f, ...y }) {
  return /* @__PURE__ */ $.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: va("px-6", f),
      ...y
    }
  );
}
function zi({ className: f, type: y, ...h }) {
  return /* @__PURE__ */ $.createElement(
    "input",
    {
      type: y,
      "data-slot": "input",
      className: va(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        f
      ),
      ...h
    }
  );
}
function Tg({ value: f, slot: y }) {
  const [h, o] = $.useState(""), [E, U] = $.useState(null), [R, B] = $.useState(!1), [_, g] = $.useState(""), [Y, w] = $.useState(!1);
  s.useEffect(() => {
    let k = !0;
    const G = async () => {
      const se = await window.__TAURI__.core.invoke("ssh_unlocked").catch(() => !1);
      k && w(se === !0);
    };
    G();
    const P = window.setInterval(G, 3e3);
    return () => {
      k = !1, window.clearInterval(P);
    };
  }, []);
  async function F(k) {
    B(!0), g(
      k ? "Enter your fresh PIN in the native YubiKey dialog." : "Checking saved certificate…"
    );
    try {
      const G = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: k, slot: y }
      );
      U(G), k && w(!0), g(
        G.enabled ? G.path ? k ? "Keep the client in the tray to allow new SSH connections." : "Saved certificate verified." : "Unlock SSH to issue a certificate for this key." : "SSH issuer not configured for this build."
      );
    } catch (G) {
      U(null), g(String(G));
    } finally {
      B(!1);
    }
  }
  s.useEffect(() => {
    F(!1);
  }, [f]);
  const [te, oe] = $.useState("");
  s.useEffect(() => {
    const k = Uint8Array.from(
      atob(f.split(" ")[1]),
      (G) => G.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", k).then((G) => {
      oe(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(G))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => o("Could not verify fingerprint."));
  }, [f]);
  async function j() {
    try {
      await navigator.clipboard.writeText(f), o("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      o("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ s.createElement("article", null, /* @__PURE__ */ s.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ s.createElement(mm, { size: 18 }), " SSH access · Slot ", y), /* @__PURE__ */ s.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ s.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, Y ? "The tray agent is unlocked." : "Connect to a configured host to unlock with your PIV PIN. You can also unlock here before testing.", " ", "Lock from the tray at any time. The deadline never extends. Active connections remain open."), /* @__PURE__ */ s.createElement("p", { role: "status" }, _), E?.expires && /* @__PURE__ */ s.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ s.createElement("p", null, E.principal, " · Expires", " ", new Date(E.expires * 1e3).toLocaleString()), /* @__PURE__ */ s.createElement("code", { className: "block break-all text-xs select-all" }, E.path)), /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ s.createElement(
    ge,
    {
      disabled: Y || R || !te || E?.enabled === !1,
      onClick: () => F(!0)
    },
    Y ? "SSH unlocked" : "Unlock SSH for 5 hours"
  ), Y && /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: async () => {
    await window.__TAURI__.core.invoke("lock_ssh"), w(!1), g("SSH locked. Open connections remain active.");
  } }, "Lock SSH now"), /* @__PURE__ */ s.createElement(
    ge,
    {
      variant: "outline",
      disabled: R,
      onClick: () => F(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ s.createElement("p", { className: "break-all font-mono text-xs" }, te), E?.enabled === !1 && /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ s.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ s.createElement(ge, { disabled: !te, onClick: j }, /* @__PURE__ */ s.createElement(fv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ s.createElement("p", { "aria-live": "polite" }, h)), E && (!E.enabled || E.path) && /* @__PURE__ */ s.createElement(
    Ag,
    {
      key: E.path || f,
      publicKey: f,
      principal: E.principal
    }
  ));
}
function Ag({
  publicKey: f,
  principal: y
}) {
  const [h, o] = $.useState(!1), [E, U] = $.useState([]), [R, B] = $.useState(""), [_, g] = $.useState(""), Y = E.length === 2 && E.every((te) => te.authenticated);
  function w() {
    U([]), g(""), B("");
  }
  async function F(te) {
    if (te.preventDefault(), h) return;
    const oe = new FormData(te.currentTarget), j = (P) => String(oe.get(P) || "").trim(), k = [j("first"), j("second")], G = j("user");
    if (w(), !G || k.some((P) => !P) || k[0].toLowerCase() === k[1].toLowerCase()) {
      B("Enter your username and two different hosts.");
      return;
    }
    o(!0), B(
      "Checking both hosts with the tray agent. Cancel an unexpected PIN prompt."
    );
    try {
      const P = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: G, hosts: k, key: f, certificate: !!y }
      );
      U(P), B(
        P.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (P) {
      B(String(P));
    } finally {
      o(!1);
    }
  }
  return /* @__PURE__ */ s.createElement(
    "form",
    {
      onSubmit: F,
      onChange: w,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ s.createElement("h2", { className: "font-semibold" }, y ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ s.createElement("fieldset", { className: "grid gap-3", disabled: h }, /* @__PURE__ */ s.createElement("label", null, y ? "Certificate principal" : "SSH username", /* @__PURE__ */ s.createElement(
      zi,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: y || "",
        readOnly: !!y,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ s.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ s.createElement("label", null, "First host", /* @__PURE__ */ s.createElement(
      zi,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ s.createElement("label", null, "Second host", /* @__PURE__ */ s.createElement(
      zi,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ s.createElement(ge, { type: "submit", variant: "outline" }, h ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ s.createElement("p", { role: "status" }, R),
    E.map((te) => /* @__PURE__ */ s.createElement("p", { key: te.host, className: "break-all" }, /* @__PURE__ */ s.createElement("strong", null, te.host), " · ", te.detail)),
    Y && /* @__PURE__ */ s.createElement("section", null, /* @__PURE__ */ s.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ s.createElement("p", null, "Count PIN entries across both machines."), /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((te) => /* @__PURE__ */ s.createElement(
      ge,
      {
        type: "button",
        key: te,
        variant: _ === te ? "default" : "outline",
        "aria-pressed": _ === te,
        onClick: () => g(te)
      },
      te
    ))), /* @__PURE__ */ s.createElement("p", { "aria-live": "polite" }, _ === "One" ? "One PIN covered both hosts in this test." : _ === "None" ? "Both logins worked without a fresh PIN. The current SSH window is still active." : _ ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function _g(f, y) {
  function h(j) {
    const k = new Set(j.ekuOids ?? []), G = [];
    return k.has("1.3.6.1.5.5.7.3.2") && G.push("mTLS / client authentication"), k.has("1.3.6.1.5.5.7.3.4") && G.push("S/MIME email protection"), k.has("1.3.6.1.4.1.311.10.3.12") && G.push("Office document signing"), k.has("1.3.6.1.5.5.7.3.3") && G.push("code signing"), !G.length && k.size && G.push("Other certificate usage"), G.length || G.push("No enhanced key usage listed"), G.join(" / ");
  }
  function o(j) {
    const k = Date.parse(j);
    return Number.isNaN(k) ? "Unknown" : new Date(k).toLocaleDateString();
  }
  function E(j) {
    const k = Date.parse(j.notAfter);
    return !Number.isNaN(k) && k <= Date.now();
  }
  function U(j) {
    return j.expected_eku_oids ?? j.expectedEkuOids ?? [];
  }
  function R(j, k) {
    if (!k) return !0;
    const G = k.toLowerCase();
    return (j.simpleName ?? "").toLowerCase() === G || (j.subject ?? "").split(",").some((P) => P.trim().toLowerCase() === `cn=${G}`) || (j.dnsNames ?? []).some(
      (P) => P.toLowerCase() === G
    ) || (j.emailNames ?? []).some(
      (P) => P.toLowerCase() === G
    );
  }
  function B(j) {
    const k = f?.profiles ?? [], G = new Map(
      (f?.profileIdentities ?? []).map((P) => [P.profileId, P])
    );
    return k.filter((P) => {
      const se = U(P), Ae = G.get(P.id), Re = Ae ? R(j, Ae.identity) || Ae.san && R(j, Ae.san) : !1, I = se.length > 0 ? se.every((le) => (j.ekuOids ?? []).includes(le)) : !0;
      return Re || !f?.session && I;
    });
  }
  function _() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((j) => j.pki_mount ?? j.pkiMount).filter(Boolean)
      )
    ];
  }
  function g(j) {
    const G = B(j).map((se) => se.pki_mount ?? se.pkiMount).find(Boolean);
    if (G) return G;
    const P = _();
    return P.length === 1 ? P[0] : null;
  }
  function Y(j) {
    const k = (j.issuer ?? "").toLowerCase();
    return k.includes("northlake pki") || k.includes("northlake identity issuing ca") || k.includes("openbao");
  }
  function w(j) {
    return B(j).length > 0 || Y(j);
  }
  function F(j) {
    const k = j.issuer?.trim().toLowerCase();
    return k && k === j.subject?.trim().toLowerCase() ? !1 : !!(j.thumbprint && [...y.values()].some(
      (P) => P.some((se) => se.thumbprint?.toLowerCase() === j.thumbprint.toLowerCase())
    ) || Y(j) || /\bnorthlake\b/i.test(k || ""));
  }
  function te(j) {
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
  function oe(j, k = 14) {
    const G = Date.parse(j.notAfter);
    return !Number.isNaN(G) && G > Date.now() && G <= Date.now() + k * 24 * 60 * 60 * 1e3;
  }
  return {
    certificatePurpose: h,
    formatCertificateDate: o,
    isExpired: E,
    matchingConfiguredProfiles: B,
    pkiMountForCertificate: g,
    isAppManageableCertificate: w,
    isWindowsManagementCandidate: F,
    tlsReadiness: te,
    expiringSoon: oe
  };
}
const Ei = [
  ["address", "OpenBao address", "HTTPS only, without a path."],
  ["namespace", "Namespace (optional)", "Blank uses the root namespace."],
  ["authMount", "Auth mount", "Path of the OIDC auth method."],
  ["oidcRole", "OIDC role", "Role assigned for sign-in."]
];
function xg(f) {
  const y = {}, h = f.address;
  try {
    const o = new URL(h);
    if (!/^https:\/\/[^/?#\\]+\/?$/i.test(h) || o.protocol !== "https:" || o.username || o.password || !o.hostname)
      throw new Error();
  } catch {
    y.address = "Enter an HTTPS address without a path or credentials.";
  }
  (new TextEncoder().encode(f.namespace).length > 256 || /[\x00-\x1f\x7f-\x9f]/.test(f.namespace)) && (y.namespace = "Use up to 256 bytes and no control characters.");
  for (const o of ["authMount", "oidcRole"])
    /^[a-zA-Z0-9_-]+$/.test(f[o]) || (y[o] = "Use letters, numbers, hyphens or underscores.");
  return y;
}
function Ng({ status: f, blocked: y, onConnectionFailure: h }) {
  const o = Object.fromEntries(Ei.map(([I]) => [I, f.serverSettings[I] ?? ""])), [E, U] = $.useState(o), [R, B] = $.useState(o), [_, g] = $.useState(f.serverOverride), [Y, w] = $.useState(!1), [F, te] = $.useState(null), [oe, j] = $.useState(""), k = Object.fromEntries(Ei.map(([I]) => [I, E[I].trim()])), G = Ei.some(([I]) => k[I] !== (R ?? o)[I]), P = xg(k), se = y || !!f.session || !!oe, Ae = window.__TAURI__.core.invoke;
  async function Re(I) {
    j(I), te(null);
    try {
      if (I === "check") {
        const le = await Ae("check_openbao_connection");
        te({ text: `Active server reachable${le.version ? ` · OpenBao ${le.version}` : ""}.` }), h(!1);
      } else I === "save" ? (await Ae("save_server_settings", {
        settings: { ...k, namespace: k.namespace || null, schemaVersion: 1 }
      }), B(k), g(!0), w(!0)) : (await Ae("reset_server_settings"), B(null), g(!1), U(o), w(!0));
    } catch (le) {
      te({ text: String(le), error: !0 }), I === "check" && h(!0);
    } finally {
      j("");
    }
  }
  return /* @__PURE__ */ s.createElement(s.Fragment, null, (G || Y) && /* @__PURE__ */ s.createElement("p", { className: "text-sm" }, "Active server: ", /* @__PURE__ */ s.createElement("strong", null, o.address || "Not configured")), /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ s.createElement(
    ge,
    {
      type: "button",
      variant: "outline",
      disabled: y || !!oe || !f.configured,
      onClick: () => {
        Re("check");
      }
    },
    oe === "check" ? "Checking connection…" : "Check active connection"
  ), /* @__PURE__ */ s.createElement("span", { className: "text-sm text-muted-foreground" }, G ? "Unsaved edits" : Y ? "Saved · restart required" : _ ? "Saved per-user settings" : "Built-in defaults")), Y && /* @__PURE__ */ s.createElement("p", { className: "text-sm" }, "Exit from the tray and reopen to apply saved settings."), F && /* @__PURE__ */ s.createElement("p", { role: F.error ? "alert" : "status" }, F.text), f.session && /* @__PURE__ */ s.createElement("p", { className: "text-sm" }, "Sign out to edit settings."), f.serverSettingsLoadFailed && !Y && /* @__PURE__ */ s.createElement("p", { role: "alert" }, "Saved settings could not be loaded. Built-in defaults are active."), /* @__PURE__ */ s.createElement("form", { noValidate: !0, onSubmit: (I) => {
    I.preventDefault(), !se && G && !Object.keys(P).length && Re("save");
  } }, /* @__PURE__ */ s.createElement("fieldset", { disabled: se, className: "server-fields" }, Ei.map(([I, le, K]) => /* @__PURE__ */ s.createElement("div", { key: I, className: I === "address" || I === "namespace" ? "col-span-full" : "" }, /* @__PURE__ */ s.createElement("label", { htmlFor: `server-${I}` }, le), /* @__PURE__ */ s.createElement(
    zi,
    {
      id: `server-${I}`,
      name: I,
      value: E[I],
      autoComplete: "off",
      spellCheck: !1,
      "aria-invalid": !!P[I],
      "aria-describedby": `server-help-${I}`,
      onChange: (Be) => U({ ...E, [I]: Be.target.value })
    }
  ), /* @__PURE__ */ s.createElement("span", { id: `server-help-${I}`, className: P[I] ? "text-sm text-destructive" : "text-sm text-muted-foreground" }, P[I] ?? K))), /* @__PURE__ */ s.createElement("div", { className: "col-span-full flex flex-wrap gap-2" }, /* @__PURE__ */ s.createElement(ge, { type: "submit", disabled: !G || !!Object.keys(P).length }, oe === "save" ? "Saving…" : "Save settings"), G && /* @__PURE__ */ s.createElement(ge, { type: "button", variant: "outline", onClick: () => U(R ?? o) }, "Discard edits"), /* @__PURE__ */ s.createElement(
    ge,
    {
      type: "button",
      variant: "outline",
      disabled: !_ && !(f.serverSettingsLoadFailed && !Y),
      onClick: () => {
        confirm("Restore built-in server defaults after restart?") && Re("reset");
      }
    },
    "Restore defaults"
  )))));
}
const { invoke: rt } = window.__TAURI__.core, Og = [
  ["mTLS", hm],
  ["SSH", mm],
  ["Inventory", ym],
  ["Trust", vv],
  ["Settings", hv]
], Cg = ["9a", "9c", "9d", "9e"];
function tu({ title: f, value: y, set: h, items: o }) {
  return /* @__PURE__ */ s.createElement("label", null, f, /* @__PURE__ */ s.createElement("select", { value: y, onChange: (E) => h(E.target.value) }, o.map((E) => /* @__PURE__ */ s.createElement("option", { key: E }, E))));
}
function Zl({ title: f, detail: y, children: h }) {
  return /* @__PURE__ */ s.createElement(pg, null, /* @__PURE__ */ s.createElement(bg, null, /* @__PURE__ */ s.createElement(Sg, null, /* @__PURE__ */ s.createElement("h2", null, f)), y && /* @__PURE__ */ s.createElement(Eg, null, y)), /* @__PURE__ */ s.createElement(zg, { className: "space-y-4" }, h));
}
function Mg() {
  const [f, y] = $.useState(null), [h, o] = $.useState("mTLS"), [E, U] = $.useState("Windows"), [R, B] = $.useState(""), [_, g] = $.useState(!1), [Y, w] = $.useState(""), [F, te] = $.useState(""), [oe, j] = $.useState(!1), k = $.useRef(!1), G = Y === "connecting" || Y === "browser" || Y === "cancelling", [P, se] = $.useState("9a"), [Ae, Re] = $.useState("eccp256"), [I, le] = $.useState("once"), [K, Be] = $.useState("never"), [Ze, dt] = $.useState("9a"), [Ye, Rt] = $.useState("never"), Pe = $.useRef(0), ke = $.useRef(!1);
  async function z() {
    const A = ++Pe.current;
    y((X) => X?.loadError !== void 0 ? null : X);
    try {
      const X = await rt("get_app_status");
      if (A !== Pe.current) return;
      y((be) => ({
        roots: [],
        personal: [],
        card: [],
        ...be,
        status: X,
        index: X.session ? be?.index ?? /* @__PURE__ */ new Map() : /* @__PURE__ */ new Map(),
        statusError: "",
        errors: ["", "", "", ""],
        loading: [!0, !0, !0, !!X.session]
      })), await Promise.all([
        ["roots", "list_embedded_roots"],
        ["personal", "list_all_personal_certificates"],
        ["card", "list_yubikey_certificates"],
        ["index", X.session ? "list_certificate_status" : null]
      ].map(async ([be, Ee], ot) => {
        if (!Ee) return;
        let at = [], wt = "";
        try {
          at = await rt(Ee);
        } catch (ht) {
          wt = String(ht);
        }
        if (A !== Pe.current) return;
        const Qe = be === "index" ? new Map(at.map((ht) => [ht.profileId, ht.certificates])) : at;
        y((ht) => ({
          ...ht,
          [be]: Qe,
          errors: ht.errors.map((el, Wt) => Wt === ot ? wt : el),
          loading: ht.loading.map((el, Wt) => Wt === ot ? !1 : el)
        }));
      }));
    } catch (X) {
      A === Pe.current && y((be) => be?.status ? { ...be, statusError: String(X) } : { loadError: String(X) });
    }
  }
  $.useEffect(() => {
    let A = !1;
    const X = window.__TAURI__.event.listen("session-changed", () => {
      A || z();
    }), be = window.__TAURI__.event.listen("login-browser-opened", () => {
      A || w((Ee) => Ee === "connecting" ? "browser" : Ee);
    });
    return z(), () => {
      A = !0, X.then((Ee) => Ee()), be.then((Ee) => Ee());
    };
  }, []);
  async function H(A, X = "Working…") {
    if (!ke.current) {
      ke.current = !0, g(!0), B(X);
      try {
        B(await A() || "Done.");
      } catch (be) {
        B(String(be));
      } finally {
        await z(), ke.current = !1, g(!1);
      }
    }
  }
  if (!f || f.loadError !== void 0)
    return /* @__PURE__ */ s.createElement("main", { className: "grid min-h-dvh place-content-center gap-3 text-center" }, f ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("p", { role: "alert" }, "Could not open OpenBao Certificates. ", f.loadError), /* @__PURE__ */ s.createElement(ge, { className: "justify-self-center", onClick: z }, "Retry")) : /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("p", { id: "startup-progress-label" }, "Loading OpenBao settings…"), /* @__PURE__ */ s.createElement(
      "progress",
      {
        className: "h-2 w-56 justify-self-center accent-current",
        "aria-labelledby": "startup-progress-label"
      }
    )));
  const { status: M, roots: ve, personal: pe, card: d, index: N, errors: D, loading: q } = f, J = M.session, ae = _g(M, N), Q = d.find((A) => A.slot === Ze), je = Q?.sshPublicKey, xe = (M.profiles || []).filter((A) => !A.ssh_piv), lt = (M.profiles || []).find((A) => A.ssh_piv), Se = d.find((A) => A.slot === P);
  function zt(A, X = null) {
    const be = !!A.ssh_piv, Ee = be ? "9d" : X?.slot || P, ot = be ? "rsa2048" : Ae, at = be ? "once" : I, wt = be ? Ye : K;
    confirm(
      X ? X.certificate ? "Reuse the key in " + Ee + " and replace certificate " + X.certificate.serialNumber + "?" : "Resume with the existing key in " + Ee + " for " + A.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + ot + " key in " + Ee + "? PIN " + at + ", touch " + wt + ". Interrupted issuance may leave a key on the card."
    ) && H(async () => {
      let Qe;
      try {
        Qe = await rt("issue_yubikey_certificate", {
          request: {
            profileId: A.id,
            slot: Ee,
            algorithm: ot,
            pinPolicy: at,
            touchPolicy: wt,
            replaceExisting: !!X,
            expectedThumbprint: X?.certificate?.thumbprint ?? null
          }
        });
      } catch (ht) {
        return String(ht) + " · Check slot " + Ee + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + Qe.thumbprint + " · " + (Qe.warnings || []).join(" ");
    }, `Requesting certificate for slot ${Ee}…`);
  }
  const Kl = [], Ht = [];
  for (const A of pe) {
    const X = A.thumbprint?.toLowerCase(), be = d.filter((at) => X && at.certificate?.thumbprint?.toLowerCase() === X), Ee = !!X && [...N.values()].some((at) => at.some((wt) => wt.thumbprint?.toLowerCase() === X)), ot = be.length ? `Also on PIV ${be.map((at) => at.slot).join(", ")}` : Ee ? "In configured profile inventory" : null;
    (ot ? Kl : Ht).push({ c: A, related: ot });
  }
  function Jl(A, X = null, be = null) {
    const Ee = ae.pkiMountForCertificate(A), ot = ae.isAppManageableCertificate(A) && (X || ae.isWindowsManagementCandidate(A)), at = ae.isExpired(A), wt = Date.parse(A.notBefore), Qe = Date.parse(A.notAfter), ht = at ? "Expired" : wt > Date.now() ? "Not yet valid" : ae.expiringSoon(A) ? "Expires soon" : Number.isFinite(wt) && Number.isFinite(Qe) ? "Within validity dates" : "Validity unknown", el = ae.tlsReadiness(A), Wt = ae.matchingConfiguredProfiles(A), Tt = !X && !ot && at;
    function Ai() {
      confirm("Remove this certificate from the YubiKey only? The private key and any Windows copy remain. This does not revoke the certificate.") && H(async () => (await rt("remove_yubikey_certificate", {
        request: { slot: X.slot, serialNumber: A.serialNumber, thumbprint: A.thumbprint, pkiMount: null, revoke: !1 }
      }), "Certificate removed from slot 9d. The key remains and the certificate was not revoked."), "Confirm the certificate in the Windows dialog.");
    }
    function lu() {
      confirm(
        Tt ? "Remove this expired local Windows copy only?" : "Revoke " + A.serialNumber + " at " + Ee + " and remove the certificate? SSH access remains active. " + (X ? "The key remains in slot " + X.slot + "." : "")
      ) && H(async () => (X ? await rt("remove_yubikey_certificate", {
        request: {
          slot: X.slot,
          serialNumber: A.serialNumber,
          pkiMount: Ee
        }
      }) : await rt("remove_personal_certificate", {
        request: {
          thumbprint: A.thumbprint,
          serialNumber: Tt ? "" : A.serialNumber,
          pkiMount: Tt ? null : Ee,
          revoke: !Tt
        }
      }), Tt ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ s.createElement("article", { key: A.thumbprint }, /* @__PURE__ */ s.createElement("div", { className: "cert-heading" }, /* @__PURE__ */ s.createElement("strong", null, A.simpleName || A.subject || A.thumbprint || "Unknown certificate"), /* @__PURE__ */ s.createElement("span", null, ht)), /* @__PURE__ */ s.createElement("p", null, ae.certificatePurpose(A), " ·", " ", X ? A.hasPrivateKey ? "Key detected in slot" : "No key detected" : A.hasPrivateKey === !0 ? "Key association present" : A.hasPrivateKey === !1 ? "No key association" : "Key association unknown"), /* @__PURE__ */ s.createElement("dl", { className: "inventory-metadata" }, /* @__PURE__ */ s.createElement("dt", null, "Issuer"), /* @__PURE__ */ s.createElement("dd", null, A.issuer?.trim() || "Unknown"), /* @__PURE__ */ s.createElement("dt", null, "Expires"), /* @__PURE__ */ s.createElement("dd", null, ae.formatCertificateDate(A.notAfter)), /* @__PURE__ */ s.createElement("dt", null, "Store"), /* @__PURE__ */ s.createElement("dd", null, X ? `YubiKey PIV · ${X.slot}` : "Windows · Current User → Personal"), !X && /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("dt", null, "Source"), /* @__PURE__ */ s.createElement("dd", null, "Unknown", be ? ` · ${be}` : ""))), X && Wt.length > 0 && /* @__PURE__ */ s.createElement("p", null, "Profiles: ", Wt.map((Wl) => Wl.label).join(", ")), /* @__PURE__ */ s.createElement("details", null, /* @__PURE__ */ s.createElement("summary", null, "Certificate details"), /* @__PURE__ */ s.createElement("p", null, "Subject · ", A.subject || "Unknown"), /* @__PURE__ */ s.createElement("p", null, "Serial · ", A.serialNumber || "Unknown"), /* @__PURE__ */ s.createElement("p", null, "Thumbprint · ", A.thumbprint || "Unknown"), el.message && /* @__PURE__ */ s.createElement("p", null, el.message), /* @__PURE__ */ s.createElement("p", null, [...A.emailNames || [], ...A.dnsNames || []].join(", "))), /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap gap-2" }, X?.slot === "9d" && /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: Ai }, "Remove certificate from 9d only"), X && ot && X.hasPrivateKey && Wt.map((Wl) => /* @__PURE__ */ s.createElement(
      ge,
      {
        key: Wl.id,
        disabled: !J,
        onClick: () => zt(Wl, X)
      },
      "Renew ",
      Wl.label
    )), (ot || Tt) && /* @__PURE__ */ s.createElement(
      ge,
      {
        variant: "destructive",
        disabled: !Tt && (!J || !Ee),
        onClick: lu
      },
      Tt ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function ga() {
    if (k.current) {
      w("cancelling");
      try {
        await rt("cancel_login");
      } catch (A) {
        te(String(A)), w("browser");
      }
      return;
    }
    k.current = !0, w("connecting"), te(""), B("");
    try {
      const A = await rt("login");
      y((X) => X?.status ? { ...X, status: { ...X.status, session: A } } : X), j(!1);
    } catch (A) {
      String(A) === "Authentication was cancelled" ? B("Sign-in cancelled.") : te(String(A));
    } finally {
      k.current = !1, w(""), await z();
    }
  }
  return /* @__PURE__ */ s.createElement("main", null, /* @__PURE__ */ s.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("small", null, M.deploymentName), /* @__PURE__ */ s.createElement("h1", null, "Certificates")), /* @__PURE__ */ s.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ s.createElement(
    ge,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: _ || G,
      onClick: z
    },
    /* @__PURE__ */ s.createElement(dv, { size: 16 })
  ), /* @__PURE__ */ s.createElement(
    ge,
    {
      disabled: _ || !M.configured || Y === "cancelling",
      onClick: () => J ? H(async () => (await rt("logout"), "Signed out.")) : ga()
    },
    G ? "Cancel sign-in" : J ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ s.createElement("p", { role: G ? "status" : void 0 }, Y === "connecting" ? "Connecting to OpenBao…" : Y === "browser" ? "Waiting for sign-in in your browser…" : Y === "cancelling" ? "Cancelling sign-in…" : J ? `Signed in as ${J.identity} · Session expires ${new Date(J.expiresAt * 1e3).toLocaleString()}` : "Signed out"), !M.configured && /* @__PURE__ */ s.createElement("p", { role: "alert" }, M.configurationMessage), /* @__PURE__ */ s.createElement("nav", { className: "flex flex-wrap gap-1" }, Og.map(([A, X]) => /* @__PURE__ */ s.createElement(
    ge,
    {
      key: A,
      variant: h === A ? "default" : "ghost",
      "aria-pressed": h === A,
      onClick: () => o(A)
    },
    /* @__PURE__ */ s.createElement(X, { size: 15 }),
    A
  ))), f.statusError && /* @__PURE__ */ s.createElement("div", { role: "alert" }, /* @__PURE__ */ s.createElement("p", null, "Could not refresh OpenBao settings. ", f.statusError), /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap gap-2 mt-2" }, /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: z }, "Retry"), /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: () => o("Settings") }, "Server settings"))), F && /* @__PURE__ */ s.createElement("div", { role: "alert" }, /* @__PURE__ */ s.createElement("p", null, F), /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap gap-2 mt-2" }, !G && !J && /* @__PURE__ */ s.createElement(ge, { variant: "outline", disabled: _ || !M.configured, onClick: ga }, "Retry sign-in"), /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: () => o("Settings") }, "Server settings"))), R && /* @__PURE__ */ s.createElement("p", { role: "status" }, R), /* @__PURE__ */ s.createElement("fieldset", { disabled: _ || G }, /* @__PURE__ */ s.createElement("div", { className: "server-panel", hidden: h !== "Settings" && !(h === "mTLS" && (!M.configured || M.serverSettingsLoadFailed || f.statusError || F || oe)) }, /* @__PURE__ */ s.createElement(Zl, { title: "Server settings" }, /* @__PURE__ */ s.createElement(Ng, { status: M, blocked: _ || G, onConnectionFailure: j }))), h === "mTLS" && /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(
    Zl,
    {
      title: (M.deploymentName || "Northlake") + " mTLS",
      detail: "Choose where to create the private key for browser and client authentication."
    },
    /* @__PURE__ */ s.createElement("div", { role: "group", "aria-label": "Private key location", className: "key-location" }, /* @__PURE__ */ s.createElement(
      ge,
      {
        "aria-pressed": E === "Windows",
        variant: E === "Windows" ? "default" : "outline",
        onClick: () => U("Windows")
      },
      /* @__PURE__ */ s.createElement(hm, { size: 16 }),
      " Windows"
    ), /* @__PURE__ */ s.createElement(
      ge,
      {
        "aria-pressed": E === "YubiKey",
        variant: E === "YubiKey" ? "default" : "outline",
        onClick: () => U("YubiKey")
      },
      /* @__PURE__ */ s.createElement(ym, { size: 16 }),
      " YubiKey PIV"
    )),
    /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, E === "Windows" ? "No USB key needed. New keys are non-exportable software keys for this Windows user, on this PC." : "Use a compatible PC with your YubiKey connected. The key stays on the card; PIN and touch depend on the slot policy.")
  ), E === "Windows" ? /* @__PURE__ */ s.createElement(
    Zl,
    {
      title: "Windows personal store",
      detail: "New keys use the Microsoft Software Key Storage Provider."
    },
    q[3] && /* @__PURE__ */ s.createElement("p", { role: "status" }, "Checking installed profile certificates…"),
    D[3] && /* @__PURE__ */ s.createElement("p", { role: "alert" }, D[3]),
    !xe.length && /* @__PURE__ */ s.createElement("p", null, "No profiles configured."),
    xe.map((A) => {
      const X = N.get(A.id) || [];
      return /* @__PURE__ */ s.createElement("article", { key: A.id }, /* @__PURE__ */ s.createElement("strong", null, A.label), /* @__PURE__ */ s.createElement("p", null, A.description), /* @__PURE__ */ s.createElement("p", null, X.length, " installed ·", " ", X.filter(ae.isExpired).length, " expired"), /* @__PURE__ */ s.createElement(
        ge,
        {
          disabled: !J || q[3] || !!D[3],
          onClick: () => {
            confirm(
              X.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && H(async () => {
              const be = await rt("issue_certificate", {
                profileId: A.id,
                replaceExisting: X.length > 0
              });
              return "Installed " + be.thumbprint + " " + (be.warnings || []).join(" ");
            });
          }
        },
        X.length ? "Replace in Windows" : "Install in Windows"
      ));
    })
  ) : /* @__PURE__ */ s.createElement(
    Zl,
    {
      title: "YubiKey PIV enrollment",
      detail: "Create or reuse a key on the card. If prompted, enter the PIN before touching the key."
    },
    q[2] ? /* @__PURE__ */ s.createElement("p", { role: "status" }, "Reading YubiKey slots…") : D[2] && /* @__PURE__ */ s.createElement("p", { role: "alert" }, D[2]),
    Se && !Se.hasPrivateKey && !Se.certificate && /* @__PURE__ */ s.createElement("p", { role: "status" }, "YubiKey connected. Slot ", P, " is empty. The selected certificate profile determines which services can use it."),
    /* @__PURE__ */ s.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ s.createElement(
      tu,
      {
        title: "Slot",
        value: P,
        set: se,
        items: Cg
      }
    ), /* @__PURE__ */ s.createElement(
      "fieldset",
      {
        disabled: !Se || Se.hasPrivateKey || !!Se.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ s.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ s.createElement(
        tu,
        {
          title: "Algorithm",
          value: Ae,
          set: Re,
          items: [
            "eccp256",
            "eccp384",
            "rsa2048",
            "rsa3072",
            "rsa4096"
          ]
        }
      ),
      /* @__PURE__ */ s.createElement(
        tu,
        {
          title: "PIN policy",
          value: I,
          set: le,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ s.createElement(
        tu,
        {
          title: "Touch policy",
          value: K,
          set: Be,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    P === "9a" && Se?.hasPrivateKey && /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, "SSH can also use slot 9a. Renewing with the same key preserves its fingerprint. For a separate browser identity, choose Windows or an unused compatible slot."),
    P !== "9a" && /* @__PURE__ */ s.createElement("p", { role: "alert" }, "9a is the authentication slot. Other slots may not appear in browser certificate choosers."),
    !Se?.hasPrivateKey && !Se?.certificate && K === "never" && /* @__PURE__ */ s.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !Se?.hasPrivateKey && I === "never" && /* @__PURE__ */ s.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    Se && (Se.hasPrivateKey || Se.certificate) && /* @__PURE__ */ s.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    Se?.hasPrivateKey && !Se.certificate && /* @__PURE__ */ s.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    Se?.certificate && /* @__PURE__ */ s.createElement("div", { className: "slot-summary" }, /* @__PURE__ */ s.createElement("strong", null, "Slot ", P, " is occupied"), /* @__PURE__ */ s.createElement("p", null, Se.certificate.simpleName || Se.certificate.subject), /* @__PURE__ */ s.createElement("p", null, "Existing PIN and touch policies stay with this key. Review it in Inventory before replacing a certificate."), /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: () => o("Inventory") }, "View installed certificates")),
    xe.map((A) => /* @__PURE__ */ s.createElement("article", { key: A.id }, /* @__PURE__ */ s.createElement("strong", null, A.label), /* @__PURE__ */ s.createElement("p", null, A.description), /* @__PURE__ */ s.createElement(
      ge,
      {
        disabled: !J || q[2] || !Se || !!Se.certificate,
        onClick: () => zt(A, Se?.hasPrivateKey ? Se : null)
      },
      Se?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      P
    )))
  )), h === "Inventory" && /* @__PURE__ */ s.createElement("div", { className: "grid gap-4" }, /* @__PURE__ */ s.createElement(Zl, { title: "On the YubiKey", detail: "PIV slots on the connected card" }, q[2] ? /* @__PURE__ */ s.createElement("p", { role: "status" }, "Reading YubiKey slots…") : D[2] ? /* @__PURE__ */ s.createElement("p", { role: "alert" }, D[2]) : d.length ? /* @__PURE__ */ s.createElement("div", { className: "piv-inventory-grid" }, [...d].sort((A, X) => {
    const be = (Ee) => Ee.certificate && Ee.slot === P ? 0 : Ee.certificate ? 1 : Ee.hasPrivateKey ? 2 : 3;
    return be(A) - be(X);
  }).map((A) => /* @__PURE__ */ s.createElement("section", { key: A.slot, className: `piv-inventory-slot${A.certificate || A.hasPrivateKey ? " col-span-full" : ""}` }, /* @__PURE__ */ s.createElement("h3", { className: "font-semibold" }, A.slot.toUpperCase(), " · ", A.label), A.hasPrivateKey && /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, A.keyAlgorithm || "Algorithm unknown", " · PIN ", A.pinPolicy || "Unknown", " · Touch ", A.touchPolicy || "Unknown"), A.certificate ? Jl(A.certificate, A) : /* @__PURE__ */ s.createElement("p", null, A.hasPrivateKey ? "Key present · no certificate" : "Empty slot"), A.hasPrivateKey && /* @__PURE__ */ s.createElement(
    ge,
    {
      variant: "outline",
      className: "mt-2",
      "aria-label": `Delete private key in slot ${A.slot}`,
      onClick: () => H(async () => (await rt("delete_yubikey_private_key", { slot: A.slot }), `Private key deleted from slot ${A.slot}. Any stored certificate remains.`), "Review the card and slot in the native confirmation dialog.")
    },
    "Delete private key"
  )))) : /* @__PURE__ */ s.createElement("p", null, "No YubiKey detected. Connect one and refresh.")), /* @__PURE__ */ s.createElement(
    Zl,
    {
      title: "Windows certificates",
      detail: "Current User → Personal · May include certificates installed by other apps or Windows"
    },
    q[1] ? /* @__PURE__ */ s.createElement("p", { role: "status" }, "Reading Windows certificates…") : D[1] ? /* @__PURE__ */ s.createElement("p", { role: "alert" }, D[1]) : pe.length ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("div", { className: "cert-list" }, /* @__PURE__ */ s.createElement("h2", { className: "cert-label" }, "Related certificates", " ", /* @__PURE__ */ s.createElement("span", null, Kl.length)), Kl.map(({ c: A, related: X }) => Jl(A, null, X)), !Kl.length && /* @__PURE__ */ s.createElement("p", null, "No matches to the connected card or profile inventory.")), Ht.length > 0 && /* @__PURE__ */ s.createElement("details", { className: "other-certs" }, /* @__PURE__ */ s.createElement("summary", null, "Other Windows certificates", " ", /* @__PURE__ */ s.createElement("span", null, Ht.length)), Ht.map(({ c: A }) => Jl(A)))) : /* @__PURE__ */ s.createElement("p", null, "No personal certificates.")
  )), h === "SSH" && /* @__PURE__ */ s.createElement(
    Zl,
    {
      title: "SSH access",
      detail: "OpenBao-managed Windows SSH hosts prompt for your PIV PIN when you connect while locked. An approved window lasts up to five hours."
    },
    /* @__PURE__ */ s.createElement("div", { className: "flex gap-2" }, ["9a", "9d"].map((A) => /* @__PURE__ */ s.createElement(
      ge,
      {
        key: A,
        variant: Ze === A ? "default" : "outline",
        "aria-pressed": Ze === A,
        onClick: () => dt(A)
      },
      A === "9a" ? "9a · Shared sign-in key" : "9d · Dedicated SSH key"
    ))),
    /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, Ze === "9a" ? "Reuse the authentication key in slot 9a for both SSH and web sign-in." : "Use a different key and client certificate in slot 9d for SSH. This keeps the SSH identity separate from web sign-in in 9a.", " ", "This selector only changes what you view or unlock here. Set the same slot in the Windows SSH setup script to switch your host connections."),
    Ze === "9d" && lt && Q && !Q.certificate && /* @__PURE__ */ s.createElement("div", null, /* @__PURE__ */ s.createElement("p", null, J ? "This enrolls slot 9d with the dedicated SSH client CA. Slot 9a is kept for web sign-in." : "Sign in with the approved OpenBao pilot account to enroll slot 9d."), !Q.hasPrivateKey && /* @__PURE__ */ s.createElement("fieldset", { disabled: !J, className: "my-3" }, /* @__PURE__ */ s.createElement("legend", { className: "text-sm font-medium" }, "New key settings"), /* @__PURE__ */ s.createElement("p", { className: "text-sm" }, "Dedicated SSH requires RSA-2048 and PIN Once."), /* @__PURE__ */ s.createElement(
      tu,
      {
        title: "Touch policy",
        value: Ye,
        set: Rt,
        items: ["never", "cached", "always"]
      }
    ), /* @__PURE__ */ s.createElement("p", { className: "text-sm" }, "Cached lasts 15 seconds. This setting applies only to a new key.")), Q.hasPrivateKey && /* @__PURE__ */ s.createElement("p", null, "Slot 9d has a key but no certificate. Resume with the existing PIN and touch policies."), /* @__PURE__ */ s.createElement(ge, { disabled: !J, onClick: () => zt(lt, Q.hasPrivateKey ? Q : null) }, Q.hasPrivateKey ? "Resume dedicated SSH enrollment" : "Enroll dedicated SSH key")),
    Ze === "9d" && Q?.certificate && Q.hasPrivateKey && /* @__PURE__ */ s.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ s.createElement(ge, { variant: "outline", onClick: () => H(async () => (await rt("link_ssh_certificate_to_windows"), "The slot 9d certificate is linked to its YubiKey key in Windows.")) }, "Link certificate to Windows"), lt && /* @__PURE__ */ s.createElement(ge, { variant: "outline", disabled: !J, onClick: () => zt(lt, Q) }, "Renew dedicated SSH certificate"), lt && /* @__PURE__ */ s.createElement(ge, { disabled: !J, onClick: () => {
      confirm("Use slot 9d for the SSH hosts already managed by OpenBao? Your SSH config will be backed up.") && H(async () => (await rt("use_dedicated_ssh_key"), "Your configured OpenBao SSH hosts now use slot 9d. Connect from VS Code to unlock."));
    } }, "Use 9d for configured SSH hosts")),
    D[2] || (je ? /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement("p", { className: "text-sm text-muted-foreground" }, "Current key: PIN ", Q?.pinPolicy || "unknown", " · Touch ", Q?.touchPolicy || "unknown", ".", Q?.touchPolicy?.toLowerCase() === "cached" && " Touch is cached for 15 seconds.", " ", "New-key defaults never change existing keys."), /* @__PURE__ */ s.createElement(Tg, { key: je, value: je, slot: Ze })) : /* @__PURE__ */ s.createElement("p", null, Q && !Q.hasPrivateKey && !Q.certificate ? /* @__PURE__ */ s.createElement(s.Fragment, null, "YubiKey connected. Slot ", Ze, " is empty. ", Ze === "9d" && lt ? "Use the dedicated enrollment above." : "SSH needs a key and a client certificate from the CA your SSH issuer accepts. If no SSH-compatible profile is available, have your administrator provision one before creating a key for SSH.") : /* @__PURE__ */ s.createElement(s.Fragment, null, "Check slot ", Ze, " in Inventory and refresh. SSH requires a P-256 or RSA-2048 key, its client certificate, and a matching smart-card identity in Windows Personal.")))
  ), h === "Trust" && /* @__PURE__ */ s.createElement(
    Zl,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    q[0] ? "Reading trusted roots…" : D[0] || (ve.length ? ve.map((A) => /* @__PURE__ */ s.createElement("article", { key: A.id }, /* @__PURE__ */ s.createElement("strong", null, A.subject), /* @__PURE__ */ s.createElement("p", { className: "font-mono break-all" }, A.fingerprint), /* @__PURE__ */ s.createElement("p", null, A.installed ? "Trusted for this user" : A.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", A.notBefore, " – ", A.notAfter), /* @__PURE__ */ s.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ s.createElement(
      ge,
      {
        variant: A.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (A.installed ? "Remove trust for " : "Trust ") + A.subject + `?
` + A.fingerprint
          ) && H(
            () => rt(
              A.installed ? "remove_root" : "install_root",
              { rootId: A.id }
            )
          );
        }
      },
      A.installed ? "Remove" : "Trust"
    ), A.installed && A.refreshable && /* @__PURE__ */ s.createElement(
      ge,
      {
        variant: "outline",
        onClick: () => H(async () => {
          const X = await rt("check_root_update", {
            rootId: A.id
          });
          return X.installed ? "Already current." : confirm(
            `Trust updated root?
` + X.subject + `
SHA256 ` + X.fingerprint
          ) ? (await rt("approve_root_update", {
            rootId: X.id,
            expectedFingerprint: X.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  )));
}
tv.createRoot(document.getElementById("root")).render(/* @__PURE__ */ s.createElement(Mg, null));
