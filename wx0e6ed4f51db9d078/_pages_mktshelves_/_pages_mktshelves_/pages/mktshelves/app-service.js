var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/customization/index',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/customizer/index',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/index',{"component":true,"usingComponents":{"push-card":"./push/push","normal-card":"./normal/normal","replay-customize":"./replayCustomize/replayCustomize","replay-normal":"./replayNormal/replayNormal","customization-card":"./customization/index","customizer-card":"./customizer/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/normal/normal',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/push/push',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/replayCustomize/replayCustomize',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/legaocards/replayNormal/replayNormal',{"component":true,"styleIsolation":"isolated","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/mktshelves/product/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/mktshelves/chunk_0",["pages/mktshelves/legaocards/customization/index","pages/mktshelves/legaocards/customizer/index","pages/mktshelves/legaocards/index","pages/mktshelves/legaocards/normal/normal","pages/mktshelves/legaocards/push/push","pages/mktshelves/legaocards/replayCustomize/replayCustomize","pages/mktshelves/legaocards/replayNormal/replayNormal"]);__wxCodeSpace__.initializeCodeChunk("pages/mktshelves/chunk_1",["pages/mktshelves/product/index"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx35();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mktshelves/legaocards/utils/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),module.exports=Behavior({methods:{handleMarketPrice:function(e){if(wx.j("NzM"),e.marketPrice&&e.price){var r,t,i=Number(e.price),c=Number(e.marketPrice);try{0===i||0===c||c===i?e.discount={showMarketPrice:!1,count:""}:e.discount?"0.0"===(r=(Math.ceil(i/c*100)/10).toFixed(1))||r.includes("-")?e.discount={showMarketPrice:!1,count:r}:e.discount={showMarketPrice:!0,count:r}:(("0.0"===(r=(Math.ceil(i/c*100)/10).toFixed(1))||r.includes("-"))&&(showMarketPrice=!1,e.marketPrice=""),e.discount=r>9?{showMarketPrice:!1,count:""}:{showMarketPrice:!0,count:r},"0"===(t=(c-i).toFixed(0))||t.includes("-")?e.reduction={showMarketPrice:!1,count:""}:e.reduction={showMarketPrice:!0,count:t})}catch(r){return e}return e}return e},handleAddToCart:function(e){wx.j("Wcx");try{var r={component:{name:"diyField_addToCart"},product:this.properties.item,detail:e.detail};this.triggerEvent("clickHandlers",r)}catch(e){}}}});
},{isPage:false,isComponent:false,currentFile:'pages/mktshelves/legaocards/utils/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mktshelves/legaocards/utils/bll.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r){wx.j("0ZS");try{if((r=function(r){if(wx.j("eis"),!r||r&&!r.goodsId)return r;function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return wx.j("dXp"),e}function c(e){return wx.j("FKV"),e&&e.score&&parseFloat(e.score)>0}function i(e){return wx.j("dMr"),e&&e.rankTag&&e.rankTag.length>0}function n(e){return wx.j("3zp"),e&&e.customerTags&&e.customerTags.length>0}r.originVal=e({},r),(r=function(e){if(wx.j("ySE"),e.marketPrice&&e.price){var r,t,c=Number(e.price),i=Number(e.marketPrice);try{0===c||0===i||i===c?e.discount={showMarketPrice:!1,count:""}:e.discount?"0.0"===(r=(Math.ceil(c/i*100)/10).toFixed(1))||r.includes("-")?e.discount={showMarketPrice:!1,count:r}:e.discount={showMarketPrice:!0,count:r}:(("0.0"===(r=(Math.ceil(c/i*100)/10).toFixed(1))||r.includes("-"))&&(showMarketPrice=!1,e.marketPrice=""),e.discount=r>9?{showMarketPrice:!1,count:""}:{showMarketPrice:!0,count:r},"0"===(t=(i-c).toFixed(0))||t.includes("-")?e.reduction={showMarketPrice:!1,count:""}:e.reduction={showMarketPrice:!0,count:t})}catch(r){return e}return e}return e}(r)).titleLineNum=(o=r,wx.j("kFw"),function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:20;return wx.j("KEy"),!(r<20&&!e.reducedPrice&&!e.discount||!c(e)&&!i(e)&&!n(e))}(o)?2:o.reducedPrice||o.discount?1:2),r.priceText=function(e,r){return wx.j("zT3"),e.fromPrice&&e.fromPrice.price?1==e.priceType?t(e.fromPrice.price,r):2==e.priceType?function(e,r){if(wx.j("oBu"),"push_shop_card"==r){if((e+"").length>=6)return!0}return!1}(e.fromPrice.price,r)?t(e.fromPrice.price,r):t(e.fromPrice.price,r)+(e.toPrice.price?"-"+t(e.toPrice.price,r):""):3==e.priceType?t(e.fromPrice.price,r):"":""}(r,"push_shop_card"),r.scoreBigThan45=c(r),r.hasRankInfo=i(r),r.commentNumBigThan200=function(e){return wx.j("oTR"),e&&e.commentNum&&e.commentNum>200}(r),r.hasTagInfo=n(r),r.saleStatusText=function(e){return wx.j("8rN"),e.saleStatus,3==e.saleStatus?"- 已抢光 -":4==e.saleStatus?"- 已下架 -":""}(r)||"",r.disableShopCard=function(e){return wx.j("8ot"),2==e.saleStatus||3==e.saleStatus||4==e.saleStatus}(r);var o;var u=function(e,r){if(wx.j("MMV"),e&&r&&e>r){var t=(r/e*10).toFixed(1);return t>9?"":t}return""}((a=r,wx.j("HPN"),r=a&&""==a.priceText&&!a.price&&a.originVal&&!a.originVal.price&&a.originVal.priceText?(a.priceText=a.originVal.priceText,a):a).marketPrice,r.price);var a;return r.prizeDiscount=u,r}(r)).imageUrl=r.imageUrl||"https://images3.c-ctrip.com/marketing/2022/11/sk/defalt_product.png",r.customerTags&&r.customerTags.length>0){var t=r.customerTags.reduce((function(e,r){return e+r})).length;t>=16&&(r.customerTags.length=4,t>=17&&(r.customerTags.length=r.customerTags.length>=4?3:r.customerTags.length)),t<13&&(r.customerTags.length=r.customerTags.length),r.customerTags=r.customerTags.filter((function(e){return null!=e}))}return r.marketPrice&&"免费"==r.priceText&&(r.marketPrice=""),r}catch(e){console.log("legaocards bll error,",e)}},require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/objectSpread2");
},{isPage:false,isComponent:false,currentFile:'pages/mktshelves/legaocards/utils/bll.js'});$gwx35_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_0 || [];
function gz$gwx35_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([3,'price'])
Z([[7],[3,'price']])
Z([3,'tags'])
Z([[2,'&&'],[[7],[3,'tags']],[[6],[[7],[3,'tags']],[3,'length']]])
Z([3,'details'])
Z([[2,'&&'],[[7],[3,'detailTags']],[[6],[[7],[3,'detailTags']],[3,'length']]])
Z([3,'wrap'])
Z([3,'w-left'])
Z([[6],[[7],[3,'localItem']],[3,'saleStatusText']])
Z([[2,'=='],[[6],[[7],[3,'localItem']],[3,'recommendStatus']],[1,1]])
Z([[10],[[7],[3,'localItem']]])
Z(z[0])
Z([3,'w-right'])
Z(z[11])
Z(z[5])
Z(z[11])
Z(z[3])
Z([3,'foot'])
Z(z[11])
Z(z[1])
Z([[6],[[7],[3,'localItem']],[3,'disableShopCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
}
function gz$gwx35_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priceText']]],[[7],[3,'price']]])
Z([3,'tags'])
Z([a,[3,'mkt_sk_card_layout list_scene_box_'],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'mkt_sk_card_left'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommendStatus']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'saleStatusText']])
Z([3,'mkt_sk_card_right'])
Z([3,'mkt_sk_card_producttitle'])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'bigMktImg']])
Z([[6],[[7],[3,'item']],[3,'activityTag']])
Z([[10],[[7],[3,'localItem']]])
Z(z[2])
Z([3,'foot'])
Z(z[14])
Z(z[0])
Z([[6],[[7],[3,'localItem']],[3,'disableShopCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_2
}
function gz$gwx35_XC_0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'item']]]])
Z([3,'customClickHandle'])
Z([a,[3,'scene_box custom_scene_class exposure_trace_'],[[6],[[7],[3,'item']],[3,'index']],[3,' custom_'],[[7],[3,'cardCode']]])
Z([[7],[3,'item']])
Z([a,[3,'scene_box_'],z[2][4]])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'push-card']])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'customizer-card']])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'normal-card']])
Z([3,'clickHandlers'])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'replay-normal']])
Z(z[10])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'replay-customize']])
Z(z[10])
Z(z[3])
Z([[2,'=='],[[7],[3,'cardCode']],[1,'customization-card']])
Z(z[10])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_3
}
function gz$gwx35_XC_0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'mkt_sk_card_layout list_scene_box_'],[[6],[[7],[3,'item']],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'mkt_sk_card_left'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommendStatus']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'saleStatusText']])
Z([3,'mkt_sk_card_right'])
Z([3,'mkt_sk_card_producttitle'])
Z([3,'name'])
Z([3,'color: #222;white-space: normal;font-size: 14px;'])
Z([[6],[[7],[3,'item']],[3,'bigMktImg']])
Z([[6],[[7],[3,'item']],[3,'activityTag']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'hasRankInfo']],[[6],[[7],[3,'item']],[3,'scoreBigThan45']]])
Z([a,[3,'mkt_sk_card_score_layout '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'rankTag']],[1,'mkt_sk_card_rangtag'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([[6],[[7],[3,'item']],[3,'hasRankInfo']])
Z([[6],[[7],[3,'item']],[3,'scoreBigThan45']])
Z([[6],[[7],[3,'item']],[3,'zoneName']])
Z([[6],[[7],[3,'item']],[3,'showCommentsCount']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]],[[6],[[7],[3,'item']],[3,'tuanTag']]])
Z([3,'mkt_sk_card_taglist'])
Z([[6],[[7],[3,'item']],[3,'holidayLabel']])
Z([[6],[[7],[3,'item']],[3,'tuanTag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]])
Z([3,'mkt_sk_card_price_layout'])
Z([3,'mkt_sk_card_price_wrap'])
Z([3,'mkt_sk_card_price_box'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'priceText']]],[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'mkt_sk_card_price'])
Z([3,'price'])
Z([3,'color: rgba(255, 0, 27, 1);white-space: nowrap;font-size: 20px;font-weight: 700;'])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'nights']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'marketPrice']])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'reducePrice']]],[[6],[[7],[3,'item']],[3,'marketPrice']]],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reduction']],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'showMarketPrice']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'discount']],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'showMarketPrice']]]]])
Z([3,'mkt_sk_card_reducedPrice'])
Z([[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'count']])
Z([[6],[[7],[3,'item']],[3,'prizeDiscount']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reducePrice']],[[6],[[7],[3,'item']],[3,'marketPrice']]],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reduction']],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'showMarketPrice']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'discount']],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'showMarketPrice']]]]])
Z(z[34])
Z(z[35])
Z([[6],[[7],[3,'item']],[3,'reducePrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'extras']],[[6],[[6],[[7],[3,'item']],[3,'extras']],[3,'SPaddCart']]])
Z([[6],[[7],[3,'item']],[3,'disableShopCard']])
Z(z[42])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_4
}
function gz$gwx35_XC_0_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'mkt_sk_card_layout list_scene_box_'],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'mkt_sk_card_left'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'explainStatus']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'recommendStatus']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'saleStatusText']])
Z([3,'mkt_sk_card_right'])
Z([3,'mkt_sk_card_producttitle'])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'bigMktImg']])
Z([[6],[[7],[3,'item']],[3,'activityTag']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'rankTag']],[[6],[[7],[3,'item']],[3,'scoreBigThan45']]])
Z([[6],[[7],[3,'item']],[3,'rankTag']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]],[[6],[[7],[3,'item']],[3,'tuanTag']]])
Z([3,'mkt_sk_card_taglist'])
Z([[6],[[7],[3,'item']],[3,'tuanTag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'customerTags']],[[6],[[6],[[7],[3,'item']],[3,'customerTags']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'marketPrice']],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'reduction']],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'showMarketPrice']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'discount']],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'showMarketPrice']]]]])
Z([3,'mkt_sk_card_reducedPrice'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']],[1,'NaN']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'reduction']],[3,'count']],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'discount']],[3,'count']]]])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([3,'mkt_sk_card_price_layout'])
Z([3,'mkt_sk_card_price_box'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'priceText']]],[[6],[[7],[3,'item']],[3,'price']]])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'nights']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([[6],[[7],[3,'item']],[3,'disableShopCard']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'price']]],[[6],[[7],[3,'item']],[3,'priceText']]])
Z(z[26])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'price']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'priceText']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_5
}
function gz$gwx35_XC_0_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([[7],[3,'explaining']])
Z([3,'price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priceText']]],[[7],[3,'price']]])
Z([3,'tags'])
Z([3,'wrap'])
Z([[10],[[7],[3,'localItem']]])
Z(z[0])
Z([3,'w-right'])
Z(z[6])
Z(z[4])
Z([3,'foot'])
Z(z[6])
Z(z[2])
Z([[6],[[7],[3,'localItem']],[3,'disableShopCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_6
}
function gz$gwx35_XC_0_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([[7],[3,'explaining']])
Z([3,'rank'])
Z([[2,'!'],[[2,'!'],[[7],[3,'rankTag']]]])
Z([3,'tags'])
Z([3,'price'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priceText']]],[[7],[3,'price']]])
Z([3,'card_price'])
Z(z[5])
Z([[2,'>='],[[7],[3,'nights']],[1,2]])
Z([[7],[3,'marketPrice']])
Z([3,'priceLow'])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[7],[3,'discount']],[3,'count']],[1,'NaN']]])
Z([[2,'&&'],[[6],[[7],[3,'reduction']],[3,'count']],[[2,'!'],[[6],[[7],[3,'discount']],[3,'count']]]])
Z([3,'cart-btn'])
Z([3,'btn'])
Z([[7],[3,'disableShopCard']])
Z([3,'handleAddToCart'])
Z([3,'b-left'])
Z([[7],[3,'SPaddCart']])
Z([3,'cart-btn2'])
Z(z[16])
Z([3,'wrap'])
Z([[10],[[7],[3,'localItem']]])
Z(z[0])
Z([3,'w-right'])
Z(z[23])
Z([[2,'?:'],[[6],[[7],[3,'localItem']],[3,'rankTag']],[1,'rank'],[1,'tags']])
Z([[2,'!'],[[6],[[7],[3,'localItem']],[3,'SPaddCart']]])
Z([3,'foot2'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'localItem']],[3,'priceText']]],[[6],[[7],[3,'localItem']],[3,'price']]]],[[2,'!'],[[2,'&&'],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[1,'NaN']]]]],[1,'padding-left: 0'],[1,'']])
Z(z[23])
Z(z[11])
Z(z[23])
Z(z[5])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'localItem']],[3,'priceText']]],[[6],[[7],[3,'localItem']],[3,'price']]]],[[2,'!'],[[2,'&&'],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'localItem']],[3,'discount']],[3,'count']],[1,'NaN']]]]])
Z(z[23])
Z(z[20])
Z(z[23])
Z(z[14])
Z([[6],[[7],[3,'localItem']],[3,'SPaddCart']])
Z([3,'foot'])
Z([3,'f-left'])
Z(z[23])
Z(z[11])
Z(z[23])
Z(z[5])
Z(z[23])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_7
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_0=true;
var x=['./pages/mktshelves/legaocards/customization/index.wxml','./pages/mktshelves/legaocards/customizer/index.wxml','./pages/mktshelves/legaocards/index.wxml','./pages/mktshelves/legaocards/normal/normal.wxml','./pages/mktshelves/legaocards/push/push.wxml','./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml','./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'];d_[x[0]]={}
d_[x[0]]["explain"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,4,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["details"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var b=x[0]+':details'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customization/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',7,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',8,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
var hG=_oz(z,12,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],56,18)
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var oJ=_n('view')
_rz(z,oJ,'class',13,e,s,gg)
var lK=_v()
_(oJ,lK)
var aL=_oz(z,15,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],60,18)
var bO=_v()
_(oJ,bO)
var oP=_oz(z,17,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],61,18)
var fS=_n('view')
_rz(z,fS,'class',18,e,s,gg)
var hU=_v()
_(fS,hU)
var oV=_oz(z,20,e,s,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],64,22)
var cT=_v()
_(fS,cT)
if(_oz(z,21,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(oJ,fS)
_(oB,oJ)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_2()
var b=x[1]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customizer/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_2()
var b=x[1]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/customizer/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx35_XC_0_2()
var aZ=_n('view')
_rz(z,aZ,'class',3,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',4,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,5,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,6,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,7,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(t1,x5)
if(_oz(z,8,e,s,gg)){x5.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
_(aZ,t1)
var o6=_n('view')
_rz(z,o6,'class',9,e,s,gg)
var f7=_n('view')
var c8=_mz(z,'view',['class',10,'data-name',1],[],e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,12,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,13,e,s,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
_(f7,c8)
var cAB=_v()
_(f7,cAB)
var oBB=_oz(z,15,e,s,gg)
var lCB=_gd(x[1],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[1],169,22)
_(o6,f7)
var tEB=_n('view')
_rz(z,tEB,'class',16,e,s,gg)
var bGB=_v()
_(tEB,bGB)
var oHB=_oz(z,18,e,s,gg)
var xIB=_gd(x[1],oHB,e_,d_)
if(xIB){
var oJB=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[1],173,22)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,19,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
_(o6,tEB)
_(aZ,o6)
_(r,aZ)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx35_XC_0_3()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
var hMB=_mz(z,'view',['bindtap',1,'class',1,'data-item',2,'id',3],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,5,e,s,gg)){oNB.wxVkey=1
var eTB=_n('push-card')
_rz(z,eTB,'item',6,e,s,gg)
_(oNB,eTB)
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,7,e,s,gg)){cOB.wxVkey=1
var bUB=_n('customizer-card')
_rz(z,bUB,'item',8,e,s,gg)
_(cOB,bUB)
}
var oPB=_v()
_(hMB,oPB)
if(_oz(z,9,e,s,gg)){oPB.wxVkey=1
var oVB=_mz(z,'normal-card',['bind:clickHandlers',10,'item',1],[],e,s,gg)
_(oPB,oVB)
}
var lQB=_v()
_(hMB,lQB)
if(_oz(z,12,e,s,gg)){lQB.wxVkey=1
var xWB=_mz(z,'replay-normal',['bind:clickHandlers',13,'item',1],[],e,s,gg)
_(lQB,xWB)
}
var aRB=_v()
_(hMB,aRB)
if(_oz(z,15,e,s,gg)){aRB.wxVkey=1
var oXB=_mz(z,'replay-customize',['bind:clickHandlers',16,'item',1],[],e,s,gg)
_(aRB,oXB)
}
var tSB=_v()
_(hMB,tSB)
if(_oz(z,18,e,s,gg)){tSB.wxVkey=1
var fYB=_mz(z,'customization-card',['bind:clickHandlers',19,'item',1],[],e,s,gg)
_(tSB,fYB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
cOB.wxXCkey=1
cOB.wxXCkey=3
oPB.wxXCkey=1
oPB.wxXCkey=3
lQB.wxXCkey=1
lQB.wxXCkey=3
aRB.wxXCkey=1
aRB.wxXCkey=3
tSB.wxXCkey=1
tSB.wxXCkey=3
_(cLB,hMB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx35_XC_0_4()
var h1B=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',2,e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,3,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(o2B,o4B)
if(_oz(z,4,e,s,gg)){o4B.wxVkey=1
}
c3B.wxXCkey=1
o4B.wxXCkey=1
_(h1B,o2B)
var l5B=_n('view')
_rz(z,l5B,'class',5,e,s,gg)
var e8B=_mz(z,'view',['class',6,'data-name',1,'style',2],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,9,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,10,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(l5B,e8B)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,11,e,s,gg)){a6B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',12,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,13,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(xAC,fCC)
if(_oz(z,14,e,s,gg)){fCC.wxVkey=1
var oFC=_v()
_(fCC,oFC)
if(_oz(z,15,e,s,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
}
var cDC=_v()
_(xAC,cDC)
if(_oz(z,16,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(xAC,hEC)
if(_oz(z,17,e,s,gg)){hEC.wxVkey=1
}
oBC.wxXCkey=1
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
_(a6B,xAC)
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,18,e,s,gg)){t7B.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',19,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,20,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,21,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,22,e,s,gg)){aJC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(t7B,cGC)
}
var tKC=_n('view')
_rz(z,tKC,'class',23,e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',24,e,s,gg)
var oPC=_n('view')
_rz(z,oPC,'class',25,e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,26,e,s,gg)){fQC.wxVkey=1
var hSC=_mz(z,'text',['class',27,'data-name',1,'style',2],[],e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,30,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,31,e,s,gg)){cUC.wxVkey=1
}
oTC.wxXCkey=1
cUC.wxXCkey=1
_(fQC,hSC)
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,32,e,s,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(bMC,oPC)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,33,e,s,gg)){oNC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'class',34,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,35,e,s,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,36,e,s,gg)){aXC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
_(oNC,oVC)
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,37,e,s,gg)){xOC.wxVkey=1
var tYC=_n('view')
_rz(z,tYC,'class',38,e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,39,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,40,e,s,gg)){b1C.wxVkey=1
}
eZC.wxXCkey=1
b1C.wxXCkey=1
_(xOC,tYC)
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,41,e,s,gg)){eLC.wxVkey=1
var o2C=_v()
_(eLC,o2C)
if(_oz(z,42,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
}
else{eLC.wxVkey=2
var x3C=_v()
_(eLC,x3C)
if(_oz(z,43,e,s,gg)){x3C.wxVkey=1
}
x3C.wxXCkey=1
}
eLC.wxXCkey=1
_(l5B,tKC)
a6B.wxXCkey=1
t7B.wxXCkey=1
_(h1B,l5B)
_(r,h1B)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx35_XC_0_5()
var f5C=_n('view')
_rz(z,f5C,'class',0,e,s,gg)
var c6C=_n('view')
_rz(z,c6C,'class',1,e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,2,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,3,e,s,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(c6C,c9C)
if(_oz(z,4,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(c6C,o0C)
if(_oz(z,5,e,s,gg)){o0C.wxVkey=1
}
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
o0C.wxXCkey=1
_(f5C,c6C)
var lAD=_n('view')
_rz(z,lAD,'class',6,e,s,gg)
var oHD=_mz(z,'view',['class',7,'data-name',1],[],e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,9,e,s,gg)){fID.wxVkey=1
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,10,e,s,gg)){cJD.wxVkey=1
}
fID.wxXCkey=1
cJD.wxXCkey=1
_(lAD,oHD)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,11,e,s,gg)){aBD.wxVkey=1
var hKD=_v()
_(aBD,hKD)
if(_oz(z,12,e,s,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,13,e,s,gg)){tCD.wxVkey=1
var oLD=_n('view')
_rz(z,oLD,'class',14,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,15,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(oLD,oND)
if(_oz(z,16,e,s,gg)){oND.wxVkey=1
}
cMD.wxXCkey=1
oND.wxXCkey=1
_(tCD,oLD)
}
var eDD=_v()
_(lAD,eDD)
if(_oz(z,17,e,s,gg)){eDD.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',18,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,19,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,20,e,s,gg)){tQD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
_(eDD,lOD)
}
var bED=_v()
_(lAD,bED)
if(_oz(z,21,e,s,gg)){bED.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',22,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',23,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,24,e,s,gg)){xUD.wxVkey=1
var fWD=_v()
_(xUD,fWD)
if(_oz(z,25,e,s,gg)){fWD.wxVkey=1
}
fWD.wxXCkey=1
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,26,e,s,gg)){oVD.wxVkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
_(eRD,oTD)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,27,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
_(bED,eRD)
}
var oFD=_v()
_(lAD,oFD)
if(_oz(z,28,e,s,gg)){oFD.wxVkey=1
var cXD=_v()
_(oFD,cXD)
if(_oz(z,29,e,s,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
}
var xGD=_v()
_(lAD,xGD)
if(_oz(z,30,e,s,gg)){xGD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
eDD.wxXCkey=1
bED.wxXCkey=1
oFD.wxXCkey=1
xGD.wxXCkey=1
_(f5C,lAD)
_(r,f5C)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["explain"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var b=x[5]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var b=x[5]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var b=x[5]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx35_XC_0_6()
var oZD=_n('view')
_rz(z,oZD,'class',5,e,s,gg)
var c1D=_v()
_(oZD,c1D)
var o2D=_oz(z,7,e,s,gg)
var l3D=_gd(x[5],o2D,e_,d_)
if(l3D){
var a4D=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
c1D.wxXCkey=3
l3D(a4D,a4D,c1D,gg)
gg.f=cur_globalf
}
else _w(o2D,x[5],30,18)
var t5D=_n('view')
_rz(z,t5D,'class',8,e,s,gg)
var e6D=_v()
_(t5D,e6D)
var b7D=_oz(z,10,e,s,gg)
var o8D=_gd(x[5],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[5],36,18)
var o0D=_n('view')
_rz(z,o0D,'class',11,e,s,gg)
var cBE=_v()
_(o0D,cBE)
var hCE=_oz(z,13,e,s,gg)
var oDE=_gd(x[5],hCE,e_,d_)
if(oDE){
var cEE=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
cBE.wxXCkey=3
oDE(cEE,cEE,cBE,gg)
gg.f=cur_globalf
}
else _w(hCE,x[5],39,22)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,14,e,s,gg)){fAE.wxVkey=1
}
fAE.wxXCkey=1
_(t5D,o0D)
_(oZD,t5D)
_(r,oZD)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["explain"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["rank"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':rank'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["tags"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':tags'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["price"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'text',['class',7,'data-name',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["priceLow"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':priceLow'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,12,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["cart-btn"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':cart-btn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',15,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,16,e,s,gg)){xC.wxVkey=1
}
var oD=_mz(z,'view',['catchtap',17,'class',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,19,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["cart-btn2"]=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var b=x[6]+':cart-btn2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mktshelves/legaocards/replayNormal/replayNormal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,21,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx35_XC_0_7()
var lGE=_n('view')
_rz(z,lGE,'class',22,e,s,gg)
var aHE=_v()
_(lGE,aHE)
var tIE=_oz(z,24,e,s,gg)
var eJE=_gd(x[6],tIE,e_,d_)
if(eJE){
var bKE=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
aHE.wxXCkey=3
eJE(bKE,bKE,aHE,gg)
gg.f=cur_globalf
}
else _w(tIE,x[6],82,18)
var oLE=_n('view')
_rz(z,oLE,'class',25,e,s,gg)
var fOE=_v()
_(oLE,fOE)
var cPE=_oz(z,27,e,s,gg)
var hQE=_gd(x[6],cPE,e_,d_)
if(hQE){
var oRE=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
fOE.wxXCkey=3
hQE(oRE,oRE,fOE,gg)
gg.f=cur_globalf
}
else _w(cPE,x[6],88,18)
var xME=_v()
_(oLE,xME)
if(_oz(z,28,e,s,gg)){xME.wxVkey=1
var cSE=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
var lUE=_v()
_(cSE,lUE)
var aVE=_oz(z,32,e,s,gg)
var tWE=_gd(x[6],aVE,e_,d_)
if(tWE){
var eXE=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
lUE.wxXCkey=3
tWE(eXE,eXE,lUE,gg)
gg.f=cur_globalf
}
else _w(aVE,x[6],90,20)
var bYE=_v()
_(cSE,bYE)
var oZE=_oz(z,34,e,s,gg)
var x1E=_gd(x[6],oZE,e_,d_)
if(x1E){
var o2E=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
bYE.wxXCkey=3
x1E(o2E,o2E,bYE,gg)
gg.f=cur_globalf
}
else _w(oZE,x[6],91,20)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,35,e,s,gg)){oTE.wxVkey=1
var f3E=_v()
_(oTE,f3E)
var c4E=_oz(z,37,e,s,gg)
var h5E=_gd(x[6],c4E,e_,d_)
if(h5E){
var o6E=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
f3E.wxXCkey=3
h5E(o6E,o6E,f3E,gg)
gg.f=cur_globalf
}
else _w(c4E,x[6],94,12)
}
else{oTE.wxVkey=2
var c7E=_v()
_(oTE,c7E)
var o8E=_oz(z,39,e,s,gg)
var l9E=_gd(x[6],o8E,e_,d_)
if(l9E){
var a0E=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
c7E.wxXCkey=3
l9E(a0E,a0E,c7E,gg)
gg.f=cur_globalf
}
else _w(o8E,x[6],97,28)
}
oTE.wxXCkey=1
_(xME,cSE)
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,40,e,s,gg)){oNE.wxVkey=1
var tAF=_n('view')
_rz(z,tAF,'class',41,e,s,gg)
var eBF=_n('view')
_rz(z,eBF,'class',42,e,s,gg)
var bCF=_v()
_(eBF,bCF)
var oDF=_oz(z,44,e,s,gg)
var xEF=_gd(x[6],oDF,e_,d_)
if(xEF){
var oFF=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
bCF.wxXCkey=3
xEF(oFF,oFF,bCF,gg)
gg.f=cur_globalf
}
else _w(oDF,x[6],101,22)
var fGF=_v()
_(eBF,fGF)
var cHF=_oz(z,46,e,s,gg)
var hIF=_gd(x[6],cHF,e_,d_)
if(hIF){
var oJF=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
fGF.wxXCkey=3
hIF(oJF,oJF,fGF,gg)
gg.f=cur_globalf
}
else _w(cHF,x[6],102,22)
_(tAF,eBF)
var cKF=_v()
_(tAF,cKF)
var oLF=_oz(z,48,e,s,gg)
var lMF=_gd(x[6],oLF,e_,d_)
if(lMF){
var aNF=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
cKF.wxXCkey=3
lMF(aNF,aNF,cKF,gg)
gg.f=cur_globalf
}
else _w(oLF,x[6],105,22)
_(oNE,tAF)
}
xME.wxXCkey=1
oNE.wxXCkey=1
_(lGE,oLE)
_(r,lGE)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/customization/index.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/customization/index.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/customization/index.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/customization/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/customizer/index.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/customizer/index.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/customizer/index.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/customizer/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/index.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/index.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/index.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/normal/normal.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/normal/normal.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/normal/normal.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/normal/normal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/push/push.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/push/push.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/push/push.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/push/push.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/replayCustomize/replayCustomize.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'] = [$gwx35_XC_0, './pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'];else __wxAppCode__['pages/mktshelves/legaocards/replayNormal/replayNormal.wxml'] = $gwx35_XC_0( './pages/mktshelves/legaocards/replayNormal/replayNormal.wxml' );
	;__wxRoute = "pages/mktshelves/legaocards/customization/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/customization/index.js";define("pages/mktshelves/legaocards/customization/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({options:{virtualHost:!0},properties:{item:{type:Object,value:{}}},observers:{item:function(i){if(wx.j("zhn"),i){var a=e({},i),n=a.newLabelFromName,r=a.customerTags,o=void 0===r?[]:r,s=a.subTitle,l=a.businessType;"CUSTOMIZER_PAGE"===l&&(a.tags=[s],a.btnText="免费咨询",function(t){var e;wx.j("0EB");var i=[];t.mainDestination&&i.push("主营".concat(t.mainDestination)),null!==(e=t.extras)&&void 0!==e&&e.SPworkingYears&&i.push("从业".concat(t.extras.SPworkingYears,"年")),t.saleCount&&i.push("".concat(t.saleCount,"人出游")),t.detailTags=i}(a)),"CUSTOMIZER_CASE"===l&&(a.tags=[n].concat(t(o.slice(0,3))).filter(Boolean),a.btnText="领取方案"),this.setData({localItem:a})}}},methods:{handleLiveAskMessage:function(t){wx.j("SHy");try{var i=this.properties.item,a=i.originVal?e({},i.originVal):e({},i),n={component:{name:"diyField_toAskQuestions"},product:e({},a)};this.triggerEvent("clickHandlers",n)}catch(t){}},handleWatchSlice:function(t){wx.j("6oJ");var i=this.properties.item,a=i.originVal?e({},i.originVal):e({},i);try{if(null!=i&&i.watchSlice){var n={component:{name:"diyField_watchSlice"},product:e({},a)};this.triggerEvent("clickHandlers",n)}}catch(t){}},refreshStatus:function(t){wx.j("kZR");var i=this.properties.item,a=i.originVal?e({},i.originVal):e({},i);try{if(null!=i&&i.explainStatus&&1==i.explainStatus){var n={component:{name:"diyField_explainStatus"},product:e({},a)};this.triggerEvent("clickHandlers",n)}}catch(t){}},handleAddToCart:function(t){wx.j("ZNG");try{var e={component:{name:"diyField_addToCart"},product:this.properties.item,detail:t.detail};this.triggerEvent("clickHandlers",e)}catch(t){}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/customization/index.js'});require("pages/mktshelves/legaocards/customization/index.js");;__wxRoute = "pages/mktshelves/legaocards/customizer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/customizer/index.js";define("pages/mktshelves/legaocards/customizer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({options:{virtualHost:!0},properties:{item:{type:Object,value:{}}},data:{localItem:{}},observers:{item:function(t){if(wx.j("sqt"),t){var s=e({},t),o=s.businessType;"CUSTOMIZER_PAGE"===o&&(s.btnText="免费咨询"),"CUSTOMIZER_CASE"===o&&(s.btnText="领取方案"),console.log("newObj",s),this.setData({localItem:s})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/customizer/index.js'});require("pages/mktshelves/legaocards/customizer/index.js");;__wxRoute = "pages/mktshelves/legaocards/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/index.js";define("pages/mktshelves/legaocards/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/typeof"),i=e(require("./utils/bll"));function n(e){return wx.j("C8F"),!e||"object"!==r(e)||0===Object.keys(e).length}Component({externalClasses:["custom_scene_class"],options:{virtualHost:!0},properties:{renderData:{type:Object,value:null,observer:function(e,t){wx.j("qbX"),n(e)||this.init(e)}},cardCode:{type:String,value:"normal"}},data:{item:null},lifetimes:{ready:function(){var e=this;this.checkCanIUserObserver()&&wx.nextTick((function(){wx.j("5an"),e.startObserverChunk()}))}},methods:{checkCanIUserObserver:function(){return wx.j("gYr"),wx.canIUse("createIntersectionObserver")},init:function(e){if(wx.j("HW0"),!n(e)){var t=(0,i.default)(e);this.setData({item:t})}},clickHandlers:function(e){wx.j("Xjn");try{this.triggerEvent("clickHandlers",e.detail)}catch(e){}},customClickHandle:function(e){wx.j("OEq");try{var t={component:{name:"clickHandlers"},product:e.currentTarget.dataset.item};this.triggerEvent("clickHandlers",t)}catch(e){}},startObserverChunk:function(){wx.j("DKG");try{var e=this.data.item;if(!e)return;var r=e.originVal?t({},e.originVal):t({},e),i={id:null==r?void 0:r.id,goodsId:null==r?void 0:r.goodsId,index:(null==r?void 0:r.index)||(null==r?void 0:r.position),name:null==r?void 0:r.name,productId:null==r?void 0:r.productId,businessType:null==r?void 0:r.businessType,subBusinessType:null==r?void 0:r.subBusinessType,qthemeid:(null==r?void 0:r.qthemeid)||"",extras:(null==r?void 0:r.extras)||{}};this.triggerEvent("productExposure",i)}catch(e){}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/index.js'});require("pages/mktshelves/legaocards/index.js");;__wxRoute = "pages/mktshelves/legaocards/normal/normal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/normal/normal.js";define("pages/mktshelves/legaocards/normal/normal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2");Component({options:{virtualHost:!0},properties:{item:{type:Object,value:{}}},methods:{handleLiveAskMessage:function(e){wx.j("5WM");try{var i=this.properties.item,r=i.originVal?t({},i.originVal):t({},i),a={component:{name:"diyField_toAskQuestions"},product:t({},r)};this.triggerEvent("clickHandlers",a)}catch(t){}},refreshStatus:function(e){wx.j("kmB");var i=this.properties.item,r=i.originVal?t({},i.originVal):t({},i);try{if(null!=i&&i.explainStatus&&1==i.explainStatus){var a={component:{name:"diyField_explainStatus"},product:t({},r)};this.triggerEvent("clickHandlers",a)}}catch(t){}},handleAddToCart:function(t){wx.j("AgD");try{var e={component:{name:"diyField_addToCart"},product:this.properties.item,detail:t.detail};this.triggerEvent("clickHandlers",e)}catch(t){}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/normal/normal.js'});require("pages/mktshelves/legaocards/normal/normal.js");;__wxRoute = "pages/mktshelves/legaocards/push/push";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/push/push.js";define("pages/mktshelves/legaocards/push/push.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{virtualHost:!0},properties:{item:{type:Object,value:{}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/push/push.js'});require("pages/mktshelves/legaocards/push/push.js");;__wxRoute = "pages/mktshelves/legaocards/replayCustomize/replayCustomize";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/replayCustomize/replayCustomize.js";define("pages/mktshelves/legaocards/replayCustomize/replayCustomize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../utils/behavior");Component({behaviors:[t],options:{virtualHost:!0},data:{localItem:{}},properties:{item:{type:Object,value:{}}},observers:{item:function(t){if(wx.j("rui"),t){var r=e({},t),i=r.businessType;"CUSTOMIZER_PAGE"===i&&(r.btnText="免费咨询"),"CUSTOMIZER_CASE"===i&&(r.btnText="领取方案"),console.log("newObj",r),this.setData({localItem:r})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/replayCustomize/replayCustomize.js'});require("pages/mktshelves/legaocards/replayCustomize/replayCustomize.js");;__wxRoute = "pages/mktshelves/legaocards/replayNormal/replayNormal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/legaocards/replayNormal/replayNormal.js";define("pages/mktshelves/legaocards/replayNormal/replayNormal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../utils/behavior");Component({behaviors:[t],options:{virtualHost:!0},data:{localItem:{}},properties:{item:{type:Object,value:{}}},observers:{item:function(t){if(wx.j("jZg"),t){var r=e(e({},t),t.extras);delete r.extras,console.log("newObj",r),this.handleMarketPrice(r),this.setData({localItem:r})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mktshelves/legaocards/replayNormal/replayNormal.js'});require("pages/mktshelves/legaocards/replayNormal/replayNormal.js");$gwx35_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_1 || [];
function gz$gwx35_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_1=true;
var x=['./pages/mktshelves/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mktshelves/product/index.wxml'] = [$gwx35_XC_1, './pages/mktshelves/product/index.wxml'];else __wxAppCode__['pages/mktshelves/product/index.wxml'] = $gwx35_XC_1( './pages/mktshelves/product/index.wxml' );
	;__wxRoute = "pages/mktshelves/product/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mktshelves/product/index.js";define("pages/mktshelves/product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();Page({data:{},onLoad:function(a){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/mktshelves/product/index.js'});require("pages/mktshelves/product/index.js");