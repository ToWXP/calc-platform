(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();function ic(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var $o={exports:{}},ri={},Wo={exports:{}},D={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kr=Symbol.for("react.element"),ac=Symbol.for("react.portal"),lc=Symbol.for("react.fragment"),oc=Symbol.for("react.strict_mode"),uc=Symbol.for("react.profiler"),sc=Symbol.for("react.provider"),cc=Symbol.for("react.context"),dc=Symbol.for("react.forward_ref"),pc=Symbol.for("react.suspense"),fc=Symbol.for("react.memo"),mc=Symbol.for("react.lazy"),Nl=Symbol.iterator;function hc(e){return e===null||typeof e!="object"?null:(e=Nl&&e[Nl]||e["@@iterator"],typeof e=="function"?e:null)}var Qo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ko=Object.assign,Xo={};function ar(e,t,r){this.props=e,this.context=t,this.refs=Xo,this.updater=r||Qo}ar.prototype.isReactComponent={};ar.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ar.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Yo(){}Yo.prototype=ar.prototype;function ja(e,t,r){this.props=e,this.context=t,this.refs=Xo,this.updater=r||Qo}var ba=ja.prototype=new Yo;ba.constructor=ja;Ko(ba,ar.prototype);ba.isPureReactComponent=!0;var Ol=Array.isArray,Zo=Object.prototype.hasOwnProperty,Va={current:null},Jo={key:!0,ref:!0,__self:!0,__source:!0};function qo(e,t,r){var n,i={},a=null,l=null;if(t!=null)for(n in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(a=""+t.key),t)Zo.call(t,n)&&!Jo.hasOwnProperty(n)&&(i[n]=t[n]);var o=arguments.length-2;if(o===1)i.children=r;else if(1<o){for(var u=Array(o),c=0;c<o;c++)u[c]=arguments[c+2];i.children=u}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)i[n]===void 0&&(i[n]=o[n]);return{$$typeof:Kr,type:e,key:a,ref:l,props:i,_owner:Va.current}}function vc(e,t){return{$$typeof:Kr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ga(e){return typeof e=="object"&&e!==null&&e.$$typeof===Kr}function gc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var Ul=/\/+/g;function wi(e,t){return typeof e=="object"&&e!==null&&e.key!=null?gc(""+e.key):t.toString(36)}function kn(e,t,r,n,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(a){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Kr:case ac:l=!0}}if(l)return l=e,i=i(l),e=n===""?"."+wi(l,0):n,Ol(i)?(r="",e!=null&&(r=e.replace(Ul,"$&/")+"/"),kn(i,t,r,"",function(c){return c})):i!=null&&(Ga(i)&&(i=vc(i,r+(!i.key||l&&l.key===i.key?"":(""+i.key).replace(Ul,"$&/")+"/")+e)),t.push(i)),1;if(l=0,n=n===""?".":n+":",Ol(e))for(var o=0;o<e.length;o++){a=e[o];var u=n+wi(a,o);l+=kn(a,t,r,u,i)}else if(u=hc(e),typeof u=="function")for(e=u.call(e),o=0;!(a=e.next()).done;)a=a.value,u=n+wi(a,o++),l+=kn(a,t,r,u,i);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function tn(e,t,r){if(e==null)return e;var n=[],i=0;return kn(e,n,"","",function(a){return t.call(r,a,i++)}),n}function yc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue={current:null},wn={transition:null},Sc={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:wn,ReactCurrentOwner:Va};function eu(){throw Error("act(...) is not supported in production builds of React.")}D.Children={map:tn,forEach:function(e,t,r){tn(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return tn(e,function(){t++}),t},toArray:function(e){return tn(e,function(t){return t})||[]},only:function(e){if(!Ga(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};D.Component=ar;D.Fragment=lc;D.Profiler=uc;D.PureComponent=ja;D.StrictMode=oc;D.Suspense=pc;D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sc;D.act=eu;D.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Ko({},e.props),i=e.key,a=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,l=Va.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(u in t)Zo.call(t,u)&&!Jo.hasOwnProperty(u)&&(n[u]=t[u]===void 0&&o!==void 0?o[u]:t[u])}var u=arguments.length-2;if(u===1)n.children=r;else if(1<u){o=Array(u);for(var c=0;c<u;c++)o[c]=arguments[c+2];n.children=o}return{$$typeof:Kr,type:e.type,key:i,ref:a,props:n,_owner:l}};D.createContext=function(e){return e={$$typeof:cc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sc,_context:e},e.Consumer=e};D.createElement=qo;D.createFactory=function(e){var t=qo.bind(null,e);return t.type=e,t};D.createRef=function(){return{current:null}};D.forwardRef=function(e){return{$$typeof:dc,render:e}};D.isValidElement=Ga;D.lazy=function(e){return{$$typeof:mc,_payload:{_status:-1,_result:e},_init:yc}};D.memo=function(e,t){return{$$typeof:fc,type:e,compare:t===void 0?null:t}};D.startTransition=function(e){var t=wn.transition;wn.transition={};try{e()}finally{wn.transition=t}};D.unstable_act=eu;D.useCallback=function(e,t){return ue.current.useCallback(e,t)};D.useContext=function(e){return ue.current.useContext(e)};D.useDebugValue=function(){};D.useDeferredValue=function(e){return ue.current.useDeferredValue(e)};D.useEffect=function(e,t){return ue.current.useEffect(e,t)};D.useId=function(){return ue.current.useId()};D.useImperativeHandle=function(e,t,r){return ue.current.useImperativeHandle(e,t,r)};D.useInsertionEffect=function(e,t){return ue.current.useInsertionEffect(e,t)};D.useLayoutEffect=function(e,t){return ue.current.useLayoutEffect(e,t)};D.useMemo=function(e,t){return ue.current.useMemo(e,t)};D.useReducer=function(e,t,r){return ue.current.useReducer(e,t,r)};D.useRef=function(e){return ue.current.useRef(e)};D.useState=function(e){return ue.current.useState(e)};D.useSyncExternalStore=function(e,t,r){return ue.current.useSyncExternalStore(e,t,r)};D.useTransition=function(){return ue.current.useTransition()};D.version="18.3.1";Wo.exports=D;var Ve=Wo.exports;const kc=ic(Ve);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wc=Ve,zc=Symbol.for("react.element"),xc=Symbol.for("react.fragment"),Cc=Object.prototype.hasOwnProperty,Pc=wc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ec={key:!0,ref:!0,__self:!0,__source:!0};function tu(e,t,r){var n,i={},a=null,l=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(l=t.ref);for(n in t)Cc.call(t,n)&&!Ec.hasOwnProperty(n)&&(i[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)i[n]===void 0&&(i[n]=t[n]);return{$$typeof:zc,type:e,key:a,ref:l,props:i,_owner:Pc.current}}ri.Fragment=xc;ri.jsx=tu;ri.jsxs=tu;$o.exports=ri;var k=$o.exports,Qi={},ru={exports:{}},Se={},nu={exports:{}},iu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,_){var M=C.length;C.push(_);e:for(;0<M;){var $=M-1>>>1,Y=C[$];if(0<i(Y,_))C[$]=_,C[M]=Y,M=$;else break e}}function r(C){return C.length===0?null:C[0]}function n(C){if(C.length===0)return null;var _=C[0],M=C.pop();if(M!==_){C[0]=M;e:for(var $=0,Y=C.length,qr=Y>>>1;$<qr;){var gt=2*($+1)-1,ki=C[gt],yt=gt+1,en=C[yt];if(0>i(ki,M))yt<Y&&0>i(en,ki)?(C[$]=en,C[yt]=M,$=yt):(C[$]=ki,C[gt]=M,$=gt);else if(yt<Y&&0>i(en,M))C[$]=en,C[yt]=M,$=yt;else break e}}return _}function i(C,_){var M=C.sortIndex-_.sortIndex;return M!==0?M:C.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var l=Date,o=l.now();e.unstable_now=function(){return l.now()-o}}var u=[],c=[],h=1,m=null,f=3,y=!1,S=!1,w=!1,F=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,s=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(C){for(var _=r(c);_!==null;){if(_.callback===null)n(c);else if(_.startTime<=C)n(c),_.sortIndex=_.expirationTime,t(u,_);else break;_=r(c)}}function v(C){if(w=!1,p(C),!S)if(r(u)!==null)S=!0,yi(x);else{var _=r(c);_!==null&&Si(v,_.startTime-C)}}function x(C,_){S=!1,w&&(w=!1,d(I),I=-1),y=!0;var M=f;try{for(p(_),m=r(u);m!==null&&(!(m.expirationTime>_)||C&&!Ie());){var $=m.callback;if(typeof $=="function"){m.callback=null,f=m.priorityLevel;var Y=$(m.expirationTime<=_);_=e.unstable_now(),typeof Y=="function"?m.callback=Y:m===r(u)&&n(u),p(_)}else n(u);m=r(u)}if(m!==null)var qr=!0;else{var gt=r(c);gt!==null&&Si(v,gt.startTime-_),qr=!1}return qr}finally{m=null,f=M,y=!1}}var P=!1,E=null,I=-1,H=5,A=-1;function Ie(){return!(e.unstable_now()-A<H)}function ur(){if(E!==null){var C=e.unstable_now();A=C;var _=!0;try{_=E(!0,C)}finally{_?sr():(P=!1,E=null)}}else P=!1}var sr;if(typeof s=="function")sr=function(){s(ur)};else if(typeof MessageChannel<"u"){var Ll=new MessageChannel,nc=Ll.port2;Ll.port1.onmessage=ur,sr=function(){nc.postMessage(null)}}else sr=function(){F(ur,0)};function yi(C){E=C,P||(P=!0,sr())}function Si(C,_){I=F(function(){C(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){S||y||(S=!0,yi(x))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return r(u)},e.unstable_next=function(C){switch(f){case 1:case 2:case 3:var _=3;break;default:_=f}var M=f;f=_;try{return C()}finally{f=M}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,_){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var M=f;f=C;try{return _()}finally{f=M}},e.unstable_scheduleCallback=function(C,_,M){var $=e.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?$+M:$):M=$,C){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=M+Y,C={id:h++,callback:_,priorityLevel:C,startTime:M,expirationTime:Y,sortIndex:-1},M>$?(C.sortIndex=M,t(c,C),r(u)===null&&C===r(c)&&(w?(d(I),I=-1):w=!0,Si(v,M-$))):(C.sortIndex=Y,t(u,C),S||y||(S=!0,yi(x))),C},e.unstable_shouldYield=Ie,e.unstable_wrapCallback=function(C){var _=f;return function(){var M=f;f=_;try{return C.apply(this,arguments)}finally{f=M}}}})(iu);nu.exports=iu;var Ic=nu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tc=Ve,ye=Ic;function g(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var au=new Set,Dr={};function Dt(e,t){Jt(e,t),Jt(e+"Capture",t)}function Jt(e,t){for(Dr[e]=t,e=0;e<t.length;e++)au.add(t[e])}var We=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ki=Object.prototype.hasOwnProperty,_c=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Fl={},Bl={};function Mc(e){return Ki.call(Bl,e)?!0:Ki.call(Fl,e)?!1:_c.test(e)?Bl[e]=!0:(Fl[e]=!0,!1)}function Dc(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ac(e,t,r,n){if(t===null||typeof t>"u"||Dc(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function se(e,t,r,n,i,a,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=i,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=l}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new se(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new se(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new se(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new se(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new se(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new se(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new se(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new se(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new se(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ha=/[\-:]([a-z])/g;function $a(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ha,$a);te[t]=new se(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ha,$a);te[t]=new se(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ha,$a);te[t]=new se(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new se(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new se(e,1,!1,e.toLowerCase(),null,!0,!0)});function Wa(e,t,r,n){var i=te.hasOwnProperty(t)?te[t]:null;(i!==null?i.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Ac(t,r,i,n)&&(r=null),n||i===null?Mc(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):i.mustUseProperty?e[i.propertyName]=r===null?i.type===3?!1:"":r:(t=i.attributeName,n=i.attributeNamespace,r===null?e.removeAttribute(t):(i=i.type,r=i===3||i===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var Ye=Tc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,rn=Symbol.for("react.element"),Lt=Symbol.for("react.portal"),Nt=Symbol.for("react.fragment"),Qa=Symbol.for("react.strict_mode"),Xi=Symbol.for("react.profiler"),lu=Symbol.for("react.provider"),ou=Symbol.for("react.context"),Ka=Symbol.for("react.forward_ref"),Yi=Symbol.for("react.suspense"),Zi=Symbol.for("react.suspense_list"),Xa=Symbol.for("react.memo"),Je=Symbol.for("react.lazy"),uu=Symbol.for("react.offscreen"),jl=Symbol.iterator;function cr(e){return e===null||typeof e!="object"?null:(e=jl&&e[jl]||e["@@iterator"],typeof e=="function"?e:null)}var V=Object.assign,zi;function yr(e){if(zi===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);zi=t&&t[1]||""}return`
`+zi+e}var xi=!1;function Ci(e,t){if(!e||xi)return"";xi=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var n=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){n=c}e.call(t.prototype)}else{try{throw Error()}catch(c){n=c}e()}}catch(c){if(c&&n&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),a=n.stack.split(`
`),l=i.length-1,o=a.length-1;1<=l&&0<=o&&i[l]!==a[o];)o--;for(;1<=l&&0<=o;l--,o--)if(i[l]!==a[o]){if(l!==1||o!==1)do if(l--,o--,0>o||i[l]!==a[o]){var u=`
`+i[l].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=l&&0<=o);break}}}finally{xi=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?yr(e):""}function Rc(e){switch(e.tag){case 5:return yr(e.type);case 16:return yr("Lazy");case 13:return yr("Suspense");case 19:return yr("SuspenseList");case 0:case 2:case 15:return e=Ci(e.type,!1),e;case 11:return e=Ci(e.type.render,!1),e;case 1:return e=Ci(e.type,!0),e;default:return""}}function Ji(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Nt:return"Fragment";case Lt:return"Portal";case Xi:return"Profiler";case Qa:return"StrictMode";case Yi:return"Suspense";case Zi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ou:return(e.displayName||"Context")+".Consumer";case lu:return(e._context.displayName||"Context")+".Provider";case Ka:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Xa:return t=e.displayName||null,t!==null?t:Ji(e.type)||"Memo";case Je:t=e._payload,e=e._init;try{return Ji(e(t))}catch{}}return null}function Lc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ji(t);case 8:return t===Qa?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function pt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function su(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Nc(e){var t=su(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){n=""+l,a.call(this,l)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function nn(e){e._valueTracker||(e._valueTracker=Nc(e))}function cu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=su(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function An(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qi(e,t){var r=t.checked;return V({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function bl(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=pt(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function du(e,t){t=t.checked,t!=null&&Wa(e,"checked",t,!1)}function ea(e,t){du(e,t);var r=pt(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ta(e,t.type,r):t.hasOwnProperty("defaultValue")&&ta(e,t.type,pt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Vl(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function ta(e,t,r){(t!=="number"||An(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Sr=Array.isArray;function Wt(e,t,r,n){if(e=e.options,t){t={};for(var i=0;i<r.length;i++)t["$"+r[i]]=!0;for(r=0;r<e.length;r++)i=t.hasOwnProperty("$"+e[r].value),e[r].selected!==i&&(e[r].selected=i),i&&n&&(e[r].defaultSelected=!0)}else{for(r=""+pt(r),t=null,i=0;i<e.length;i++){if(e[i].value===r){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ra(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(g(91));return V({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Gl(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(g(92));if(Sr(r)){if(1<r.length)throw Error(g(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:pt(r)}}function pu(e,t){var r=pt(t.value),n=pt(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function Hl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function fu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function na(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?fu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var an,mu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,i){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(an=an||document.createElement("div"),an.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=an.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Ar(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var zr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oc=["Webkit","ms","Moz","O"];Object.keys(zr).forEach(function(e){Oc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),zr[t]=zr[e]})});function hu(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||zr.hasOwnProperty(e)&&zr[e]?(""+t).trim():t+"px"}function vu(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,i=hu(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,i):e[r]=i}}var Uc=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ia(e,t){if(t){if(Uc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(g(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(g(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(g(61))}if(t.style!=null&&typeof t.style!="object")throw Error(g(62))}}function aa(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var la=null;function Ya(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var oa=null,Qt=null,Kt=null;function $l(e){if(e=Zr(e)){if(typeof oa!="function")throw Error(g(280));var t=e.stateNode;t&&(t=oi(t),oa(e.stateNode,e.type,t))}}function gu(e){Qt?Kt?Kt.push(e):Kt=[e]:Qt=e}function yu(){if(Qt){var e=Qt,t=Kt;if(Kt=Qt=null,$l(e),t)for(e=0;e<t.length;e++)$l(t[e])}}function Su(e,t){return e(t)}function ku(){}var Pi=!1;function wu(e,t,r){if(Pi)return e(t,r);Pi=!0;try{return Su(e,t,r)}finally{Pi=!1,(Qt!==null||Kt!==null)&&(ku(),yu())}}function Rr(e,t){var r=e.stateNode;if(r===null)return null;var n=oi(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(g(231,t,typeof r));return r}var ua=!1;if(We)try{var dr={};Object.defineProperty(dr,"passive",{get:function(){ua=!0}}),window.addEventListener("test",dr,dr),window.removeEventListener("test",dr,dr)}catch{ua=!1}function Fc(e,t,r,n,i,a,l,o,u){var c=Array.prototype.slice.call(arguments,3);try{t.apply(r,c)}catch(h){this.onError(h)}}var xr=!1,Rn=null,Ln=!1,sa=null,Bc={onError:function(e){xr=!0,Rn=e}};function jc(e,t,r,n,i,a,l,o,u){xr=!1,Rn=null,Fc.apply(Bc,arguments)}function bc(e,t,r,n,i,a,l,o,u){if(jc.apply(this,arguments),xr){if(xr){var c=Rn;xr=!1,Rn=null}else throw Error(g(198));Ln||(Ln=!0,sa=c)}}function At(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function zu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Wl(e){if(At(e)!==e)throw Error(g(188))}function Vc(e){var t=e.alternate;if(!t){if(t=At(e),t===null)throw Error(g(188));return t!==e?null:e}for(var r=e,n=t;;){var i=r.return;if(i===null)break;var a=i.alternate;if(a===null){if(n=i.return,n!==null){r=n;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===r)return Wl(i),e;if(a===n)return Wl(i),t;a=a.sibling}throw Error(g(188))}if(r.return!==n.return)r=i,n=a;else{for(var l=!1,o=i.child;o;){if(o===r){l=!0,r=i,n=a;break}if(o===n){l=!0,n=i,r=a;break}o=o.sibling}if(!l){for(o=a.child;o;){if(o===r){l=!0,r=a,n=i;break}if(o===n){l=!0,n=a,r=i;break}o=o.sibling}if(!l)throw Error(g(189))}}if(r.alternate!==n)throw Error(g(190))}if(r.tag!==3)throw Error(g(188));return r.stateNode.current===r?e:t}function xu(e){return e=Vc(e),e!==null?Cu(e):null}function Cu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Cu(e);if(t!==null)return t;e=e.sibling}return null}var Pu=ye.unstable_scheduleCallback,Ql=ye.unstable_cancelCallback,Gc=ye.unstable_shouldYield,Hc=ye.unstable_requestPaint,W=ye.unstable_now,$c=ye.unstable_getCurrentPriorityLevel,Za=ye.unstable_ImmediatePriority,Eu=ye.unstable_UserBlockingPriority,Nn=ye.unstable_NormalPriority,Wc=ye.unstable_LowPriority,Iu=ye.unstable_IdlePriority,ni=null,Fe=null;function Qc(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(ni,e,void 0,(e.current.flags&128)===128)}catch{}}var Ae=Math.clz32?Math.clz32:Yc,Kc=Math.log,Xc=Math.LN2;function Yc(e){return e>>>=0,e===0?32:31-(Kc(e)/Xc|0)|0}var ln=64,on=4194304;function kr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function On(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,i=e.suspendedLanes,a=e.pingedLanes,l=r&268435455;if(l!==0){var o=l&~i;o!==0?n=kr(o):(a&=l,a!==0&&(n=kr(a)))}else l=r&~i,l!==0?n=kr(l):a!==0&&(n=kr(a));if(n===0)return 0;if(t!==0&&t!==n&&!(t&i)&&(i=n&-n,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-Ae(t),i=1<<r,n|=e[r],t&=~i;return n}function Zc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jc(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var l=31-Ae(a),o=1<<l,u=i[l];u===-1?(!(o&r)||o&n)&&(i[l]=Zc(o,t)):u<=t&&(e.expiredLanes|=o),a&=~o}}function ca(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Tu(){var e=ln;return ln<<=1,!(ln&4194240)&&(ln=64),e}function Ei(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Xr(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ae(t),e[t]=r}function qc(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var i=31-Ae(r),a=1<<i;t[i]=0,n[i]=-1,e[i]=-1,r&=~a}}function Ja(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-Ae(r),i=1<<n;i&t|e[n]&t&&(e[n]|=t),r&=~i}}var L=0;function _u(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Mu,qa,Du,Au,Ru,da=!1,un=[],it=null,at=null,lt=null,Lr=new Map,Nr=new Map,et=[],ed="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kl(e,t){switch(e){case"focusin":case"focusout":it=null;break;case"dragenter":case"dragleave":at=null;break;case"mouseover":case"mouseout":lt=null;break;case"pointerover":case"pointerout":Lr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nr.delete(t.pointerId)}}function pr(e,t,r,n,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Zr(t),t!==null&&qa(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function td(e,t,r,n,i){switch(t){case"focusin":return it=pr(it,e,t,r,n,i),!0;case"dragenter":return at=pr(at,e,t,r,n,i),!0;case"mouseover":return lt=pr(lt,e,t,r,n,i),!0;case"pointerover":var a=i.pointerId;return Lr.set(a,pr(Lr.get(a)||null,e,t,r,n,i)),!0;case"gotpointercapture":return a=i.pointerId,Nr.set(a,pr(Nr.get(a)||null,e,t,r,n,i)),!0}return!1}function Lu(e){var t=wt(e.target);if(t!==null){var r=At(t);if(r!==null){if(t=r.tag,t===13){if(t=zu(r),t!==null){e.blockedOn=t,Ru(e.priority,function(){Du(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=pa(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);la=n,r.target.dispatchEvent(n),la=null}else return t=Zr(r),t!==null&&qa(t),e.blockedOn=r,!1;t.shift()}return!0}function Xl(e,t,r){zn(e)&&r.delete(t)}function rd(){da=!1,it!==null&&zn(it)&&(it=null),at!==null&&zn(at)&&(at=null),lt!==null&&zn(lt)&&(lt=null),Lr.forEach(Xl),Nr.forEach(Xl)}function fr(e,t){e.blockedOn===t&&(e.blockedOn=null,da||(da=!0,ye.unstable_scheduleCallback(ye.unstable_NormalPriority,rd)))}function Or(e){function t(i){return fr(i,e)}if(0<un.length){fr(un[0],e);for(var r=1;r<un.length;r++){var n=un[r];n.blockedOn===e&&(n.blockedOn=null)}}for(it!==null&&fr(it,e),at!==null&&fr(at,e),lt!==null&&fr(lt,e),Lr.forEach(t),Nr.forEach(t),r=0;r<et.length;r++)n=et[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<et.length&&(r=et[0],r.blockedOn===null);)Lu(r),r.blockedOn===null&&et.shift()}var Xt=Ye.ReactCurrentBatchConfig,Un=!0;function nd(e,t,r,n){var i=L,a=Xt.transition;Xt.transition=null;try{L=1,el(e,t,r,n)}finally{L=i,Xt.transition=a}}function id(e,t,r,n){var i=L,a=Xt.transition;Xt.transition=null;try{L=4,el(e,t,r,n)}finally{L=i,Xt.transition=a}}function el(e,t,r,n){if(Un){var i=pa(e,t,r,n);if(i===null)Oi(e,t,n,Fn,r),Kl(e,n);else if(td(i,e,t,r,n))n.stopPropagation();else if(Kl(e,n),t&4&&-1<ed.indexOf(e)){for(;i!==null;){var a=Zr(i);if(a!==null&&Mu(a),a=pa(e,t,r,n),a===null&&Oi(e,t,n,Fn,r),a===i)break;i=a}i!==null&&n.stopPropagation()}else Oi(e,t,n,null,r)}}var Fn=null;function pa(e,t,r,n){if(Fn=null,e=Ya(n),e=wt(e),e!==null)if(t=At(e),t===null)e=null;else if(r=t.tag,r===13){if(e=zu(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Fn=e,null}function Nu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($c()){case Za:return 1;case Eu:return 4;case Nn:case Wc:return 16;case Iu:return 536870912;default:return 16}default:return 16}}var rt=null,tl=null,xn=null;function Ou(){if(xn)return xn;var e,t=tl,r=t.length,n,i="value"in rt?rt.value:rt.textContent,a=i.length;for(e=0;e<r&&t[e]===i[e];e++);var l=r-e;for(n=1;n<=l&&t[r-n]===i[a-n];n++);return xn=i.slice(e,1<n?1-n:void 0)}function Cn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function sn(){return!0}function Yl(){return!1}function ke(e){function t(r,n,i,a,l){this._reactName=r,this._targetInst=i,this.type=n,this.nativeEvent=a,this.target=l,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?sn:Yl,this.isPropagationStopped=Yl,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=sn)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=sn)},persist:function(){},isPersistent:sn}),t}var lr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=ke(lr),Yr=V({},lr,{view:0,detail:0}),ad=ke(Yr),Ii,Ti,mr,ii=V({},Yr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mr&&(mr&&e.type==="mousemove"?(Ii=e.screenX-mr.screenX,Ti=e.screenY-mr.screenY):Ti=Ii=0,mr=e),Ii)},movementY:function(e){return"movementY"in e?e.movementY:Ti}}),Zl=ke(ii),ld=V({},ii,{dataTransfer:0}),od=ke(ld),ud=V({},Yr,{relatedTarget:0}),_i=ke(ud),sd=V({},lr,{animationName:0,elapsedTime:0,pseudoElement:0}),cd=ke(sd),dd=V({},lr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),pd=ke(dd),fd=V({},lr,{data:0}),Jl=ke(fd),md={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=vd[e])?!!t[e]:!1}function nl(){return gd}var yd=V({},Yr,{key:function(e){if(e.key){var t=md[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Cn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nl,charCode:function(e){return e.type==="keypress"?Cn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Sd=ke(yd),kd=V({},ii,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ql=ke(kd),wd=V({},Yr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nl}),zd=ke(wd),xd=V({},lr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cd=ke(xd),Pd=V({},ii,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ed=ke(Pd),Id=[9,13,27,32],il=We&&"CompositionEvent"in window,Cr=null;We&&"documentMode"in document&&(Cr=document.documentMode);var Td=We&&"TextEvent"in window&&!Cr,Uu=We&&(!il||Cr&&8<Cr&&11>=Cr),eo=" ",to=!1;function Fu(e,t){switch(e){case"keyup":return Id.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ot=!1;function _d(e,t){switch(e){case"compositionend":return Bu(t);case"keypress":return t.which!==32?null:(to=!0,eo);case"textInput":return e=t.data,e===eo&&to?null:e;default:return null}}function Md(e,t){if(Ot)return e==="compositionend"||!il&&Fu(e,t)?(e=Ou(),xn=tl=rt=null,Ot=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Uu&&t.locale!=="ko"?null:t.data;default:return null}}var Dd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ro(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Dd[e.type]:t==="textarea"}function ju(e,t,r,n){gu(n),t=Bn(t,"onChange"),0<t.length&&(r=new rl("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Pr=null,Ur=null;function Ad(e){Zu(e,0)}function ai(e){var t=Bt(e);if(cu(t))return e}function Rd(e,t){if(e==="change")return t}var bu=!1;if(We){var Mi;if(We){var Di="oninput"in document;if(!Di){var no=document.createElement("div");no.setAttribute("oninput","return;"),Di=typeof no.oninput=="function"}Mi=Di}else Mi=!1;bu=Mi&&(!document.documentMode||9<document.documentMode)}function io(){Pr&&(Pr.detachEvent("onpropertychange",Vu),Ur=Pr=null)}function Vu(e){if(e.propertyName==="value"&&ai(Ur)){var t=[];ju(t,Ur,e,Ya(e)),wu(Ad,t)}}function Ld(e,t,r){e==="focusin"?(io(),Pr=t,Ur=r,Pr.attachEvent("onpropertychange",Vu)):e==="focusout"&&io()}function Nd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ai(Ur)}function Od(e,t){if(e==="click")return ai(t)}function Ud(e,t){if(e==="input"||e==="change")return ai(t)}function Fd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Le=typeof Object.is=="function"?Object.is:Fd;function Fr(e,t){if(Le(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var i=r[n];if(!Ki.call(t,i)||!Le(e[i],t[i]))return!1}return!0}function ao(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lo(e,t){var r=ao(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=ao(r)}}function Gu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hu(){for(var e=window,t=An();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=An(e.document)}return t}function al(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Bd(e){var t=Hu(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Gu(r.ownerDocument.documentElement,r)){if(n!==null&&al(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=r.textContent.length,a=Math.min(n.start,i);n=n.end===void 0?a:Math.min(n.end,i),!e.extend&&a>n&&(i=n,n=a,a=i),i=lo(r,a);var l=lo(r,n);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var jd=We&&"documentMode"in document&&11>=document.documentMode,Ut=null,fa=null,Er=null,ma=!1;function oo(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ma||Ut==null||Ut!==An(n)||(n=Ut,"selectionStart"in n&&al(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Er&&Fr(Er,n)||(Er=n,n=Bn(fa,"onSelect"),0<n.length&&(t=new rl("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Ut)))}function cn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Ft={animationend:cn("Animation","AnimationEnd"),animationiteration:cn("Animation","AnimationIteration"),animationstart:cn("Animation","AnimationStart"),transitionend:cn("Transition","TransitionEnd")},Ai={},$u={};We&&($u=document.createElement("div").style,"AnimationEvent"in window||(delete Ft.animationend.animation,delete Ft.animationiteration.animation,delete Ft.animationstart.animation),"TransitionEvent"in window||delete Ft.transitionend.transition);function li(e){if(Ai[e])return Ai[e];if(!Ft[e])return e;var t=Ft[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in $u)return Ai[e]=t[r];return e}var Wu=li("animationend"),Qu=li("animationiteration"),Ku=li("animationstart"),Xu=li("transitionend"),Yu=new Map,uo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mt(e,t){Yu.set(e,t),Dt(t,[e])}for(var Ri=0;Ri<uo.length;Ri++){var Li=uo[Ri],bd=Li.toLowerCase(),Vd=Li[0].toUpperCase()+Li.slice(1);mt(bd,"on"+Vd)}mt(Wu,"onAnimationEnd");mt(Qu,"onAnimationIteration");mt(Ku,"onAnimationStart");mt("dblclick","onDoubleClick");mt("focusin","onFocus");mt("focusout","onBlur");mt(Xu,"onTransitionEnd");Jt("onMouseEnter",["mouseout","mouseover"]);Jt("onMouseLeave",["mouseout","mouseover"]);Jt("onPointerEnter",["pointerout","pointerover"]);Jt("onPointerLeave",["pointerout","pointerover"]);Dt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Dt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Dt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Dt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Dt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Dt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gd=new Set("cancel close invalid load scroll toggle".split(" ").concat(wr));function so(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,bc(n,t,void 0,e),e.currentTarget=null}function Zu(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],i=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var l=n.length-1;0<=l;l--){var o=n[l],u=o.instance,c=o.currentTarget;if(o=o.listener,u!==a&&i.isPropagationStopped())break e;so(i,o,c),a=u}else for(l=0;l<n.length;l++){if(o=n[l],u=o.instance,c=o.currentTarget,o=o.listener,u!==a&&i.isPropagationStopped())break e;so(i,o,c),a=u}}}if(Ln)throw e=sa,Ln=!1,sa=null,e}function O(e,t){var r=t[Sa];r===void 0&&(r=t[Sa]=new Set);var n=e+"__bubble";r.has(n)||(Ju(t,e,2,!1),r.add(n))}function Ni(e,t,r){var n=0;t&&(n|=4),Ju(r,e,n,t)}var dn="_reactListening"+Math.random().toString(36).slice(2);function Br(e){if(!e[dn]){e[dn]=!0,au.forEach(function(r){r!=="selectionchange"&&(Gd.has(r)||Ni(r,!1,e),Ni(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[dn]||(t[dn]=!0,Ni("selectionchange",!1,t))}}function Ju(e,t,r,n){switch(Nu(t)){case 1:var i=nd;break;case 4:i=id;break;default:i=el}r=i.bind(null,t,r,e),i=void 0,!ua||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,r,{capture:!0,passive:i}):e.addEventListener(t,r,!0):i!==void 0?e.addEventListener(t,r,{passive:i}):e.addEventListener(t,r,!1)}function Oi(e,t,r,n,i){var a=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var o=n.stateNode.containerInfo;if(o===i||o.nodeType===8&&o.parentNode===i)break;if(l===4)for(l=n.return;l!==null;){var u=l.tag;if((u===3||u===4)&&(u=l.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;l=l.return}for(;o!==null;){if(l=wt(o),l===null)return;if(u=l.tag,u===5||u===6){n=a=l;continue e}o=o.parentNode}}n=n.return}wu(function(){var c=a,h=Ya(r),m=[];e:{var f=Yu.get(e);if(f!==void 0){var y=rl,S=e;switch(e){case"keypress":if(Cn(r)===0)break e;case"keydown":case"keyup":y=Sd;break;case"focusin":S="focus",y=_i;break;case"focusout":S="blur",y=_i;break;case"beforeblur":case"afterblur":y=_i;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Zl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=od;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=zd;break;case Wu:case Qu:case Ku:y=cd;break;case Xu:y=Cd;break;case"scroll":y=ad;break;case"wheel":y=Ed;break;case"copy":case"cut":case"paste":y=pd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=ql}var w=(t&4)!==0,F=!w&&e==="scroll",d=w?f!==null?f+"Capture":null:f;w=[];for(var s=c,p;s!==null;){p=s;var v=p.stateNode;if(p.tag===5&&v!==null&&(p=v,d!==null&&(v=Rr(s,d),v!=null&&w.push(jr(s,v,p)))),F)break;s=s.return}0<w.length&&(f=new y(f,S,null,r,h),m.push({event:f,listeners:w}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",f&&r!==la&&(S=r.relatedTarget||r.fromElement)&&(wt(S)||S[Qe]))break e;if((y||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,y?(S=r.relatedTarget||r.toElement,y=c,S=S?wt(S):null,S!==null&&(F=At(S),S!==F||S.tag!==5&&S.tag!==6)&&(S=null)):(y=null,S=c),y!==S)){if(w=Zl,v="onMouseLeave",d="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(w=ql,v="onPointerLeave",d="onPointerEnter",s="pointer"),F=y==null?f:Bt(y),p=S==null?f:Bt(S),f=new w(v,s+"leave",y,r,h),f.target=F,f.relatedTarget=p,v=null,wt(h)===c&&(w=new w(d,s+"enter",S,r,h),w.target=p,w.relatedTarget=F,v=w),F=v,y&&S)t:{for(w=y,d=S,s=0,p=w;p;p=Rt(p))s++;for(p=0,v=d;v;v=Rt(v))p++;for(;0<s-p;)w=Rt(w),s--;for(;0<p-s;)d=Rt(d),p--;for(;s--;){if(w===d||d!==null&&w===d.alternate)break t;w=Rt(w),d=Rt(d)}w=null}else w=null;y!==null&&co(m,f,y,w,!1),S!==null&&F!==null&&co(m,F,S,w,!0)}}e:{if(f=c?Bt(c):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var x=Rd;else if(ro(f))if(bu)x=Ud;else{x=Nd;var P=Ld}else(y=f.nodeName)&&y.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(x=Od);if(x&&(x=x(e,c))){ju(m,x,r,h);break e}P&&P(e,f,c),e==="focusout"&&(P=f._wrapperState)&&P.controlled&&f.type==="number"&&ta(f,"number",f.value)}switch(P=c?Bt(c):window,e){case"focusin":(ro(P)||P.contentEditable==="true")&&(Ut=P,fa=c,Er=null);break;case"focusout":Er=fa=Ut=null;break;case"mousedown":ma=!0;break;case"contextmenu":case"mouseup":case"dragend":ma=!1,oo(m,r,h);break;case"selectionchange":if(jd)break;case"keydown":case"keyup":oo(m,r,h)}var E;if(il)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Ot?Fu(e,r)&&(I="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(I="onCompositionStart");I&&(Uu&&r.locale!=="ko"&&(Ot||I!=="onCompositionStart"?I==="onCompositionEnd"&&Ot&&(E=Ou()):(rt=h,tl="value"in rt?rt.value:rt.textContent,Ot=!0)),P=Bn(c,I),0<P.length&&(I=new Jl(I,e,null,r,h),m.push({event:I,listeners:P}),E?I.data=E:(E=Bu(r),E!==null&&(I.data=E)))),(E=Td?_d(e,r):Md(e,r))&&(c=Bn(c,"onBeforeInput"),0<c.length&&(h=new Jl("onBeforeInput","beforeinput",null,r,h),m.push({event:h,listeners:c}),h.data=E))}Zu(m,t)})}function jr(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Bn(e,t){for(var r=t+"Capture",n=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=Rr(e,r),a!=null&&n.unshift(jr(e,a,i)),a=Rr(e,t),a!=null&&n.push(jr(e,a,i))),e=e.return}return n}function Rt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function co(e,t,r,n,i){for(var a=t._reactName,l=[];r!==null&&r!==n;){var o=r,u=o.alternate,c=o.stateNode;if(u!==null&&u===n)break;o.tag===5&&c!==null&&(o=c,i?(u=Rr(r,a),u!=null&&l.unshift(jr(r,u,o))):i||(u=Rr(r,a),u!=null&&l.push(jr(r,u,o)))),r=r.return}l.length!==0&&e.push({event:t,listeners:l})}var Hd=/\r\n?/g,$d=/\u0000|\uFFFD/g;function po(e){return(typeof e=="string"?e:""+e).replace(Hd,`
`).replace($d,"")}function pn(e,t,r){if(t=po(t),po(e)!==t&&r)throw Error(g(425))}function jn(){}var ha=null,va=null;function ga(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ya=typeof setTimeout=="function"?setTimeout:void 0,Wd=typeof clearTimeout=="function"?clearTimeout:void 0,fo=typeof Promise=="function"?Promise:void 0,Qd=typeof queueMicrotask=="function"?queueMicrotask:typeof fo<"u"?function(e){return fo.resolve(null).then(e).catch(Kd)}:ya;function Kd(e){setTimeout(function(){throw e})}function Ui(e,t){var r=t,n=0;do{var i=r.nextSibling;if(e.removeChild(r),i&&i.nodeType===8)if(r=i.data,r==="/$"){if(n===0){e.removeChild(i),Or(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=i}while(r);Or(t)}function ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function mo(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var or=Math.random().toString(36).slice(2),Ue="__reactFiber$"+or,br="__reactProps$"+or,Qe="__reactContainer$"+or,Sa="__reactEvents$"+or,Xd="__reactListeners$"+or,Yd="__reactHandles$"+or;function wt(e){var t=e[Ue];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Qe]||r[Ue]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=mo(e);e!==null;){if(r=e[Ue])return r;e=mo(e)}return t}e=r,r=e.parentNode}return null}function Zr(e){return e=e[Ue]||e[Qe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Bt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(g(33))}function oi(e){return e[br]||null}var ka=[],jt=-1;function ht(e){return{current:e}}function U(e){0>jt||(e.current=ka[jt],ka[jt]=null,jt--)}function N(e,t){jt++,ka[jt]=e.current,e.current=t}var ft={},ae=ht(ft),pe=ht(!1),Et=ft;function qt(e,t){var r=e.type.contextTypes;if(!r)return ft;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in r)i[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function fe(e){return e=e.childContextTypes,e!=null}function bn(){U(pe),U(ae)}function ho(e,t,r){if(ae.current!==ft)throw Error(g(168));N(ae,t),N(pe,r)}function qu(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var i in n)if(!(i in t))throw Error(g(108,Lc(e)||"Unknown",i));return V({},r,n)}function Vn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ft,Et=ae.current,N(ae,e),N(pe,pe.current),!0}function vo(e,t,r){var n=e.stateNode;if(!n)throw Error(g(169));r?(e=qu(e,t,Et),n.__reactInternalMemoizedMergedChildContext=e,U(pe),U(ae),N(ae,e)):U(pe),N(pe,r)}var be=null,ui=!1,Fi=!1;function es(e){be===null?be=[e]:be.push(e)}function Zd(e){ui=!0,es(e)}function vt(){if(!Fi&&be!==null){Fi=!0;var e=0,t=L;try{var r=be;for(L=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}be=null,ui=!1}catch(i){throw be!==null&&(be=be.slice(e+1)),Pu(Za,vt),i}finally{L=t,Fi=!1}}return null}var bt=[],Vt=0,Gn=null,Hn=0,we=[],ze=0,It=null,Ge=1,He="";function St(e,t){bt[Vt++]=Hn,bt[Vt++]=Gn,Gn=e,Hn=t}function ts(e,t,r){we[ze++]=Ge,we[ze++]=He,we[ze++]=It,It=e;var n=Ge;e=He;var i=32-Ae(n)-1;n&=~(1<<i),r+=1;var a=32-Ae(t)+i;if(30<a){var l=i-i%5;a=(n&(1<<l)-1).toString(32),n>>=l,i-=l,Ge=1<<32-Ae(t)+i|r<<i|n,He=a+e}else Ge=1<<a|r<<i|n,He=e}function ll(e){e.return!==null&&(St(e,1),ts(e,1,0))}function ol(e){for(;e===Gn;)Gn=bt[--Vt],bt[Vt]=null,Hn=bt[--Vt],bt[Vt]=null;for(;e===It;)It=we[--ze],we[ze]=null,He=we[--ze],we[ze]=null,Ge=we[--ze],we[ze]=null}var ge=null,ve=null,B=!1,De=null;function rs(e,t){var r=xe(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function go(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ge=e,ve=ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ge=e,ve=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=It!==null?{id:Ge,overflow:He}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=xe(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,ge=e,ve=null,!0):!1;default:return!1}}function wa(e){return(e.mode&1)!==0&&(e.flags&128)===0}function za(e){if(B){var t=ve;if(t){var r=t;if(!go(e,t)){if(wa(e))throw Error(g(418));t=ot(r.nextSibling);var n=ge;t&&go(e,t)?rs(n,r):(e.flags=e.flags&-4097|2,B=!1,ge=e)}}else{if(wa(e))throw Error(g(418));e.flags=e.flags&-4097|2,B=!1,ge=e}}}function yo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ge=e}function fn(e){if(e!==ge)return!1;if(!B)return yo(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ga(e.type,e.memoizedProps)),t&&(t=ve)){if(wa(e))throw ns(),Error(g(418));for(;t;)rs(e,t),t=ot(t.nextSibling)}if(yo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(g(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){ve=ot(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}ve=null}}else ve=ge?ot(e.stateNode.nextSibling):null;return!0}function ns(){for(var e=ve;e;)e=ot(e.nextSibling)}function er(){ve=ge=null,B=!1}function ul(e){De===null?De=[e]:De.push(e)}var Jd=Ye.ReactCurrentBatchConfig;function hr(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(g(309));var n=r.stateNode}if(!n)throw Error(g(147,e));var i=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(l){var o=i.refs;l===null?delete o[a]:o[a]=l},t._stringRef=a,t)}if(typeof e!="string")throw Error(g(284));if(!r._owner)throw Error(g(290,e))}return e}function mn(e,t){throw e=Object.prototype.toString.call(t),Error(g(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function So(e){var t=e._init;return t(e._payload)}function is(e){function t(d,s){if(e){var p=d.deletions;p===null?(d.deletions=[s],d.flags|=16):p.push(s)}}function r(d,s){if(!e)return null;for(;s!==null;)t(d,s),s=s.sibling;return null}function n(d,s){for(d=new Map;s!==null;)s.key!==null?d.set(s.key,s):d.set(s.index,s),s=s.sibling;return d}function i(d,s){return d=dt(d,s),d.index=0,d.sibling=null,d}function a(d,s,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<s?(d.flags|=2,s):p):(d.flags|=2,s)):(d.flags|=1048576,s)}function l(d){return e&&d.alternate===null&&(d.flags|=2),d}function o(d,s,p,v){return s===null||s.tag!==6?(s=$i(p,d.mode,v),s.return=d,s):(s=i(s,p),s.return=d,s)}function u(d,s,p,v){var x=p.type;return x===Nt?h(d,s,p.props.children,v,p.key):s!==null&&(s.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Je&&So(x)===s.type)?(v=i(s,p.props),v.ref=hr(d,s,p),v.return=d,v):(v=Dn(p.type,p.key,p.props,null,d.mode,v),v.ref=hr(d,s,p),v.return=d,v)}function c(d,s,p,v){return s===null||s.tag!==4||s.stateNode.containerInfo!==p.containerInfo||s.stateNode.implementation!==p.implementation?(s=Wi(p,d.mode,v),s.return=d,s):(s=i(s,p.children||[]),s.return=d,s)}function h(d,s,p,v,x){return s===null||s.tag!==7?(s=Pt(p,d.mode,v,x),s.return=d,s):(s=i(s,p),s.return=d,s)}function m(d,s,p){if(typeof s=="string"&&s!==""||typeof s=="number")return s=$i(""+s,d.mode,p),s.return=d,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case rn:return p=Dn(s.type,s.key,s.props,null,d.mode,p),p.ref=hr(d,null,s),p.return=d,p;case Lt:return s=Wi(s,d.mode,p),s.return=d,s;case Je:var v=s._init;return m(d,v(s._payload),p)}if(Sr(s)||cr(s))return s=Pt(s,d.mode,p,null),s.return=d,s;mn(d,s)}return null}function f(d,s,p,v){var x=s!==null?s.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return x!==null?null:o(d,s,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case rn:return p.key===x?u(d,s,p,v):null;case Lt:return p.key===x?c(d,s,p,v):null;case Je:return x=p._init,f(d,s,x(p._payload),v)}if(Sr(p)||cr(p))return x!==null?null:h(d,s,p,v,null);mn(d,p)}return null}function y(d,s,p,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return d=d.get(p)||null,o(s,d,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case rn:return d=d.get(v.key===null?p:v.key)||null,u(s,d,v,x);case Lt:return d=d.get(v.key===null?p:v.key)||null,c(s,d,v,x);case Je:var P=v._init;return y(d,s,p,P(v._payload),x)}if(Sr(v)||cr(v))return d=d.get(p)||null,h(s,d,v,x,null);mn(s,v)}return null}function S(d,s,p,v){for(var x=null,P=null,E=s,I=s=0,H=null;E!==null&&I<p.length;I++){E.index>I?(H=E,E=null):H=E.sibling;var A=f(d,E,p[I],v);if(A===null){E===null&&(E=H);break}e&&E&&A.alternate===null&&t(d,E),s=a(A,s,I),P===null?x=A:P.sibling=A,P=A,E=H}if(I===p.length)return r(d,E),B&&St(d,I),x;if(E===null){for(;I<p.length;I++)E=m(d,p[I],v),E!==null&&(s=a(E,s,I),P===null?x=E:P.sibling=E,P=E);return B&&St(d,I),x}for(E=n(d,E);I<p.length;I++)H=y(E,d,I,p[I],v),H!==null&&(e&&H.alternate!==null&&E.delete(H.key===null?I:H.key),s=a(H,s,I),P===null?x=H:P.sibling=H,P=H);return e&&E.forEach(function(Ie){return t(d,Ie)}),B&&St(d,I),x}function w(d,s,p,v){var x=cr(p);if(typeof x!="function")throw Error(g(150));if(p=x.call(p),p==null)throw Error(g(151));for(var P=x=null,E=s,I=s=0,H=null,A=p.next();E!==null&&!A.done;I++,A=p.next()){E.index>I?(H=E,E=null):H=E.sibling;var Ie=f(d,E,A.value,v);if(Ie===null){E===null&&(E=H);break}e&&E&&Ie.alternate===null&&t(d,E),s=a(Ie,s,I),P===null?x=Ie:P.sibling=Ie,P=Ie,E=H}if(A.done)return r(d,E),B&&St(d,I),x;if(E===null){for(;!A.done;I++,A=p.next())A=m(d,A.value,v),A!==null&&(s=a(A,s,I),P===null?x=A:P.sibling=A,P=A);return B&&St(d,I),x}for(E=n(d,E);!A.done;I++,A=p.next())A=y(E,d,I,A.value,v),A!==null&&(e&&A.alternate!==null&&E.delete(A.key===null?I:A.key),s=a(A,s,I),P===null?x=A:P.sibling=A,P=A);return e&&E.forEach(function(ur){return t(d,ur)}),B&&St(d,I),x}function F(d,s,p,v){if(typeof p=="object"&&p!==null&&p.type===Nt&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case rn:e:{for(var x=p.key,P=s;P!==null;){if(P.key===x){if(x=p.type,x===Nt){if(P.tag===7){r(d,P.sibling),s=i(P,p.props.children),s.return=d,d=s;break e}}else if(P.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Je&&So(x)===P.type){r(d,P.sibling),s=i(P,p.props),s.ref=hr(d,P,p),s.return=d,d=s;break e}r(d,P);break}else t(d,P);P=P.sibling}p.type===Nt?(s=Pt(p.props.children,d.mode,v,p.key),s.return=d,d=s):(v=Dn(p.type,p.key,p.props,null,d.mode,v),v.ref=hr(d,s,p),v.return=d,d=v)}return l(d);case Lt:e:{for(P=p.key;s!==null;){if(s.key===P)if(s.tag===4&&s.stateNode.containerInfo===p.containerInfo&&s.stateNode.implementation===p.implementation){r(d,s.sibling),s=i(s,p.children||[]),s.return=d,d=s;break e}else{r(d,s);break}else t(d,s);s=s.sibling}s=Wi(p,d.mode,v),s.return=d,d=s}return l(d);case Je:return P=p._init,F(d,s,P(p._payload),v)}if(Sr(p))return S(d,s,p,v);if(cr(p))return w(d,s,p,v);mn(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,s!==null&&s.tag===6?(r(d,s.sibling),s=i(s,p),s.return=d,d=s):(r(d,s),s=$i(p,d.mode,v),s.return=d,d=s),l(d)):r(d,s)}return F}var tr=is(!0),as=is(!1),$n=ht(null),Wn=null,Gt=null,sl=null;function cl(){sl=Gt=Wn=null}function dl(e){var t=$n.current;U($n),e._currentValue=t}function xa(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Yt(e,t){Wn=e,sl=Gt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(de=!0),e.firstContext=null)}function Pe(e){var t=e._currentValue;if(sl!==e)if(e={context:e,memoizedValue:t,next:null},Gt===null){if(Wn===null)throw Error(g(308));Gt=e,Wn.dependencies={lanes:0,firstContext:e}}else Gt=Gt.next=e;return t}var zt=null;function pl(e){zt===null?zt=[e]:zt.push(e)}function ls(e,t,r,n){var i=t.interleaved;return i===null?(r.next=r,pl(t)):(r.next=i.next,i.next=r),t.interleaved=r,Ke(e,n)}function Ke(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var qe=!1;function fl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function os(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $e(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ut(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,R&2){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,Ke(e,r)}return i=n.interleaved,i===null?(t.next=t,pl(n)):(t.next=i.next,i.next=t),n.interleaved=t,Ke(e,r)}function Pn(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Ja(e,r)}}function ko(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var i=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var l={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?i=a=l:a=a.next=l,r=r.next}while(r!==null);a===null?i=a=t:a=a.next=t}else i=a=t;r={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Qn(e,t,r,n){var i=e.updateQueue;qe=!1;var a=i.firstBaseUpdate,l=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var u=o,c=u.next;u.next=null,l===null?a=c:l.next=c,l=u;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==l&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=u))}if(a!==null){var m=i.baseState;l=0,h=c=u=null,o=a;do{var f=o.lane,y=o.eventTime;if((n&f)===f){h!==null&&(h=h.next={eventTime:y,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var S=e,w=o;switch(f=t,y=r,w.tag){case 1:if(S=w.payload,typeof S=="function"){m=S.call(y,m,f);break e}m=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=w.payload,f=typeof S=="function"?S.call(y,m,f):S,f==null)break e;m=V({},m,f);break e;case 2:qe=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,f=i.effects,f===null?i.effects=[o]:f.push(o))}else y={eventTime:y,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=y,u=m):h=h.next=y,l|=f;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;f=o,o=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);if(h===null&&(u=m),i.baseState=u,i.firstBaseUpdate=c,i.lastBaseUpdate=h,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);_t|=l,e.lanes=l,e.memoizedState=m}}function wo(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],i=n.callback;if(i!==null){if(n.callback=null,n=r,typeof i!="function")throw Error(g(191,i));i.call(n)}}}var Jr={},Be=ht(Jr),Vr=ht(Jr),Gr=ht(Jr);function xt(e){if(e===Jr)throw Error(g(174));return e}function ml(e,t){switch(N(Gr,t),N(Vr,e),N(Be,Jr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:na(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=na(t,e)}U(Be),N(Be,t)}function rr(){U(Be),U(Vr),U(Gr)}function us(e){xt(Gr.current);var t=xt(Be.current),r=na(t,e.type);t!==r&&(N(Vr,e),N(Be,r))}function hl(e){Vr.current===e&&(U(Be),U(Vr))}var j=ht(0);function Kn(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Bi=[];function vl(){for(var e=0;e<Bi.length;e++)Bi[e]._workInProgressVersionPrimary=null;Bi.length=0}var En=Ye.ReactCurrentDispatcher,ji=Ye.ReactCurrentBatchConfig,Tt=0,b=null,K=null,Z=null,Xn=!1,Ir=!1,Hr=0,qd=0;function re(){throw Error(g(321))}function gl(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Le(e[r],t[r]))return!1;return!0}function yl(e,t,r,n,i,a){if(Tt=a,b=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,En.current=e===null||e.memoizedState===null?np:ip,e=r(n,i),Ir){a=0;do{if(Ir=!1,Hr=0,25<=a)throw Error(g(301));a+=1,Z=K=null,t.updateQueue=null,En.current=ap,e=r(n,i)}while(Ir)}if(En.current=Yn,t=K!==null&&K.next!==null,Tt=0,Z=K=b=null,Xn=!1,t)throw Error(g(300));return e}function Sl(){var e=Hr!==0;return Hr=0,e}function Oe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?b.memoizedState=Z=e:Z=Z.next=e,Z}function Ee(){if(K===null){var e=b.alternate;e=e!==null?e.memoizedState:null}else e=K.next;var t=Z===null?b.memoizedState:Z.next;if(t!==null)Z=t,K=e;else{if(e===null)throw Error(g(310));K=e,e={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},Z===null?b.memoizedState=Z=e:Z=Z.next=e}return Z}function $r(e,t){return typeof t=="function"?t(e):t}function bi(e){var t=Ee(),r=t.queue;if(r===null)throw Error(g(311));r.lastRenderedReducer=e;var n=K,i=n.baseQueue,a=r.pending;if(a!==null){if(i!==null){var l=i.next;i.next=a.next,a.next=l}n.baseQueue=i=a,r.pending=null}if(i!==null){a=i.next,n=n.baseState;var o=l=null,u=null,c=a;do{var h=c.lane;if((Tt&h)===h)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),n=c.hasEagerState?c.eagerState:e(n,c.action);else{var m={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(o=u=m,l=n):u=u.next=m,b.lanes|=h,_t|=h}c=c.next}while(c!==null&&c!==a);u===null?l=n:u.next=o,Le(n,t.memoizedState)||(de=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=u,r.lastRenderedState=n}if(e=r.interleaved,e!==null){i=e;do a=i.lane,b.lanes|=a,_t|=a,i=i.next;while(i!==e)}else i===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Vi(e){var t=Ee(),r=t.queue;if(r===null)throw Error(g(311));r.lastRenderedReducer=e;var n=r.dispatch,i=r.pending,a=t.memoizedState;if(i!==null){r.pending=null;var l=i=i.next;do a=e(a,l.action),l=l.next;while(l!==i);Le(a,t.memoizedState)||(de=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function ss(){}function cs(e,t){var r=b,n=Ee(),i=t(),a=!Le(n.memoizedState,i);if(a&&(n.memoizedState=i,de=!0),n=n.queue,kl(fs.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||Z!==null&&Z.memoizedState.tag&1){if(r.flags|=2048,Wr(9,ps.bind(null,r,n,i,t),void 0,null),J===null)throw Error(g(349));Tt&30||ds(r,t,i)}return i}function ds(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=b.updateQueue,t===null?(t={lastEffect:null,stores:null},b.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function ps(e,t,r,n){t.value=r,t.getSnapshot=n,ms(t)&&hs(e)}function fs(e,t,r){return r(function(){ms(t)&&hs(e)})}function ms(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Le(e,r)}catch{return!0}}function hs(e){var t=Ke(e,1);t!==null&&Re(t,e,1,-1)}function zo(e){var t=Oe();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$r,lastRenderedState:e},t.queue=e,e=e.dispatch=rp.bind(null,b,e),[t.memoizedState,e]}function Wr(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=b.updateQueue,t===null?(t={lastEffect:null,stores:null},b.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function vs(){return Ee().memoizedState}function In(e,t,r,n){var i=Oe();b.flags|=e,i.memoizedState=Wr(1|t,r,void 0,n===void 0?null:n)}function si(e,t,r,n){var i=Ee();n=n===void 0?null:n;var a=void 0;if(K!==null){var l=K.memoizedState;if(a=l.destroy,n!==null&&gl(n,l.deps)){i.memoizedState=Wr(t,r,a,n);return}}b.flags|=e,i.memoizedState=Wr(1|t,r,a,n)}function xo(e,t){return In(8390656,8,e,t)}function kl(e,t){return si(2048,8,e,t)}function gs(e,t){return si(4,2,e,t)}function ys(e,t){return si(4,4,e,t)}function Ss(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ks(e,t,r){return r=r!=null?r.concat([e]):null,si(4,4,Ss.bind(null,t,e),r)}function wl(){}function ws(e,t){var r=Ee();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&gl(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function zs(e,t){var r=Ee();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&gl(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function xs(e,t,r){return Tt&21?(Le(r,t)||(r=Tu(),b.lanes|=r,_t|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,de=!0),e.memoizedState=r)}function ep(e,t){var r=L;L=r!==0&&4>r?r:4,e(!0);var n=ji.transition;ji.transition={};try{e(!1),t()}finally{L=r,ji.transition=n}}function Cs(){return Ee().memoizedState}function tp(e,t,r){var n=ct(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Ps(e))Es(t,r);else if(r=ls(e,t,r,n),r!==null){var i=oe();Re(r,e,n,i),Is(r,t,n)}}function rp(e,t,r){var n=ct(e),i={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Ps(e))Es(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var l=t.lastRenderedState,o=a(l,r);if(i.hasEagerState=!0,i.eagerState=o,Le(o,l)){var u=t.interleaved;u===null?(i.next=i,pl(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}r=ls(e,t,i,n),r!==null&&(i=oe(),Re(r,e,n,i),Is(r,t,n))}}function Ps(e){var t=e.alternate;return e===b||t!==null&&t===b}function Es(e,t){Ir=Xn=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Is(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Ja(e,r)}}var Yn={readContext:Pe,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useInsertionEffect:re,useLayoutEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useMutableSource:re,useSyncExternalStore:re,useId:re,unstable_isNewReconciler:!1},np={readContext:Pe,useCallback:function(e,t){return Oe().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:xo,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,In(4194308,4,Ss.bind(null,t,e),r)},useLayoutEffect:function(e,t){return In(4194308,4,e,t)},useInsertionEffect:function(e,t){return In(4,2,e,t)},useMemo:function(e,t){var r=Oe();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=Oe();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=tp.bind(null,b,e),[n.memoizedState,e]},useRef:function(e){var t=Oe();return e={current:e},t.memoizedState=e},useState:zo,useDebugValue:wl,useDeferredValue:function(e){return Oe().memoizedState=e},useTransition:function(){var e=zo(!1),t=e[0];return e=ep.bind(null,e[1]),Oe().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=b,i=Oe();if(B){if(r===void 0)throw Error(g(407));r=r()}else{if(r=t(),J===null)throw Error(g(349));Tt&30||ds(n,t,r)}i.memoizedState=r;var a={value:r,getSnapshot:t};return i.queue=a,xo(fs.bind(null,n,a,e),[e]),n.flags|=2048,Wr(9,ps.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=Oe(),t=J.identifierPrefix;if(B){var r=He,n=Ge;r=(n&~(1<<32-Ae(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=Hr++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=qd++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},ip={readContext:Pe,useCallback:ws,useContext:Pe,useEffect:kl,useImperativeHandle:ks,useInsertionEffect:gs,useLayoutEffect:ys,useMemo:zs,useReducer:bi,useRef:vs,useState:function(){return bi($r)},useDebugValue:wl,useDeferredValue:function(e){var t=Ee();return xs(t,K.memoizedState,e)},useTransition:function(){var e=bi($r)[0],t=Ee().memoizedState;return[e,t]},useMutableSource:ss,useSyncExternalStore:cs,useId:Cs,unstable_isNewReconciler:!1},ap={readContext:Pe,useCallback:ws,useContext:Pe,useEffect:kl,useImperativeHandle:ks,useInsertionEffect:gs,useLayoutEffect:ys,useMemo:zs,useReducer:Vi,useRef:vs,useState:function(){return Vi($r)},useDebugValue:wl,useDeferredValue:function(e){var t=Ee();return K===null?t.memoizedState=e:xs(t,K.memoizedState,e)},useTransition:function(){var e=Vi($r)[0],t=Ee().memoizedState;return[e,t]},useMutableSource:ss,useSyncExternalStore:cs,useId:Cs,unstable_isNewReconciler:!1};function _e(e,t){if(e&&e.defaultProps){t=V({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Ca(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:V({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ci={isMounted:function(e){return(e=e._reactInternals)?At(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=oe(),i=ct(e),a=$e(n,i);a.payload=t,r!=null&&(a.callback=r),t=ut(e,a,i),t!==null&&(Re(t,e,i,n),Pn(t,e,i))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=oe(),i=ct(e),a=$e(n,i);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=ut(e,a,i),t!==null&&(Re(t,e,i,n),Pn(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=oe(),n=ct(e),i=$e(r,n);i.tag=2,t!=null&&(i.callback=t),t=ut(e,i,n),t!==null&&(Re(t,e,n,r),Pn(t,e,n))}};function Co(e,t,r,n,i,a,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,l):t.prototype&&t.prototype.isPureReactComponent?!Fr(r,n)||!Fr(i,a):!0}function Ts(e,t,r){var n=!1,i=ft,a=t.contextType;return typeof a=="object"&&a!==null?a=Pe(a):(i=fe(t)?Et:ae.current,n=t.contextTypes,a=(n=n!=null)?qt(e,i):ft),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ci,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function Po(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ci.enqueueReplaceState(t,t.state,null)}function Pa(e,t,r,n){var i=e.stateNode;i.props=r,i.state=e.memoizedState,i.refs={},fl(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=Pe(a):(a=fe(t)?Et:ae.current,i.context=qt(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Ca(e,t,a,r),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&ci.enqueueReplaceState(i,i.state,null),Qn(e,r,i,n),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function nr(e,t){try{var r="",n=t;do r+=Rc(n),n=n.return;while(n);var i=r}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function Gi(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function Ea(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var lp=typeof WeakMap=="function"?WeakMap:Map;function _s(e,t,r){r=$e(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){Jn||(Jn=!0,Oa=n),Ea(e,t)},r}function Ms(e,t,r){r=$e(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var i=t.value;r.payload=function(){return n(i)},r.callback=function(){Ea(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){Ea(e,t),typeof n!="function"&&(st===null?st=new Set([this]):st.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),r}function Eo(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new lp;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(r)||(i.add(r),e=kp.bind(null,e,t,r),t.then(e,e))}function Io(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function To(e,t,r,n,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=$e(-1,1),t.tag=2,ut(r,t,1))),r.lanes|=1),e)}var op=Ye.ReactCurrentOwner,de=!1;function le(e,t,r,n){t.child=e===null?as(t,null,r,n):tr(t,e.child,r,n)}function _o(e,t,r,n,i){r=r.render;var a=t.ref;return Yt(t,i),n=yl(e,t,r,n,a,i),r=Sl(),e!==null&&!de?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Xe(e,t,i)):(B&&r&&ll(t),t.flags|=1,le(e,t,n,i),t.child)}function Mo(e,t,r,n,i){if(e===null){var a=r.type;return typeof a=="function"&&!_l(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,Ds(e,t,a,n,i)):(e=Dn(r.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&i)){var l=a.memoizedProps;if(r=r.compare,r=r!==null?r:Fr,r(l,n)&&e.ref===t.ref)return Xe(e,t,i)}return t.flags|=1,e=dt(a,n),e.ref=t.ref,e.return=t,t.child=e}function Ds(e,t,r,n,i){if(e!==null){var a=e.memoizedProps;if(Fr(a,n)&&e.ref===t.ref)if(de=!1,t.pendingProps=n=a,(e.lanes&i)!==0)e.flags&131072&&(de=!0);else return t.lanes=e.lanes,Xe(e,t,i)}return Ia(e,t,r,n,i)}function As(e,t,r){var n=t.pendingProps,i=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},N($t,he),he|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,N($t,he),he|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,N($t,he),he|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,N($t,he),he|=n;return le(e,t,i,r),t.child}function Rs(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Ia(e,t,r,n,i){var a=fe(r)?Et:ae.current;return a=qt(t,a),Yt(t,i),r=yl(e,t,r,n,a,i),n=Sl(),e!==null&&!de?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Xe(e,t,i)):(B&&n&&ll(t),t.flags|=1,le(e,t,r,i),t.child)}function Do(e,t,r,n,i){if(fe(r)){var a=!0;Vn(t)}else a=!1;if(Yt(t,i),t.stateNode===null)Tn(e,t),Ts(t,r,n),Pa(t,r,n,i),n=!0;else if(e===null){var l=t.stateNode,o=t.memoizedProps;l.props=o;var u=l.context,c=r.contextType;typeof c=="object"&&c!==null?c=Pe(c):(c=fe(r)?Et:ae.current,c=qt(t,c));var h=r.getDerivedStateFromProps,m=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function";m||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o!==n||u!==c)&&Po(t,l,n,c),qe=!1;var f=t.memoizedState;l.state=f,Qn(t,n,l,i),u=t.memoizedState,o!==n||f!==u||pe.current||qe?(typeof h=="function"&&(Ca(t,r,h,n),u=t.memoizedState),(o=qe||Co(t,r,o,n,f,u,c))?(m||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=u),l.props=n,l.state=u,l.context=c,n=o):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,os(e,t),o=t.memoizedProps,c=t.type===t.elementType?o:_e(t.type,o),l.props=c,m=t.pendingProps,f=l.context,u=r.contextType,typeof u=="object"&&u!==null?u=Pe(u):(u=fe(r)?Et:ae.current,u=qt(t,u));var y=r.getDerivedStateFromProps;(h=typeof y=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o!==m||f!==u)&&Po(t,l,n,u),qe=!1,f=t.memoizedState,l.state=f,Qn(t,n,l,i);var S=t.memoizedState;o!==m||f!==S||pe.current||qe?(typeof y=="function"&&(Ca(t,r,y,n),S=t.memoizedState),(c=qe||Co(t,r,c,n,f,S,u)||!1)?(h||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,S,u),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,S,u)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=S),l.props=n,l.state=S,l.context=u,n=c):(typeof l.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return Ta(e,t,r,n,a,i)}function Ta(e,t,r,n,i,a){Rs(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return i&&vo(t,r,!1),Xe(e,t,a);n=t.stateNode,op.current=t;var o=l&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=tr(t,e.child,null,a),t.child=tr(t,null,o,a)):le(e,t,o,a),t.memoizedState=n.state,i&&vo(t,r,!0),t.child}function Ls(e){var t=e.stateNode;t.pendingContext?ho(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ho(e,t.context,!1),ml(e,t.containerInfo)}function Ao(e,t,r,n,i){return er(),ul(i),t.flags|=256,le(e,t,r,n),t.child}var _a={dehydrated:null,treeContext:null,retryLane:0};function Ma(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ns(e,t,r){var n=t.pendingProps,i=j.current,a=!1,l=(t.flags&128)!==0,o;if((o=l)||(o=e!==null&&e.memoizedState===null?!1:(i&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),N(j,i&1),e===null)return za(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=n.children,e=n.fallback,a?(n=t.mode,a=t.child,l={mode:"hidden",children:l},!(n&1)&&a!==null?(a.childLanes=0,a.pendingProps=l):a=fi(l,n,0,null),e=Pt(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Ma(r),t.memoizedState=_a,e):zl(t,l));if(i=e.memoizedState,i!==null&&(o=i.dehydrated,o!==null))return up(e,t,l,n,o,i,r);if(a){a=n.fallback,l=t.mode,i=e.child,o=i.sibling;var u={mode:"hidden",children:n.children};return!(l&1)&&t.child!==i?(n=t.child,n.childLanes=0,n.pendingProps=u,t.deletions=null):(n=dt(i,u),n.subtreeFlags=i.subtreeFlags&14680064),o!==null?a=dt(o,a):(a=Pt(a,l,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,l=e.child.memoizedState,l=l===null?Ma(r):{baseLanes:l.baseLanes|r,cachePool:null,transitions:l.transitions},a.memoizedState=l,a.childLanes=e.childLanes&~r,t.memoizedState=_a,n}return a=e.child,e=a.sibling,n=dt(a,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function zl(e,t){return t=fi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function hn(e,t,r,n){return n!==null&&ul(n),tr(t,e.child,null,r),e=zl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function up(e,t,r,n,i,a,l){if(r)return t.flags&256?(t.flags&=-257,n=Gi(Error(g(422))),hn(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,i=t.mode,n=fi({mode:"visible",children:n.children},i,0,null),a=Pt(a,i,l,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,t.mode&1&&tr(t,e.child,null,l),t.child.memoizedState=Ma(l),t.memoizedState=_a,a);if(!(t.mode&1))return hn(e,t,l,null);if(i.data==="$!"){if(n=i.nextSibling&&i.nextSibling.dataset,n)var o=n.dgst;return n=o,a=Error(g(419)),n=Gi(a,n,void 0),hn(e,t,l,n)}if(o=(l&e.childLanes)!==0,de||o){if(n=J,n!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(n.suspendedLanes|l)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Ke(e,i),Re(n,e,i,-1))}return Tl(),n=Gi(Error(g(421))),hn(e,t,l,n)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=wp.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,ve=ot(i.nextSibling),ge=t,B=!0,De=null,e!==null&&(we[ze++]=Ge,we[ze++]=He,we[ze++]=It,Ge=e.id,He=e.overflow,It=t),t=zl(t,n.children),t.flags|=4096,t)}function Ro(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),xa(e.return,t,r)}function Hi(e,t,r,n,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=i)}function Os(e,t,r){var n=t.pendingProps,i=n.revealOrder,a=n.tail;if(le(e,t,n.children,r),n=j.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ro(e,r,t);else if(e.tag===19)Ro(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(N(j,n),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(r=t.child,i=null;r!==null;)e=r.alternate,e!==null&&Kn(e)===null&&(i=r),r=r.sibling;r=i,r===null?(i=t.child,t.child=null):(i=r.sibling,r.sibling=null),Hi(t,!1,i,r,a);break;case"backwards":for(r=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Kn(e)===null){t.child=i;break}e=i.sibling,i.sibling=r,r=i,i=e}Hi(t,!0,r,null,a);break;case"together":Hi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Tn(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Xe(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),_t|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(g(153));if(t.child!==null){for(e=t.child,r=dt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=dt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function sp(e,t,r){switch(t.tag){case 3:Ls(t),er();break;case 5:us(t);break;case 1:fe(t.type)&&Vn(t);break;case 4:ml(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,i=t.memoizedProps.value;N($n,n._currentValue),n._currentValue=i;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(N(j,j.current&1),t.flags|=128,null):r&t.child.childLanes?Ns(e,t,r):(N(j,j.current&1),e=Xe(e,t,r),e!==null?e.sibling:null);N(j,j.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return Os(e,t,r);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),N(j,j.current),n)break;return null;case 22:case 23:return t.lanes=0,As(e,t,r)}return Xe(e,t,r)}var Us,Da,Fs,Bs;Us=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};Da=function(){};Fs=function(e,t,r,n){var i=e.memoizedProps;if(i!==n){e=t.stateNode,xt(Be.current);var a=null;switch(r){case"input":i=qi(e,i),n=qi(e,n),a=[];break;case"select":i=V({},i,{value:void 0}),n=V({},n,{value:void 0}),a=[];break;case"textarea":i=ra(e,i),n=ra(e,n),a=[];break;default:typeof i.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=jn)}ia(r,n);var l;r=null;for(c in i)if(!n.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var o=i[c];for(l in o)o.hasOwnProperty(l)&&(r||(r={}),r[l]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Dr.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in n){var u=n[c];if(o=i!=null?i[c]:void 0,n.hasOwnProperty(c)&&u!==o&&(u!=null||o!=null))if(c==="style")if(o){for(l in o)!o.hasOwnProperty(l)||u&&u.hasOwnProperty(l)||(r||(r={}),r[l]="");for(l in u)u.hasOwnProperty(l)&&o[l]!==u[l]&&(r||(r={}),r[l]=u[l])}else r||(a||(a=[]),a.push(c,r)),r=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,o=o?o.__html:void 0,u!=null&&o!==u&&(a=a||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Dr.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&O("scroll",e),a||o===u||(a=[])):(a=a||[]).push(c,u))}r&&(a=a||[]).push("style",r);var c=a;(t.updateQueue=c)&&(t.flags|=4)}};Bs=function(e,t,r,n){r!==n&&(t.flags|=4)};function vr(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags&14680064,n|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function cp(e,t,r){var n=t.pendingProps;switch(ol(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(t),null;case 1:return fe(t.type)&&bn(),ne(t),null;case 3:return n=t.stateNode,rr(),U(pe),U(ae),vl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fn(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,De!==null&&(Ba(De),De=null))),Da(e,t),ne(t),null;case 5:hl(t);var i=xt(Gr.current);if(r=t.type,e!==null&&t.stateNode!=null)Fs(e,t,r,n,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(g(166));return ne(t),null}if(e=xt(Be.current),fn(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[Ue]=t,n[br]=a,e=(t.mode&1)!==0,r){case"dialog":O("cancel",n),O("close",n);break;case"iframe":case"object":case"embed":O("load",n);break;case"video":case"audio":for(i=0;i<wr.length;i++)O(wr[i],n);break;case"source":O("error",n);break;case"img":case"image":case"link":O("error",n),O("load",n);break;case"details":O("toggle",n);break;case"input":bl(n,a),O("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},O("invalid",n);break;case"textarea":Gl(n,a),O("invalid",n)}ia(r,a),i=null;for(var l in a)if(a.hasOwnProperty(l)){var o=a[l];l==="children"?typeof o=="string"?n.textContent!==o&&(a.suppressHydrationWarning!==!0&&pn(n.textContent,o,e),i=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&pn(n.textContent,o,e),i=["children",""+o]):Dr.hasOwnProperty(l)&&o!=null&&l==="onScroll"&&O("scroll",n)}switch(r){case"input":nn(n),Vl(n,a,!0);break;case"textarea":nn(n),Hl(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=jn)}n=i,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fu(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(r,{is:n.is}):(e=l.createElement(r),r==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,r),e[Ue]=t,e[br]=n,Us(e,t,!1,!1),t.stateNode=e;e:{switch(l=aa(r,n),r){case"dialog":O("cancel",e),O("close",e),i=n;break;case"iframe":case"object":case"embed":O("load",e),i=n;break;case"video":case"audio":for(i=0;i<wr.length;i++)O(wr[i],e);i=n;break;case"source":O("error",e),i=n;break;case"img":case"image":case"link":O("error",e),O("load",e),i=n;break;case"details":O("toggle",e),i=n;break;case"input":bl(e,n),i=qi(e,n),O("invalid",e);break;case"option":i=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},i=V({},n,{value:void 0}),O("invalid",e);break;case"textarea":Gl(e,n),i=ra(e,n),O("invalid",e);break;default:i=n}ia(r,i),o=i;for(a in o)if(o.hasOwnProperty(a)){var u=o[a];a==="style"?vu(e,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&mu(e,u)):a==="children"?typeof u=="string"?(r!=="textarea"||u!=="")&&Ar(e,u):typeof u=="number"&&Ar(e,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Dr.hasOwnProperty(a)?u!=null&&a==="onScroll"&&O("scroll",e):u!=null&&Wa(e,a,u,l))}switch(r){case"input":nn(e),Vl(e,n,!1);break;case"textarea":nn(e),Hl(e);break;case"option":n.value!=null&&e.setAttribute("value",""+pt(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?Wt(e,!!n.multiple,a,!1):n.defaultValue!=null&&Wt(e,!!n.multiple,n.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=jn)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ne(t),null;case 6:if(e&&t.stateNode!=null)Bs(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(g(166));if(r=xt(Gr.current),xt(Be.current),fn(t)){if(n=t.stateNode,r=t.memoizedProps,n[Ue]=t,(a=n.nodeValue!==r)&&(e=ge,e!==null))switch(e.tag){case 3:pn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&pn(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[Ue]=t,t.stateNode=n}return ne(t),null;case 13:if(U(j),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&ve!==null&&t.mode&1&&!(t.flags&128))ns(),er(),t.flags|=98560,a=!1;else if(a=fn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(g(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(g(317));a[Ue]=t}else er(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ne(t),a=!1}else De!==null&&(Ba(De),De=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||j.current&1?X===0&&(X=3):Tl())),t.updateQueue!==null&&(t.flags|=4),ne(t),null);case 4:return rr(),Da(e,t),e===null&&Br(t.stateNode.containerInfo),ne(t),null;case 10:return dl(t.type._context),ne(t),null;case 17:return fe(t.type)&&bn(),ne(t),null;case 19:if(U(j),a=t.memoizedState,a===null)return ne(t),null;if(n=(t.flags&128)!==0,l=a.rendering,l===null)if(n)vr(a,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=Kn(e),l!==null){for(t.flags|=128,vr(a,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,l=a.alternate,l===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,e=l.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return N(j,j.current&1|2),t.child}e=e.sibling}a.tail!==null&&W()>ir&&(t.flags|=128,n=!0,vr(a,!1),t.lanes=4194304)}else{if(!n)if(e=Kn(l),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),vr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!B)return ne(t),null}else 2*W()-a.renderingStartTime>ir&&r!==1073741824&&(t.flags|=128,n=!0,vr(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(r=a.last,r!==null?r.sibling=l:t.child=l,a.last=l)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=W(),t.sibling=null,r=j.current,N(j,n?r&1|2:r&1),t):(ne(t),null);case 22:case 23:return Il(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?he&1073741824&&(ne(t),t.subtreeFlags&6&&(t.flags|=8192)):ne(t),null;case 24:return null;case 25:return null}throw Error(g(156,t.tag))}function dp(e,t){switch(ol(t),t.tag){case 1:return fe(t.type)&&bn(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rr(),U(pe),U(ae),vl(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return hl(t),null;case 13:if(U(j),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(g(340));er()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return U(j),null;case 4:return rr(),null;case 10:return dl(t.type._context),null;case 22:case 23:return Il(),null;case 24:return null;default:return null}}var vn=!1,ie=!1,pp=typeof WeakSet=="function"?WeakSet:Set,z=null;function Ht(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){G(e,t,n)}else r.current=null}function Aa(e,t,r){try{r()}catch(n){G(e,t,n)}}var Lo=!1;function fp(e,t){if(ha=Un,e=Hu(),al(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var i=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var l=0,o=-1,u=-1,c=0,h=0,m=e,f=null;t:for(;;){for(var y;m!==r||i!==0&&m.nodeType!==3||(o=l+i),m!==a||n!==0&&m.nodeType!==3||(u=l+n),m.nodeType===3&&(l+=m.nodeValue.length),(y=m.firstChild)!==null;)f=m,m=y;for(;;){if(m===e)break t;if(f===r&&++c===i&&(o=l),f===a&&++h===n&&(u=l),(y=m.nextSibling)!==null)break;m=f,f=m.parentNode}m=y}r=o===-1||u===-1?null:{start:o,end:u}}else r=null}r=r||{start:0,end:0}}else r=null;for(va={focusedElem:e,selectionRange:r},Un=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var S=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var w=S.memoizedProps,F=S.memoizedState,d=t.stateNode,s=d.getSnapshotBeforeUpdate(t.elementType===t.type?w:_e(t.type,w),F);d.__reactInternalSnapshotBeforeUpdate=s}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(g(163))}}catch(v){G(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return S=Lo,Lo=!1,S}function Tr(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var i=n=n.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&Aa(t,r,a)}i=i.next}while(i!==n)}}function di(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function Ra(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function js(e){var t=e.alternate;t!==null&&(e.alternate=null,js(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ue],delete t[br],delete t[Sa],delete t[Xd],delete t[Yd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function bs(e){return e.tag===5||e.tag===3||e.tag===4}function No(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bs(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function La(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=jn));else if(n!==4&&(e=e.child,e!==null))for(La(e,t,r),e=e.sibling;e!==null;)La(e,t,r),e=e.sibling}function Na(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Na(e,t,r),e=e.sibling;e!==null;)Na(e,t,r),e=e.sibling}var q=null,Me=!1;function Ze(e,t,r){for(r=r.child;r!==null;)Vs(e,t,r),r=r.sibling}function Vs(e,t,r){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(ni,r)}catch{}switch(r.tag){case 5:ie||Ht(r,t);case 6:var n=q,i=Me;q=null,Ze(e,t,r),q=n,Me=i,q!==null&&(Me?(e=q,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):q.removeChild(r.stateNode));break;case 18:q!==null&&(Me?(e=q,r=r.stateNode,e.nodeType===8?Ui(e.parentNode,r):e.nodeType===1&&Ui(e,r),Or(e)):Ui(q,r.stateNode));break;case 4:n=q,i=Me,q=r.stateNode.containerInfo,Me=!0,Ze(e,t,r),q=n,Me=i;break;case 0:case 11:case 14:case 15:if(!ie&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){i=n=n.next;do{var a=i,l=a.destroy;a=a.tag,l!==void 0&&(a&2||a&4)&&Aa(r,t,l),i=i.next}while(i!==n)}Ze(e,t,r);break;case 1:if(!ie&&(Ht(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(o){G(r,t,o)}Ze(e,t,r);break;case 21:Ze(e,t,r);break;case 22:r.mode&1?(ie=(n=ie)||r.memoizedState!==null,Ze(e,t,r),ie=n):Ze(e,t,r);break;default:Ze(e,t,r)}}function Oo(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new pp),t.forEach(function(n){var i=zp.bind(null,e,n);r.has(n)||(r.add(n),n.then(i,i))})}}function Te(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var i=r[n];try{var a=e,l=t,o=l;e:for(;o!==null;){switch(o.tag){case 5:q=o.stateNode,Me=!1;break e;case 3:q=o.stateNode.containerInfo,Me=!0;break e;case 4:q=o.stateNode.containerInfo,Me=!0;break e}o=o.return}if(q===null)throw Error(g(160));Vs(a,l,i),q=null,Me=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(c){G(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Gs(t,e),t=t.sibling}function Gs(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Te(t,e),Ne(e),n&4){try{Tr(3,e,e.return),di(3,e)}catch(w){G(e,e.return,w)}try{Tr(5,e,e.return)}catch(w){G(e,e.return,w)}}break;case 1:Te(t,e),Ne(e),n&512&&r!==null&&Ht(r,r.return);break;case 5:if(Te(t,e),Ne(e),n&512&&r!==null&&Ht(r,r.return),e.flags&32){var i=e.stateNode;try{Ar(i,"")}catch(w){G(e,e.return,w)}}if(n&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,l=r!==null?r.memoizedProps:a,o=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&du(i,a),aa(o,l);var c=aa(o,a);for(l=0;l<u.length;l+=2){var h=u[l],m=u[l+1];h==="style"?vu(i,m):h==="dangerouslySetInnerHTML"?mu(i,m):h==="children"?Ar(i,m):Wa(i,h,m,c)}switch(o){case"input":ea(i,a);break;case"textarea":pu(i,a);break;case"select":var f=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var y=a.value;y!=null?Wt(i,!!a.multiple,y,!1):f!==!!a.multiple&&(a.defaultValue!=null?Wt(i,!!a.multiple,a.defaultValue,!0):Wt(i,!!a.multiple,a.multiple?[]:"",!1))}i[br]=a}catch(w){G(e,e.return,w)}}break;case 6:if(Te(t,e),Ne(e),n&4){if(e.stateNode===null)throw Error(g(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(w){G(e,e.return,w)}}break;case 3:if(Te(t,e),Ne(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{Or(t.containerInfo)}catch(w){G(e,e.return,w)}break;case 4:Te(t,e),Ne(e);break;case 13:Te(t,e),Ne(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Pl=W())),n&4&&Oo(e);break;case 22:if(h=r!==null&&r.memoizedState!==null,e.mode&1?(ie=(c=ie)||h,Te(t,e),ie=c):Te(t,e),Ne(e),n&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!h&&e.mode&1)for(z=e,h=e.child;h!==null;){for(m=z=h;z!==null;){switch(f=z,y=f.child,f.tag){case 0:case 11:case 14:case 15:Tr(4,f,f.return);break;case 1:Ht(f,f.return);var S=f.stateNode;if(typeof S.componentWillUnmount=="function"){n=f,r=f.return;try{t=n,S.props=t.memoizedProps,S.state=t.memoizedState,S.componentWillUnmount()}catch(w){G(n,r,w)}}break;case 5:Ht(f,f.return);break;case 22:if(f.memoizedState!==null){Fo(m);continue}}y!==null?(y.return=f,z=y):Fo(m)}h=h.sibling}e:for(h=null,m=e;;){if(m.tag===5){if(h===null){h=m;try{i=m.stateNode,c?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=m.stateNode,u=m.memoizedProps.style,l=u!=null&&u.hasOwnProperty("display")?u.display:null,o.style.display=hu("display",l))}catch(w){G(e,e.return,w)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(w){G(e,e.return,w)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Te(t,e),Ne(e),n&4&&Oo(e);break;case 21:break;default:Te(t,e),Ne(e)}}function Ne(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(bs(r)){var n=r;break e}r=r.return}throw Error(g(160))}switch(n.tag){case 5:var i=n.stateNode;n.flags&32&&(Ar(i,""),n.flags&=-33);var a=No(e);Na(e,a,i);break;case 3:case 4:var l=n.stateNode.containerInfo,o=No(e);La(e,o,l);break;default:throw Error(g(161))}}catch(u){G(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function mp(e,t,r){z=e,Hs(e)}function Hs(e,t,r){for(var n=(e.mode&1)!==0;z!==null;){var i=z,a=i.child;if(i.tag===22&&n){var l=i.memoizedState!==null||vn;if(!l){var o=i.alternate,u=o!==null&&o.memoizedState!==null||ie;o=vn;var c=ie;if(vn=l,(ie=u)&&!c)for(z=i;z!==null;)l=z,u=l.child,l.tag===22&&l.memoizedState!==null?Bo(i):u!==null?(u.return=l,z=u):Bo(i);for(;a!==null;)z=a,Hs(a),a=a.sibling;z=i,vn=o,ie=c}Uo(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,z=a):Uo(e)}}function Uo(e){for(;z!==null;){var t=z;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||di(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!ie)if(r===null)n.componentDidMount();else{var i=t.elementType===t.type?r.memoizedProps:_e(t.type,r.memoizedProps);n.componentDidUpdate(i,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&wo(t,a,n);break;case 3:var l=t.updateQueue;if(l!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}wo(t,l,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&r.focus();break;case"img":u.src&&(r.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Or(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(g(163))}ie||t.flags&512&&Ra(t)}catch(f){G(t,t.return,f)}}if(t===e){z=null;break}if(r=t.sibling,r!==null){r.return=t.return,z=r;break}z=t.return}}function Fo(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var r=t.sibling;if(r!==null){r.return=t.return,z=r;break}z=t.return}}function Bo(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{di(4,t)}catch(u){G(t,r,u)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var i=t.return;try{n.componentDidMount()}catch(u){G(t,i,u)}}var a=t.return;try{Ra(t)}catch(u){G(t,a,u)}break;case 5:var l=t.return;try{Ra(t)}catch(u){G(t,l,u)}}}catch(u){G(t,t.return,u)}if(t===e){z=null;break}var o=t.sibling;if(o!==null){o.return=t.return,z=o;break}z=t.return}}var hp=Math.ceil,Zn=Ye.ReactCurrentDispatcher,xl=Ye.ReactCurrentOwner,Ce=Ye.ReactCurrentBatchConfig,R=0,J=null,Q=null,ee=0,he=0,$t=ht(0),X=0,Qr=null,_t=0,pi=0,Cl=0,_r=null,ce=null,Pl=0,ir=1/0,je=null,Jn=!1,Oa=null,st=null,gn=!1,nt=null,qn=0,Mr=0,Ua=null,_n=-1,Mn=0;function oe(){return R&6?W():_n!==-1?_n:_n=W()}function ct(e){return e.mode&1?R&2&&ee!==0?ee&-ee:Jd.transition!==null?(Mn===0&&(Mn=Tu()),Mn):(e=L,e!==0||(e=window.event,e=e===void 0?16:Nu(e.type)),e):1}function Re(e,t,r,n){if(50<Mr)throw Mr=0,Ua=null,Error(g(185));Xr(e,r,n),(!(R&2)||e!==J)&&(e===J&&(!(R&2)&&(pi|=r),X===4&&tt(e,ee)),me(e,n),r===1&&R===0&&!(t.mode&1)&&(ir=W()+500,ui&&vt()))}function me(e,t){var r=e.callbackNode;Jc(e,t);var n=On(e,e===J?ee:0);if(n===0)r!==null&&Ql(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&Ql(r),t===1)e.tag===0?Zd(jo.bind(null,e)):es(jo.bind(null,e)),Qd(function(){!(R&6)&&vt()}),r=null;else{switch(_u(n)){case 1:r=Za;break;case 4:r=Eu;break;case 16:r=Nn;break;case 536870912:r=Iu;break;default:r=Nn}r=Js(r,$s.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function $s(e,t){if(_n=-1,Mn=0,R&6)throw Error(g(327));var r=e.callbackNode;if(Zt()&&e.callbackNode!==r)return null;var n=On(e,e===J?ee:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=ei(e,n);else{t=n;var i=R;R|=2;var a=Qs();(J!==e||ee!==t)&&(je=null,ir=W()+500,Ct(e,t));do try{yp();break}catch(o){Ws(e,o)}while(!0);cl(),Zn.current=a,R=i,Q!==null?t=0:(J=null,ee=0,t=X)}if(t!==0){if(t===2&&(i=ca(e),i!==0&&(n=i,t=Fa(e,i))),t===1)throw r=Qr,Ct(e,0),tt(e,n),me(e,W()),r;if(t===6)tt(e,n);else{if(i=e.current.alternate,!(n&30)&&!vp(i)&&(t=ei(e,n),t===2&&(a=ca(e),a!==0&&(n=a,t=Fa(e,a))),t===1))throw r=Qr,Ct(e,0),tt(e,n),me(e,W()),r;switch(e.finishedWork=i,e.finishedLanes=n,t){case 0:case 1:throw Error(g(345));case 2:kt(e,ce,je);break;case 3:if(tt(e,n),(n&130023424)===n&&(t=Pl+500-W(),10<t)){if(On(e,0)!==0)break;if(i=e.suspendedLanes,(i&n)!==n){oe(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=ya(kt.bind(null,e,ce,je),t);break}kt(e,ce,je);break;case 4:if(tt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,i=-1;0<n;){var l=31-Ae(n);a=1<<l,l=t[l],l>i&&(i=l),n&=~a}if(n=i,n=W()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*hp(n/1960))-n,10<n){e.timeoutHandle=ya(kt.bind(null,e,ce,je),n);break}kt(e,ce,je);break;case 5:kt(e,ce,je);break;default:throw Error(g(329))}}}return me(e,W()),e.callbackNode===r?$s.bind(null,e):null}function Fa(e,t){var r=_r;return e.current.memoizedState.isDehydrated&&(Ct(e,t).flags|=256),e=ei(e,t),e!==2&&(t=ce,ce=r,t!==null&&Ba(t)),e}function Ba(e){ce===null?ce=e:ce.push.apply(ce,e)}function vp(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var i=r[n],a=i.getSnapshot;i=i.value;try{if(!Le(a(),i))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tt(e,t){for(t&=~Cl,t&=~pi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Ae(t),n=1<<r;e[r]=-1,t&=~n}}function jo(e){if(R&6)throw Error(g(327));Zt();var t=On(e,0);if(!(t&1))return me(e,W()),null;var r=ei(e,t);if(e.tag!==0&&r===2){var n=ca(e);n!==0&&(t=n,r=Fa(e,n))}if(r===1)throw r=Qr,Ct(e,0),tt(e,t),me(e,W()),r;if(r===6)throw Error(g(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,kt(e,ce,je),me(e,W()),null}function El(e,t){var r=R;R|=1;try{return e(t)}finally{R=r,R===0&&(ir=W()+500,ui&&vt())}}function Mt(e){nt!==null&&nt.tag===0&&!(R&6)&&Zt();var t=R;R|=1;var r=Ce.transition,n=L;try{if(Ce.transition=null,L=1,e)return e()}finally{L=n,Ce.transition=r,R=t,!(R&6)&&vt()}}function Il(){he=$t.current,U($t)}function Ct(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Wd(r)),Q!==null)for(r=Q.return;r!==null;){var n=r;switch(ol(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&bn();break;case 3:rr(),U(pe),U(ae),vl();break;case 5:hl(n);break;case 4:rr();break;case 13:U(j);break;case 19:U(j);break;case 10:dl(n.type._context);break;case 22:case 23:Il()}r=r.return}if(J=e,Q=e=dt(e.current,null),ee=he=t,X=0,Qr=null,Cl=pi=_t=0,ce=_r=null,zt!==null){for(t=0;t<zt.length;t++)if(r=zt[t],n=r.interleaved,n!==null){r.interleaved=null;var i=n.next,a=r.pending;if(a!==null){var l=a.next;a.next=i,n.next=l}r.pending=n}zt=null}return e}function Ws(e,t){do{var r=Q;try{if(cl(),En.current=Yn,Xn){for(var n=b.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}Xn=!1}if(Tt=0,Z=K=b=null,Ir=!1,Hr=0,xl.current=null,r===null||r.return===null){X=1,Qr=t,Q=null;break}e:{var a=e,l=r.return,o=r,u=t;if(t=ee,o.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,h=o,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var y=Io(l);if(y!==null){y.flags&=-257,To(y,l,o,a,t),y.mode&1&&Eo(a,c,t),t=y,u=c;var S=t.updateQueue;if(S===null){var w=new Set;w.add(u),t.updateQueue=w}else S.add(u);break e}else{if(!(t&1)){Eo(a,c,t),Tl();break e}u=Error(g(426))}}else if(B&&o.mode&1){var F=Io(l);if(F!==null){!(F.flags&65536)&&(F.flags|=256),To(F,l,o,a,t),ul(nr(u,o));break e}}a=u=nr(u,o),X!==4&&(X=2),_r===null?_r=[a]:_r.push(a),a=l;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var d=_s(a,u,t);ko(a,d);break e;case 1:o=u;var s=a.type,p=a.stateNode;if(!(a.flags&128)&&(typeof s.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(st===null||!st.has(p)))){a.flags|=65536,t&=-t,a.lanes|=t;var v=Ms(a,o,t);ko(a,v);break e}}a=a.return}while(a!==null)}Xs(r)}catch(x){t=x,Q===r&&r!==null&&(Q=r=r.return);continue}break}while(!0)}function Qs(){var e=Zn.current;return Zn.current=Yn,e===null?Yn:e}function Tl(){(X===0||X===3||X===2)&&(X=4),J===null||!(_t&268435455)&&!(pi&268435455)||tt(J,ee)}function ei(e,t){var r=R;R|=2;var n=Qs();(J!==e||ee!==t)&&(je=null,Ct(e,t));do try{gp();break}catch(i){Ws(e,i)}while(!0);if(cl(),R=r,Zn.current=n,Q!==null)throw Error(g(261));return J=null,ee=0,X}function gp(){for(;Q!==null;)Ks(Q)}function yp(){for(;Q!==null&&!Gc();)Ks(Q)}function Ks(e){var t=Zs(e.alternate,e,he);e.memoizedProps=e.pendingProps,t===null?Xs(e):Q=t,xl.current=null}function Xs(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=dp(r,t),r!==null){r.flags&=32767,Q=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{X=6,Q=null;return}}else if(r=cp(r,t,he),r!==null){Q=r;return}if(t=t.sibling,t!==null){Q=t;return}Q=t=e}while(t!==null);X===0&&(X=5)}function kt(e,t,r){var n=L,i=Ce.transition;try{Ce.transition=null,L=1,Sp(e,t,r,n)}finally{Ce.transition=i,L=n}return null}function Sp(e,t,r,n){do Zt();while(nt!==null);if(R&6)throw Error(g(327));r=e.finishedWork;var i=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(g(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(qc(e,a),e===J&&(Q=J=null,ee=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||gn||(gn=!0,Js(Nn,function(){return Zt(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=Ce.transition,Ce.transition=null;var l=L;L=1;var o=R;R|=4,xl.current=null,fp(e,r),Gs(r,e),Bd(va),Un=!!ha,va=ha=null,e.current=r,mp(r),Hc(),R=o,L=l,Ce.transition=a}else e.current=r;if(gn&&(gn=!1,nt=e,qn=i),a=e.pendingLanes,a===0&&(st=null),Qc(r.stateNode),me(e,W()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)i=t[r],n(i.value,{componentStack:i.stack,digest:i.digest});if(Jn)throw Jn=!1,e=Oa,Oa=null,e;return qn&1&&e.tag!==0&&Zt(),a=e.pendingLanes,a&1?e===Ua?Mr++:(Mr=0,Ua=e):Mr=0,vt(),null}function Zt(){if(nt!==null){var e=_u(qn),t=Ce.transition,r=L;try{if(Ce.transition=null,L=16>e?16:e,nt===null)var n=!1;else{if(e=nt,nt=null,qn=0,R&6)throw Error(g(331));var i=R;for(R|=4,z=e.current;z!==null;){var a=z,l=a.child;if(z.flags&16){var o=a.deletions;if(o!==null){for(var u=0;u<o.length;u++){var c=o[u];for(z=c;z!==null;){var h=z;switch(h.tag){case 0:case 11:case 15:Tr(8,h,a)}var m=h.child;if(m!==null)m.return=h,z=m;else for(;z!==null;){h=z;var f=h.sibling,y=h.return;if(js(h),h===c){z=null;break}if(f!==null){f.return=y,z=f;break}z=y}}}var S=a.alternate;if(S!==null){var w=S.child;if(w!==null){S.child=null;do{var F=w.sibling;w.sibling=null,w=F}while(w!==null)}}z=a}}if(a.subtreeFlags&2064&&l!==null)l.return=a,z=l;else e:for(;z!==null;){if(a=z,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Tr(9,a,a.return)}var d=a.sibling;if(d!==null){d.return=a.return,z=d;break e}z=a.return}}var s=e.current;for(z=s;z!==null;){l=z;var p=l.child;if(l.subtreeFlags&2064&&p!==null)p.return=l,z=p;else e:for(l=s;z!==null;){if(o=z,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:di(9,o)}}catch(x){G(o,o.return,x)}if(o===l){z=null;break e}var v=o.sibling;if(v!==null){v.return=o.return,z=v;break e}z=o.return}}if(R=i,vt(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(ni,e)}catch{}n=!0}return n}finally{L=r,Ce.transition=t}}return!1}function bo(e,t,r){t=nr(r,t),t=_s(e,t,1),e=ut(e,t,1),t=oe(),e!==null&&(Xr(e,1,t),me(e,t))}function G(e,t,r){if(e.tag===3)bo(e,e,r);else for(;t!==null;){if(t.tag===3){bo(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(st===null||!st.has(n))){e=nr(r,e),e=Ms(t,e,1),t=ut(t,e,1),e=oe(),t!==null&&(Xr(t,1,e),me(t,e));break}}t=t.return}}function kp(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=oe(),e.pingedLanes|=e.suspendedLanes&r,J===e&&(ee&r)===r&&(X===4||X===3&&(ee&130023424)===ee&&500>W()-Pl?Ct(e,0):Cl|=r),me(e,t)}function Ys(e,t){t===0&&(e.mode&1?(t=on,on<<=1,!(on&130023424)&&(on=4194304)):t=1);var r=oe();e=Ke(e,t),e!==null&&(Xr(e,t,r),me(e,r))}function wp(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Ys(e,r)}function zp(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(r=i.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(g(314))}n!==null&&n.delete(t),Ys(e,r)}var Zs;Zs=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||pe.current)de=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return de=!1,sp(e,t,r);de=!!(e.flags&131072)}else de=!1,B&&t.flags&1048576&&ts(t,Hn,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Tn(e,t),e=t.pendingProps;var i=qt(t,ae.current);Yt(t,r),i=yl(null,t,n,e,i,r);var a=Sl();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,fe(n)?(a=!0,Vn(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,fl(t),i.updater=ci,t.stateNode=i,i._reactInternals=t,Pa(t,n,e,r),t=Ta(null,t,n,!0,a,r)):(t.tag=0,B&&a&&ll(t),le(null,t,i,r),t=t.child),t;case 16:n=t.elementType;e:{switch(Tn(e,t),e=t.pendingProps,i=n._init,n=i(n._payload),t.type=n,i=t.tag=Cp(n),e=_e(n,e),i){case 0:t=Ia(null,t,n,e,r);break e;case 1:t=Do(null,t,n,e,r);break e;case 11:t=_o(null,t,n,e,r);break e;case 14:t=Mo(null,t,n,_e(n.type,e),r);break e}throw Error(g(306,n,""))}return t;case 0:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:_e(n,i),Ia(e,t,n,i,r);case 1:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:_e(n,i),Do(e,t,n,i,r);case 3:e:{if(Ls(t),e===null)throw Error(g(387));n=t.pendingProps,a=t.memoizedState,i=a.element,os(e,t),Qn(t,n,null,r);var l=t.memoizedState;if(n=l.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=nr(Error(g(423)),t),t=Ao(e,t,n,r,i);break e}else if(n!==i){i=nr(Error(g(424)),t),t=Ao(e,t,n,r,i);break e}else for(ve=ot(t.stateNode.containerInfo.firstChild),ge=t,B=!0,De=null,r=as(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(er(),n===i){t=Xe(e,t,r);break e}le(e,t,n,r)}t=t.child}return t;case 5:return us(t),e===null&&za(t),n=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,l=i.children,ga(n,i)?l=null:a!==null&&ga(n,a)&&(t.flags|=32),Rs(e,t),le(e,t,l,r),t.child;case 6:return e===null&&za(t),null;case 13:return Ns(e,t,r);case 4:return ml(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=tr(t,null,n,r):le(e,t,n,r),t.child;case 11:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:_e(n,i),_o(e,t,n,i,r);case 7:return le(e,t,t.pendingProps,r),t.child;case 8:return le(e,t,t.pendingProps.children,r),t.child;case 12:return le(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,i=t.pendingProps,a=t.memoizedProps,l=i.value,N($n,n._currentValue),n._currentValue=l,a!==null)if(Le(a.value,l)){if(a.children===i.children&&!pe.current){t=Xe(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){l=a.child;for(var u=o.firstContext;u!==null;){if(u.context===n){if(a.tag===1){u=$e(-1,r&-r),u.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?u.next=u:(u.next=h.next,h.next=u),c.pending=u}}a.lanes|=r,u=a.alternate,u!==null&&(u.lanes|=r),xa(a.return,r,t),o.lanes|=r;break}u=u.next}}else if(a.tag===10)l=a.type===t.type?null:a.child;else if(a.tag===18){if(l=a.return,l===null)throw Error(g(341));l.lanes|=r,o=l.alternate,o!==null&&(o.lanes|=r),xa(l,r,t),l=a.sibling}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===t){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}le(e,t,i.children,r),t=t.child}return t;case 9:return i=t.type,n=t.pendingProps.children,Yt(t,r),i=Pe(i),n=n(i),t.flags|=1,le(e,t,n,r),t.child;case 14:return n=t.type,i=_e(n,t.pendingProps),i=_e(n.type,i),Mo(e,t,n,i,r);case 15:return Ds(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:_e(n,i),Tn(e,t),t.tag=1,fe(n)?(e=!0,Vn(t)):e=!1,Yt(t,r),Ts(t,n,i),Pa(t,n,i,r),Ta(null,t,n,!0,e,r);case 19:return Os(e,t,r);case 22:return As(e,t,r)}throw Error(g(156,t.tag))};function Js(e,t){return Pu(e,t)}function xp(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(e,t,r,n){return new xp(e,t,r,n)}function _l(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cp(e){if(typeof e=="function")return _l(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ka)return 11;if(e===Xa)return 14}return 2}function dt(e,t){var r=e.alternate;return r===null?(r=xe(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Dn(e,t,r,n,i,a){var l=2;if(n=e,typeof e=="function")_l(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Nt:return Pt(r.children,i,a,t);case Qa:l=8,i|=8;break;case Xi:return e=xe(12,r,t,i|2),e.elementType=Xi,e.lanes=a,e;case Yi:return e=xe(13,r,t,i),e.elementType=Yi,e.lanes=a,e;case Zi:return e=xe(19,r,t,i),e.elementType=Zi,e.lanes=a,e;case uu:return fi(r,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case lu:l=10;break e;case ou:l=9;break e;case Ka:l=11;break e;case Xa:l=14;break e;case Je:l=16,n=null;break e}throw Error(g(130,e==null?e:typeof e,""))}return t=xe(l,r,t,i),t.elementType=e,t.type=n,t.lanes=a,t}function Pt(e,t,r,n){return e=xe(7,e,n,t),e.lanes=r,e}function fi(e,t,r,n){return e=xe(22,e,n,t),e.elementType=uu,e.lanes=r,e.stateNode={isHidden:!1},e}function $i(e,t,r){return e=xe(6,e,null,t),e.lanes=r,e}function Wi(e,t,r){return t=xe(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Pp(e,t,r,n,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ei(0),this.expirationTimes=Ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ei(0),this.identifierPrefix=n,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Ml(e,t,r,n,i,a,l,o,u){return e=new Pp(e,t,r,o,u),t===1?(t=1,a===!0&&(t|=8)):t=0,a=xe(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},fl(a),e}function Ep(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lt,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function qs(e){if(!e)return ft;e=e._reactInternals;e:{if(At(e)!==e||e.tag!==1)throw Error(g(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(fe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(g(171))}if(e.tag===1){var r=e.type;if(fe(r))return qu(e,r,t)}return t}function ec(e,t,r,n,i,a,l,o,u){return e=Ml(r,n,!0,e,i,a,l,o,u),e.context=qs(null),r=e.current,n=oe(),i=ct(r),a=$e(n,i),a.callback=t??null,ut(r,a,i),e.current.lanes=i,Xr(e,i,n),me(e,n),e}function mi(e,t,r,n){var i=t.current,a=oe(),l=ct(i);return r=qs(r),t.context===null?t.context=r:t.pendingContext=r,t=$e(a,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=ut(i,t,l),e!==null&&(Re(e,i,l,a),Pn(e,i,l)),l}function ti(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Vo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Dl(e,t){Vo(e,t),(e=e.alternate)&&Vo(e,t)}function Ip(){return null}var tc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Al(e){this._internalRoot=e}hi.prototype.render=Al.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(g(409));mi(e,t,null,null)};hi.prototype.unmount=Al.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mt(function(){mi(null,e,null,null)}),t[Qe]=null}};function hi(e){this._internalRoot=e}hi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Au();e={blockedOn:null,target:e,priority:t};for(var r=0;r<et.length&&t!==0&&t<et[r].priority;r++);et.splice(r,0,e),r===0&&Lu(e)}};function Rl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function vi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Go(){}function Tp(e,t,r,n,i){if(i){if(typeof n=="function"){var a=n;n=function(){var c=ti(l);a.call(c)}}var l=ec(t,n,e,0,null,!1,!1,"",Go);return e._reactRootContainer=l,e[Qe]=l.current,Br(e.nodeType===8?e.parentNode:e),Mt(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof n=="function"){var o=n;n=function(){var c=ti(u);o.call(c)}}var u=Ml(e,0,!1,null,null,!1,!1,"",Go);return e._reactRootContainer=u,e[Qe]=u.current,Br(e.nodeType===8?e.parentNode:e),Mt(function(){mi(t,u,r,n)}),u}function gi(e,t,r,n,i){var a=r._reactRootContainer;if(a){var l=a;if(typeof i=="function"){var o=i;i=function(){var u=ti(l);o.call(u)}}mi(t,l,e,i)}else l=Tp(r,t,e,i,n);return ti(l)}Mu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=kr(t.pendingLanes);r!==0&&(Ja(t,r|1),me(t,W()),!(R&6)&&(ir=W()+500,vt()))}break;case 13:Mt(function(){var n=Ke(e,1);if(n!==null){var i=oe();Re(n,e,1,i)}}),Dl(e,1)}};qa=function(e){if(e.tag===13){var t=Ke(e,134217728);if(t!==null){var r=oe();Re(t,e,134217728,r)}Dl(e,134217728)}};Du=function(e){if(e.tag===13){var t=ct(e),r=Ke(e,t);if(r!==null){var n=oe();Re(r,e,t,n)}Dl(e,t)}};Au=function(){return L};Ru=function(e,t){var r=L;try{return L=e,t()}finally{L=r}};oa=function(e,t,r){switch(t){case"input":if(ea(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var i=oi(n);if(!i)throw Error(g(90));cu(n),ea(n,i)}}}break;case"textarea":pu(e,r);break;case"select":t=r.value,t!=null&&Wt(e,!!r.multiple,t,!1)}};Su=El;ku=Mt;var _p={usingClientEntryPoint:!1,Events:[Zr,Bt,oi,gu,yu,El]},gr={findFiberByHostInstance:wt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Mp={bundleType:gr.bundleType,version:gr.version,rendererPackageName:gr.rendererPackageName,rendererConfig:gr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ye.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=xu(e),e===null?null:e.stateNode},findFiberByHostInstance:gr.findFiberByHostInstance||Ip,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yn.isDisabled&&yn.supportsFiber)try{ni=yn.inject(Mp),Fe=yn}catch{}}Se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_p;Se.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Rl(t))throw Error(g(200));return Ep(e,t,null,r)};Se.createRoot=function(e,t){if(!Rl(e))throw Error(g(299));var r=!1,n="",i=tc;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ml(e,1,!1,null,null,r,!1,n,i),e[Qe]=t.current,Br(e.nodeType===8?e.parentNode:e),new Al(t)};Se.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(g(188)):(e=Object.keys(e).join(","),Error(g(268,e)));return e=xu(t),e=e===null?null:e.stateNode,e};Se.flushSync=function(e){return Mt(e)};Se.hydrate=function(e,t,r){if(!vi(t))throw Error(g(200));return gi(null,e,t,!0,r)};Se.hydrateRoot=function(e,t,r){if(!Rl(e))throw Error(g(405));var n=r!=null&&r.hydratedSources||null,i=!1,a="",l=tc;if(r!=null&&(r.unstable_strictMode===!0&&(i=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(l=r.onRecoverableError)),t=ec(t,null,e,1,r??null,i,!1,a,l),e[Qe]=t.current,Br(e),n)for(e=0;e<n.length;e++)r=n[e],i=r._getVersion,i=i(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,i]:t.mutableSourceEagerHydrationData.push(r,i);return new hi(t)};Se.render=function(e,t,r){if(!vi(t))throw Error(g(200));return gi(null,e,t,!1,r)};Se.unmountComponentAtNode=function(e){if(!vi(e))throw Error(g(40));return e._reactRootContainer?(Mt(function(){gi(null,null,e,!1,function(){e._reactRootContainer=null,e[Qe]=null})}),!0):!1};Se.unstable_batchedUpdates=El;Se.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!vi(r))throw Error(g(200));if(e==null||e._reactInternals===void 0)throw Error(g(38));return gi(e,t,r,!1,n)};Se.version="18.3.1-next-f1338f8080-20240426";function rc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rc)}catch(e){console.error(e)}}rc(),ru.exports=Se;var Dp=ru.exports,Ho=Dp;Qi.createRoot=Ho.createRoot,Qi.hydrateRoot=Ho.hydrateRoot;const Sn=[{id:"00",num:"0",label:"Introducere",icon:"🖥️",color:"#6B3A2A",summary:"Introducere în lumea sistemelor de calcul, a sistemului de operare și a ecosistemului Linux/GNU.",sections:[{title:"1. Ce este un sistem de calcul?",content:`Un sistem de calcul (computer system) este un echipament care preia, prelucrează și redă informație. Definiția este destul de relaxată pentru a include o gamă largă de dispozitive: de la servere cu mii de procesoare până la smartwatch-uri.

Un sistem de calcul este compus din:
• Hardware (componente fizice): procesor, memorie, disc, periferice
• Software (programe): sistemul de operare + aplicații

Exemple de sisteme de calcul pe care le folosim zilnic: laptop, smartphone, smart TV, ruter Wi-Fi, consolă de jocuri, asistent vocal (Google Home), computer de bord auto.`},{title:"2. Sistemul de operare (SO)",content:`Sistemul de operare este componenta software centrală a unui sistem de calcul. El gestionează resursele hardware și facilitează folosirea acestora de către aplicații.

Rolurile principale ale sistemului de operare:
• Abstractizare hardware — oferă o interfață uniformă aplicațiilor, indiferent de specificul hardware
• Portabilitate — aceeași aplicație (ex: Firefox, Vim) rulează nemodificată pe configurații hardware diferite
• Mediere — asigură accesul echitabil al mai multor aplicații la resursele hardware
• Securitate/Izolare — fiecare aplicație rulează izolat de celelalte; o aplicație nu accesează neautorizat resursele alteia

Componenta centrală a SO se numește kernel (nucleu). Kernel-ul abstractizează hardware-ul expunând aplicațiilor o interfață numită interfața de apeluri de sistem (system call interface).`},{title:"3. Tipuri de sisteme de operare",content:`Clasificare după scopul sistemului de calcul:

• SO generaliste (server/desktop/laptop): Microsoft Windows, Apple macOS, distribuții GNU/Linux, FreeBSD
• SO pentru dispozitive mobile: Android, Apple iOS
• SO specializate: pentru echipamente de rețea (Cisco IOS, Juniper JunOS, DD-WRT), pentru smartwatch-uri (Apple watchOS, Wear OS), pentru smart TV (Tizen, webOS), pentru console de jocuri (Sony Orbis OS, Microsoft Xbox OS)

Sistemele de operare sunt interconectate: GNU/Linux, Android, DD-WRT, Wear OS, Tizen și webOS au toate la bază kernelul Linux. macOS, iOS, watchOS și tvOS Apple au la bază sistemul Darwin (bazat pe BSD).`},{title:"4. Lumea Linux",content:`Linux este un sistem de operare open source creat de Linus Torvalds în 1991, bazat pe Unix. Denumirea Linux se referă tehnic doar la kernel; sistemul complet se numește GNU/Linux.

De ce Linux?
• Cod sursă deschis (open source) — oricine poate examina, modifica și contribui
• Rulează pe o gamă imensă de dispozitive: servere, desktop-uri, Android, smart TV, rutere, sisteme embedded
• Comunitate mare de dezvoltatori (inclusiv Intel, Samsung, IBM, Microsoft contribuie la kernel)
• Ideal pentru educație tehnică

GNU/Linux vs Unix: Unix a fost creat la Bell Labs în anii 1970 de Dennis Ritchie și Ken Thompson. Linux este un sistem de tip Unix, scris de la zero. BSD (FreeBSD, NetBSD, OpenBSD) derivă din codul original Unix.`},{title:"5. Distribuții Linux",content:`O distribuție Linux este un cumul de componente software: kernel Linux + aplicații GNU + alte aplicații + interfață grafică + manager de pachete, toate împachetate și configurate împreună.

Distribuții cunoscute:

| Distribuție | Familie | Pachete | Lansări |
|---|---|---|---|
| Debian | Debian | .deb (apt) | nefixat |
| Ubuntu | Debian | .deb (apt) | 6 luni |
| Fedora | RedHat | .rpm (dnf) | 6 luni |
| Mint | Debian | .deb (apt) | nefixat |
| Arch | Arch | pacman | rolling |
| CentOS | RedHat | .rpm (dnf) | aliniat RHEL |
| Kali | Debian | .deb (apt) | rolling |

Instalarea Linux: se descarcă un fișier ISO → se creează un stick USB bootabil (cu Unetbootin etc.) → se bootează de pe stick → se urmează pașii de instalare. Mașina virtuală de suport a cursului rulează Ubuntu 18.04.`}],keyTerms:["sistem de calcul","sistem de operare","kernel","hardware","software","open source","distribuție Linux","GNU/Linux","Unix","system call","dual-boot","mașină virtuală"]},{id:"01",num:"1",label:"Interfața cu utilizatorul",icon:"🖱️",color:"#7A4030",summary:"Shell grafic (GUI) vs. shell text (CLI), medii desktop în Linux, sistemul de ferestre X/Wayland.",sections:[{title:"1. Shell-ul — interfața cu SO",content:`Shell-ul este aplicația sistemului de operare care oferă interfața de lucru utilizatorului. Prin interacțiunea cu shell-ul utilizatorul poate lansa aplicații, gestiona fișiere, controla procesele.

Două tipuri principale:
• Shell grafic (GUI — Graphical User Interface) — interfață bazată pe elemente WIMP (Window, Icon, Menu, Pointer); intuitiv, ușor de utilizat
• Shell text/linie de comandă (CLI — Command Line Interface) — utilizatorul introduce comenzi la un prompt text; mai greu de învățat, dar mai puternic și permite automatizarea prin scripturi

Exemple CLI: shell Linux (Bash, Zsh), PowerShell (Windows), Python shell, MATLAB prompt.`},{title:"2. Interfața grafică (GUI)",content:`Interfața grafică este universală pe dispozitivele mobile și predominantă pe desktop. Se bazează pe elemente WIMP:
• Window — ferestre care conțin aplicații
• Icon — pictograme pentru lansarea aplicațiilor
• Menu — meniuri pentru acțiuni
• Pointer — cursorul controlat cu mouse-ul, touchpad-ul sau degetul (touchscreen)

Interfețe native vs. interfețe web:
• Aplicații native — rulează standalone pe sistemul de calcul (ex: VLC, LibreOffice)
• Aplicații web (WebUI) — rulează în browser (ex: Google Docs, Gmail); tendința actuală este migrarea spre web pentru portabilitate mai mare

UX (User Experience) este esențial: o interfață trebuie să fie intuitivă și ușor de folosit. Organizațiile publică ghiduri: GNOME HIG, Apple HIG, Android Design Guidelines, Microsoft UI Principles.`},{title:"3. Medii desktop în Linux (Desktop Environments)",content:`Un mediu desktop (Desktop Environment) este suita de componente software care oferă interfața grafică. Include: shell grafic, aplicații de bază, manager de fișiere, emulator de terminal, configurări specifice.

Exemple de medii desktop Linux:
• GNOME — modern, clean, implicit pe Ubuntu și Fedora
• KDE Plasma — puternic, foarte personalizabil, similar Windows
• XFCE — ușor, consum redus de resurse
• MATE — clasic, fork al GNOME 2
• Cinnamon — intuitiv, implicit pe Linux Mint
• Budgie — modern, simplu

Alegerea depinde de: consumul de resurse, posibilitățile de personalizare și preferința utilizatorului.`},{title:"4. Sistemul de ferestre (X și Wayland)",content:`Sistemul de ferestre gestionează redarea elementelor grafice și interacțiunea cu utilizatorul. Este compus din:
• Server de ferestre (display server) — gestionează afișarea și input-ul (X Server, Weston)
• Manager de ferestre (window manager) — poziționarea ferestrelor pe ecran (Mutter, KWin, Openbox)
• Widget toolkit — biblioteci pentru elementele grafice (GTK, Qt)

Două sisteme principale în Linux:
• X Window System (X11, X.Org) — tradițional, stabil, suportă redare grafică la distanță prin rețea
• Wayland/Weston — modern, mai simplu, mai sigur, dar nu suportă nativ redarea la distanță

Manageri de ferestre de tip tiling (ferestrele nu se suprapun, ocupă spații fixe): i3, awesome, bspwm — preferați de utilizatorii avansați pentru eficiență.`},{title:"5. Scurtături și configurare în mediul grafic",content:`Scurtături frecvente în Ubuntu 18.04 (mașina virtuală de suport):

| Scurtătură | Efect |
|---|---|
| Alt+F2 | Application launcher (pornire rapidă aplicație) |
| Alt+Ctrl+T | Deschidere terminal |
| Ctrl+N | Fereastră nouă a aplicației curente |
| Ctrl+T | Tab nou (browser, terminal) |
| Ctrl+W | Închide tab/fereastră |
| Alt+Tab | Comutare între ferestre |
| Alt+F4 | Închide fereastra curentă |
| Alt+Ctrl+L | Lock screen |
| Alt+Ctrl+săgeți | Navigare între workspace-uri |

Configurare: System Settings → Devices → Keyboard pentru scurtături. gnome-control-center pentru setări generale. dconf-editor pentru opțiuni avansate.

Scurtături de desktop (fișiere .desktop): se creează cu gnome-desktop-item-edit ~/Desktop/Aplicatie.desktop`}],keyTerms:["shell","GUI","CLI","WIMP","GNOME","KDE","XFCE","mediu desktop","X11","Wayland","manager de ferestre","prompt","workspace","UX","emulator de terminal"]},{id:"02",num:"2",label:"Utilizarea sistemului de fișiere",icon:"📁",color:"#8B4513",summary:"Organizarea ierarhică a fișierelor, căi absolute/relative, comenzi esențiale, căutare, arhivare și tipuri de sisteme de fișiere.",sections:[{title:"1. Noțiuni de bază",content:`Sistemul de fișiere organizează cantități mari de informații într-o structură ierarhică, permițând găsirea unui fișier printre milioane sau miliarde de altele.

Definiții:
• Fișier (file) — formă de organizare digitală a informațiilor, sub forma unei înșiruiri de octeți. Există fișiere de utilizator (poze, documente) și fișiere de sistem (configurații, log-uri).
• Director (folder/directory) — colecție de fișiere și subdirectoare, identificată printr-un nume. Tehnic, directoarele sunt tot fișiere speciale care conțin o listă de nume de fișiere.

Criterii pentru alegerea unui sistem de fișiere:
• Asigurarea integrității datelor (journaling)
• Separarea resurselor între utilizatori
• Securizarea datelor prin permisiuni
• Volumul gestionat (fișiere mari / număr mare de fișiere)
• Comprimarea fișierelor
• Gestiunea erorilor prin reversibilitate`},{title:"2. Structura ierarhică și directoare importante",content:`Fișierele sunt organizate într-un arbore ierarhic cu rădăcina / (root).

Directoare importante în Linux:

| Director | Conținut |
|---|---|
| / | Rădăcina ierarhiei |
| /home | Directoarele home ale utilizatorilor (/home/student) |
| /etc | Fișiere de configurare sistem |
| /var | Date variabile (log-uri, baze de date, mail) |
| /tmp | Fișiere temporare (șterse la restart) |
| /bin, /usr/bin | Executabile de bază ale sistemului |
| /sbin, /usr/sbin | Executabile de administrare |
| /dev | Fișiere de dispozitive (disco, tastatură etc.) |
| /proc | Pseudo-sistem de fișiere cu info despre procese și kernel |
| /boot | Kernel-ul și fișierele de boot |
| /lib, /usr/lib | Biblioteci partajate |
| /mnt, /media | Puncte de montare pentru dispozitive externe |`},{title:"3. Căi absolute și relative",content:`Orice fișier sau director este identificat printr-o cale (path).

Calea absolută pornește întotdeauna din rădăcina /:
  /home/student/documente/raport.txt

Calea relativă pornește din directorul curent:
  documente/raport.txt (dacă suntem în /home/student)
  ./documente/raport.txt (. = directorul curent)
  ../alt_user/fisier.txt (.. = directorul părinte)

Comanda pwd (print working directory) afișează calea absolută a directorului curent.

Legături simbolice (symlinks): fișiere care fac referire la alt fișier/director, create cu ln -s target link_name. Sunt echivalentul scurtăturilor din Windows.`},{title:"4. Comenzi esențiale",content:`Comenzi de navigare și listare:
• ls — listare conținut director. ls -l (format lung cu permisiuni), ls -a (inclusiv fișiere ascunse), ls -lh (dimensiuni human-readable), ls -R (recursiv)
• cd director — schimbă directorul curent. cd ~ sau cd (merge la home). cd - (merge la directorul anterior)
• pwd — afișează directorul curent

Comenzi de gestionare fișiere și directoare:
• mkdir director — creare director. mkdir -p cale/lungă (creează și părinții lipsă)
• touch fișier — creare fișier gol / actualizare timestamp
• cp sursă destinație — copiere. cp -r (recursiv pentru directoare)
• mv sursă destinație — mutare sau redenumire
• rm fișier — ștergere fișier. rm -r director (recursiv). rm -rf (forțat, fără confirmare — ATENȚIE!)
• cat fișier — afișare conținut. less/more fișier — afișare paginată
• head -n N / tail -n N — primele/ultimele N linii. tail -f — urmărire log în timp real
• wc -l / -w / -c — numărare linii/cuvinte/caractere`},{title:"5. Căutare fișiere",content:`find — caută recursiv în sistemul de fișiere după criterii:
  find /cale -name 'pattern'      → după nume
  find /cale -type f               → doar fișiere
  find /cale -type d               → doar directoare
  find /cale -mtime -7             → modificate în ultimele 7 zile
  find /cale -size +100M           → mai mari de 100MB
  find /cale -name '*.log' -exec rm {} \\;  → execută comandă pe fiecare rezultat

locate 'pattern' — căutare rapidă folosind o bază de date indexată (actualizată periodic de updatedb). Mai rapid dar poate fi depășit.

grep 'text' fișier — caută conținut în fișiere:
  grep -r 'text' director/  → recursiv în director
  grep -i 'text'            → case-insensitive
  grep -n 'text'            → afișează numărul liniei
  grep -l 'text' *.txt      → afișează doar numele fișierelor`},{title:"6. Arhivare, compresie și tipuri de sisteme de fișiere",content:`Arhivare și compresie:
• tar -czf arhiva.tar.gz director/ — creare arhivă comprimată (c=create, z=gzip, f=fișier)
• tar -xzf arhiva.tar.gz            — extragere arhivă
• tar -tzf arhiva.tar.gz            — listare conținut fără extragere
• zip -r arhiva.zip director/       — creare arhivă ZIP
• unzip arhiva.zip                  — extragere ZIP
• gzip fișier / gunzip fișier.gz    — compresie/decompresie individuală

Tipuri de sisteme de fișiere:

| FS | SO | Caracteristici |
|---|---|---|
| ext4 | Linux | Journaling, performanță bună, standard Linux |
| Btrfs | Linux | Snapshot-uri, compresie, modern |
| XFS | Linux | Fișiere mari, performanță I/O |
| NTFS | Windows | Permisiuni, jurnal, compatibil read/write pe Linux |
| FAT32 | Universal | Fără permisiuni, max 4GB/fișier |
| exFAT | Universal | FAT îmbunătățit, fișiere mari |
| tmpfs | Linux | Sistem de fișiere în RAM (volatil) |`}],keyTerms:["sistem de fișiere","director","fișier","cale absolută","cale relativă","ls","cd","pwd","cp","mv","rm","find","grep","tar","ext4","symlink","permisiuni"]},{id:"03",num:"3",label:"Pachete software",icon:"📦",color:"#9C4E22",summary:"Gestionarea pachetelor software pe Linux: formate .deb/.rpm, manageri APT/DNF/Pacman, pachete all-in-one și manageri de limbaj.",sections:[{title:"1. Ce este un pachet software?",content:`Un pachet software este o colecție de fișiere grupate împreună pentru distribuție și instalare:
• Fișiere executabile — binare care rulează aplicația
• Fișiere de date — imagini, sunete, baze de date folosite de aplicație
• Fișiere de configurare — parametri de funcționare
• Fișiere de documentație — manuale, help
• Metadate — informații despre pachet (nume, versiune, dependențe)

Formatul pachetului determină cum sunt organizate aceste date și ce manager de pachete îl gestionează. Un pachet respectă un format specific cunoscut de managerul de pachete.

Dependențe: un pachet poate necesita alte pachete instalate pentru a funcționa (ex: grep necesită libc6 >= 2.14 și libpcre3). Managerul de pachete rezolvă automat dependențele.`},{title:"2. Tipuri de pachete",content:`Principalele formate de pachete:

• .deb — formatul Debian, folosit pe Debian, Ubuntu, Mint, Kali. Un fișier .deb conține:
  - control.tar.xz — metadate (nume, versiune, dependențe, scripturi de instalare)
  - data.tar.xz — fișierele efective care vor fi instalate

• .rpm — formatul RedHat Package Manager, folosit pe Fedora, CentOS, RHEL, openSUSE

Inspectare pachete:
  dpkg -I pachet.deb           → metadatele unui pachet .deb
  apt show nume_pachet         → informații despre un pachet din repo
  rpm -qpi pachet.rpm          → metadatele unui pachet .rpm

Fișierele unui pachet instalat ajung în directoare standard:
• /usr/bin — executabile
• /usr/share — fișiere de date și documentație
• /etc — fișiere de configurare
• /var — fișiere variabile (baze de date, log-uri)`},{title:"3. APT — Debian/Ubuntu",content:`APT (Advanced Package Tool) este managerul de pachete pentru distribuțiile din familia Debian.

Comenzile principale apt:
  apt update                   → actualizează lista de pachete din repository-uri
  apt upgrade                  → actualizează toate pachetele instalate
  apt install pachet           → instalează un pachet (și dependențele sale)
  apt remove pachet            → dezinstalează un pachet
  apt purge pachet             → dezinstalează + șterge fișierele de configurare
  apt autoremove               → șterge pachetele instalate automat și neutilizate
  apt search cuvânt            → caută pachete după nume/descriere
  apt show pachet              → informații detaliate despre un pachet

Comenzile dpkg (nivel inferior):
  dpkg -l                      → listează toate pachetele instalate
  dpkg -L pachet               → listează fișierele instalate de un pachet
  dpkg -S /usr/bin/grep        → găsește ce pachet conține un fișier
  dpkg -i pachet.deb           → instalare directă dintr-un fișier .deb`},{title:"4. DNF/YUM — Fedora/RHEL și Pacman — Arch",content:`DNF (Dandified YUM) — managerul modern pentru Fedora, CentOS, RHEL:
  dnf install pachet           → instalare
  dnf remove pachet            → dezinstalare
  dnf update                   → actualizare sistem
  dnf search cuvânt            → căutare
  dnf info pachet              → informații despre pachet
  dnf list installed           → pachete instalate
  rpm -ivh pachet.rpm          → instalare directă dintr-un .rpm
  rpm -qa                      → listare toate pachetele instalate

Pacman — managerul pentru Arch Linux și derivate (Manjaro):
  pacman -S pachet             → instalare
  pacman -R pachet             → dezinstalare
  pacman -Syu                  → actualizare completă a sistemului
  pacman -Ss cuvânt            → căutare
  pacman -Q                    → pachete instalate

AUR (Arch User Repository): repository al comunității pentru Arch, cu pachete neoficiale. Se instalează cu yay sau paru (AUR helpers).`},{title:"5. Repository-uri și pachete all-in-one",content:`Repository-urile (repo-uri) sunt servere de unde managerii de pachete descarcă pachete. Se configurează în:
• /etc/apt/sources.list și /etc/apt/sources.list.d/ (Debian/Ubuntu)
• /etc/yum.repos.d/ (Fedora/RHEL)

PPA (Personal Package Archive) — repository-uri suplimentare pentru Ubuntu:
  add-apt-repository ppa:nume/repo

Pachete all-in-one (conțin toate dependențele, universale):

| Format | Creator | Comandă | Caracteristici |
|---|---|---|---|
| Snap | Canonical | snap install | Izolat (sandbox), actualizare automată |
| Flatpak | Comunitate | flatpak install | Similar Snap, integrat în Fedora/GNOME |
| AppImage | Comunitate | ./aplicatie.AppImage | Fișier portabil, fără instalare |

Manageri de pachete specifici limbajelor de programare:
• pip install pachet    → pachete Python
• npm install pachet    → pachete Node.js
• gem install pachet    → pachete Ruby
• cargo install pachet  → pachete Rust
• go get pachet         → pachete Go

Medii virtuale Python (izolează dependențele per-proiect):
  python3 -m venv myenv && source myenv/bin/activate`}],keyTerms:["pachet software","APT","DNF","Pacman",".deb",".rpm","repository","PPA","dependențe","metadate","dpkg","Snap","Flatpak","AppImage","pip","npm"]},{id:"04",num:"4",label:"Procese",icon:"⚙️",color:"#7B3F00",summary:"Gestionarea proceselor: creare, stări, monitorizare, priorități, semnale, foreground/background, pipe-uri și daemoni.",sections:[{title:"1. Ce este un proces? Programe vs. Procese",content:`Un proces este o aplicație în execuție în sistemul de operare, folosind resursele sistemului (procesor, memorie, sistem de fișiere) pentru a realiza o acțiune.

Diferența program vs. proces:
• Program = fișier executabil stocat pe disc (cod inert)
• Proces = programul încarcat în memorie și în execuție (entitate activă)

Când pornim o aplicație, se creează un proces prin:
1. fork() — creează un proces copil identic cu shell-ul (syscall)
2. exec() — înlocuiește imaginea procesului copil cu executabilul comenzii

Atributele unui proces:
• PID (Process ID) — identificator unic al procesului
• PPID (Parent Process ID) — PID-ul procesului părinte
• UID (User ID) — utilizatorul care a pornit procesul
• GID (Group ID) — grupul utilizatorului
• Starea curentă (Running, Sleeping, Zombie etc.)
• Prioritatea (nice value)
• Resursele folosite (memorie, timp CPU)`},{title:"2. Stările unui proces",content:`Un proces poate fi în una din următoarele stări:

| Stare | Simbol | Descriere |
|---|---|---|
| Running | R | Procesul rulează activ pe CPU sau este în coada de execuție |
| Sleeping (Interruptible) | S | Procesul așteaptă un eveniment (ex: input de la utilizator) |
| Sleeping (Uninterruptible) | D | Bloccat așteptând I/O disc, nu poate fi oprit |
| Stopped | T | Procesul a fost suspendat (Ctrl+Z sau SIGSTOP) |
| Zombie | Z | Procesul s-a terminat, dar părintele nu a citit codul de ieșire |
| Idle | I | Idle kernel thread |

Ciclu de viață:
1. Creare (fork/exec)
2. Execuție (Running/Sleeping alternativ)
3. Terminare (normală cu exit() sau forțată cu SIGKILL)
4. Procesul devine Zombie până când părintele îi citește codul de ieșire prin wait()`},{title:"3. Monitorizarea proceselor",content:`Comenzi pentru vizualizarea proceselor:

• ps aux — afișează toate procesele cu: utilizator, PID, %CPU, %MEM, VSZ, RSS, stare, comandă
  ps -ef  — format alternativ mai detaliat (include PPID)
  ps -u student — procesele unui utilizator specific

• top — monitor interactiv în timp real (afișare la 3 secunde):
  Taste: q (quit), k (kill process), r (renice), P (sort CPU), M (sort MEM), 1 (per-core CPU)

• htop — versiunea îmbunătățită a top (bare colorate, navigare cu săgețile, kill mai ușor)

• pgrep nume — caută PID-ul după numele comenzii
  pgrep -u student — procesele unui utilizator
  pgrep -l firefox — PID + nume

• pstree — afișează ierarhia proceselor ca arbore (vizualizează relația părinte-copil)

• /proc/PID/ — directorul cu informații despre fiecare proces:
  /proc/PID/status    → stare detaliată
  /proc/PID/cmdline   → comanda cu argumentele
  /proc/PID/maps      → zonele de memorie`},{title:"4. Priorități (nice/renice) și Semnale (kill)",content:`Priorități:
Valoarea nice variază de la -20 (prioritate maximă) la +19 (prioritate minimă, implicit 0). Procesele cu nice mic primesc mai mult timp de CPU.

  nice -n 10 comandă           → pornire cu prioritate redusă (nice=10)
  renice -n 5 -p PID           → modificare prioritate proces activ
  renice -n -5 -p PID          → doar root poate seta valori negative

Semnale — mecanismul de comunicare între procese (sau de la kernel la procese):

| Semnal | Număr | Efect |
|---|---|---|
| SIGHUP | 1 | Hangup — reîncarcă configurația (pentru daemoni) |
| SIGINT | 2 | Ctrl+C — întrerupe procesul |
| SIGKILL | 9 | Terminare forțată, nu poate fi ignorat |
| SIGTERM | 15 | Cerere de terminare elegantă (implicit la kill) |
| SIGSTOP | 19 | Suspendare (nu poate fi ignorat) |
| SIGCONT | 18 | Reluare după suspendare |

Trimitera semnalelor:
  kill PID            → trimite SIGTERM (15) la PID
  kill -9 PID         → termă forțat (SIGKILL)
  kill -SIGTERM PID   → echivalent cu kill PID
  pkill -9 firefox    → trimite semnal după numele procesului
  killall firefox     → trimite SIGTERM tuturor proceselor cu acel nume`},{title:"5. Foreground, Background, Job Control și Daemoni",content:`Job control — gestionarea execuției proceselor în terminal:

  comandă &           → pornire direct în background
  Ctrl+Z              → suspendă procesul curent (îl trimite în Stopped)
  bg                  → reia un proces suspendat în background
  fg                  → aduce procesul din background în foreground
  fg %2               → aduce job-ul cu numărul 2 în foreground
  jobs                → listează toate job-urile din sesiunea curentă
  disown -h %1        → detașează job-ul de terminal (nu va fi oprit la închiderea terminalului)

nohup comandă &       → rulează comanda imună la SIGHUP (terminalul se poate închide)

Pipe-uri — comunicare între procese prin stdout→stdin:
  ls -la | grep '.txt' | sort | head -5
  Pipe-ul este un buffer în memorie; procesele rulează concurent.

Daemoni — procese de sistem care rulează în fundal, fără terminal:
• Nu au terminal asociat (controlat terminal = ?)
• Pornite de sistem la boot
• Exemple: sshd (SSH), httpd (Apache), crond (cron), NetworkManager
• Pe sistemele moderne gestionați de systemd
  systemctl start/stop/restart/status serviciu
  systemctl enable/disable serviciu   → pornire automată la boot
  systemctl list-units --type=service  → toate serviciile`}],keyTerms:["proces","PID","PPID","fork","exec","Running","Sleeping","Zombie","ps","top","htop","pgrep","semnal","SIGTERM","SIGKILL","nice","renice","daemon","systemd","pipe","foreground","background","job control"]},{id:"05",num:"5",label:"Utilizatori",icon:"👤",color:"#8B4513",summary:"Gestiunea utilizatorilor și grupurilor, autentificare, sistemul de permisiuni rwx, chmod/chown și biți speciali.",sections:[{title:"1. Utilizatori de sistem",content:`Un sistem de operare modern este multi-utilizator: permite existența mai multor conturi pe același sistem și rularea simultană a proceselor aparținând diferiților utilizatori.

Tipuri de utilizatori:
• Utilizator obișnuit — cont cu drepturi limitate (poate crea fișiere doar în /home/username)
• root — superutilizatorul, UID=0, are drepturi complete asupra sistemului
• Utilizatori de sistem — conturi pentru servicii/daemoni (www-data pentru Apache, nobody etc.)

Fișierele de bază:
• /etc/passwd — lista utilizatorilor: username:x:UID:GID:comentariu:home:shell
  Exemplu: student:x:1000:1000:Student USO:/home/student:/bin/bash
• /etc/shadow — parolele criptate (accesibil doar root)
• /etc/group — lista grupurilor: groupname:x:GID:membri

Gestiunea utilizatorilor:
  useradd -m -s /bin/bash username   → creare utilizator cu home și shell
  userdel -r username                 → ștergere utilizator + directorul home
  usermod -aG sudo username           → adaugă utilizatorul la grupul sudo
  passwd username                     → schimbă parola unui utilizator
  id username                         → afișează UID, GID și grupurile`},{title:"2. sudo și su",content:`su (switch user) — schimbă utilizatorul curent:
  su utilizator     → schimbă în utilizatorul specificat (necesită parola lui)
  su -              → schimbă în root cu mediu complet (necesită parola root)
  su - utilizator   → cu mediu complet al utilizatorului

sudo (superuser do) — execută o comandă cu privilegii root:
  sudo comandă      → execută cu privilegii root (necesită parola utilizatorului curent)
  sudo -i           → sesiune root interactivă
  sudo -l           → afișează comenzile permise utilizatorului
  sudo -u user cmd  → execută comanda ca alt utilizator

/etc/sudoers — configurează accesul sudo (editare cu visudo):
  student ALL=(ALL:ALL) ALL    → student poate folosi orice comandă ca root
  %sudo ALL=(ALL:ALL) ALL     → toți membrii grupului sudo pot folosi sudo

Diferența cheie: su necesită parola utilizatorului țintă; sudo necesită parola utilizatorului curent și este auditat în log-uri (/var/log/auth.log).`},{title:"3. Permisiuni rwx",content:`Fiecare fișier sau director are trei seturi de permisiuni:
• u (user/owner) — proprietarul fișierului
• g (group) — grupul asociat fișierului
• o (others) — toți ceilalți utilizatori

Permisiunile sunt: r (read=4), w (write=2), x (execute=1)

Afișare cu ls -l:
  -rwxr-xr-x 1 student student 4096 ian 1 script.sh
  drwxr-x--- 2 student student 4096 ian 1 director/

Interpretare: primul caracter = tipul (- fișier, d director, l symlink)
Urmatoarele 9 = permisiunile (3 pentru user, 3 pentru group, 3 pentru others)

Reprezentare numerică (octală):
  rwx = 7 (4+2+1)
  rw- = 6 (4+2+0)
  r-x = 5 (4+0+1)
  r-- = 4 (4+0+0)
  --- = 0

Exemple frecvente:
  755 = rwxr-xr-x (executabil/director standard)
  644 = rw-r--r-- (fișier normal)
  600 = rw------- (privat, numai proprietarul citește/scrie)
  700 = rwx------ (director privat)`},{title:"4. chmod, chown, chgrp și umask",content:`chmod — modifică permisiunile:
  chmod 755 fișier             → notație numerică
  chmod u+x fișier             → adaugă execuție pentru proprietar
  chmod go-w fișier            → elimină scriere pentru grup și alții
  chmod a+r fișier             → adaugă citire pentru toți (a=all)
  chmod -R 755 director/       → recursiv pentru tot directorul

chown — schimbă proprietarul:
  chown user fișier            → schimbă proprietarul
  chown user:group fișier      → schimbă proprietarul și grupul
  chown -R user:group dir/     → recursiv

chgrp — schimbă grupul:
  chgrp group fișier

umask — definește permisiunile implicite la crearea fișierelor:
  Fișiere noi: 666 - umask
  Directoare noi: 777 - umask

  umask 022 → fișiere = 644 (666-022), directoare = 755 (777-022) [standard]
  umask 027 → fișiere = 640, directoare = 750 [mai restrictiv]

umask se setează în ~/.bashrc sau /etc/profile.`},{title:"5. Biți speciali: SUID, SGID și Sticky Bit",content:`Biți speciali adaugă comportament suplimentar față de permisiunile standard:

SUID (Set User ID) — 4xxx:
• Pe fișiere executabile: procesul rulează cu privilegiile proprietarului, nu ale utilizatorului care îl lansează
• Exemplu: /usr/bin/passwd are SUID root → utilizatorul obișnuit poate schimba parola, deși passwd modifică /etc/shadow (accesibil doar root)
• ls -l afișează: -rwsr-xr-x (s în loc de x pentru user)
  chmod 4755 fișier sau chmod u+s fișier

SGID (Set Group ID) — 2xxx:
• Pe fișiere executabile: procesul rulează cu grupul proprietarului
• Pe directoare: fișierele noi create în director moștenesc grupul directorului (nu grupul primar al utilizatorului)
  chmod 2775 director sau chmod g+s director

Sticky Bit — 1xxx:
• Pe directoare: utilizatorii pot șterge/redenumi DOAR propriile fișiere, chiar dacă au permisiune w pe director
• Exemplu clasic: /tmp are sticky bit setat (rwxrwxrwt)
• ls -l afișează: drwxrwxrwt (t în loc de x pentru others)
  chmod 1777 /tmp sau chmod o+t director`}],keyTerms:["utilizator","grup","root","UID","GID","sudo","su","chmod","chown","chgrp","permisiuni","rwx","SUID","SGID","sticky bit","umask","/etc/passwd","/etc/shadow","/etc/group"]},{id:"06",num:"6",label:"Dezvoltarea aplicațiilor",icon:"💻",color:"#6B4226",summary:"Tipuri de limbaje de programare, compilare cu GCC, build systems (Make/CMake), IDE-uri, biblioteci, linking și controlul versiunilor cu Git.",sections:[{title:"1. Tipuri de limbaje de programare",content:`Limbajele de programare se clasifică după modul de transformare în cod mașină:

Limbaje compilate — codul sursă este transformat integral în cod mașină nativ înainte de execuție:
• Avantaje: performanță maximă, fișier executabil standalone
• Dezavantaje: trebuie recompilat pentru fiecare arhitectură
• Exemple: C, C++, Rust, Go, Fortran

Limbaje interpretate — codul sursă este citit și executat linie cu linie de un interpretor:
• Avantaje: portabile, nu necesită compilare, development rapid
• Dezavantaje: mai lente decât cele compilate
• Exemple: Python, Ruby, Perl, Bash, PHP

Limbaje hibride/JIT — compilate în bytecode intermediar, rulat de o mașină virtuală:
• Avantaje: portabilitate + performanță rezonabilă (JIT = Just-In-Time compilation)
• Dezavantaje: necesită runtime instalat (JVM, .NET CLR)
• Exemple: Java (JVM), C# (.NET CLR), JavaScript (V8, SpiderMonkey)

Limbajul de asamblare — corespondență unu-la-unu cu instrucțiunile procesorului, specific fiecărei arhitecturi. Folosit rar, pentru drivere sau cod critic.`},{title:"2. Procesul de compilare cu GCC",content:`GCC (GNU Compiler Collection) compilează C, C++, Fortran, Ada etc.

Procesul de compilare în 4 etape:
1. Preprocesare (cpp) — expandează directivele #include, #define
2. Compilare (gcc) — transformă C în cod asamblare (.s)
3. Asamblare (as) — transformă codul asamblare în cod obiect (.o)
4. Link-editare (ld) — combină obiectele + bibliotecile → executabil final

Comenzile gcc uzuale:
  gcc -o executabil sursa.c         → compilare completă, un singur pas
  gcc -c sursa.c                    → compilare în fișier obiect (.o)
  gcc -o prog obj1.o obj2.o        → link-editare fișiere obiect
  gcc -Wall -Wextra -o prog prog.c → cu toate avertismentele activate
  gcc -g -o prog prog.c            → cu simboluri de debugging
  gcc -O2 -o prog prog.c           → optimizare nivel 2
  g++ -o prog prog.cpp             → compilare C++
  gcc prog.c -lm                   → link cu biblioteca matematică libm`},{title:"3. Make și CMake — Automatizarea compilării",content:`Make automatizează procesul de build folosind un fișier Makefile:

Structura unui Makefile:
  target: dependente
  \\t comandă

Exemplu simplu:
  CC = gcc
  CFLAGS = -Wall -g
  
  all: program
  
  program: main.o utils.o
  \\t$(CC) -o program main.o utils.o
  
  main.o: main.c
  \\t$(CC) $(CFLAGS) -c main.c
  
  utils.o: utils.c utils.h
  \\t$(CC) $(CFLAGS) -c utils.c
  
  clean:
  \\trm -f *.o program

Comenzile Make:
  make         → compilează target-ul implicit (all)
  make clean   → șterge fișierele generate
  make -j4     → compilare paralelă pe 4 nuclee

CMake — generator de sisteme de build, cross-platform:
  cmake -B build -S .    → generează sistemul de build în directorul build/
  cmake --build build    → compilează proiectul`},{title:"4. IDE-uri, editoare și biblioteci",content:`IDE-uri (Integrated Development Environment):
• VS Code — universal, extensibil, gratuit, suport pentru orice limbaj prin extensii
• CLion (JetBrains) — dedicat C/C++, debugger integrat, refactoring avansat
• PyCharm (JetBrains) — dedicat Python, virtual env integrat
• IntelliJ IDEA (JetBrains) — dedicat Java, Kotlin
• Eclipse — Java, C/C++ (cu CDT)
• NetBeans — Java

Editoare terminal:
• vim/neovim — putenic, modal (insert/normal/visual mode), steep learning curve, omniprezent pe servere
• nano — simplu, indicat începătorilor (Ctrl+O save, Ctrl+X quit)
• emacs — extensibil, limbaj de configurare Lisp

Biblioteci:
• Biblioteci statice (.a) — codul este inclus direct în executabil la link-editare; executabilul este mai mare dar independent
• Biblioteci dinamice/shared (.so pe Linux, .dll pe Windows) — încărcate la rulare; economisesc spațiu (un singur .so pentru mai multe programe)

  ldd executabil    → afișează bibliotecile dinamice necesare
  ldconfig          → actualizează cache-ul bibliotecilor sistem`},{title:"5. Git — Controlul versiunilor",content:`Git este sistemul de control al versiunilor distribuit creat de Linus Torvalds în 2005.

Comenzile Git esențiale:
  git init                          → inițializează repository local
  git clone URL                     → clonează un repository remote
  git add fișier / git add .        → adaugă fișiere în staging area
  git commit -m 'mesaj'             → salvează snapshot-ul staging-ului
  git status                        → starea fișierelor (modified/staged/untracked)
  git log / git log --oneline       → istoricul commit-urilor
  git diff                          → diferențele față de ultimul commit

Lucrrul cu branch-uri:
  git branch                        → listează branch-urile
  git branch feature-x              → creare branch nou
  git checkout feature-x            → comutare la branch
  git checkout -b feature-x         → creare + comutare
  git merge feature-x               → merge în branch-ul curent
  git rebase main                   → rescrie istoricul pe baza main

Lucrul cu remote:
  git remote add origin URL
  git push origin main
  git pull origin main

Platforme de hosting: GitHub, GitLab, Bitbucket.

Licențe open source comune:
• MIT — permisivă, cod poate fi folosit în orice proiect
• GPL v2/v3 — copyleft, derivatele trebuie să fie tot GPL
• Apache 2.0 — permisivă, cu protecție pentru patente`}],keyTerms:["GCC","compilare","interpretor","JVM","bytecode","Makefile","CMake","IDE","vim","bibliotecă statică","bibliotecă dinamică",".so","ldd","Git","commit","branch","merge","GitHub","licență MIT","GPL"]},{id:"07",num:"7",label:"Interfața linie de comandă",icon:"⌨️",color:"#7A3B1E",summary:"Shell Bash avansat: facilități interactive, redirectare I/O, pipe-uri, variabile, expandări, globbing, expresii regulate și procesarea textului.",sections:[{title:"1. Tipuri de interfețe și shell-ul Bash",content:`Aplicațiile și sistemele oferă trei tipuri de interfețe:
• GUI (Graphical User Interface) — elemente WIMP, pe desktop și mobile
• CLI (Command Line Interface) — prompt text, eficient și universal, preferat de utilizatorii tehnici
• WebUI — interfață accesibilă prin browser

Shell-ul este un interpretor de comenzi care rulează într-un terminal.

Tipuri de shell:
• Bash (Bourne Again SHell) — shell-ul implicit pe majoritatea distribuțiilor Linux
• Zsh — extensibil, popular cu Oh My Zsh, completare avansată
• Fish — syntax highlighting și autocomplete implicit
• Dash — shell POSIX minimal, mai rapid, folosit pentru script-uri
• sh — Bourne Shell original, sintaxă de bază

Promptul poate conține: username, hostname, directorul curent:
  student@uso:~$   → utilizator, mașină, director (~=home), caracter prompt

Fișiere de configurare Bash (încărcate în ordine):
1. /etc/profile (global, pentru toate shell-urile login)
2. ~/.bash_profile sau ~/.bashrc (personal)`},{title:"2. Facilități interactive: Tab, istoric, Readline",content:`Tab Completion — la apăsarea Tab, shell-ul completează automat:
• Numele comenzii: typ<Tab> → type
• Fișiere și directoare: ls /etc/net<Tab> → ls /etc/network/
• Apăsarea Tab de două ori afișează toate variantele posibile

Istoricul comenzilor:
• Săgeată ↑/↓ sau Ctrl+P/Ctrl+N — navigare în istoric
• Ctrl+R — reverse search interactiv (tastezi și caută în istoric)
• !! — refolosește ultima comandă (util pentru a adăuga sudo: sudo !!)
• !-3 — refolosește a 3-a comandă anterioară
• !ls — refolosește ultima comandă care a început cu ls
• history — afișează istoricul (~/.bash_history)

Combinații Readline (disponibile și în Python shell, MySQL etc.):

| Combinație | Efect |
|---|---|
| Ctrl+A | Salt la începutul liniei |
| Ctrl+E | Salt la sfârșitul liniei |
| Alt+B / Alt+F | Un cuvânt înapoi / înainte |
| Ctrl+U | Șterge până la începutul liniei |
| Ctrl+K | Șterge până la sfârșitul liniei |
| Alt+D | Șterge cuvântul din față |
| Alt+. | Completează cu ultimul argument al comenzii anterioare |
| Ctrl+C | SIGINT — oprește procesul curent |
| Ctrl+D | EOF — închide shell-ul (dacă linia e goală) |`},{title:"3. Funcționarea shell-ului: PATH, fork/exec, comenzi interne vs. externe",content:`Variabila PATH:
Când introduci o comandă, shell-ul caută executabilul în directoarele din $PATH (separate prin :):
  /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

Pentru comanda ls, caută pe rând în fiecare director din PATH. Dacă nu găsește: command not found.
  which ls    → /bin/ls (afișează calea executabilului)
  type ls     → ls is /bin/ls (tipul comenzii: internă/externă/alias)

Crearea unui proces la rularea unei comenzi:
1. fork() — shell-ul creează un proces copil identic cu el
2. exec() — procesul copil înlocuiește imaginea sa cu executabilul comenzii
3. Shell-ul se blochează cu wait() așteptând terminarea procesului copil
4. La terminare, shell-ul citește codul de ieșire ($?): 0=succes, altă valoare=eroare
Pentru rulare în background (neblockant): comandă &

Comenzi interne vs. externe:

| Criteriu | Interne | Externe |
|---|---|---|
| Parte din shell | Da | Nu |
| Executabil dedicat | Nu | Da |
| Overhead | Redus | Mai mare |
| Exemple | cd, exit, echo, type, export | ls, ps, grep, find |

cd TREBUIE să fie internă: dacă ar fi externă, ar schimba directorul procesului copil, nu al shell-ului curent.`},{title:"4. Redirectare I/O, pipe-uri și variabile",content:`Descriptori de fișiere standard:
• stdin (0) — intrarea standard (implicit: tastatura)
• stdout (1) — ieșirea standard (implicit: terminalul)
• stderr (2) — ieșirea de erori (implicit: terminalul)

Redirectare:
  comandă > fișier        → stdout → fișier (suprascrie)
  comandă >> fișier       → stdout → fișier (append)
  comandă 2> erori.log    → stderr → fișier
  comandă 2>&1            → combină stderr cu stdout
  comandă > /dev/null     → aruncă output-ul
  comandă < fișier        → stdin din fișier
  ( ls ; ps ) > output    → subshell — redirectează output-ul mai multor comenzi

Înlănțuire și pipe:
  cmd1 | cmd2             → stdout al cmd1 devine stdin al cmd2
  cmd1 ; cmd2             → execuție secvențială (indiferent de rezultat)
  cmd1 && cmd2            → cmd2 se execută DOAR dacă cmd1 a reușit (exit 0)
  cmd1 || cmd2            → cmd2 se execută DOAR dacă cmd1 a eșuat

Variabile:
  VAR=valoare             → definire variabilă (fără spații în jurul =)
  echo $VAR sau \${VAR}    → accesare
  export VAR              → exportă ca variabilă de mediu (moștenită de procese copil)
  unset VAR               → ștergere variabilă
  env                     → afișează toate variabilele de mediu

Variabile predefinite importante:
  $PATH, $HOME, $USER, $SHELL, $PWD, $? (cod ieșire), $$ (PID shell), $# (nr. argumente script), $1, $2... (argumente script), $@ (toate argumentele)`},{title:"5. Expandări, Globbing, Escaping și Expresii Regulate",content:`Expandări shell (evaluate înainte de execuția comenzii):
  ~                       → valoarea $HOME
  lab{02,03,04}          → lab02 lab03 lab04 (expandare acolade)
  $((3 + 4))             → 7 (aritmetică)
  $(comandă) sau \`cmd\`  → substituție comandă (outputul devine argument)
  \${#VAR}                → numărul de caractere din VAR
  \${VAR/vechi/nou}       → înlocuire în VAR
  \${VAR#prefix}          → șterge prefix din VAR
  \${VAR%sufix}           → șterge sufix din VAR

Globbing (expandare căi cu caractere speciale):
  *     → orice șir de caractere (ex: ls *.txt)
  ?     → orice caracter o singură dată (ex: ls fișier?.c)
  [abc] → oricare din a, b sau c (ex: ls [Ff]isier*)

Escaping metacaractere:
  'text literal'  → totul literal, inclusiv $, *, !, etc.
  "text"          → literal, dar $ și expandările funcționează
  \\caracter       → escaped doar caracterul următor

Expresii regulate (regex) — pentru grep, sed, awk:
  .     → orice caracter
  *     → de oricâte ori caracterul anterior (inclusiv 0)
  +     → cel puțin o dată
  ?     → o dată sau niciodată
  ^     → început de linie
  $     → sfârșit de linie
  [a-z] → orice caracter din interval
  [^abc]→ orice caracter ÎN AFARĂ de a, b, c
  \\d    → cifră (în Perl regex: grep -P)

Personalizarea promptului cu $PS1:
  \\u = username, \\h = hostname, \\w = dir curent, \\t = ora, \\$ = caracter $`},{title:"6. Procesare text și utilitare avansate",content:`Filtre de text (stdin → prelucrare → stdout):
  grep 'pattern' fișier    → extrage liniile care conțin pattern
  cut -d: -f1 /etc/passwd  → extrage coloana 1 (separator :)
  sort fișier              → sortare. sort -n (numeric), -r (invers), -k2 (după coloana 2)
  uniq                     → elimină liniile duplicate consecutive (folosit după sort)
  wc -l / -w / -c         → numără linii/cuvinte/caractere
  tr 'a-z' 'A-Z'          → transformă minuscule în majuscule
  head -n 5 / tail -n 5   → primele/ultimele 5 linii

sed — prelucrare text prin substituire:
  sed 's/vechi/nou/g' fișier       → înlocuiește toate aparițiile
  sed -n '/start/,/end/p'          → afișează linii între două tipare
  sed '/pattern/d'                  → șterge liniile care conțin pattern

awk — limbaj de programare pentru filtrare text structurat:
  awk '{print $1, $3}' fișier      → afișează coloanele 1 și 3
  awk -F':' '{print $1}' /etc/passwd    → separator : coloana 1
  awk '$3 > 1000 {print $1}' fișier    → filtru numeric

find — căutare avansată cu exec:
  find /etc -name '*.conf' -exec cat {} \\;
  find . -type f | xargs ls -l

One-linere (combinații pipe):
  < /dev/urandom tr -d -c 'A-Za-z_0-9' | head -c 12    → generare parolă
  cat /etc/passwd | cut -d: -f1 | sort | uniq           → utilizatori sortat`}],keyTerms:["Bash","Zsh","stdin","stdout","stderr","redirectare","pipe","variabilă","export","$PATH","$?","globbing","regex","grep","sed","awk","find","Tab completion","Readline","Ctrl+R","subshell","expandare","PS1"]},{id:"08",num:"8",label:"Componente hardware",icon:"🔧",color:"#8B3A00",summary:"Arhitectura von Neumann, tipuri de sisteme de calcul, CPU, memorie, stocare, plăci de extensie, drivere și monitorizare hardware.",sections:[{title:"1. Arhitectura von Neumann",content:`Arhitectura von Neumann (1945) descrie structura logică a oricărui sistem de calcul modern:

• Unitate de procesare (CPU — Central Processing Unit) — execută instrucțiunile:
  - Unitatea de control — fetch + decode instrucțiuni
  - Unitatea aritmetică/logică (ALU) — execute (operații aritmetice și logice)
  - Registre — memorie ultrarapidă în interiorul CPU

• Unitate de memorie:
  - Memorie RAM (Random Access Memory) — volatilă, rapidă, stochează date și instrucțiunile procesului activ
  - Cache L1/L2/L3 — memorie ultrarapidă integrată în CPU, hierarhic mai mică dar mai rapidă

• Dispozitive de intrare/ieșire (I/O) — tastatură, mouse, monitor, disc, rețea

• Bus de date — magistrala care conectează toate componentele

Ciclul fetch-decode-execute: CPU preia instrucțiunea din memorie (fetch) → o decodifică (decode) → o execută (execute) → repetă.`},{title:"2. Clasificarea sistemelor de calcul",content:`După dimensiuni și scop:

| Tip | Exemple | Caracteristici |
|---|---|---|
| Supercomputer | IBM Summit, Fugaku | Milioane de nuclee, calcul intensiv |
| Mainframe | IBM Z Series | Disponibilitate 99.9999%, tranzacții bancare |
| Server | Dell PowerEdge, HP ProLiant | Rack, multi-procesor, ECC RAM |
| Desktop | PC tower, All-in-one | Performanță, extensibil |
| Laptop | MacBook, ThinkPad | Portabil, baterie |
| Tablet | iPad, Surface | Ecran tactil, ARM |
| Smartphone | iPhone, Android | ARM, sensor-uri, conectivitate |
| Embedded | Arduino, Raspberry Pi, ESP32 | Scop specific, resurse limitate |
| IoT | Senzori, becuri inteligente | Conectat la Internet, consum mic |

Arhitecturi de procesor:
• x86_64 (amd64) — Intel și AMD, dominant pe desktop/server
• ARM (aarch64) — eficiență energetică, mobile, Apple M1/M2/M3, servere moderne
• RISC-V — arhitectură open source emergentă
• MIPS — folosit în routere (OpenWrt)`},{title:"3. CPU, memorie RAM și cache",content:`Caracteristici CPU:
• Nuclee (cores) — procesare paralelă (2, 4, 8, 16, 32+ nuclee)
• Thread-uri (fire) — Hyper-Threading (Intel) / SMT (AMD): 2 thread-uri per nucleu
• Frecvența (GHz) — viteza ciclului de tact
• Cache L1/L2/L3 — L1 = cel mai rapid (~32-64KB), L3 = cel mai mare (~8-32MB)
• TDP (Thermal Design Power) — puterea disipată ca căldură

Comanda lscpu afișează detalii: arhitectura, numărul de nuclee, thread-uri, frecvența, cache.

Memoria RAM:
• Volatilă — datele se pierd la oprire
• Tipuri: DDR4, DDR5 (frecventa, bandă de memorie)
• Capacitate: 4GB, 8GB, 16GB, 32GB, 64GB+
• ECC RAM — cu corecție de erori (pentru servere)

Comenzile de monitorizare memorie:
  free -h              → utilizare RAM totală/folosită/liberă/buffere
  cat /proc/meminfo    → informații detaliate despre memorie
  vmstat              → statistici memorie virtuală`},{title:"4. Stocare: HDD vs. SSD și interfețe",content:`Hard Disk Drive (HDD):
• Magnetic, cu platane rotative și cap de citire/scriere mobil
• Viteza de rotație: 5400 RPM (laptop), 7200 RPM (desktop), 10000-15000 RPM (server)
• Viteza de transfer: 80-200 MB/s (secvențial)
• Avantaje: cost mic per GB, capacitate mare (până la 20TB+)
• Dezavantaje: lent la acces aleatoriu, sensibil la șocuri, consum mai mare

Solid State Drive (SSD):
• Flash NAND, fără componente mobile
• Tip SATA: 500-550 MB/s (limitat de interfață SATA)
• Tip NVMe (PCIe): 2000-7000+ MB/s (mult mai rapid)
• Avantaje: rapid, rezistent la șocuri, consum mic, latență mică
• Dezavantaje: cost mai mare per GB, durată limitată de scrieri (TBW)

Interfețe de stocare:
  SATA — pentru HDD și SSD clasice
  M.2 — slot compact pentru SSD NVMe sau SATA
  NVMe (PCIe) — protocolul modern pentru SSD ultra-rapide
  USB — pentru stocare externă
  SAS — pentru servere (mai rapid și mai fiabil decât SATA)`},{title:"5. Plăci de extensie, drivere și monitorizare",content:`Plăci de extensie (PCIe):
• GPU (placă video) — procesare grafică și calcul paralel (CUDA pentru NVIDIA, ROCm pentru AMD, OpenCL universal)
• Placă de rețea (NIC) — Ethernet (1GbE, 10GbE, 25GbE) sau WiFi (802.11ax/WiFi 6)
• Placă de sunet — DAC/ADC audio
• Adaptor NVMe — adaugă sloturi M.2 suplimentare

Interfețe periferice:
  USB (A, C, 3.0, 3.2, 4.0), HDMI, DisplayPort, Thunderbolt, Ethernet (RJ-45)

Drivere:
Driverele permit SO să comunice cu hardware-ul. Pe Linux, sunt module kernel (.ko):
  lsmod                → module kernel încărcate
  modprobe modul       → încarcă un modul
  modprobe -r modul    → descarcă un modul
  modinfo modul        → informații despre un modul
  lspci                → dispozitivele PCIe
  lsusb                → dispozitivele USB
  dmesg                → log-ul kernel-ului (mesaje hardware)

Monitorizare hardware:
  lshw                 → informații hardware complete
  inxi -F              → rezumat sistem
  sensors              → temperaturi CPU/GPU (pachet lm-sensors)
  nvidia-smi           → monitorizare GPU NVIDIA
  iostat               → statistici I/O disc
  /proc/cpuinfo        → detalii procesor`}],keyTerms:["CPU","RAM","cache","HDD","SSD","NVMe","GPU","driver","modul kernel","lscpu","lspci","lsusb","lsmod","dmesg","PCIe","SATA","arhitectura von Neumann","x86_64","ARM","MHz","GHz"]},{id:"09",num:"9",label:"Pornirea sistemului",icon:"🚀",color:"#703010",summary:"Secvența de boot: BIOS/UEFI, MBR/GPT, GRUB, kernel Linux, initrd/initramfs, systemd și gestiunea serviciilor.",sections:[{title:"1. Secvența de boot — pașii principali",content:`Boot-ul (bootstrapping) este procesul prin care un sistem, din momentul pornirii fizice (power on), ajunge să ofere o interfață utilizatorului.

Secvența completă de boot:
1. Power On → hardware inițializare electrică
2. Firmware de boot (BIOS/UEFI) — verificări hardware de bază (POST), identificare dispozitiv bootabil
3. Dispozitiv bootabil — HDD, SSD, USB, CD-ROM → stochează bootloader-ul
4. Bootloader (GRUB) — încarcă kernel-ul Linux din dispozitivul de stocare în RAM
5. Kernel Linux — se decomprimă, inițializează hardware-ul, montează rootfs
6. initrd/initramfs — filesystem temporar în RAM cu driverele esențiale
7. /sbin/init sau systemd — primul proces (PID 1), pornire servicii
8. Servicii și procese de sistem — pornire daemoni, rețea, interfață grafică
9. Login/Autentificare — getty sau display manager

Fiecare pas are capacitate limitată și transferă controlul pașului următor.`},{title:"2. BIOS vs. UEFI",content:`BIOS (Basic Input/Output System) — firmware tradițional (pre-2010):
• Stors în memorie ROM/Flash pe placa de bază
• Realizează POST (Power-On Self-Test) — verificare hardware la pornire
• Gestionează ordinea de boot: HDD → USB → CD-ROM etc.
• Limitări: suportă doar MBR, max 4 partiții primare, disc max 2TB
• Interfață text, configurare prin taste (Del, F2, F10)

UEFI (Unified Extensible Firmware Interface) — firmware modern:
• Interfață grafică, suport mouse
• Suportă GPT (discuri > 2TB, max 128 partiții)
• Secure Boot — verifică semnătura digitală a bootloader-ului (protecție împotriva rootkit-urilor)
• Boot mai rapid (driverele UEFI pot accesa rețeaua, fișiere)
• Stochează setările în NVRAM (non-volatile)
• Partiția EFI (ESP — EFI System Partition): partiție FAT32 de ~100-500MB unde stau bootloader-ele

Accesare UEFI: Del, F2, F10, F12 etc. (depinde de producător) la pornire.`},{title:"3. Scheme de partiționare: MBR vs. GPT",content:`MBR (Master Boot Record) — schema tradițională:
• Primii 512 octeți ai discului
• Conține: codul de boot (446 bytes) + tabla de partiții (64 bytes) + semnătura (2 bytes)
• Limitări: max 4 partiții primare (sau 3 primare + 1 extinsă cu partiții logice), max 2TB per disc
• Folosit cu BIOS

GPT (GUID Partition Table) — schema modernă:
• Parte din standardul UEFI
• Max 128 partiții per disc (pe Windows, 128; pe Linux, practic nelimitat)
• Suportă discuri > 2TB
• Redundanță: copie a tabelei de partiții la sfârșitul discului
• Fiecare partiție are un GUID unic
• Necesar pentru Secure Boot și UEFI

Unelte de partiționare:
  fdisk /dev/sda    → interactiv, suportă MBR și GPT
  gdisk /dev/sda    → dedicat GPT
  parted /dev/sda   → avansat, suportă ambele
  gparted           → varianta grafică (GUI)
  lsblk             → afișează structura discurilor și partițiile`},{title:"4. GRUB, kernel Linux și initrd/initramfs",content:`GRUB2 (Grand Unified Bootloader) — bootloader-ul standard Linux:
• Instalat în MBR sau în partiția EFI (/boot/efi/EFI/ubuntu/)
• Afișează meniul de boot (permite alegerea SO la dual-boot)
• Configurat în /boot/grub/grub.cfg (generat automat)
• Sursele de configurare: /etc/default/grub + scripturile din /etc/grub.d/

Regenerarea configurației GRUB:
  grub-mkconfig -o /boot/grub/grub.cfg    (Arch)
  update-grub                              (Debian/Ubuntu)

Kernel-ul Linux:
• /boot/vmlinuz — imaginea comprimată a kernel-ului
• /boot/System.map — tabelul de simboluri al kernel-ului
• La pornire, GRUB decomprimă kernel-ul și îl încarcă în RAM
• Kernel-ul inițializează hardware-ul detectat

initrd / initramfs (Initial RAM Disk/Filesystem):
• /boot/initrd.img sau /boot/initramfs.img
• Filesystem temporar în RAM care conține driverele esențiale necesare pentru montarea rootfs-ului real
• Fără initramfs, kernel-ul nu ar putea accesa discul (nu ar avea driverele)
• Secvență: kernel pornit → montează initramfs → rulează /init din initramfs → găsește rootfs real → montează rootfs real → pornește /sbin/init`},{title:"5. systemd, servicii și module kernel",content:`systemd — inițializatorul modern (PID 1):
• Primul proces pornit de kernel
• Gestionează serviciile prin unit-uri (.service, .target, .socket, .timer, .mount)
• Pornire paralelă a serviciilor → boot mai rapid
• Înlocuiește SysV init și runlevel-urile

Comenzile systemctl:
  systemctl start serviciu          → pornire serviciu
  systemctl stop serviciu           → oprire serviciu
  systemctl restart serviciu        → restart
  systemctl reload serviciu         → reîncarcă configurația (fără restart)
  systemctl status serviciu         → starea curentă
  systemctl enable serviciu         → activare la boot
  systemctl disable serviciu        → dezactivare la boot
  systemctl list-units --type=service → listare servicii
  systemctl list-units --failed      → servicii cu erori

Target-uri (înlocuiesc runlevel-urile SysV):
  multi-user.target   → echivalent runlevel 3 (fără GUI)
  graphical.target    → echivalent runlevel 5 (cu GUI)
  rescue.target       → mod de recuperare

journalctl — log-urile systemd:
  journalctl -u serviciu    → log-urile unui serviciu
  journalctl -f             → urmărire log în timp real
  journalctl --since today  → log-urile de azi

Module kernel:
  /etc/modules              → module încărcate la boot
  /etc/modprobe.d/          → configurații module (blacklist, parametri)
  udev gestionează evenimentele hardware și creează fișierele în /dev`}],keyTerms:["boot","BIOS","UEFI","POST","Secure Boot","MBR","GPT","GRUB","kernel","vmlinuz","initrd","initramfs","systemd","PID 1","systemctl","journalctl","target","serviciu","unit","ESP"]},{id:"10",num:"10",label:"Administrarea stocării",icon:"💾",color:"#9B4400",summary:"Tipuri de discuri, partiționare, formatare, montare, monitorizarea spațiului, LVM, RAID și backup cu rsync.",sections:[{title:"1. Tipuri de discuri: HDD și SSD",content:`Hard Disk Drive (HDD):
• Construit din platane magnetice rotative și un braț de citire/scriere
• Viteza de rotație: 5400 RPM (laptop — consum mic), 7200 RPM (desktop), 10000-15000 RPM (server)
• Transfer secvențial: 80-200 MB/s
• Latență de acces aleatoriu: 5-20ms (lent)
• Vulnerabil la șocuri fizice (componente mobile)
• Avantaj: cost/GB mic, capacitate mare (până la 20TB+ per disc)

Solid State Drive (SSD):
• Memorie flash NAND, fără componente mobile
• Interfețe și viteze:
  - SATA SSD: 500-550 MB/s (limitat de interfața SATA)
  - NVMe SSD (PCIe 3.0): 2000-3500 MB/s
  - NVMe SSD (PCIe 4.0): 4000-7000 MB/s
• Latență de acces aleatoriu: 0.05-0.1ms (de 100x mai rapid decât HDD)
• Rezistent la șocuri, consum redus
• Dezavantaj: cost/GB mai mare, durabilitate limitată la scrieri (TBW — TeraBytes Written)

NVMe vs SATA: NVMe folosește interfața PCIe direct, eliminând overhead-ul protocolului SATA, rezultând viteze de 5-10x mai mari față de SSD SATA.`},{title:"2. Partiționare",content:`Partiționarea împarte un disc fizic în zone independente (partiții), fiecare putând fi formatată și montată separat.

Schema MBR (Master Boot Record):
• Max 4 partiții primare
• Sau 3 primare + 1 extinsă (care conține partiții logice la nesfârșit)
• Limitat la discuri de max 2TB

Schema GPT (GUID Partition Table):
• Max 128 partiții (pe Linux)
• Suportă discuri > 2TB
• Fiecare partiție are UUID unic
• Obligatoriu pentru UEFI

Unelte de partiționare:
  fdisk /dev/sda     → interactiv text (MBR și GPT)
  gdisk /dev/sda     → interactiv text, specializat GPT
  parted /dev/sda    → avansat, scriptabil
  gparted            → GUI (GNOME Partition Editor)

Partiții tipice într-o instalare Linux:
  /dev/sda1 — partiția EFI (FAT32, 100-500MB) — pentru UEFI
  /dev/sda2 — swap (spațiu de hibernare/memorie virtuală)
  /dev/sda3 — / (root, ext4)
  /dev/sda4 — /home (ext4, opțional separată)

lsblk → afișează structura disc-uri și partiții în formă arborescentă`},{title:"3. Formatare și tipuri de sisteme de fișiere",content:`Formatarea creează un sistem de fișiere pe o partiție (șterge toate datele!):

  mkfs.ext4 /dev/sda3         → formatare cu ext4
  mkfs.xfs /dev/sda3          → formatare cu XFS
  mkfs.btrfs /dev/sda3        → formatare cu Btrfs
  mkfs.vfat -F32 /dev/sda1    → formatare FAT32 (pentru EFI)
  mkswap /dev/sda2            → creare spațiu swap
  swapon /dev/sda2            → activare swap

Tipuri de sisteme de fișiere:

| FS | Caracteristici | Ideal pentru |
|---|---|---|
| ext4 | Journaling, stabil, standard | Instalare Linux uzuală |
| XFS | Performanță mare, fișiere mari | Servere, baze de date |
| Btrfs | Snapshot-uri, compresie, subvolume | Desktop modern, NAS |
| FAT32 | Universal, fără permisiuni | Partiție EFI, stick USB |
| exFAT | FAT îmbunătățit, fișiere > 4GB | Stick USB mare, SD card |
| NTFS | Windows native | Partiție Windows (dual-boot) |

Verificare și reparare:
  fsck /dev/sda3          → verifică și repară (partiție demontată!)
  e2fsck -f /dev/sda3     → forțat pentru ext4
  tune2fs -l /dev/sda3    → afișează parametrii ext4`},{title:"4. Montare și /etc/fstab",content:`Montarea atașează o partiție/dispozitiv la un punct de montare (un director) din ierarhia de fișiere.

Montare manuală:
  mount /dev/sda3 /mnt/punct    → montare
  mount -t ext4 /dev/sda3 /mnt  → cu tipul specificat explicit
  umount /mnt/punct              → demontare (sau umount /dev/sda3)
  umount -l /mnt/punct           → lazy unmount (demontare amânată)

/etc/fstab — definește montările automate la boot:

  # dispozitiv         punct        FS      opțiuni    dump fsck
  UUID=abc123  /        ext4    errors=remount-ro  0  1
  UUID=def456  /home    ext4    defaults           0  2
  UUID=ghi789  swap     swap    sw                 0  0
  /dev/sr0     /media   iso9660 ro,noauto          0  0

  mount -a            → montează toate intrările din fstab
  blkid /dev/sda3     → afișează UUID-ul partiției

Opțiuni mount frecvente:
  defaults    → rw, suid, dev, exec, auto, nouser, async
  ro          → read-only
  noexec      → fișierele nu pot fi executate
  nosuid      → biții SUID/SGID ignorați
  noatime     → nu actualizează atime (mai rapid)

Se preferă UUID în fstab față de /dev/sdX (numele pot schimba ordinea la boot).`},{title:"5. Monitorizare spațiu, LVM, RAID și backup",content:`Monitorizarea spațiului:
  df -h               → spațiu pe toate partițiile montate (human-readable)
  du -sh director/    → spațiu ocupat de un director
  du -h --max-depth=1 /   → top directoare de la rădăcină
  lsblk               → structura disc-uri
  ncdu                → navigator interactiv utilizare disc (trebuie instalat)

LVM (Logical Volume Manager) — un strat de abstractizare peste partiții:
• Physical Volumes (PV) — discuri sau partiții fizice: pvcreate /dev/sda3
• Volume Groups (VG) — grupuri de PV-uri: vgcreate vg0 /dev/sda3 /dev/sdb
• Logical Volumes (LV) — partiții virtuale din VG: lvcreate -L 20G -n lv_home vg0
• Avantaje: redimensionare la cald, snapshot-uri, spanning pe mai multe discuri
  lvextend -L +10G /dev/vg0/lv_home && resize2fs /dev/vg0/lv_home

RAID (Redundant Array of Independent Disks):
  RAID 0 — Striping: date distribuite pe mai multe discuri (viteză maximă, zero redundanță)
  RAID 1 — Mirroring: date duplicate pe 2+ discuri (redundanță totală, jumătate din capacitate)
  RAID 5 — Paritate distribuită: minimum 3 discuri, tolerant la pierderea unui disc
  RAID 6 — Dubla paritate: minimum 4 discuri, tolerant la pierderea a 2 discuri
  mdadm → tool pentru RAID software pe Linux

Backup cu rsync:
  rsync -av /sursă/ /destinație/            → sincronizare locală
  rsync -avz user@host:/sursă/ /local/      → sincronizare prin SSH
  rsync -av --delete /sursă/ /dest/         → șterge din dest ce nu e în sursă (mirror)`}],keyTerms:["HDD","SSD","NVMe","fdisk","gdisk","parted","gparted","mkfs","ext4","Btrfs","XFS","mount","umount","fstab","UUID","df","du","lsblk","LVM","PV","VG","LV","RAID","mdadm","rsync","swap"]},{id:"11",num:"11",label:"Rețelistică și Internet",icon:"🌐",color:"#6B3010",summary:"Modelul TCP/IP, adresare IP, configurare interfețe, DNS, DHCP, SSH, protocoale web și utilitare de rețea.",sections:[{title:"1. Rețele și Internet — concepte de bază",content:`Internetul este ansamblul tuturor rețelelor de pe glob, interconectate între ele — o rețea de rețele.

O rețea = mulțime de dispozitive care comunică între ele, interconectate prin:
• Medii de transmisie: cablu Ethernet (UTP), fibră optică, unde radio (WiFi)
• Echipamente de rețea:
  - Hub — retransmite pe toate porturile (depășit)
  - Switch — retransmite inteligent (pe baza adreselor MAC), pentru rețele locale
  - Router — interconectează rețele diferite, rutarea pachetelor IP
  - Access Point — extinde rețeaua WiFi
  - Firewall — filtrare trafic

ISP (Internet Service Provider) — furnizorul de servicii Internet (Vodafone, Orange, RCS-RDS etc.)

Conectarea la Internet = conectarea la o rețea care este conectată (direct sau indirect) la alte rețele.

Internet of Things (IoT) — dispozitive conectate la Internet: senzori, termostate, becuri inteligente, camere, vehicule autonome. Estimare: 25+ miliarde de dispozitive IoT.`},{title:"2. Modelul TCP/IP și adresarea IP",content:`Stiva de protocoale TCP/IP (4 straturi):

| Strat | Protocoale | Funcție |
|---|---|---|
| Aplicație | HTTP, HTTPS, SSH, DNS, FTP, SMTP | Servicii utilizator |
| Transport | TCP, UDP | Segmentare, conexiune, ordine |
| Internet | IP, ICMP, ARP | Adresare și rutare |
| Acces rețea | Ethernet, WiFi (802.11) | Transmisie fizică |

TCP vs UDP:
• TCP (Transmission Control Protocol) — cu conexiune, fiabil, ordonat, control congestionare (HTTP, SSH, FTP)
• UDP (User Datagram Protocol) — fără conexiune, rapid, fără garanții (DNS, video streaming, gaming)

Adresare IPv4:
• 32 biți = 4 octeți în formă zecimală: 192.168.1.100
• Notație CIDR: 192.168.1.100/24 (masca de rețea /24 = 255.255.255.0)
• Clase de adrese private:
  10.0.0.0/8        → mari rețele enterprise
  172.16.0.0/12     → 
  192.168.0.0/16    → rețele de acasă/mici

IPv6: 128 biți, 8 grupuri de 4 cifre hexazecimale: 2001:0db8:85a3::8a2e:0370:7334/64`},{title:"3. Configurarea interfețelor de rețea",content:`Comanda ip (înlocuiește ifconfig):
  ip addr show              → afișarea interfețelor și adreselor IP
  ip addr show eth0         → o singură interfață
  ip link set eth0 up       → activarea interfeței
  ip link set eth0 down     → dezactivarea interfeței
  ip addr add 192.168.1.100/24 dev eth0  → setare adresă temporară
  ip addr del 192.168.1.100/24 dev eth0  → ștergere adresă
  ip route show             → tabela de rutare
  ip route add default via 192.168.1.1   → gateway implicit
  ip route add 10.0.0.0/8 via 192.168.1.254  → rută specifică

Manageri de rețea (configurare permanentă):
• NetworkManager — standard pe desktop-uri (Ubuntu, Fedora, etc.)
  nmcli dev status          → starea dispozitivelor
  nmcli con show            → conexiunile configurate
  nmcli dev wifi list       → rețele WiFi disponibile
  nmcli dev wifi connect SSID password PAROLA
  nmtui                     → interfață text pentru NetworkManager

• Netplan (Ubuntu 18.04+) — configurare YAML în /etc/netplan/:
  network:
    version: 2
    ethernets:
      eth0:
        dhcp4: true
  sudo netplan apply

• /etc/network/interfaces — configurare clasică Debian
• ifcfg-* files — configurare RHEL/CentOS (/etc/sysconfig/network-scripts/)`},{title:"4. DNS, DHCP și rezoluție de nume",content:`DNS (Domain Name System) — traduce nume de domenii în adrese IP:
  google.com → 142.250.185.78

Fișiere de configurare DNS:
• /etc/resolv.conf — serverele DNS utilizate:
  nameserver 8.8.8.8     → Google DNS
  nameserver 1.1.1.1     → Cloudflare DNS
  search example.com     → domeniu implicit de căutare

• /etc/hosts — mapări locale (au prioritate față de DNS):
  127.0.0.1    localhost
  192.168.1.10 server.local

Comenzile de interogare DNS:
  host google.com              → rezoluție simplă
  dig google.com               → detaliat (tip A — adrese IPv4)
  dig MX google.com            → înregistrări mail exchanger
  dig @8.8.8.8 google.com      → interogare server DNS specific
  nslookup google.com          → interactiv sau dintr-o singură comandă
  dig -x 142.250.185.78        → reverse DNS (IP → nume)

DHCP (Dynamic Host Configuration Protocol) — atribuie automat:
  IP, mască de rețea, gateway implicit, serverele DNS
  dhclient eth0    → solicită adresă DHCP pentru interfața eth0

/etc/nsswitch.conf — ordinea de rezoluție a numelor:
  hosts: files dns myhostname  → mai întâi /etc/hosts, apoi DNS`},{title:"5. SSH și utilitare de rețea",content:`SSH (Secure Shell) — conexiune securizată la distanță:
  ssh user@host                    → conectare
  ssh -p 2222 user@host            → port diferit
  ssh -X user@host                 → cu forwarding X11 (aplicații grafice la distanță)
  ssh -L 8080:localhost:80 user@host → SSH tunneling

Autentificare cu chei (mai sigură decât parola):
  ssh-keygen -t ed25519            → generare pereche de chei (ED25519 recomandat)
  ssh-keygen -t rsa -b 4096        → RSA 4096 biți (alternativă)
  Generează: ~/.ssh/id_ed25519 (privat) și ~/.ssh/id_ed25519.pub (public)
  ssh-copy-id user@host            → copierea cheii publice pe server
  ~/.ssh/authorized_keys           → cheile publice acceptate pe server
  ~/.ssh/config                    → configurare conexiuni SSH (alias, port, user)

Transfer fișiere:
  scp fișier user@host:/cale       → copiere securizată simpla
  rsync -avz fișier user@host:/cale → sincronizare eficientă prin SSH
  sftp user@host                   → transfer interactiv

Utilitare de rețea:
  ping host                        → test conectivitate (ICMP echo)
  traceroute host                  → ruta pachetelor (hop by hop)
  netstat -tulnp / ss -tulnp       → porturi deschise și conexiuni active
  wget URL                         → descărcare fișier
  curl -X GET URL                  → request HTTP/HTTPS flexibil
  curl -H 'Authorization: Bearer TOKEN' URL
  nmap -sV host                    → scanare porturi și versiuni servicii
  iptables -L / nftables            → reguli firewall
  ufw allow 22/tcp                 → firewall simplificat (Ubuntu)`}],keyTerms:["Internet","TCP","UDP","IP","DNS","DHCP","IPv4","IPv6","CIDR","switch","router","SSH","scp","rsync","ip","NetworkManager","Netplan","ping","traceroute","nmap","curl","wget","firewall","iptables"]},{id:"12",num:"12",label:"Securitatea sistemului",icon:"🔒",color:"#8B2500",summary:"Triada CIA, criptare simetrică/asimetrică, funcții hash, TLS/HTTPS, autentificare cu chei SSH și bune practici de securitate.",sections:[{title:"1. Principii de securitate — Triada CIA",content:`Securitatea informatică se bazează pe 3 proprietăți fundamentale (triada CIA):

• Confidențialitate (Confidentiality) — informațiile sunt accesibile DOAR persoanelor autorizate. Mecanism: criptare.

• Integritate (Integrity) — informațiile nu sunt modificate neautorizat (nici accidental, nici cu intenție). Mecanism: hash-uri, semnături digitale.

• Disponibilitate (Availability) — sistemele sunt accesibile când sunt necesare. Mecanism: redundanță, backup-uri, protecție DDoS.

Atacator vs. Apărător:
• Atacatorul trebuie să găsească O SINGURĂ breșă (security hole)
• Apărătorul trebuie să apere TOATE posibilele breșe

Tipuri de atacatori: black-hat hackers (rău intenționați), white-hat hackers (ethical hackers — raportează vulnerabilitățile), grey-hat hackers.

Direcțiile unui atac:
1. Pierderea controlului — atacatorul controlează sistemul
2. Furtul de informații — date private, parole, cod sursă
3. Abuzul resurselor — sabotaj, DDoS, crypto-mining

Securitatea nu urmărește un sistem perfect (imposibil), ci REDUCEREA RISCURILOR.`},{title:"2. Criptare simetrică și asimetrică",content:`Criptarea transformă datele într-o formă ilizibilă (ciphertext) fără cheia de decriptare.

Criptare simetrică — aceeași cheie pentru criptare și decriptare:
• Rapidă, eficientă pentru volume mari de date
• Algoritmi: AES-128, AES-256 (standard industrie), ChaCha20, 3DES (depășit)
• Problemă: cum transmiți cheia în siguranță celuilalt?

Criptare asimetrică — pereche de chei: publică + privată:
• Cheia publică: poate fi distribuită oricui (servește la criptare și verificare semnătură)
• Cheia privată: SECRETĂ, nu se distribuie niciodată (servește la decriptare și semnare)
• Flux criptare: Alice criptează cu cheia publică a lui Bob → Bob decriptează cu cheia sa privată
• Flux semnătură: Alice semnează cu cheia sa privată → Bob verifică cu cheia publică a lui Alice
• Algoritmi: RSA (2048/4096 biți), ECC/Ed25519 (mai rapid, chei mai mici)
• Mai lentă decât cea simetrică → folosită pentru schimbul de chei și autentificare

Criptare hibridă (TLS, SSH):
1. Se negociază o cheie simetrică folosind criptare asimetrică
2. Datele efective sunt criptate cu algoritmul simetric (rapid)  
Best of both worlds: securitatea asimetrică + viteza simetrică.`},{title:"3. Funcții hash",content:`O funcție hash produce o amprentă digitală (digest) de dimensiune fixă a datelor de intrare.

Proprietăți esențiale:
• Unidirecțional — nu se poate calcula intrarea din hash
• Deterministă — aceeași intrare → același hash
• Rezistent la coliziuni — imposibil (practic) să găsești 2 intrări diferite cu același hash
• Avalanșă — o modificare minimă a intrării → hash complet diferit

Algoritmi hash:

| Algoritm | Dimensiune | Status |
|---|---|---|
| MD5 | 128 biți | DEPRECAT, vulnerabil la coliziuni |
| SHA-1 | 160 biți | DEPRECAT, nu mai recomandat |
| SHA-256 | 256 biți | Standard recomandat |
| SHA-512 | 512 biți | Standard recomandat |
| bcrypt | variabil | Pentru parole (slow by design) |
| Argon2 | variabil | Câștigătorul PHC, recomandat pentru parole |

Funcțiile de hash pentru parole (bcrypt, Argon2) sunt intenționat LENTE pentru a face atacurile brute-force impractice.

Utilizare practică:
  sha256sum fișier.iso      → verificarea integrității unui fișier
  echo 'text' | sha256sum   → hash al unui șir de caractere
  openssl dgst -sha256 fișier`},{title:"4. TLS/HTTPS și certificate digitale",content:`TLS (Transport Layer Security) — protocolul care criptează comunicația între client și server.

HTTPS = HTTP + TLS. Asigură:
• Confidențialitate — datele sunt criptate
• Autentificare — serverul este cine pretinde că este (certificat)
• Integritate — datele nu sunt modificate în tranzit

Certificate X.509:
• Conțin: cheia publică + identitatea serverului (domeniu) + perioada de valabilitate
• Semnate digital de o CA (Certificate Authority) de încredere
• CA-uri root: DigiCert, Let's Encrypt, Comodo, GlobalSign

Lanțul de încredere: Browser → CA root (preinstalat în OS/browser) → CA intermediară → Certificat serverului

Let's Encrypt — autoritate de certificare gratuită, automată:
  apt install certbot
  certbot --nginx -d example.com    → obținere și configurare automată
  Reînnoire automată la 90 de zile

OpenSSL — tool CLI pentru criptografie:
  openssl s_client -connect google.com:443    → inspecta certificatul TLS
  openssl x509 -in cert.pem -text            → detalii certificat
  openssl genrsa -out privkey.pem 4096       → generare cheie RSA
  openssl req -new -key privkey.pem -out req.csr  → CSR (Certificate Signing Request)`},{title:"5. SSH cu chei publice și bune practici de securitate",content:`Autentificarea SSH cu chei publice — mult mai sigură decât parola:

Flux complet:
1. ssh-keygen -t ed25519 → generează:
   ~/.ssh/id_ed25519       (cheia PRIVATĂ — SECRETĂ!)
   ~/.ssh/id_ed25519.pub   (cheia publică — se distribuie)
2. ssh-copy-id user@server → copiază cheia publică în ~/.ssh/authorized_keys pe server
3. La conectare: clientul SSH dovedește că deține cheia privată (fără a o transmite)
4. Serverul verifică folosind cheia publică → acces acordat

Cheia PRIVATĂ NU se partajează NICIODATĂ!
Parolă pe cheie (passphrase) — adaugă un nivel extra de protecție.

Configurare SSH sigură (/etc/ssh/sshd_config):
  PermitRootLogin no          → dezactivare login root direct
  PasswordAuthentication no   → dezactivare autentificare cu parolă
  PubkeyAuthentication yes    → activare autentificare cu chei
  Port 2222                   → schimbarea portului implicit (security through obscurity)
  AllowUsers student admin    → lista utilizatorilor permisi

Bune practici generale de securitate:
• Principiul least privilege — acordați minimul de drepturi necesare
• Actualizări regulate — patch-uri de securitate
  apt update && apt upgrade -y
• fail2ban — banare automată IP după N eșecuri de autentificare
• UFW (Uncomplicated Firewall) — firewall simplificat:
  ufw allow 22/tcp, ufw allow 80/tcp, ufw enable
• Log-uri pentru auditare: /var/log/auth.log, journalctl -u ssh`}],keyTerms:["CIA","confidențialitate","integritate","disponibilitate","criptare simetrică","criptare asimetrică","AES","RSA","Ed25519","hash","SHA-256","bcrypt","TLS","HTTPS","certificat","CA","Let's Encrypt","SSH","cheie publică","cheie privată","fail2ban","firewall","openssl"]},{id:"13",num:"13",label:"Automatizarea sarcinilor",icon:"🤖",color:"#7A3500",summary:"Shell scripting Bash: variabile, structuri condiționale, bucle, funcții, case, cron jobs, systemd timers și automatizare avansată.",sections:[{title:"1. Introducere în scripting și noțiuni de bază",content:`Automatizarea înseamnă executarea acțiunilor fără intervenția unei persoane. Scriptingul = automatizare prin comenzi scrise într-un fișier (script).

Diferența script vs. program:
• Un script este interpretat direct de un shell sau interpretor (bash, python)
• Un program este compilat în cod mașină executabil direct
• Diferența devine neclară modern (Python e interpretate dar extrem de complex)

Creearea și rularea unui script Bash:
  #!/bin/bash              → shebang — indică interpretorul
  # Acesta este un comentariu
  echo 'Hello, World!'    → comanda

  chmod +x script.sh       → faci scriptul executabil
  ./script.sh              → rulare din directorul curent
  bash script.sh           → rulare explicit cu bash (fără chmod +x)

Variabile:
  NUME='Ana'               → definire (fără spații în jurul =)
  echo $NUME               → accesare
  VARSTA=25
  echo "Salut, $NUME! Ai $VARSTA ani."
  read -p 'Introdu numele: ' INPUT    → citire input de la utilizator
  readonly PI=3.14         → variabilă constantă

Argumentele scriptului:
  $0 = numele scriptului, $1 $2 ... = argumentele poziționale
  $@ = toate argumentele, $# = numărul de argumente
  $? = codul de ieșire al ultimei comenzi (0=succes)`},{title:"2. Structuri condiționale",content:`if-elif-else:
  if [ condiție ]; then
    comenzi
  elif [ altă_condiție ]; then
    comenzi
  else
    comenzi
  fi

Operatori de test cu [ ]:
  Numeric: -eq (=), -ne (≠), -lt (<), -gt (>), -le (≤), -ge (≥)
  String: = (egal), != (diferit), -z (șir gol), -n (șir nevid)
  Fișiere: -f (fișier există), -d (director există), -r (citibil), -w (scriibil), -x (executabil), -s (nenull)
  Combinator: ! (NOT), -a (AND), -o (OR)

Exemplu:
  if [ -f "$FISIER" ]; then
    echo "Fișierul există"
  elif [ -d "$FISIER" ]; then
    echo "E un director"
  else
    echo "Nu există"
  fi

[[ ]] — varianta extinsă (mai sigură, suportă regex):
  if [[ $VARSTA -gt 18 && $TARA == 'RO' ]]; then
    echo "Adult din România"
  fi
  if [[ $EMAIL =~ ^[a-z]+@[a-z]+\\.[a-z]+$ ]]; then
    echo "Email valid"
  fi

(( )) — pentru expresii aritmetice:
  if (( VARSTA > 18 )); then echo 'Major'; fi`},{title:"3. Bucle",content:`for — iterare peste o listă sau un interval:
  for i in 1 2 3 4 5; do echo $i; done
  for i in {1..10}; do echo $i; done
  for i in {0..20..2}; do echo $i; done    → pas de 2
  for fișier in *.txt; do cat "$fișier"; done
  for ((i=0; i<10; i++)); do echo $i; done  → stil C

while — repetare cât timp condiția e adevărată:
  while [ $CONTOR -lt 10 ]; do
    echo $CONTOR
    CONTOR=$((CONTOR + 1))
  done

  # Citire linie cu linie dintr-un fișier:
  while IFS= read -r linie; do
    echo "Linie: $linie"
  done < fișier.txt

until — repetare cât timp condiția e FALSĂ:
  until [ $CONTOR -ge 10 ]; do
    echo $CONTOR
    CONTOR=$((CONTOR+1))
  done

break și continue:
  break        → ieșire imediată din buclă
  continue     → sare la iterația următoare
  break 2      → ieșire din 2 bucle imbricate

Bucle utile:
  # Procesare output comandă linie cu linie:
  ps aux | while read linie; do echo "Proces: $linie"; done`},{title:"4. Funcții și case",content:`Funcții — blocuri de cod reutilizabile:
  function salut() {
    echo "Salut, $1!"
  }
  # sau echivalent:
  salut() {
    local VAR_LOCALA='valoare'    # local = vizibilă doar în funcție
    echo "Parametru: $1"
    return 0                      # returnează codul de ieșire
  }

  salut 'Ana'     → apel funcție

Returnarea valorilor (prin echo + substituție de comandă):
  obtine_data() {
    echo $(date +%Y-%m-%d)
  }
  DATA=$(obtine_data)
  echo "Data: $DATA"

case — switch echivalent:
  case $OPTIUNE in
    'start')
      echo 'Pornire serviciu...'
      ;;
    'stop' | 'quit')      # mai multe valori cu |
      echo 'Oprire serviciu...'
      ;;
    [0-9]*)               # pattern glob
      echo 'Ai introdus un număr'
      ;;
    *)
      echo 'Opțiune necunoscută'
      ;;
  esac

Script complet cu funcții:
  #!/bin/bash
  set -euo pipefail    # oprire la erori, variabile nedefinite, erori pipe
  
  verificare_root() {
    if [[ $EUID -ne 0 ]]; then
      echo 'Scriptul trebuie rulat ca root!' >&2
      exit 1
    fi
  }
  verificare_root`},{title:"5. cron, at și automatizare avansată",content:`cron — planificator de task-uri periodice:
  crontab -e    → editează cron jobs ale utilizatorului curent
  crontab -l    → listează cron jobs
  crontab -r    → șterge toate cron jobs

Formatul crontab:
  # Minute  Oră  ZiLună  Lună  ZiSăptămână  Comandă
    0       2    *       *     0            /backup.sh     → duminică la 2:00
    */15    *    *       *     *            /check.sh      → la fiecare 15 minute
    0       9    1       *     *            /raport.sh     → în prima zi a lunii la 9:00
    30      8    *       *     1-5          /reminder.sh   → luni-vineri la 8:30
    @reboot                                /startup.sh    → la fiecare boot
    @daily                                 /cleanup.sh    → o dată pe zi

/etc/cron.d/ — cron jobs sistem. /etc/cron.daily/, /etc/cron.hourly/ etc.

at — execuție unică la o oră specificată:
  at 14:30                → program un job la 14:30 (introduci comenzile, Ctrl+D la final)
  at now + 2 hours        → peste 2 ore
  atq                     → listează job-urile planificate
  atrm JOB_NR             → șterge un job

systemd timers — alternativă robustă la cron:
  Creat un fișier .service + un fișier .timer corespunzător.
  Avantaje față de cron: log-uri în journald, dependențe, retry la eșec.

Automatizare avansată:
• ansible — automatizare infrastructură prin YAML playbooks
• puppet/chef — configuration management
• expect — automatizare sesiuni interactive (SSH, ftp)
• supervisor — monitorizare și restart automat procese
• GNU parallel — execuție paralelă eficientă
  parallel cmd ::: arg1 arg2 arg3`}],keyTerms:["script","shebang","bash","variabilă","if","elif","else","for","while","until","break","continue","funcție","case","cron","crontab","at","systemd timer","$?","$1","$@","$#","chmod +x","set -e","local","readonly"]},{id:"14",num:"14",label:"Mașini virtuale",icon:"🖥️",color:"#8B3C00",summary:"Virtualizare, tipuri de hipervizori, VirtualBox, KVM/QEMU, containere Docker/LXC, snapshot-uri și moduri de rețea virtuală.",sections:[{title:"1. Concepte de virtualizare",content:`Virtualizarea permite rularea mai multor sisteme de operare simultan pe același sistem hardware prin crearea unei abstractizări a hardware-ului.

Cuvinte cheie:
• Sistem gazdă (host / mașina fizică) — SO instalat direct pe hardware
• Sistem oaspete (guest / mașina virtuală) — SO care rulează în cadrul gazdei
• Hipervizor (Hypervisor / VMM — Virtual Machine Monitor) — componenta care gestionează virtualizarea

Cazuri de utilizare pentru virtualizare:
• Compatibilitate — rularea aplicațiilor care funcționează doar pe un anumit SO
• Securitate — izolarea aplicațiilor suspecte (sandbox)
• Consolidarea resurselor serverelor — mai multe VM-uri pe un singur server fizic
• Mentenanță — migrare VM fără întreruperea serviciilor
• Testare și dezvoltare — medii izolate de test
• Educație — mașini virtuale de laborator

Virtualizare nativă (hardware-assisted):
• Procesoarele moderne includ instrucțiuni speciale: VT-x (Intel) / AMD-V (SVM — AMD)
• Fără aceste extensii activate în BIOS/UEFI, virtualizarea este imposibilă sau extrem de lentă
• Verificare: egrep -c '(vmx|svm)' /proc/cpuinfo (0 = nu suportă, >0 = suportă)`},{title:"2. Tipuri de hipervizori",content:`Hipervizor tip 1 (bare-metal) — rulează DIRECT pe hardware, fără un SO gazdă intermediar:
• Cel mai performant (acces direct la hardware)
• Folosit în data center-e și medii enterprise
• Exemple:
  - VMware ESXi/vSphere
  - Microsoft Hyper-V (și pe Windows Server ca rol)
  - KVM (Kernel-based Virtual Machine) — integrat în kernel-ul Linux
  - Xen — folosit de Amazon AWS (Xen) și platforme cloud

Hipervizor tip 2 — rulează ca aplicație DEASUPRA unui SO gazdă:
• Mai ușor de instalat și configurat
• Performanță ceva mai mică (overhead suplimentar al SO gazdei)
• Folosit pe desktop-uri pentru uz personal/educație
• Exemple:
  - VirtualBox (Oracle) — gratuit, cross-platform (Linux, Windows, macOS)
  - VMware Workstation (Windows/Linux) / VMware Fusion (macOS)
  - QEMU — emulator + virtualizator, poate emula arhitecturi diferite (ARM pe x86)
  - Parallels Desktop (macOS)

KVM + QEMU: în Linux, KVM (tip 1, integrat în kernel) și QEMU (tip 2, user-space) lucrează împreună prin libvirt/virt-manager pentru performanță apropiată de nativă.`},{title:"3. VirtualBox și gestionarea VM-urilor",content:`VirtualBox — hipervizor gratuit, cross-platform, ideal pentru educație:

Crearea unei VM:
1. New → Nume, tip SO (Linux/Windows), versiune
2. Alocare RAM (ex: 2048 MB)
3. Creare disc virtual (.vdi, .vmdk, .vhd) — dinamic sau fix
4. Setări: procesoare, video, rețea, audio, USB
5. Montare ISO → pornire VM → instalare SO

Guest Additions — drivere suplimentare pentru integrare mai bună:
• Rezoluție automată, clipboard partajat, foldere partajate, mouse integrat
  Devices → Insert Guest Additions CD Image → montare și instalare

Snapshot-uri — stări salvate ale VM la un moment dat:
• Permit revenire rapidă la o stare anterioară
• Util înainte de operații riscante (instalare software, modificări sistem)
• Machine → Take Snapshot sau VBoxManage snapshot VM_name take "Snapname"

Gestionare prin CLI cu VBoxManage:
  VBoxManage list vms                  → listare VM-uri
  VBoxManage startvm 'Ubuntu' --type headless    → pornire fără GUI
  VBoxManage controlvm 'Ubuntu' poweroff         → oprire
  VBoxManage snapshot 'Ubuntu' take 'clean'      → snapshot
  VBoxManage snapshot 'Ubuntu' restore 'clean'   → restaurare`},{title:"4. KVM/QEMU și moduri de rețea virtuală",content:`KVM (Kernel-based Virtual Machine) — virtualizare nativă Linux:
  egrep -c '(vmx|svm)' /proc/cpuinfo    → verificare suport hardware
  apt install qemu-kvm libvirt-daemon virt-manager
  systemctl enable --now libvirtd

Gestionare cu virsh (CLI libvirt):
  virsh list --all             → listare VM-uri
  virsh start ubuntu20         → pornire VM
  virsh shutdown ubuntu20      → oprire elegantă
  virsh snapshot-create-as ubuntu20 snap1    → snapshot
  virsh console ubuntu20       → consolă text

virt-manager — interfață grafică pentru KVM:
  virt-manager    → deschide GUI pentru gestionare VM-uri KVM

Moduri de rețea virtuală:

| Mod | Descriere | Cazuri de utilizare |
|---|---|---|
| NAT | VM accesează Internetul prin IP-ul gazdei | Cel mai simplu, acces la Internet |
| Bridge | VM primește IP propriu din rețeaua fizică | VM accesibil din rețeaua locală |
| Host-only | VM comunică DOAR cu gazda | Medii izolate, laborator |
| Internal | VM-urile comunică între ele, izolat | Rețele interne de test |
| NAT Network | Mai multe VM partajează un NAT | Rețea internă cu Internet |

QEMU fără KVM — emulare software (poate emula arhitecturi diferite):
  qemu-system-arm -M raspi3 -kernel kernel8.img    → emulare Raspberry Pi`},{title:"5. Containere Docker și LXC",content:`Containerele sunt o alternativă mai ușoară față de VM-uri: partajează kernelul gazdei, dar izolează procesele, sistemul de fișiere și rețeaua.

Comparație VM vs. Container:
| Aspect | VM | Container |
|---|---|---|
| Kernel | Propriul kernel | Kernelul gazdei |
| Greutate | Sute MB - GB | MB - zeci MB |
| Pornire | Minute | Secunde |
| Izolare | Completă | Parțial |
| Overhead | Mare | Mic |

Docker — cel mai popular sistem de containere:
  docker run ubuntu:20.04         → pornire container interactiv
  docker run -d nginx             → în background (detached)
  docker ps                       → containere active
  docker ps -a                    → toate containerele
  docker stop container_id
  docker rm container_id
  docker images                   → imaginile locale
  docker pull ubuntu:22.04        → descărcare imagine
  docker build -t myapp .         → construire imagine din Dockerfile

Dockerfile (definește imaginea):
  FROM ubuntu:22.04
  RUN apt-get update && apt-get install -y python3
  COPY app.py /app/
  CMD ['python3', '/app/app.py']

Volume-uri (persistența datelor):
  docker run -v /host/data:/container/data ubuntu

Docker Compose (multi-container):
  docker compose up -d      → pornire servicii din docker-compose.yml
  docker compose down        → oprire

LXC/LXD — containere Linux mai apropiate de VM-uri complete (sistem întreg, nu o singură aplicație).`}],keyTerms:["virtualizare","hipervizor","VirtualBox","KVM","QEMU","VMware","Xen","mașină virtuală","guest","host","snapshot","NAT","bridge","Docker","container","Dockerfile","docker-compose","LXC","libvirt","virsh","virt-manager","VT-x","AMD-V"]},{id:"15",num:"15",label:"Sisteme încorporate",icon:"📱",color:"#7A2E00",summary:"Microcontrolere și calculatoare integrate, Raspberry Pi, Arduino, ESP32, GPIO, protocoale de comunicație și IoT.",sections:[{title:"1. Sisteme încorporate și IoT",content:`Un sistem încorporat (embedded system) este un sistem de calcul care controlează un proces specific. Spre deosebire de calculatoarele clasice, nu sunt proiectate pentru uz general (nu au monitor și tastatură), ci pentru o sarcină bine definită.

Exemple de sisteme încorporate:
• Termostat inteligent (Nest)
• Aspirator autonom (Roomba)
• Brățară fitness (Fitbit)
• Senzori industriali
• Controlul unui braț robotic
• Sistemul de frânare ABS al unui automobil
• POS (casă de marcat)

IoT (Internet of Things) — sistemul de obiecte/dispozitive/mașini interconectate și conectate la Internet:
• World Economic Forum estimează 25+ miliarde de dispozitive IoT în 2021
• Permite colectarea de date din mediu, monitorizare de la distanță, actualizări OTA

Caracteristici ale sistemelor embedded:
• Consum mic de energie (funcționare pe baterie luni/ani)
• Resurse limitate (procesor lent, memorie puțină)
• Funcționare continuă (24/7) în condiții dificile
• Arhitecturi diverse: ARM, MIPS, AVR, Xtensa
• Cross-compiling — codul se compilează pe un PC, se rulează pe dispozitivul embedded`},{title:"2. Microcontrolere vs. Calculatoare integrate",content:`Microcontroler — un singur cip care integrează CPU + memorie RAM + memorie Flash + periferice (GPIO, ADC, UART, SPI, I2C) pe același die:
• Conceput pentru controlul unui singur task sau set mic de task-uri
• Consum extrem de mic (miliamperi)
• Fără sistem de operare clasic (sau RTOS)
• Exemple: ATmega328P (Arduino Uno), STM32, PIC, AVR

Calculator integrat (Single-Board Computer — SBC) — un calculator complet pe o singură placă:
• CPU mai puternic, RAM separată, stocare eMMC sau microSD
• Rulează un sistem de operare complet (Linux)
• Mai consum decât microcontrolerele, dar mult mai puternic
• Exemple:
  - Raspberry Pi 4B — ARM Cortex-A72, 1-8GB RAM, Ethernet, USB3, WiFi, Bluetooth
  - BeagleBone Black — ARM Cortex-A8
  - NVIDIA Jetson Nano — GPU integrat pentru AI/ML
  - Orange Pi, Rock Pi — alternative mai ieftine la Raspberry Pi

Alegere microcontroler vs. SBC:
• Microcontroler — senzor simplu, LED, control motor, baterie, cost sub 5$
• SBC — procesare video, server web local, interfață grafică, conexiune complexă la Internet`},{title:"3. Arduino și ESP32",content:`Arduino — platforma open-source de microcontrolere (hardware + software):
• Microcontroler: ATmega328P (Arduino Uno), ATmega2560 (Arduino Mega)
• Limbaj: C++ cu biblioteca Arduino
• IDE: Arduino IDE (desktop) sau Arduino Cloud
• Alimentare: 5V USB sau baterie
• Caracterstici: 14 pini digitali I/O, 6 pini analogici, 32KB Flash, 2KB RAM
• Ecosistem vast: shields (extensii hardware), biblioteci pentru senzori, motoare etc.

Variante Arduino populare:
  Arduino Uno     → standard, pentru începători
  Arduino Nano    → compact, breadboard-friendly
  Arduino Mega    → mai mulți pini, mai multă memorie
  Arduino MKR     → modern, WiFi opțional

ESP32 (Espressif) — microcontroler cu WiFi + Bluetooth integrat:
• CPU dual-core Xtensa LX6 la 240MHz
• 520KB RAM, Flash externă (4MB+)
• WiFi 802.11 b/g/n și Bluetooth 4.2/BLE integrat
• 34 pini GPIO, ADC, DAC, I2C, SPI, UART, PWM, touch sensors
• Compatibil cu Arduino IDE și MicroPython
• Consum: poate intra în deep sleep (10μA) pentru economie de energie
• Prețul: ~3-5$

ESP8266 — predecesorul ESP32, mai simplu, WiFi fără Bluetooth, ~1-2$`},{title:"4. Raspberry Pi și GPIO",content:`Raspberry Pi — calculatorul integrat educațional cel mai popular:
• Procesor: ARM Cortex-A (quad-core la 1.5-1.8GHz)
• RAM: 1GB, 2GB, 4GB sau 8GB LPDDR4
• Stocare: microSD card (sau M.2 NVMe pe Pi 5)
• Conectivitate: Ethernet, WiFi 5GHz, Bluetooth 5.0, USB3, HDMI, Camera CSI, Display DSI
• SO: Raspberry Pi OS (Debian-based), Ubuntu, Kali, Manjaro ARM

GPIO (General Purpose Input/Output):
• 40 pini disponibili pe Raspberry Pi
• Pini digitali — ieșire (HIGH/LOW = 3.3V/0V) sau intrare (citire senzori)
• Protocoale integrate: I2C, SPI, UART, 1-Wire, PWM
• Tensiune GPIO: 3.3V (atenție, nu 5V — poate deteriora!)

Programarea GPIO în Python (biblioteca RPi.GPIO sau gpiozero):
  import RPi.GPIO as GPIO
  GPIO.setmode(GPIO.BCM)
  GPIO.setup(18, GPIO.OUT)
  GPIO.output(18, GPIO.HIGH)    # aprinde LED
  
  # Cu gpiozero (mai simplu):
  from gpiozero import LED
  led = LED(18)
  led.on()

HAT-uri (Hardware Attached on Top) — extensii oficiale pentru Raspberry Pi:
  Sense HAT (senzori + LED matrix), Camera Module, Display oficial etc.

Raspberry Pi Zero 2W — versiune ultra-compactă ($15), perfect pentru IoT`},{title:"5. Protocoale de comunicație și RTOS",content:`Protocoale seriale pentru comunicarea cu senzori și periferice:

| Protocol | Pini | Viteza | Distanță | Caracteristici |
|---|---|---|---|---|
| UART/Serial | TX, RX | 9.6-115.2kbps | scurtă | Simplu, debug, GPS |
| I2C | SDA, SCL | 100kbps-1Mbps | scurtă | Multi-dispozitiv pe 2 fire |
| SPI | MOSI,MISO,CLK,CS | 1-70Mbps | scurtă | Rapid, display-uri, SD card |
| 1-Wire | DATA | ~16kbps | medie | Senzori temperatură (DS18B20) |
| PWM | - | variabilă | - | Control servomotoare, intensitate LED |

Protocoale wireless:
• WiFi (802.11) — acces la Internet (ESP32, Raspberry Pi)
• Bluetooth/BLE — comunicare cu dispozitive mobile, distanță mică
• LoRa/LoRaWAN — raza lungă (km), consum mic, ideal IoT rural
• Zigbee — mesh network, consum mic, automatizare casă
• NRF24L01 — radio 2.4GHz, distanță medie, ieftin

Protocoale IoT (nivel aplicație):
• MQTT (Message Queuing Telemetry Transport) — protocol lightweight publish/subscribe, ideal IoT
  Broker popular: Mosquitto. Client Python: paho-mqtt
• HTTP/REST — standard web, dar mai greu pentru embedded
• CoAP — HTTP simplificat pentru constrained devices

RTOS (Real-Time Operating System):
• FreeRTOS — cel mai popular pentru microcontrolere (ESP32 îl folosește implicit)
• Zephyr RTOS — modern, suportat de Linux Foundation
• RTOS garantează că task-urile se execută în timpi deterministici (critici în sisteme de control)

Cross-compiling:
  arm-linux-gnueabihf-gcc -o program program.c    → compilare pe PC pentru ARM`}],keyTerms:["sistem încorporat","embedded","IoT","microcontroler","SBC","Arduino","ESP32","Raspberry Pi","GPIO","I2C","SPI","UART","PWM","LoRa","MQTT","Bluetooth","WiFi","RTOS","FreeRTOS","cross-compiling","ATmega","ARM","Zephyr"]}],Ap="_app_pg5p4_2",Rp="_header_pg5p4_38",Lp="_headerInner_pg5p4_47",Np="_logo_pg5p4_56",Op="_logoIcon_pg5p4_57",Up="_logoTitle_pg5p4_58",Fp="_logoSub_pg5p4_68",Bp="_headerBack_pg5p4_78",jp="_main_pg5p4_90",bp="_hero_pg5p4_99",Vp="_heroTitle_pg5p4_100",Gp="_heroSub_pg5p4_108",Hp="_searchWrap_pg5p4_117",$p="_searchInput_pg5p4_134",Wp="_clearBtn_pg5p4_145",Qp="_grid_pg5p4_155",Kp="_card_pg5p4_161",Xp="_cardIcon_pg5p4_181",Yp="_cardBody_pg5p4_182",Zp="_cardNum_pg5p4_183",Jp="_cardTitle_pg5p4_192",qp="_cardSummary_pg5p4_201",ef="_cardArrow_pg5p4_208",tf="_stats_pg5p4_217",rf="_empty_pg5p4_229",nf="_detail_pg5p4_243",af="_backBtn_pg5p4_244",lf="_detailHero_pg5p4_258",of="_detailEmoji_pg5p4_272",uf="_detailMeta_pg5p4_273",sf="_detailCap_pg5p4_274",cf="_detailTitle_pg5p4_283",df="_detailSummary_pg5p4_292",pf="_detailContent_pg5p4_298",ff="_blockHeading_pg5p4_299",mf="_section_pg5p4_307",hf="_sectionOpen_pg5p4_316",vf="_sectionBtn_pg5p4_320",gf="_sectionTitle_pg5p4_331",yf="_sectionChevron_pg5p4_339",Sf="_sectionBody_pg5p4_346",kf="_para_pg5p4_353",wf="_bullet_pg5p4_361",zf="_codeBlock_pg5p4_371",xf="_tableWrap_pg5p4_391",Cf="_table_pg5p4_391",Pf="_terms_pg5p4_426",Ef="_term_pg5p4_426",If="_footer_pg5p4_440",T={app:Ap,header:Rp,headerInner:Lp,logo:Np,logoIcon:Op,logoTitle:Up,logoSub:Fp,headerBack:Bp,main:jp,hero:bp,heroTitle:Vp,heroSub:Gp,searchWrap:Hp,searchInput:$p,clearBtn:Wp,grid:Qp,card:Kp,cardIcon:Xp,cardBody:Yp,cardNum:Zp,cardTitle:Jp,cardSummary:qp,cardArrow:ef,stats:tf,empty:rf,detail:nf,backBtn:af,detailHero:lf,detailEmoji:of,detailMeta:uf,detailCap:sf,detailTitle:cf,detailSummary:df,detailContent:pf,blockHeading:ff,section:mf,sectionOpen:hf,sectionBtn:vf,sectionTitle:gf,sectionChevron:yf,sectionBody:Sf,para:kf,bullet:wf,codeBlock:zf,tableWrap:xf,table:Cf,terms:Pf,term:Ef,footer:If};function Tf(e){const t=e.split(`
`),r=[];let n=0;for(;n<t.length;){const i=t[n];if(i.trim().startsWith("|")){const a=[];for(;n<t.length&&t[n].trim().startsWith("|");)a.push(t[n]),n++;const l=a.filter(o=>!o.match(/^\s*\|[-| :]+\|\s*$/));l.length>0&&r.push(k.jsx("div",{className:T.tableWrap,children:k.jsx("table",{className:T.table,children:k.jsx("tbody",{children:l.map((o,u)=>{const c=o.split("|").slice(1,-1);return k.jsx("tr",{className:u===0?T.tableHead:"",children:c.map((h,m)=>u===0?k.jsx("th",{children:h.trim()},m):k.jsx("td",{children:h.trim()},m))},u)})})})},`t${n}`));continue}if(i.match(/^ {2,}/)&&i.trim().length>0&&!i.trim().startsWith("•")){const a=[];for(;n<t.length&&(t[n].match(/^ {2,}/)||t[n].trim()===""&&a.length>0);)a.push(t[n]),n++;for(;a.length>0&&a[a.length-1].trim()==="";)a.pop();a.length>0&&r.push(k.jsx("pre",{className:T.codeBlock,children:a.join(`
`)},`c${n}`));continue}if(i.trim().length>0){const a=i.trim().startsWith("•");r.push(k.jsx("p",{className:a?T.bullet:T.para,children:i.trim()},`p${n}`))}n++}return r}function _f({section:e,index:t}){const[r,n]=Ve.useState(t===0);return k.jsxs("div",{className:`${T.section} ${r?T.sectionOpen:""}`,children:[k.jsxs("button",{className:T.sectionBtn,onClick:()=>n(i=>!i),children:[k.jsx("span",{className:T.sectionTitle,children:e.title}),k.jsx("span",{className:T.sectionChevron,children:r?"▼":"▶"})]}),r&&k.jsx("div",{className:T.sectionBody,children:Tf(e.content)})]})}function Mf({chapter:e,onClick:t}){return k.jsxs("button",{className:T.card,style:{"--col":e.color},onClick:()=>t(e),children:[k.jsx("span",{className:T.cardIcon,children:e.icon}),k.jsxs("div",{className:T.cardBody,children:[k.jsxs("span",{className:T.cardNum,children:["Capitol ",e.num]}),k.jsx("span",{className:T.cardTitle,children:e.label}),k.jsx("span",{className:T.cardSummary,children:e.summary})]}),k.jsx("span",{className:T.cardArrow,children:"→"})]})}function Df({chapter:e,onBack:t}){return Ve.useEffect(()=>{window.scrollTo({top:0,behavior:"smooth"})},[e]),k.jsxs("div",{className:T.detail,children:[k.jsx("button",{className:T.backBtn,onClick:t,children:"← Înapoi"}),k.jsxs("div",{className:T.detailHero,style:{"--col":e.color},children:[k.jsx("div",{className:T.detailEmoji,children:e.icon}),k.jsxs("div",{className:T.detailMeta,children:[k.jsxs("span",{className:T.detailCap,children:["Capitolul ",e.num]}),k.jsx("h1",{className:T.detailTitle,children:e.label}),k.jsx("p",{className:T.detailSummary,children:e.summary})]})]}),k.jsxs("div",{className:T.detailContent,children:[k.jsx("h2",{className:T.blockHeading,children:"📖 Conținut"}),e.sections.map((r,n)=>k.jsx(_f,{section:r,index:n},n)),k.jsx("h2",{className:T.blockHeading,style:{marginTop:"2rem"},children:"🔑 Termeni cheie"}),k.jsx("div",{className:T.terms,children:e.keyTerms.map((r,n)=>k.jsx("span",{className:T.term,style:{"--col":e.color},children:r},n))})]}),k.jsx("button",{className:T.backBtn,style:{marginTop:"2rem"},onClick:t,children:"← Înapoi la capitole"})]})}function Af(){const[e,t]=Ve.useState(null),[r,n]=Ve.useState(""),i=Sn.filter(l=>{const o=r.toLowerCase();return l.label.toLowerCase().includes(o)||l.summary.toLowerCase().includes(o)||l.keyTerms.some(u=>u.toLowerCase().includes(o))}),a=Ve.useCallback(l=>{l.key==="Escape"&&e&&t(null)},[e]);return Ve.useEffect(()=>(window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)),[a]),k.jsxs("div",{className:T.app,children:[k.jsx("header",{className:T.header,children:k.jsxs("div",{className:T.headerInner,children:[k.jsxs("div",{className:T.logo,children:[k.jsx("span",{className:T.logoIcon,children:"🐧"}),k.jsxs("div",{children:[k.jsx("span",{className:T.logoTitle,children:"USO"}),k.jsx("span",{className:T.logoSub,children:"Utilizarea Sistemelor de Operare"})]})]}),e&&k.jsx("button",{className:T.headerBack,onClick:()=>t(null),children:"← Capitole"})]})}),k.jsx("main",{className:T.main,children:e?k.jsx(Df,{chapter:e,onBack:()=>t(null)}):k.jsxs(k.Fragment,{children:[k.jsxs("div",{className:T.hero,children:[k.jsx("h2",{className:T.heroTitle,children:"Rezumate clare, structurate pe capitole"}),k.jsxs("p",{className:T.heroSub,children:["Materia de ",k.jsx("strong",{children:"Utilizarea Sistemelor de Operare"})," organizată pentru studiu eficient."]}),k.jsxs("div",{className:T.searchWrap,children:[k.jsx("span",{children:"🔍"}),k.jsx("input",{className:T.searchInput,type:"text",placeholder:"Caută capitol, comandă, concept...",value:r,onChange:l=>n(l.target.value)}),r&&k.jsx("button",{className:T.clearBtn,onClick:()=>n(""),children:"✕"})]})]}),i.length===0?k.jsxs("div",{className:T.empty,children:[k.jsx("span",{children:"😕"}),k.jsxs("p",{children:["Niciun rezultat pentru ",k.jsxs("strong",{children:['"',r,'"']})]}),k.jsx("button",{onClick:()=>n(""),children:"Șterge filtrul"})]}):k.jsx("div",{className:T.grid,children:i.map(l=>k.jsx(Mf,{chapter:l,onClick:t},l.id))}),k.jsxs("div",{className:T.stats,children:[k.jsxs("span",{children:["📚 ",Sn.length," capitole"]}),k.jsxs("span",{children:["📝 ",Sn.reduce((l,o)=>l+o.sections.length,0)," secțiuni"]}),k.jsxs("span",{children:["🔑 ",Sn.reduce((l,o)=>l+o.keyTerms.length,0)," termeni"]})]})]})}),k.jsx("footer",{className:T.footer,children:k.jsx("p",{children:"📚 Platformă educațională USO · Material didactic pentru studenți"})})]})}Qi.createRoot(document.getElementById("root")).render(k.jsx(kc.StrictMode,{children:k.jsx(Af,{})}));
